const trtc = TRTC.create();

const id = 'demo';
const url = 'https://web.sdk.qcloud.com/trtc/webrtc/v5/demo/samples/assets/hotel-california.mp3';
const pauseIconUrl = 'https://web.sdk.qcloud.com/trtc/webrtc/v5/demo/samples/icons/pause.svg';
const playIconUrl = 'https://web.sdk.qcloud.com/trtc/webrtc/v5/demo/samples/icons/play.svg'

let isPluginStart = false;
let isPause = false;

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            await trtc.startLocalAudio();
            document.getElementById('start-mixer-btn').disabled = false;
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        afterExit: async () => {
            await trtc.stopLocalAudio();
            await stopAudioMixer();
            // stopAudioMixer 会把 Start 按钮复位成 enabled，这里要再压回去
            document.getElementById('start-mixer-btn').disabled = true;
        }
    });
}

async function startAudioMixer() {
    const loop = document.getElementById('loop').checked;
    const volume = parseFloat(document.getElementById('volume-input').value);
    await trtc.startPlugin('AudioMixer', { id, url, loop, volume });
    isPluginStart = true;
    switchElementStatusOnAudioMixer(true);
}

async function stopAudioMixer() {
    await trtc.stopPlugin('AudioMixer', { id });
    isPluginStart = false;
    isPause = false;
    switchElementStatusOnAudioMixer(false);
}

async function switchLoopStatus() {
    if (!isPluginStart) return;
    const loop = document.getElementById('loop').checked;
    await trtc.updatePlugin('AudioMixer', { id, loop });
}

async function setVolume() {
    const volume = parseFloat(document.getElementById('volume-input').value);
    document.getElementById('volume-display').value = volume;
    if (!isPluginStart) return;
    await trtc.updatePlugin('AudioMixer', { id, volume });
}

async function pauseOrResumeAudio() {
    if (!isPluginStart) return;
    const operation = isPause ? 'resume' : 'pause';
    const src = isPause ? pauseIconUrl : playIconUrl;
    document.getElementById('play-icon').src = src;
    await trtc.updatePlugin('AudioMixer', { id, operation });
    isPause = !isPause;
}

async function playFromSpecificSecond() {
    const seekFrom = parseInt(document.getElementById('time-input').value);
    await trtc.updatePlugin('AudioMixer', { id, seekFrom });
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
