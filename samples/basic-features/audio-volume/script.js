const trtc = TRTC.create();

let isMuted = false;

const volumeLevels = {};

// 取自 icons/mic-on.svg / mic-off.svg。内联进来才能用 currentColor 跟着静音状态换色，
// 用 <img> 引文件的话图标里写死的 fill 改不动
const MIC_ON_PATHS = `
    <path d="M16 12V6c0-2.217-1.785-4.021-3.979-4.021a.933.933 0 0 0-.209.025A4.006 4.006 0 0 0 8 6v6c0 2.206 1.794 4 4 4s4-1.794 4-4zm-6 0V6c0-1.103.897-2 2-2a.89.89 0 0 0 .163-.015C13.188 4.06 14 4.935 14 6v6c0 1.103-.897 2-2 2s-2-.897-2-2z" />
    <path d="M6 12H4c0 4.072 3.061 7.436 7 7.931V22h2v-2.069c3.939-.495 7-3.858 7-7.931h-2c0 3.309-2.691 6-6 6s-6-2.691-6-6z" />`;

const MIC_OFF_PATHS = `
    <path d="m21.707 20.293-3.388-3.388A7.942 7.942 0 0 0 20 12.021h-2a5.95 5.95 0 0 1-1.109 3.456l-1.452-1.452c.348-.591.561-1.27.561-2.004v-6C16 3.804 14.215 2 12.021 2c-.07 0-.14.009-.209.025A4.005 4.005 0 0 0 8 6.021v.565L3.707 2.293 2.293 3.707l18 18 1.414-1.414zM10 6.021c0-1.103.897-2 2-2a.918.918 0 0 0 .164-.015C13.188 4.08 14 4.956 14 6.021v6c0 .172-.029.335-.071.494L10 8.586V6.021zm-4 6H4c0 4.072 3.06 7.436 7 7.931v2.069h2v-2.07a7.993 7.993 0 0 0 2.218-.611l-1.558-1.558a5.979 5.979 0 0 1-1.66.239c-3.309 0-6-2.692-6-6z" />
    <path d="M8.011 12.132a3.993 3.993 0 0 0 3.877 3.877l-3.877-3.877z" />`;

/**
 * 往视频预览框左下角挂麦克风角标，音量就画在麦克风图标本身
 * @param {'local'|'remote'} side
 */
function mountVolumeBadge(side) {
    const view = document.getElementById(`${side}-video-view`);
    if (!view) return;

    // 只有本地角标可点（静音自己）；远端音量是对方发出来的，点它没有对应的操作语义
    const isLocal = side === 'local';
    const baseIcon = `<svg class="av-mic-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            ${isLocal ? `<g class="av-icon-on">${MIC_ON_PATHS}</g><g class="av-icon-off">${MIC_OFF_PATHS}</g>` : MIC_ON_PATHS}
        </svg>`;
    // 液位层是同一个图标的绿色版本，靠 clip-path 从底部露出来，两层必须严丝合缝地叠在一起
    const levelLayer = `<span class="av-level">
            <svg class="av-mic-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${MIC_ON_PATHS}</svg>
        </span>`;
    const glyph = `<span class="av-glyph">${baseIcon}${levelLayer}</span>`;

    const badge = document.createElement('div');
    badge.className = 'av-badge';
    badge.id = `${side}-volume-badge`;
    badge.innerHTML = isLocal
        ? `<button type="button" id="local-mic-btn" class="av-mic" onclick="toggleLocalMicrophone()" disabled>${glyph}</button>`
        : `<div class="av-mic" aria-hidden="true">${glyph}</div>`;

    volumeLevels[side] = badge.querySelector('.av-level');
    view.appendChild(badge);
}

// level 取值 0~100，越高从图标顶部裁掉的越少，绿色液位就从底部涨上来。
// 收浮点是为了不被整数截断：inset 的百分比是连续量，取整等于白白丢掉精度
function setVolumeLevel(side, level) {
    const el = volumeLevels[side];
    if (!el) return;
    const clamped = Math.max(0, Math.min(100, level));
    el.style.clipPath = `inset(${100 - clamped}% 0 0 0)`;
}

// floatVolume 是采集 PCM 的线性峰值，不是响度：说话时峰值通常只有 0.1~0.4，直接当百分比用，液位只到
// 图标下半截那根细杆上，看着像没反应。取 0.25 次方压一下动态范围。老版本 SDK 没这个字段就退回用 volume
function toVolumeLevel(floatVolume, volume) {
    const amplitude = typeof floatVolume === 'number' ? floatVolume : volume / 100;
    return Math.pow(Math.max(amplitude, 0), 0.25) * 100;
}

mountVolumeBadge('local');
mountVolumeBadge('remote');

// --------functions----------
async function enterRoom() {
    try {
        const { sdkAppId, sdkSecretKey, userId, userSig, ...roomParams } = await initParams();
        bindKickedOutNotice(trtc);
        await trtc.enterRoom({ ...roomParams, ...getExtraRoomOptions(), sdkAppId, userId, userSig });
        reportSuccessEvent('enterRoom', sdkAppId);
        await trtc.startLocalAudio();
        // 摄像头拿不到不该挡着进房：这个 demo 要演示的是音量，没有画面照样能测
        try {
            await trtc.startLocalVideo({ view: 'local-video-view' });
        } catch (error) {
            showToast(`${t('audioVolume.cameraUnavailable')}: ${error.message || error}`, 'warning');
        }
        switchElementStatusOnRoomStatus(true);
        await refreshLink({ sdkAppId, sdkSecretKey, ...roomParams });
    } catch (error) {
        reportFailedEvent({ name: 'enterRoom', roomId: 0, error });
        throw error;
    }
}

