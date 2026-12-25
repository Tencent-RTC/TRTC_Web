const trtc = TRTC.create();

// 麦克风/摄像头各自的采集开关，以及 mute / publish 状态
const mediaState = {
    audio: { started: false, muted: false, published: true },
    video: { started: false, muted: false, published: true },
};
let isInRoom = false;

// listen for event
handleEvent();

// 打开页面就拉一次设备列表：已授权过的用户能立刻看到设备名，不必等到采集那一步
initDeviceLists();

// step 3.1: 切换「开启/关闭麦克风和摄像头」的实现方式
document.getElementById('option').addEventListener('change', async () => {
    await stopLocalAudio();
    await stopLocalVideo();
    renderStep3();
    updateOptionDesc();
});

// 选项描述：说明当前选中方式是软件关闭还是硬件关闭
const OPTION_DESC_KEYS = {
    mute: 'mediaDevice.optionDescMute',
    publish: 'mediaDevice.optionDescPublish',
    stop: 'mediaDevice.optionDescStop',
};

function updateOptionDesc() {
    const value = document.getElementById('option').value;
    document.getElementById('option-desc').textContent = t(OPTION_DESC_KEYS[value]);
}

// step 3.1: mute / publish 开关
document.getElementById('mute-mic-btn').addEventListener('click', async () => { await muteMicrophone(true) });
document.getElementById('unmute-mic-btn').addEventListener('click', async () => { await muteMicrophone(false) });
document.getElementById('mute-camera-btn').addEventListener('click', async () => { await muteCamera(true) });
document.getElementById('unmute-camera-btn').addEventListener('click', async () => { await muteCamera(false) });
document.getElementById('publish-mic-btn').addEventListener('click', async () => { await publishMicrophone(true) });
document.getElementById('unpublish-mic-btn').addEventListener('click', async () => { await publishMicrophone(false) });
document.getElementById('publish-camera-btn').addEventListener('click', async () => { await publishCamera(true) });
document.getElementById('unpublish-camera-btn').addEventListener('click', async () => { await publishCamera(false) });

// step 3.2: switch devices
document.getElementById('update-mic-btn').addEventListener('click', async () => { await trtc.updateLocalAudio({ option: { microphoneId: getSelectedElement('microphone-select') } }) });
document.getElementById('update-camera-btn').addEventListener('click', async () => { await trtc.updateLocalVideo({ option: { cameraId: getSelectedElement('camera-select') } }) });
document.getElementById('update-speaker-btn').addEventListener('click', async () => { await TRTC.setCurrentSpeaker(getSelectedElement('speaker-select')) });

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            isInRoom = true;
            renderStep3();
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        afterExit: async () => {
            await stopLocalAudio();
            await stopLocalVideo();
            isInRoom = false;
            renderStep3();
        }
    });
}

async function startLocalAudio() {
    await trtc.startLocalAudio();
    mediaState.audio.started = true;
    renderStep3();
}

async function stopLocalAudio() {
    // 没采集过就别调 API，退出房间时会走到这里
    if (mediaState.audio.started) await trtc.stopLocalAudio();
    mediaState.audio.started = false;
    // 采集都停了，mute / publish 的标记自然失效，一并复位
    mediaState.audio.muted = false;
    mediaState.audio.published = true;
    renderStep3();
}

async function startLocalVideo() {
    await trtc.startLocalVideo({ view: 'local-video-view' });
    mediaState.video.started = true;
    renderStep3();
}

async function stopLocalVideo() {
    if (mediaState.video.started) await trtc.stopLocalVideo();
    mediaState.video.started = false;
    mediaState.video.muted = false;
    mediaState.video.published = true;
    renderStep3();
}

async function muteMicrophone(toMute) {
    await trtc.updateLocalAudio({ mute: toMute });
    mediaState.audio.muted = toMute;
    renderStep3();
}

