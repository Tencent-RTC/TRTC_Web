const trtc = TRTC.create({ plugins: [BasicBeauty] });

let isBeautyOn = false;

// listen for event
trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    setRemoteVideoUser(userId);
});

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            await trtc.startLocalVideo({ view: 'local-video-view' });
            setBeautyControlsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            // 美颜挂在摄像头 track 上，先关插件再退房，免得插件还在处理已经释放的画面
            if (isBeautyOn) await stopBeauty();
        },
        afterExit: async () => {
            await trtc.stopLocalVideo();
            setBeautyControlsEnabled(false);
        }
    });
}

async function startBeauty() {
    try {
        await trtc.startPlugin('BasicBeauty', readBeautyParams());
        isBeautyOn = true;
        setBeautyControlsEnabled(true);
        reportSuccessEvent('startBasicBeauty', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startBasicBeauty', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopBeauty() {
    await trtc.stopPlugin('BasicBeauty');
    isBeautyOn = false;
    setBeautyControlsEnabled(true);
}

// 拖动滑块只刷旁边的数字，松手（change）才下发参数，避免每一帧都调 SDK
async function updateBeautyParams() {
    if (!isBeautyOn) return;
    await trtc.updatePlugin('BasicBeauty', readBeautyParams());
}

function readBeautyParams() {
    return {
        beauty: parseFloat(document.getElementById('beauty').value),
        brightness: parseFloat(document.getElementById('brightness').value),
        ruddy: parseFloat(document.getElementById('ruddy').value),
    };
}

function setBeautyControlsEnabled(enabled) {
    ['beauty', 'brightness', 'ruddy'].forEach((id) => {
        document.getElementById(id).disabled = !enabled;
    });
    // 没进房、没开摄像头时两个按钮都不可点；进房后按插件开关状态二选一
    switchButtonStatus('start-beauty-btn', 'stop-beauty-btn', enabled && isBeautyOn);
    if (!enabled) {
        document.getElementById('start-beauty-btn').disabled = true;
        document.getElementById('stop-beauty-btn').disabled = true;
    }
}

// i18n initialization
initPageI18n(updateInviteSection);

function updateInviteSection() {
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) {
        inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
        inviteEl.querySelector('.note').textContent = t('invite.sendInvite');
    }
    const localTitle = document.querySelector('video-views .local-title');
    const remoteTitle = document.querySelector('video-views .remote-title');
    if (localTitle) localTitle.textContent = t('video.localVideo');
    if (remoteTitle) remoteTitle.textContent = t('video.remoteVideo');
}
