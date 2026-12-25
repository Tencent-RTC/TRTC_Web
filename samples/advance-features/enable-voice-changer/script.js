const trtc = TRTC.create({ plugins: [VoiceChanger] });

let isVoiceChangerOn = false;
let isMicOn = false;
// 变声开启时要带用户认证参数，用的是进房表单里那套
let roomParams = null;

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async (params) => {
            roomParams = params;
            updateControls();
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            if (isVoiceChangerOn) await stopVoiceChanger();
            if (isMicOn) await stopMic();
        },
        afterExit: async () => {
            roomParams = null;
            updateControls();
        }
    });
}

async function startMic() {
    await trtc.startLocalAudio();
    isMicOn = true;
    updateControls();
}

async function stopMic() {
    if (isVoiceChangerOn) await stopVoiceChanger();
    await trtc.stopLocalAudio();
    isMicOn = false;
    updateControls();
}

function updateControls() {
    const inRoom = !!roomParams;
    switchButtonStatus('enter-btn', 'exit-btn', inRoom);
    document.getElementById('start-mic-btn').disabled = !inRoom || isMicOn;
    document.getElementById('stop-mic-btn').disabled = !inRoom || !isMicOn;

    // 变声处理的是麦克风采集到的音频，没开麦时不给出用
    const canUseChanger = inRoom && isMicOn;
    document.getElementById('voice-type').disabled = !canUseChanger;
    switchButtonStatus('start-voice-changer-btn', 'stop-voice-changer-btn', canUseChanger && isVoiceChangerOn);
    if (!canUseChanger) {
        document.getElementById('start-voice-changer-btn').disabled = true;
        document.getElementById('stop-voice-changer-btn').disabled = true;
    }
}

async function startVoiceChanger() {
    try {
        await trtc.startPlugin('VoiceChanger', {
            sdkAppId: roomParams.sdkAppId,
            userId: roomParams.userId,
            userSig: roomParams.userSig,
            voiceType: parseInt(document.getElementById('voice-type').value),
        });
        isVoiceChangerOn = true;
        updateControls();
        reportSuccessEvent('startVoiceChanger', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startVoiceChanger', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopVoiceChanger() {
    await trtc.stopPlugin('VoiceChanger');
    isVoiceChangerOn = false;
    updateControls();
}

// 换音色不用重启插件，直接下发新参数
async function updateVoiceType() {
    if (!isVoiceChangerOn) return;
    await trtc.updatePlugin('VoiceChanger', {
        voiceType: parseInt(document.getElementById('voice-type').value),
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
}
