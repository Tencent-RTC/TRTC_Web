const trtc = TRTC.create({
    plugins: [VirtualBackground],
    // 虚拟背景要下载人脸检测相关的模型文件，得指定静态资源目录
    assetsPath: TRTC_ASSETS_PATH,
});

let isVirtualBackgroundOn = false;
// 虚拟背景开启时要带用户认证参数，用的是进房表单里那套
let roomParams = null;

// listen for event
trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    setRemoteVideoUser(userId);
});

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async (params) => {
            roomParams = params;
            await trtc.startLocalVideo({ view: 'local-video-view' });
            setVirtualBackgroundControlsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            if (isVirtualBackgroundOn) await stopVirtualBackground();
        },
        afterExit: async () => {
            roomParams = null;
            await trtc.stopLocalVideo();
            setVirtualBackgroundControlsEnabled(false);
        }
    });
}

async function startVirtualBackground() {
    const params = readBackgroundParams();
    if (params.type === 'image' && !params.src) {
        showToast(t('virtualBackground.imageUrlRequired'), 'warning');
        return;
    }
    try {
        await trtc.startPlugin('VirtualBackground', {
            sdkAppId: roomParams.sdkAppId,
            userId: roomParams.userId,
            userSig: roomParams.userSig,
            ...params,
            onAbort: handleVirtualBackgroundAbort,
        });
        isVirtualBackgroundOn = true;
        setVirtualBackgroundControlsEnabled(true);
        reportSuccessEvent('startVirtualBackground', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startVirtualBackground', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopVirtualBackground() {
    await trtc.stopPlugin('VirtualBackground');
    isVirtualBackgroundOn = false;
    setVirtualBackgroundControlsEnabled(true);
}

async function updateBackgroundOptions() {
    if (!isVirtualBackgroundOn) return;
    try {
        await trtc.updatePlugin('VirtualBackground', readBackgroundParams());
    } catch (error) {
        reportFailedEvent({ name: 'updateVirtualBackground', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

// 虚化用强度、图片用地址，两种模式各自只读自己那组参数
function readBackgroundParams() {
    const type = document.getElementById('background-type').value;
    const params = {
        type,
        enableFaceCentering: document.getElementById('face-centering').checked,
    };
    if (type === 'image') {
        params.src = document.getElementById('image-url').value.trim();
    } else {
        params.blurLevel = parseFloat(document.getElementById('blur-level').value);
    }
    return params;
}

function switchBackgroundType() {
    const isImage = document.getElementById('background-type').value === 'image';
    document.getElementById('blur-level-row').style.display = isImage ? 'none' : 'flex';
    document.getElementById('image-url-row').style.display = isImage ? 'flex' : 'none';
    updateBackgroundOptions();
}

// 插件跑着跑着可能因为资源不足自己中断（如人脸模型被回收），这里同步回 UI 状态并提示
function handleVirtualBackgroundAbort(error) {
    isVirtualBackgroundOn = false;
    setVirtualBackgroundControlsEnabled(true);
    showToast(`${t('virtualBackground.aborted')} ${error?.message || ''}`.trim(), 'error');
}

function setVirtualBackgroundControlsEnabled(enabled) {
    ['background-type', 'face-centering', 'blur-level', 'image-url'].forEach((id) => {
        document.getElementById(id).disabled = !enabled;
    });
    switchButtonStatus('start-virtual-background-btn', 'stop-virtual-background-btn', enabled && isVirtualBackgroundOn);
    if (!enabled) {
        document.getElementById('start-virtual-background-btn').disabled = true;
        document.getElementById('stop-virtual-background-btn').disabled = true;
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
