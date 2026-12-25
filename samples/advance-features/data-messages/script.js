const trtc = TRTC.create({ enableSEI: true });

// listen for events
handleEvent();

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            document.getElementById('send-custom-message-btn').disabled = false;
            document.getElementById('start-video-btn').disabled = false;
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        afterExit: async () => {
            await stopLocalVideo();
            document.getElementById('send-custom-message-btn').disabled = true;
            document.getElementById('start-video-btn').disabled = true;
        }
    });
}

function sendCustomMessage() {
    const message = document.getElementById('custom-message').value;
    const data = new TextEncoder().encode(message).buffer;
    trtc.sendCustomMessage({ cmdId: 1, data });
    document.getElementById('custom-message').value = '';
}

async function startLocalVideo() {
    await trtc.startLocalVideo({ view: 'local-video-view' });
    document.getElementById('send-SEI-message-btn').disabled = false;
    switchButtonStatus('start-video-btn', 'stop-video-btn', true);
}

async function stopLocalVideo() {
    await trtc.stopLocalVideo();
    document.getElementById('send-SEI-message-btn').disabled = true;
    switchButtonStatus('start-video-btn', 'stop-video-btn', false);
}

function sendSEIMessage() {
    const message = document.getElementById('sei-message').value;
    if (!message) return;
    trtc.sendSEIMessage(new TextEncoder().encode(message).buffer);
}

function formatPayload(data) {
    return `[${new Uint8Array(data).join(',')}]`;
}

function handleEvent() {
    // listen for remote video event
    trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
        trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
        setRemoteVideoUser(userId);
    });
    // receive custom message
    trtc.on(TRTC.EVENT.CUSTOM_MESSAGE, event => {
        MessagePanel.add({
            kind: 'custom',
            userId: event.userId,
            content: new TextDecoder('utf-8').decode(event.data),
            raw: formatPayload(event.data),
        });
    });
    // receive SEI message
    trtc.on(TRTC.EVENT.SEI_MESSAGE, event => {
        MessagePanel.add({
            kind: 'sei',
            userId: event.userId,
            content: new TextDecoder('utf-8').decode(event.data),
            raw: formatPayload(event.data),
            meta: event.streamType ?? '',
        });
    });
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
