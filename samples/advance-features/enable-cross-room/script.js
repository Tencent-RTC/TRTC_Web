const trtc = TRTC.create({ plugins: [CrossRoom] });

// 当前连麦的对端：roomId 必有，userId 只在用户级连麦时有值
let linkedTarget = null;

// 目标房间号最后一次自动填的值（本房间号 + 1），用户手填过就不再跟随
let autoTargetRoomId = null;

// listen for event
trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    setRemoteVideoUser(userId);
});

trtc.on(TRTC.EVENT.REMOTE_VIDEO_UNAVAILABLE, ({ userId, streamType }) => {
    trtc.stopRemoteVideo({ userId, streamType });
});

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            await trtc.startLocalVideo({ view: 'local-video-view' });
            setControlsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            if (!linkedTarget) return;
            // 停止连麦失败（比如后台报错）不该把人困在房间里
            try {
                await stopCrossRoom();
            } catch (error) {
                showToast(error.message, 'error');
            }
        },
        afterExit: async () => {
            await trtc.stopLocalVideo();
            setControlsEnabled(false);
            setStatus(false);
        }
    });
}

async function startCrossRoom() {
    const roomId = parseInt(document.getElementById('target-room-id').value, 10);
    const userId = document.getElementById('target-user-id').value.trim();
    if (!roomId) {
        showToast(t('crossRoom.roomIdRequired'), 'warning');
        return;
    }

    // userId 留空就是房间级连麦（与目标房间所有主播互通），填了就是用户级
    const option = { roomId };
    if (userId) option.userId = userId;

    try {
        await trtc.startPlugin('CrossRoom', option);
        linkedTarget = { roomId, userId };
        setControlsEnabled(true);
        setStatus(true);
        reportSuccessEvent('startCrossRoom', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startCrossRoom', roomId, error, type: 'plugin' });
        throw error;
    }
}

// 新页面就用当前填的目标房间号，并把本房间号填成它的目标，两边互为对端
function openAnotherRoom() {
    const currentRoomId = parseInt(document.getElementById('room-id').value, 10);
    const targetRoomId = parseInt(document.getElementById('target-room-id').value, 10);
    if (!targetRoomId) {
        showToast(t('crossRoom.roomIdRequired'), 'warning');
        return;
    }

    const url = new URL(window.location.href);
    url.searchParams.set('roomId', targetRoomId);
    url.searchParams.set('userId', randomUserId());
    if (currentRoomId) {
        url.searchParams.set('targetRoomId', currentRoomId);
    } else {
        url.searchParams.delete('targetRoomId');
    }
    if (!isUsingTestSdkAppId() && document.getElementById('sdk-app-id').value) {
        url.searchParams.set('sdkAppId', document.getElementById('sdk-app-id').value);
    }
    // 邀请链接带过来的 userSig 绑在原 userId 上，新页面用不了
    url.searchParams.delete('userSig');
    url.searchParams.delete('sdkSecretKey');

    window.open(url.toString(), '_blank');
    reportSuccessEvent('openAnotherRoom', 0);
    showToast(t('crossRoom.anotherRoomOpened', { roomId: targetRoomId }));
}

// 目标房间号默认本房间号 + 1；新页面从链接带过来的目标房间号也算「用户填的」，不覆盖
function syncTargetRoomId() {
    const roomId = parseInt(document.getElementById('room-id').value, 10);
    const target = document.getElementById('target-room-id');
    if (!roomId || (target.value && target.value !== autoTargetRoomId)) return;
    autoTargetRoomId = String(roomId + 1);
    target.value = autoTargetRoomId;
}

// 两个标签页的 userId 不能撞：撞了就是同一个用户进了两个房间
function randomUserId() {
    const currentUserId = document.getElementById('user-id').value;
    let userId;
    do {
        userId = String(Math.floor(Math.random() * 1000000));
    } while (userId === currentUserId);
    return userId;
}

async function stopCrossRoom() {
    if (!linkedTarget) return;
    const { roomId } = linkedTarget;
    try {
        // 不传参停止会清掉本房间所有连麦；带 { roomId, userId } 后台按房间级记录查，用户级连麦报 -204022
        await trtc.stopPlugin('CrossRoom');
        linkedTarget = null;
        setControlsEnabled(true);
        setStatus(false);
        reportSuccessEvent('stopCrossRoom', 0);
    } catch (error) {
        reportFailedEvent({ name: 'stopCrossRoom', roomId, error, type: 'plugin' });
        throw error;
    }
}

async function applyMuteState() {
    if (!linkedTarget) return;
    const { roomId, userId } = linkedTarget;
    const item = {
        roomId,
        muteAudio: document.getElementById('mute-audio').checked,
        muteVideo: document.getElementById('mute-video').checked,
        muteSubStream: document.getElementById('mute-sub-stream').checked,
    };
    if (userId) item.userId = userId;

    try {
        await trtc.updatePlugin('CrossRoom', { updateList: [item] });
        reportSuccessEvent('updateCrossRoomMute', 0);
    } catch (error) {
        reportFailedEvent({ name: 'updateCrossRoomMute', roomId, error, type: 'plugin' });
        throw error;
    }
}

function setStatus(linked) {
    const line = document.querySelector('.status-line');
    const text = document.getElementById('cross-room-status-text');
    line.classList.toggle('linked', linked);
    text.removeAttribute('data-i18n');
    if (linked && linkedTarget) {
        const target = linkedTarget.userId
            ? `${linkedTarget.roomId} / ${linkedTarget.userId}`
            : String(linkedTarget.roomId);
        text.textContent = t('crossRoom.linked', { target });
    } else {
        text.textContent = t('crossRoom.notLinked');
    }
}

function setControlsEnabled(inRoom) {
    // 连麦期间不让改对端，避免和已经建立的连麦对不上
    const lockTarget = !inRoom || !!linkedTarget;
    document.getElementById('target-room-id').disabled = lockTarget;
    document.getElementById('target-user-id').disabled = lockTarget;

    switchButtonStatus('start-cross-room-btn', 'stop-cross-room-btn', inRoom && !!linkedTarget);
    if (!inRoom) {
        document.getElementById('start-cross-room-btn').disabled = true;
        document.getElementById('stop-cross-room-btn').disabled = true;
    }
    setMuteControlsEnabled(inRoom && !!linkedTarget);
}

function setMuteControlsEnabled(enabled) {
    ['mute-audio', 'mute-video', 'mute-sub-stream', 'apply-mute-btn'].forEach((id) => {
        document.getElementById(id).disabled = !enabled;
    });
}

// 由另一个标签页的「打开另一个房间」按钮打开时，目标房间号已经带在链接里
const prefilledTargetRoomId = getQueryString('targetRoomId');
if (prefilledTargetRoomId) {
    document.getElementById('target-room-id').value = prefilledTargetRoomId;
    showToast(t('crossRoom.targetPrefilled', { target: prefilledTargetRoomId }));
}

document.getElementById('room-id').addEventListener('input', syncTargetRoomId);
syncTargetRoomId();

// i18n initialization
initPageI18n(updateDynamicTexts);

function updateDynamicTexts() {
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) {
        inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
        inviteEl.querySelector('.note').textContent = t('invite.sendInvite');
    }
    // 连麦状态文案由 JS 拼，切语言时要重刷
    if (linkedTarget) setStatus(true);
}
