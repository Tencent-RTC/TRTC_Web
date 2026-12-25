const trtc = TRTC.create({ plugins: [CDNStreaming, LEBPlayer] });

let roomParams = null;
let isPublishing = false;
let isScreenSharing = false;
// 房间里正在推主流视频的其他人，混流布局靠它决定画面里有几张脸
const remoteVideoUsers = new Set();

const MIX_MODES = ['PublishMixStreamToCDN', 'PublishMixStreamToRoom'];
// 混流输出的画质，布局的宽高要按同一套分辨率来算
const MIX_ENCODING = { videoWidth: 1280, videoHeight: 720, videoBitrate: 1500, videoFramerate: 15 };
// 播放地址里的 streamId：单流转推用 SDK 默认值（见文档），混流转推用固定名字
const MODE_STREAM_ID_SUFFIX = {
    PublishMainStreamToCDN: 'main',
    PublishSubStreamToCDN: 'aux',
};
const MIX_STREAM_ID = 'mix-stream';

const MODE_I18N_KEY = {
    PublishMainStreamToCDN: 'cdnStreaming.modeMain',
    PublishSubStreamToCDN: 'cdnStreaming.modeSub',
    PublishMixStreamToCDN: 'cdnStreaming.modeMixCdn',
    PublishMixStreamToRoom: 'cdnStreaming.modeMixRoom',
};

const PLAYER_SCRIPTS = {
    hls: 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js',
    flv: 'https://cdn.jsdelivr.net/npm/flv.js@1.6.2/dist/flv.min.js',
};
// LEBPlayer 的 loggerConfig 只用来打点，不参与鉴权，vue3 demo 里也是一组固定值
const LEB_LOGGER_FALLBACK = { sdkAppId: 1400704311, userId: 'lebplayer' };

let cdnPlayState = null;
let isPlayerMuted = true;
// 混流布局的更新要排队：多人同时进出房时并发调 updatePlugin 会互相覆盖
let mixUpdateChain = Promise.resolve();

// 控制台开了「全局自动旁路」时，流由控制台自动转推，接口停不掉，服务端会回 -102069。
// 这是应用级配置，一旦撞上一次就记住，免得第二次点停止 SDK 走本地无操作分支、UI 误显示"已停止"
const AUTO_RELAY_UNSUPPORTED = /auto relayed-push|-102069/i;
let isAutoRelayMode = false;

// listen for event
trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    // 本页只有一张远端卡片，辅流（屏幕分享）不渲染，免得把远端摄像头画面顶掉
    if (streamType === TRTC.TYPE.STREAM_TYPE_SUB) return;
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    remoteVideoUsers.add(userId);
    refreshRemoteUserLabel();
    refreshMixLayout();
});

trtc.on(TRTC.EVENT.REMOTE_VIDEO_UNAVAILABLE, ({ userId, streamType }) => {
    if (streamType === TRTC.TYPE.STREAM_TYPE_SUB) return;
    trtc.stopRemoteVideo({ userId, streamType });
    remoteVideoUsers.delete(userId);
    refreshRemoteUserLabel();
    refreshMixLayout();
});

trtc.on(TRTC.EVENT.REMOTE_USER_EXIT, ({ userId }) => {
    // 没推视频的人不进布局，但音频名单要跟着更新
    remoteVideoUsers.delete(userId);
    refreshRemoteUserLabel();
    refreshMixLayout();
});

// 用户点浏览器的"停止共享"时也要把按钮和布局收回来
trtc.on(TRTC.EVENT.SCREEN_SHARE_STOPPED, () => {
    isScreenSharing = false;
    document.getElementById('local-screen-card').style.display = 'none';
    setControlsEnabled(true);
    refreshMixLayout();
});

document.getElementById('stream-id').addEventListener('input', () => {
    document.getElementById('stream-id').dataset.touched = '1';
    refreshPlayUrl();
});

document.getElementById('robot-room-id').addEventListener('input', (event) => {
    event.target.dataset.touched = '1';
});

