// AIDenoiser 内置在 SDK 主包里（不需要单独引插件脚本），但降噪用的 wasm 文件要指定静态资源目录
const trtc = TRTC.create({ assetsPath: TRTC_ASSETS_PATH });

let isDenoiserOn = false;
let isMicOn = false;
// 降噪开启时要带用户认证参数，用的是进房表单里那套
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
            if (isDenoiserOn) await stopDenoiser();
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
    if (isDenoiserOn) await stopDenoiser();
    await trtc.stopLocalAudio();
    isMicOn = false;
    updateControls();
}

function updateControls() {
    const inRoom = !!roomParams;
    switchButtonStatus('enter-btn', 'exit-btn', inRoom);
    document.getElementById('start-mic-btn').disabled = !inRoom || isMicOn;
    document.getElementById('stop-mic-btn').disabled = !inRoom || !isMicOn;

    // 降噪处理的是麦克风采集到的音频，没开麦时不给出用
    const canUseDenoiser = inRoom && isMicOn;
    document.getElementById('denoiser-mode').disabled = !canUseDenoiser;
    switchButtonStatus('start-denoiser-btn', 'stop-denoiser-btn', canUseDenoiser && isDenoiserOn);
    if (!canUseDenoiser) {
        document.getElementById('start-denoiser-btn').disabled = true;
        document.getElementById('stop-denoiser-btn').disabled = true;
    }
}

async function startDenoiser() {
    try {
        await trtc.startPlugin('AIDenoiser', {
            sdkAppId: roomParams.sdkAppId,
            userId: roomParams.userId,
            userSig: roomParams.userSig,
            mode: parseInt(document.getElementById('denoiser-mode').value),
        });
        isDenoiserOn = true;
        updateControls();
        reportSuccessEvent('startAIDenoiser', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startAIDenoiser', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopDenoiser() {
    await trtc.stopPlugin('AIDenoiser');
    isDenoiserOn = false;
    updateControls();
}

async function updateDenoiserMode() {
    if (!isDenoiserOn) return;
    await trtc.updatePlugin('AIDenoiser', {
        mode: parseInt(document.getElementById('denoiser-mode').value),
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