async function exitRoom() {
    try {
        await trtc.exitRoom();
        await trtc.stopLocalAudio();
        await trtc.stopLocalVideo();
        isMuted = false;
        updateMicBadge();
        stopAudioVolumeDetection();
        switchElementStatusOnRoomStatus(false);
        cleanShareLink();
        reportSuccessEvent('exitRoom', 0);
    } catch (error) {
        reportFailedEvent({ name: 'exitRoom', roomId: 0, error });
        throw error;
    }
}

function startAudioVolumeDetection() {
    const interval = parseInt(getSelectedElement('detect-interval'));
    trtc.enableAudioVolumeEvaluation(interval);
    switchOptionStatusOnDetectionChange(true);
}

function stopAudioVolumeDetection() {
    trtc.enableAudioVolumeEvaluation(-1);
    switchOptionStatusOnDetectionChange(false);
    // 不归零的话液位会停在最后一次的读数上，看起来像还在检测
    setVolumeLevel('local', 0);
    setVolumeLevel('remote', 0);
}

// 监听器只在脚本加载时注册一次：Start/Stop 会反复调用，若写在 start 里每次 trtc.on 都会叠加一个
// handler，用户 Start → Stop → Start 之后同一份结果会被处理多次
trtc.on(TRTC.EVENT.AUDIO_VOLUME, event => {
    event.result.forEach(({ userId, volume, floatVolume }) => {
        // when userId is an empty string, it represents the local microphone.
        const isLocal = userId === '';
        const level = toVolumeLevel(floatVolume, volume);
        if (isLocal) {
            // 静音后不展示音量：muteKeepVolumeDetection 打开时 SDK 还会继续上报读数，这里丢掉
            if (!isMuted) setVolumeLevel('local', level);
            // 开关关掉时不该再提醒：静音那一瞬间还可能拿到静音前的残留读数
            if (level > 10 && isMuted && isDetectAfterMuteEnabled()) remindSpeakingAfterMuted();
        } else {
            setVolumeLevel('remote', level);
        }
    })
});

trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    setRemoteVideoUser(userId);
});

// 静音后仍在说话：10s 内只提醒一次。麦克风持续拾音时该回调会一直触发，不节流会一直刷提示
let lastSpeakingToastAt = 0;
function remindSpeakingAfterMuted() {
    if (Date.now() - lastSpeakingToastAt > 10000) {
        lastSpeakingToastAt = Date.now();
        showToast(t('audioVolume.speakingAfterMutingDetected'), 'warning');
    }
}

async function handleLocalAudioVolumeChange() {
    const captureVolume = parseInt(document.getElementById('local-volume-input').value);
    document.getElementById('local-volume-display').value = captureVolume;
    await trtc.updateLocalAudio({ option: { captureVolume } });
}

async function handleRemoteAudioVolumeChange() {
    const volume = parseInt(document.getElementById('remote-volume-input').value);
    document.getElementById('remote-volume-display').value = volume;
    await trtc.setRemoteAudioVolume('*', volume);
}

function isDetectAfterMuteEnabled() {
    return document.getElementById('detect-after-mute').checked;
}

// 已经静音时改开关要立刻生效，否则会以为开关没作用（静音状态不变，只换是否继续检测音量）
async function handleDetectAfterMuteChange() {
    if (isMuted) await trtc.updateLocalAudio({ mute: true, muteKeepVolumeDetection: isDetectAfterMuteEnabled() });
}

async function toggleLocalMicrophone() {
    const keepVolumeDetection = isDetectAfterMuteEnabled();
    // muteKeepVolumeDetection：静音后 SDK 拿采集轨的克隆继续算音量，用来判断"静音了还在说话"。
    // 界面上不给读数，只留那条提示
    await trtc.updateLocalAudio({ mute: !isMuted, muteKeepVolumeDetection: keepVolumeDetection });
    isMuted = !isMuted;
    updateMicBadge();
}

// 静音时角标换成 mic-off 并变红。applyI18n 只会按 data-i18n 写回初始文案，
// 切语言后由这里按当前静音状态纠回
function updateMicBadge() {
    const badge = document.getElementById('local-volume-badge');
    const btn = document.getElementById('local-mic-btn');
    if (!badge || !btn) return;
    badge.classList.toggle('muted', isMuted);
    if (isMuted) setVolumeLevel('local', 0);
    const label = t(isMuted ? 'audioVolume.unmuteMicrophone' : 'audioVolume.muteMicrophone');
    btn.title = label;
    btn.setAttribute('aria-label', label);
}

// i18n initialization
initPageI18n(() => {
    // invite-section 的标题是组件渲染时生成的，没有 data-i18n，applyI18n 覆盖不到
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
    // video-views 的两张卡标题同理，组件生成时就写死了
    const localTitle = document.querySelector('video-views .local-title');
    const remoteTitle = document.querySelector('video-views .remote-title');
    if (localTitle) localTitle.textContent = t('video.localVideo');
    if (remoteTitle) remoteTitle.textContent = t('video.remoteVideo');
    updateMicBadge();
});