// 播放地址可以直接粘完整地址（控制台里复制出来的那份），粘过之后就不再按域名+协议拼了
document.getElementById('play-url').addEventListener('input', (event) => {
    const url = event.target.value.trim();
    if (url) {
        event.target.dataset.touched = '1';
        syncProtocolFromUrl(url);
    } else {
        delete event.target.dataset.touched;
    }
    setPlayStatus(!!cdnPlayState);
});

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async (params) => {
            roomParams = params;
            await trtc.startLocalVideo({ view: 'local-video-view' });
            if (!document.getElementById('robot-user-id').value) {
                document.getElementById('robot-user-id').value = `push_back_${params.userId}`;
            }
            // 机器人房间号默认回推到当前房间；用户手改过就保留（换房间重进也不会被旧值卡住）
            const robotRoomInput = document.getElementById('robot-room-id');
            if (!robotRoomInput.dataset.touched) {
                robotRoomInput.value = params.roomId || params.strRoomId;
            }
            refreshStreamId();
            setControlsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            if (cdnPlayState) await stopCdnPlay();
            // 退房时不需要再弹"停不掉"的提示：人走了上行就断了，流自然结束
            if (isPublishing) await stopCdnStreaming({ silent: true });
            if (isScreenSharing) await stopScreenShare();
        },
        afterExit: async () => {
            roomParams = null;
            remoteVideoUsers.clear();
            await trtc.stopLocalVideo();
            setControlsEnabled(false);
            setPublishStatus(false);
        }
    });
}

async function startScreenShare() {
    try {
        await trtc.startScreenShare({ view: 'local-screen-view' });
        isScreenSharing = true;
        document.getElementById('local-screen-card').style.display = 'block';
        setControlsEnabled(true);
        reportSuccessEvent('startScreenShare', 0);
        await refreshMixLayout();
    } catch (error) {
        reportFailedEvent({ name: 'startScreenShare', roomId: 0, error });
        throw error;
    }
}

async function stopScreenShare() {
    await trtc.stopScreenShare();
    isScreenSharing = false;
    document.getElementById('local-screen-card').style.display = 'none';
    setControlsEnabled(true);
    await refreshMixLayout();
}

async function switchPublishMode() {
    // 同一条流不能同时挂两个转推任务，换模式前先把上一个停掉
    if (isPublishing) await stopCdnStreaming();
    const isMixToRoom = getPublishMode() === 'PublishMixStreamToRoom';
    document.getElementById('robot-row').style.display = isMixToRoom ? '' : 'none';
    refreshStreamId();
    setControlsEnabled(!!roomParams);
}

