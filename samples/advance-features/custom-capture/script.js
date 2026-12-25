const trtc = TRTC.create();

let isInRoom = false;
let isPublishing = false;
let isAudioPublishing = false;
// 从 <video> 采出来的流：开推时采集/复用，停推时把轨道结束掉
let sourceStream = null;
let videoFile = null;
let videoFileHasAudio = false;

// listen for event
trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    setRemoteVideoUser(userId);
});

// --------functions----------
// 自定义采集靠 video 元素的 captureStream()（Firefox 旧版是 mozCaptureStream）
function getCaptureStream(video) {
    if (video.captureStream) return video.captureStream();
    if (video.mozCaptureStream) return video.mozCaptureStream();
    return null;
}

function isCaptureStreamSupported() {
    const proto = HTMLVideoElement.prototype;
    return typeof proto.captureStream === 'function' || typeof proto.mozCaptureStream === 'function';
}

async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            isInRoom = true;
            // 本 demo 全程不采集摄像头/麦克风，进房后只要放开文件选择和推流按钮
            refreshControls();
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            // 先停上行再退房，否则自定义轨道会一直推着
            if (isPublishing) await stopCustomCapture();
        },
        afterExit: async () => {
            isInRoom = false;
            // 选好的文件留着（再进房不用重选），但别让它在后台一直播
            document.getElementById('source-video').pause();
            refreshControls();
        }
    });
}

async function selectVideoFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    videoFile = file;

    const video = document.getElementById('source-video');
    // 换文件先释放上一份，否则整段视频会一直留在内存里
    releaseObjectUrl(video);
    stopSourceStream();
    video.muted = false;
    video.dataset.objectUrl = URL.createObjectURL(file);
    video.src = video.dataset.objectUrl;
    document.getElementById('source-view').style.display = '';

    await playSourceVideo();
    captureSourceStream();
    renderFileInfo();
    refreshControls();
}

// 采集来源必须处于播放状态，暂停的 video 采不到帧
async function playSourceVideo() {
    const video = document.getElementById('source-video');
    try {
        await video.play();
    } catch (error) {
        // 带声音的自动播放可能被浏览器拦下（不是由点击触发时），静音后再试一次
        video.muted = true;
        await video.play();
        showToast(t('customCapture.autoplayMuted'), 'warning');
    }
    // videoWidth/duration 要等元数据解码完才有值
    if (!video.videoWidth) {
        await new Promise((resolve) => video.addEventListener('loadeddata', resolve, { once: true }));
    }
}

// 从正在播放的 video 元素取音视频轨，这就是"自定义采集"的来源
function captureSourceStream() {
    if (sourceStream) return sourceStream;
    const video = document.getElementById('source-video');
    sourceStream = getCaptureStream(video);
    videoFileHasAudio = !!sourceStream && sourceStream.getAudioTracks().length > 0;
    return sourceStream;
}

async function startCustomCapture() {
    const video = document.getElementById('source-video');
    try {
        if (video.paused) await playSourceVideo();
        const stream = captureSourceStream();
        if (!stream) {
            showToast(t('customCapture.unsupported'), 'error');
            return;
        }
        const videoTrack = stream.getVideoTracks()[0];
        const audioTrack = stream.getAudioTracks()[0];

        // 只传 videoTrack、不传 cameraId：SDK 不采集摄像头，直接推这条自定义轨道。
        // view 仍然交给 SDK 渲染，本 demo 不做自定义渲染
        await trtc.startLocalVideo({
            view: 'local-video-view',
            option: { videoTrack, mirror: false }
        });
        // 文件里没有音轨就不推音频（本 demo 也不采集麦克风），避免推一路静音音频上去
        if (audioTrack) {
            await trtc.startLocalAudio({ option: { audioTrack } });
            isAudioPublishing = true;
        }

        isPublishing = true;
        refreshControls();
        showToast(
            t(audioTrack ? 'customCapture.publishStarted' : 'customCapture.publishStartedVideoOnly'),
            'success'
        );
    } catch (error) {
        await stopCustomCapture();
        reportFailedEvent({ name: 'startCustomCapture', roomId: 0, error });
        throw error;
    }
}

async function stopCustomCapture() {
    await trtc.stopLocalVideo();
    if (isAudioPublishing) {
        await trtc.stopLocalAudio();
        isAudioPublishing = false;
    }
    stopSourceStream();
    isPublishing = false;
    refreshControls();
}

function stopSourceStream() {
    if (!sourceStream) return;
    // 结束轨道后 video 元素本身还在播，下次开推会重新采一条
    sourceStream.getTracks().forEach((track) => track.stop());
    sourceStream = null;
}

function releaseObjectUrl(video) {
    if (!video.dataset.objectUrl) return;
    URL.revokeObjectURL(video.dataset.objectUrl);
    delete video.dataset.objectUrl;
}

function renderFileInfo() {
    const info = document.getElementById('file-info');
    if (!videoFile) {
        info.textContent = t('customCapture.noFile');
        return;
    }
    const video = document.getElementById('source-video');
    info.textContent = t('customCapture.fileInfo', {
        name: videoFile.name,
        resolution: video.videoWidth ? `${video.videoWidth}×${video.videoHeight}` : '--',
        duration: formatDuration(video.duration),
        audio: t(videoFileHasAudio ? 'customCapture.withAudio' : 'customCapture.withoutAudio')
    });
}

function formatDuration(seconds) {
    // webm 的 duration 在解析完之前可能是 Infinity
    if (!isFinite(seconds)) return '--';
    const total = Math.round(seconds);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

// 可用状态集中算一次：进房才能选文件，选好文件才能推流，推流中锁住文件选择
function refreshControls() {
    document.getElementById('video-file').disabled = !isInRoom || isPublishing;
    document.getElementById('start-capture-btn').disabled = !isInRoom || !videoFile || isPublishing;
    document.getElementById('stop-capture-btn').disabled = !isPublishing;
}

// 不支持 captureStream 的浏览器直接给出常驻提示，按钮保持禁用
if (!isCaptureStreamSupported()) {
    document.getElementById('support-warning').style.display = '';
}

// i18n initialization
initPageI18n(updateDynamicTexts);

function updateDynamicTexts() {
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) {
        inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
        inviteEl.querySelector('.note').textContent = t('invite.sendInvite');
    }
    const localTitle = document.querySelector('video-views .local-title');
    const remoteTitle = document.querySelector('video-views .remote-title');
    if (localTitle) localTitle.textContent = t('video.localVideo');
    if (remoteTitle) remoteTitle.textContent = t('video.remoteVideo');
    // 文件信息是运行时算出来的，切语言要重画
    renderFileInfo();
}
