const trtc = TRTC.create({
    plugins: [FaceDetection],
    // 人脸检测要下载模型文件，得指定静态资源目录
    assetsPath: TRTC_ASSETS_PATH,
});

let isFaceDetectionOn = false;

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
            setFaceDetectionControlsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            if (isFaceDetectionOn) await stopFaceDetection();
        },
        afterExit: async () => {
            await trtc.stopLocalVideo();
            setFaceDetectionControlsEnabled(false);
        }
    });
}

async function startFaceDetection() {
    try {
        await trtc.startPlugin('FaceDetection', readFaceDetectionParams());
        isFaceDetectionOn = true;
        setFaceDetectionControlsEnabled(true);
        reportSuccessEvent('startFaceDetection', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startFaceDetection', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopFaceDetection() {
    await trtc.stopPlugin('FaceDetection');
    isFaceDetectionOn = false;
    setFaceDetectionControlsEnabled(true);
}

async function updateFaceDetectionParams() {
    if (!isFaceDetectionOn) return;
    await trtc.updatePlugin('FaceDetection', readFaceDetectionParams());
}

function readFaceDetectionParams() {
    return {
        onFaceDetectionStateChanged: handleFaceDetectionStateChanged,
        detectionInterval: parseInt(document.getElementById('detection-interval').value),
        minConfidence: parseFloat(document.getElementById('min-confidence').value),
        missingTimeout: parseInt(document.getElementById('missing-timeout').value),
    };
}

// 人脸出现会立刻回调，人脸消失要等 missingTimeout 确认，避免一闪而过就报"没人"
function handleFaceDetectionStateChanged(hasFace) {
    if (!isFaceDetectionOn) return;
    setFaceStatus(hasFace);
}

function setFaceStatus(hasFace) {
    const status = document.getElementById('face-status');
    const text = document.getElementById('face-status-text');
    status.classList.toggle('detected', hasFace);
    status.classList.toggle('not-detected', !hasFace);
    text.removeAttribute('data-i18n');
    text.textContent = hasFace ? t('faceDetection.faceDetected') : t('faceDetection.faceNotDetected');
}

function resetFaceStatus() {
    const status = document.getElementById('face-status');
    const text = document.getElementById('face-status-text');
    status.classList.remove('detected', 'not-detected');
    text.setAttribute('data-i18n', 'faceDetection.notDetecting');
    text.textContent = t('faceDetection.notDetecting');
}

function setFaceDetectionControlsEnabled(enabled) {
    ['detection-interval', 'min-confidence', 'missing-timeout'].forEach((id) => {
        document.getElementById(id).disabled = !enabled;
    });
    switchButtonStatus('start-face-detection-btn', 'stop-face-detection-btn', enabled && isFaceDetectionOn);
    if (!enabled) {
        document.getElementById('start-face-detection-btn').disabled = true;
        document.getElementById('stop-face-detection-btn').disabled = true;
        resetFaceStatus();
    } else if (!isFaceDetectionOn) {
        resetFaceStatus();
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
    // 状态文案是 JS 写的，切语言时要重刷；没在检测中就回到"未开启"
    if (isFaceDetectionOn) {
        const detected = document.getElementById('face-status').classList.contains('detected');
        setFaceStatus(detected);
    } else {
        resetFaceStatus();
    }
}