async function muteCamera(toMute) {
    await trtc.updateLocalVideo({ mute: toMute });
    mediaState.video.muted = toMute;
    renderStep3();
}

async function publishMicrophone(toPublish) {
    await trtc.updateLocalAudio({ publish: toPublish });
    mediaState.audio.published = toPublish;
    renderStep3();
}

async function publishCamera(toPublish) {
    await trtc.updateLocalVideo({ publish: toPublish });
    mediaState.video.published = toPublish;
    renderStep3();
}

/**
 * 渲染第 3 步所有按钮的显隐与可用态。
 * 每类开关只留当前该用的那一个 —— 原来把「开」和「关」并排摆着（一个可点、一个置灰），
 * 用户得先分辨哪个是亮的才知道该点谁。
 */
function renderStep3() {
    const option = document.getElementById('option').value;
    const { audio, video } = mediaState;
    const muteMode = option === 'mute';
    const publishMode = option === 'publish';

    setStep3Button('start-audio-btn', !audio.started, isInRoom);
    setStep3Button('stop-audio-btn', audio.started, isInRoom);
    setStep3Button('mute-mic-btn', audio.started && muteMode && !audio.muted, isInRoom);
    setStep3Button('unmute-mic-btn', audio.started && muteMode && audio.muted, isInRoom);
    setStep3Button('publish-mic-btn', audio.started && publishMode && !audio.published, isInRoom);
    setStep3Button('unpublish-mic-btn', audio.started && publishMode && audio.published, isInRoom);

    setStep3Button('start-video-btn', !video.started, isInRoom);
    setStep3Button('stop-video-btn', video.started, isInRoom);
    setStep3Button('mute-camera-btn', video.started && muteMode && !video.muted, isInRoom);
    setStep3Button('unmute-camera-btn', video.started && muteMode && video.muted, isInRoom);
    setStep3Button('publish-camera-btn', video.started && publishMode && !video.published, isInRoom);
    setStep3Button('unpublish-camera-btn', video.started && publishMode && video.published, isInRoom);

    // 换设备要等对应的本地流起来才有意义
    document.getElementById('update-mic-btn').disabled = !(isInRoom && audio.started);
    document.getElementById('update-camera-btn').disabled = !(isInRoom && video.started);
    document.getElementById('update-speaker-btn').disabled = !(isInRoom && audio.started);
}

function setStep3Button(id, visible, enabled) {
    const btn = document.getElementById(id);
    btn.style.display = visible ? 'inline-block' : 'none';
    btn.disabled = !enabled;
}

/**
 * 打开页面就把三类设备列表拉一遍。
 * 设备名（label）要等浏览器给过采集授权才可见，所以首次访问、尚未授权时这里可能拿到空列表，
 * 用户首次采集时 DEVICE_CHANGED 会再补一次（见 handleEvent）。
 */
async function initDeviceLists() {
    try {
        await Promise.all([
            handleDeviceChange('microphone'),
            handleDeviceChange('camera'),
            handleDeviceChange('speaker'),
        ]);
    } catch (error) {
        console.warn('Failed to load device list', error);
    }
}

function handleEvent() {
    trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
        trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
        setRemoteVideoUser(userId);
    });
    trtc.on(TRTC.EVENT.DEVICE_CHANGED, async (event) => {
        await handleDeviceChange(event.type);
    });
}

// i18n initialization
initPageI18n(() => {
    // invite-section 的标题是组件渲染时生成的，没有 data-i18n，applyI18n 覆盖不到
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
    const localTitle = document.querySelector('video-views .local-title');
    const remoteTitle = document.querySelector('video-views .remote-title');
    if (localTitle) localTitle.textContent = t('video.localVideo');
    if (remoteTitle) remoteTitle.textContent = t('video.remoteVideo');
    updateOptionDesc();
});

// 首屏按「未进房」先渲染一遍，免得 HTML 里的初始态和真实状态对不上
renderStep3();