async function startCdnStreaming() {
    const mode = getPublishMode();
    const streamId = document.getElementById('stream-id').value.trim();
    const target = { publishMode: toPluginPublishMode(mode) };
    if (streamId) target.streamId = streamId;

    if (mode === 'PublishMixStreamToRoom') {
        const robotRoomId = parseInt(document.getElementById('robot-room-id').value, 10);
        const robotUserId = document.getElementById('robot-user-id').value.trim();
        if (!robotRoomId || !robotUserId) {
            showToast(t('cdnStreaming.robotRequired'), 'warning');
            return;
        }
        target.robotUser = { roomId: robotRoomId, userId: robotUserId };
    }

    const options = { target };
    if (isMixMode(mode)) {
        options.encoding = { ...MIX_ENCODING };
        options.mix = buildMixOptions();
    }

    try {
        await trtc.startPlugin('CDNStreaming', options);
        isPublishing = true;
        setControlsEnabled(true);
        setPublishStatus(true);
        reportSuccessEvent('startCDNStreaming', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startCDNStreaming', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopCdnStreaming({ silent = false } = {}) {
    // 已知是全局自动旁路：再调一次 SDK 只会得到一个本地"成功"，反而把状态刷成已停止，所以直接拦住
    if (isAutoRelayMode) {
        if (!silent) showToast(t('cdnStreaming.stopNotSupportedInAutoMode'), 'warning');
        return;
    }

    try {
        await trtc.stopPlugin('CDNStreaming', { target: { publishMode: toPluginPublishMode(getPublishMode()) } });
        isPublishing = false;
        setControlsEnabled(true);
        setPublishStatus(false);
    } catch (error) {
        if (AUTO_RELAY_UNSUPPORTED.test(error.message)) {
            // 转推其实还在继续，状态要如实保持"转推中"，别让用户以为已经停了
            isAutoRelayMode = true;
            reportFailedEvent({ name: 'stopCDNStreamingAutoRelay', roomId: 0, error, type: 'plugin' });
            if (!silent) showToast(t('cdnStreaming.stopNotSupportedInAutoMode'), 'warning');
            setControlsEnabled(true);
            setPublishStatus(true);
            return;
        }
        reportFailedEvent({ name: 'stopCDNStreaming', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

// 混流期间有人进出房、开关屏幕分享，都要把新布局同步给转码服务，否则画面还停在旧布局
function refreshMixLayout() {
    mixUpdateChain = mixUpdateChain.then(updateMixLayout).catch((error) => {
        reportFailedEvent({ name: 'updateCDNStreaming', roomId: 0, error, type: 'plugin' });
    });
    return mixUpdateChain;
}

// 远端卡片只有一张，人多时标题右侧折成「第一个 +N」，写全了会把标题挤没
function refreshRemoteUserLabel() {
    const users = [...remoteVideoUsers];
    setRemoteVideoUser(users.length > 1 ? `${users[0]} +${users.length - 1}` : users[0] || '');
}

async function updateMixLayout() {
    const mode = getPublishMode();
    if (!isPublishing || !isMixMode(mode) || !roomParams) return;
    const streamId = document.getElementById('stream-id').value.trim();
    const target = { publishMode: toPluginPublishMode(mode) };
    if (streamId) target.streamId = streamId;
    await trtc.updatePlugin('CDNStreaming', { target, mix: buildMixOptions() });
}

function buildMixOptions() {
    const tiles = collectMixTiles();
    return {
        audioMixUserList: collectMixAudioUsers(),
        videoLayoutList: layoutTiles(tiles),
    };
}

// 画面里的人：本地摄像头 + 本地屏幕分享（如果开着）+ 房间里其他在推视频的人
function collectMixTiles() {
    const tiles = [{ userId: roomParams.userId, streamType: TRTC.TYPE.STREAM_TYPE_MAIN }];
    if (isScreenSharing) {
        tiles.push({ userId: roomParams.userId, streamType: TRTC.TYPE.STREAM_TYPE_SUB });
    }
    remoteVideoUsers.forEach((userId) => {
        tiles.push({ userId, streamType: TRTC.TYPE.STREAM_TYPE_MAIN });
    });
    return tiles;
}

// 音频名单比画面宽：没推视频但开着麦的人也要混进去
function collectMixAudioUsers() {
    const userIds = new Set([roomParams.userId]);
    trtc.room?.remotePublishedUserMap?.forEach((_user, userId) => userIds.add(userId));
    return [...userIds].map(mixUserRef);
}

// 回推到别的房间时混流服务需要知道流来自哪个房间；同房间转推可以不传
function mixUserRef(userId) {
    return getPublishMode() === 'PublishMixStreamToRoom'
        ? { userId, roomId: roomParams.roomId || roomParams.strRoomId }
        : { userId };
}

// 有屏幕分享时以分享画面铺底、摄像头压在上面；没有时按人数排等分宫格
function layoutTiles(tiles) {
    const screenTile = tiles.find((tile) => tile.streamType === TRTC.TYPE.STREAM_TYPE_SUB);
    return screenTile ? layoutWithScreenShare(tiles, screenTile) : layoutGrid(tiles);
}

// 人数不定，按最接近正方形的宫格排：2 人左右并排，3~4 人 2x2，依此类推
function layoutGrid(tiles) {
    const columns = Math.ceil(Math.sqrt(tiles.length));
    const rows = Math.ceil(tiles.length / columns);
    const width = Math.floor(MIX_ENCODING.videoWidth / columns);
    const height = Math.floor(MIX_ENCODING.videoHeight / rows);
    return tiles.map((tile, index) =>
        buildMixTile(tile, {
            width,
            height,
            locationX: (index % columns) * width,
            locationY: Math.floor(index / columns) * height,
            zOrder: 1,
        })
    );
}

// 屏幕分享铺满整块画布当底，摄像头（自己 + 远端的）缩成右下角一行浮层压上去；
// 人多时浮层自动变小，保证一行放得下
function layoutWithScreenShare(tiles, screenTile) {
    const { videoWidth, videoHeight } = MIX_ENCODING;
    const layout = [
        buildMixTile(screenTile, {
            width: videoWidth,
            height: videoHeight,
            locationX: 0,
            locationY: 0,
            zOrder: 1,
        }),
    ];

    const pipTiles = tiles.filter((tile) => tile !== screenTile);
    if (!pipTiles.length) return layout;

    const margin = 16;
    const gap = 16;
    const pipWidth = Math.min(
        320,
        Math.floor((videoWidth - margin * 2 - gap * (pipTiles.length - 1)) / pipTiles.length)
    );
    const pipHeight = Math.round((pipWidth * 9) / 16);
    const rowWidth = pipWidth * pipTiles.length + gap * (pipTiles.length - 1);
    const startX = videoWidth - margin - rowWidth;

    pipTiles.forEach((tile, index) => {
        layout.push(
            buildMixTile(tile, {
                width: pipWidth,
                height: pipHeight,
                locationX: startX + index * (pipWidth + gap),
                locationY: videoHeight - margin - pipHeight,
                zOrder: 2,
            })
        );
    });
    return layout;
}

function buildMixTile(tile, { width, height, locationX, locationY, zOrder }) {
    return {
        fixedVideoUser: mixUserRef(tile.userId),
        fixedVideoStreamType: tile.streamType,
        width,
        height,
        locationX,
        locationY,
        zOrder,
    };
}

function isMixMode(mode) {
    return MIX_MODES.includes(mode);
}

function getPublishMode() {
    return document.getElementById('publish-mode').value;
}

// 下拉框里存的是枚举名（PublishMainStreamToCDN），而插件入参要的是 kebab 字符串，
// 插件把两种写法都挂在 CDNStreaming.TYPE.PublishMode 上，这里取一次
function toPluginPublishMode(mode) {
    return CDNStreaming.TYPE.PublishMode[mode];
}

// 输入框空着就用默认 streamId（用户手填过就保留），保证下面的播放地址始终有值可看
function refreshStreamId() {
    const input = document.getElementById('stream-id');
    if (!input.dataset.touched && roomParams) {
        if (isMixMode(getPublishMode())) {
            input.value = MIX_STREAM_ID;
        } else {
            const { sdkAppId, roomId, userId } = roomParams;
            input.value = `${sdkAppId}_${roomId}_${userId}_${MODE_STREAM_ID_SUFFIX[getPublishMode()]}`;
        }
    }
    refreshPlayUrl();
}

function setPublishStatus(publishing) {
    const line = document.getElementById('publish-status-line');
    const text = document.getElementById('cdn-status-text');
    line.classList.toggle('publishing', publishing);
    text.removeAttribute('data-i18n');
    if (!publishing) {
        text.textContent = t('cdnStreaming.notPublishing');
    } else if (isAutoRelayMode) {
        // 自动旁路下"停止"不生效，状态就别再写成可停的普通转推
        text.textContent = t('cdnStreaming.publishingAutoRelay');
    } else {
        text.textContent = t('cdnStreaming.publishing', { mode: t(MODE_I18N_KEY[getPublishMode()]) });
    }
}

function setControlsEnabled(inRoom) {
    const lockParams = !inRoom || isPublishing;
    ['publish-mode', 'stream-id', 'robot-room-id', 'robot-user-id'].forEach((id) => {
        document.getElementById(id).disabled = lockParams;
    });
    if (document.getElementById('robot-row').style.display === 'none') {
        document.getElementById('robot-room-id').disabled = true;
        document.getElementById('robot-user-id').disabled = true;
    }

    switchButtonStatus('start-screen-btn', 'stop-screen-btn', inRoom && isScreenSharing);
    switchButtonStatus('start-cdn-btn', 'stop-cdn-btn', inRoom && isPublishing);
    // 全局自动旁路模式下停止不生效，不给用户一个点了没用的按钮
    if (isAutoRelayMode) document.getElementById('stop-cdn-btn').disabled = true;
    if (!inRoom) {
        ['start-screen-btn', 'stop-screen-btn', 'start-cdn-btn', 'stop-cdn-btn'].forEach((id) => {
            document.getElementById(id).disabled = true;
        });
    }
}

// --------播放转推结果----------
function refreshPlayUrl() {
    const input = document.getElementById('play-url');
    if (!input.dataset.touched) {
        const streamId = document.getElementById('stream-id').value.trim();
        const domain = document
            .getElementById('play-domain')
            .value.trim()
            .replace(/^[a-z]+:\/\//i, '')
            .replace(/\/+$/, '');
        const protocol = document.getElementById('play-protocol').value;
        input.value = streamId && domain ? buildPlayUrl(protocol, domain, streamId) : '';
    }
    setPlayStatus(!!cdnPlayState);
}

// 粘贴的地址可能和当前选中的协议对不上，按后缀切一下，省得用户再手动改一次
function syncProtocolFromUrl(url) {
    const select = document.getElementById('play-protocol');
    if (/^webrtc:\/\//i.test(url)) select.value = 'webrtc';
    else if (/\.m3u8(\?|$)/i.test(url)) select.value = 'hls';
    else if (/\.flv(\?|$)/i.test(url)) select.value = 'flv';
}

function buildPlayUrl(protocol, domain, streamId) {
    if (protocol === 'webrtc') return `webrtc://${domain}/live/${streamId}`;
    // 页面跑在 https 下时不能用 http 拉流，会被浏览器按混合内容拦掉
    const scheme = window.location.protocol === 'https:' ? 'https' : 'http';
    return `${scheme}://${domain}/live/${streamId}.${protocol === 'hls' ? 'm3u8' : 'flv'}`;
}

async function playCdnStream() {
    const url = document.getElementById('play-url').value.trim();
    const protocol = document.getElementById('play-protocol').value;
    if (!url) {
        showToast(t('cdnStreaming.playDomainRequired'), 'warning');
        return;
    }
    // 推流域名（livepush）和播放域名（liveplay）长得像，但用推流域名拉流根本连不上
    if (/livepush/i.test(url)) {
        showToast(t('cdnStreaming.playDomainLooksLikePush'), 'warning');
    }
    // 换地址或换协议前先收掉上一个播放器
    if (cdnPlayState) await stopCdnPlay();

    try {
        if (protocol === 'webrtc') await playWithLebPlayer(url);
        else await playWithMediaElement(protocol, url);
        reportSuccessEvent('playCDNStream', 0);
    } catch (error) {
        reportFailedEvent({ name: 'playCDNStream', roomId: 0, error, type: 'player' });
        throw error;
    } finally {
        setPlayStatus(!!cdnPlayState);
    }
}

async function stopCdnPlay() {
    if (!cdnPlayState) return;
    try {
        await cdnPlayState.dispose();
    } catch (error) {
        reportFailedEvent({ name: 'stopPlayCDNStream', roomId: 0, error, type: 'player' });
    }
    cdnPlayState = null;
    clearPlayerView();
    setPlayStatus(false);
}

async function playWithLebPlayer(url) {
    // 快直播走同源的 LEBPlayer 插件，延迟最低，地址是 webrtc:// 开头
    await trtc.startPlugin('LEBPlayer', {
        view: 'cdn-player-view',
        url,
        muted: isPlayerMuted,
        loggerConfig: roomParams
            ? { sdkAppId: roomParams.sdkAppId, userId: roomParams.userId }
            : LEB_LOGGER_FALLBACK,
        callback: {
            onError: (error) => showPlayerError(error),
        },
    });
    cdnPlayState = { protocol: 'webrtc', dispose: () => trtc.stopPlugin('LEBPlayer') };
}

async function playWithMediaElement(protocol, url) {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    // 先静音：浏览器只允许静音自动播放，播起来后用户可以在下方按钮或播放器控件里取消静音
    video.muted = isPlayerMuted;
    document.getElementById('cdn-player-view').appendChild(video);

    let disposeResource;
    try {
        if (protocol === 'hls') {
            // Safari 原生就能放 m3u8，其他浏览器得靠 hls.js
            if (video.canPlayType('application/vnd.apple.mpegurl')) {
                video.src = url;
            } else {
                await loadScriptOnce('hls', PLAYER_SCRIPTS.hls);
                const hls = new Hls();
                hls.on(Hls.Events.ERROR, (_event, data) => {
                    if (data.fatal) showPlayerError(`${data.type}: ${data.details}`);
                });
                hls.loadSource(url);
                hls.attachMedia(video);
                disposeResource = () => hls.destroy();
            }
        } else {
            await loadScriptOnce('flv', PLAYER_SCRIPTS.flv);
            const player = flvjs.createPlayer({ type: 'flv', url, isLive: true });
            player.attachMediaElement(video);
            player.on(flvjs.Events.ERROR, (type, detail) => showPlayerError(`${type}: ${detail}`));
            player.load();
            disposeResource = () => player.destroy();
        }
    } catch (error) {
        video.remove();
        throw error;
    }

    cdnPlayState = {
        protocol,
        dispose: async () => {
            disposeResource?.();
            video.remove();
        },
    };
    video.play().catch(() => {
        // 自动播放被拦：画面已经挂上去了，提示用户点一下播放器即可
        showToast(t('cdnStreaming.playAutoplayBlocked'), 'warning');
    });
}

function togglePlayerMute() {
    isPlayerMuted = !isPlayerMuted;
    const video = document.querySelector('#cdn-player-view video');
    if (video) video.muted = isPlayerMuted;
    if (cdnPlayState?.protocol === 'webrtc') {
        trtc.updatePlugin('LEBPlayer', { muted: isPlayerMuted });
    }
    updateMuteButtonText();
}

function setPlayStatus(playing) {
    const line = document.getElementById('play-status-line');
    const text = document.getElementById('play-status-text');
    line.classList.toggle('playing', playing);
    document.getElementById('cdn-player-view').classList.toggle('playing', playing);
    text.removeAttribute('data-i18n');
    text.textContent = playing ? t('cdnStreaming.playing') : t('cdnStreaming.playerIdle');

    // 播放中换地址时不用先点停止：播放按钮只要地址有效就能点，里面会先收掉旧播放器
    const hasUrl = !!document.getElementById('play-url').value.trim();
    document.getElementById('play-cdn-btn').disabled = !hasUrl;
    document.getElementById('stop-play-btn').disabled = !playing;
    document.getElementById('mute-player-btn').disabled = !playing;
    updateMuteButtonText();
}

function updateMuteButtonText() {
    const span = document.querySelector('#mute-player-btn .btn-text');
    span.removeAttribute('data-i18n');
    span.textContent = isPlayerMuted ? t('cdnStreaming.unmute') : t('cdnStreaming.mute');
}

function clearPlayerView() {
    const view = document.getElementById('cdn-player-view');
    // LEBPlayer 和 hls/flv 都会往容器里插 video/canvas，退出时一并清掉
    view.querySelectorAll('video, canvas').forEach((el) => el.remove());
}

function showPlayerError(error) {
    const message = error?.message || String(error);
    showToast(t('cdnStreaming.playerError', { message }), 'error');
}

// 播放器脚本只在第一次用到时下载，没选这个协议就不加载
const loadedScripts = new Map();
function loadScriptOnce(key, src) {
    if (!loadedScripts.has(key)) {
        loadedScripts.set(
            key,
            new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = src;
                script.onload = resolve;
                script.onerror = () => reject(new Error(t('cdnStreaming.playerLibFailed')));
                document.head.appendChild(script);
            })
        );
    }
    return loadedScripts.get(key);
}

// i18n initialization
initPageI18n(updateDynamicTexts);

function updateDynamicTexts() {
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) {
        inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
        inviteEl.querySelector('.note').textContent = t('invite.sendInvite');
    }
    // 状态文案是 JS 写的，切语言时要重刷
    if (isPublishing) setPublishStatus(true);
    setPlayStatus(!!cdnPlayState);
}
