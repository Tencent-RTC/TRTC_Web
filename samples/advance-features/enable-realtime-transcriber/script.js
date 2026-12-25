const trtc = TRTC.create({ plugins: [RealtimeTranscriber] });

// 语言名用各自的自称，不跟随界面语言切换，省掉几十条翻译
const SOURCE_LANGUAGES = [
    ['zh', '中文'],
    ['en', 'English'],
    ['zh-yue', '粤语'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['fr', 'Français'],
    ['es', 'Español'],
    ['de', 'Deutsch'],
    ['ru', 'Русский'],
    ['vi', 'Tiếng Việt'],
    ['th', 'ไทย'],
    ['id', 'Bahasa Indonesia'],
];

const TRANSLATION_LANGUAGES = [
    ['en', 'English'],
    ['zh', '中文'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['fr', 'Français'],
    ['es', 'Español'],
];

let transcriberRobotId = null;
// 记住当前状态，切语言时才能把状态文案刷成同一个（而不是一律回到"未开始"）
let transcriberState = 'idle';
// segmentId -> 该片段的 DOM，中间结果到最终结果都在同一个节点上刷新，避免字幕跳行
const segmentNodes = new Map();

buildLanguageControls();

// listen for event
trtc.on(TRTC.EVENT.REALTIME_TRANSCRIBER_MESSAGE, (event) => {
    // 事件可能一次带上多条语音片段
    [].concat(event).forEach(appendTranscript);
});

trtc.on(TRTC.EVENT.REALTIME_TRANSCRIBER_STATE_CHANGED, ({ state, transcriberRobotId: robotId }) => {
    if (state === 'started') {
        transcriberRobotId = robotId;
        setStateText('running');
    } else if (state === 'stopped') {
        transcriberRobotId = null;
        setStateText('stopped');
    }
    setControlsEnabled(true);
});

// 后台 ASR/翻译资源受限时 SDK 会推 5400 + extraCode 5001，提示用户降级
trtc.on(TRTC.EVENT.ERROR, (error) => {
    if (error.code === 5400 && error.extraCode === 5001) {
        showToast(t('realtimeTranscriber.resourceLimited'), 'warning');
    }
});

// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            await trtc.startLocalAudio();
            setControlsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        beforeExit: async () => {
            if (transcriberRobotId) await stopTranscriber();
        },
        afterExit: async () => {
            await trtc.stopLocalAudio();
            transcriberRobotId = null;
            setControlsEnabled(false);
            setStateText('idle');
            clearTranscript();
        }
    });
}

async function startTranscriber() {
    const sourceLanguage = document.getElementById('source-language').value;
    const translationLanguages = [...document.querySelectorAll('input[name="translation-language"]:checked')].map(
        (el) => el.value
    );
    const userIds = document.getElementById('transcribe-users').value.trim();

    const option = { sourceLanguage, userIdsToTranscribe: userIds || 'all' };
    if (translationLanguages.length) option.translationLanguages = translationLanguages;

    try {
        // 返回的 robotId 用于后续停止这次转录任务
        transcriberRobotId = await trtc.startPlugin('RealtimeTranscriber', option);
        clearTranscript();
        setStateText('running');
        setControlsEnabled(true);
        reportSuccessEvent('startRealtimeTranscriber', 0);
    } catch (error) {
        reportFailedEvent({ name: 'startRealtimeTranscriber', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

async function stopTranscriber() {
    if (!transcriberRobotId) return;
    const robotId = transcriberRobotId;
    try {
        await trtc.stopPlugin('RealtimeTranscriber', { transcriberRobotId: robotId });
        transcriberRobotId = null;
        setStateText('stopped');
        setControlsEnabled(true);
        reportSuccessEvent('stopRealtimeTranscriber', 0);
    } catch (error) {
        reportFailedEvent({ name: 'stopRealtimeTranscriber', roomId: 0, error, type: 'plugin' });
        throw error;
    }
}

function appendTranscript(message) {
    const { segmentId, speakerUserId, sourceText, translationTexts, isCompleted } = message;
    if (!segmentId || !sourceText) return;

    const node = getSegmentNode(segmentId, speakerUserId);
    node.source.textContent = sourceText;
    node.translations.innerHTML = '';
    (translationTexts || []).forEach(({ language, text }) => {
        const row = document.createElement('div');
        row.className = 'translation-row';
        row.textContent = `${language}: ${text}`;
        node.translations.appendChild(row);
    });
    node.el.classList.toggle('completed', !!isCompleted);
    document.getElementById('transcript-empty').style.display = 'none';

    const panel = document.querySelector('.transcript-panel');
    panel.scrollTop = panel.scrollHeight;
}

function getSegmentNode(segmentId, speakerUserId) {
    const existing = segmentNodes.get(segmentId);
    if (existing) return existing;

    const el = document.createElement('div');
    el.className = 'transcript-item';
    const speaker = document.createElement('div');
    speaker.className = 'transcript-speaker';
    speaker.textContent = speakerUserId || '';
    const source = document.createElement('div');
    source.className = 'transcript-source';
    const translations = document.createElement('div');
    translations.className = 'transcript-translations';
    el.append(speaker, source, translations);
    document.getElementById('transcript-list').appendChild(el);

    const node = { el, source, translations };
    segmentNodes.set(segmentId, node);
    return node;
}

function clearTranscript() {
    segmentNodes.clear();
    document.getElementById('transcript-list').innerHTML = '';
    document.getElementById('transcript-empty').style.display = '';
}

function buildLanguageControls() {
    document.getElementById('source-language').innerHTML = SOURCE_LANGUAGES.map(
        ([code, name]) => `<option value="${code}">${name}</option>`
    ).join('');

    document.getElementById('translation-languages').innerHTML = TRANSLATION_LANGUAGES.map(
        ([code, name]) =>
            `<label><input type="checkbox" name="translation-language" value="${code}" />${name}</label>`
    ).join('');
}

function setStateText(state) {
    transcriberState = state;
    const line = document.querySelector('.status-line');
    const text = document.getElementById('transcriber-status-text');
    line.classList.toggle('running', state === 'running');
    text.removeAttribute('data-i18n');
    const key = {
        running: 'realtimeTranscriber.running',
        stopped: 'realtimeTranscriber.stopped',
    }[state];
    text.textContent = t(key || 'realtimeTranscriber.idle');
}

function setControlsEnabled(inRoom) {
    const running = !!transcriberRobotId;
    const lockOption = !inRoom || running;
    document.getElementById('source-language').disabled = lockOption;
    document.getElementById('transcribe-users').disabled = lockOption;
    document.querySelectorAll('input[name="translation-language"]').forEach((el) => {
        el.disabled = lockOption;
    });

    switchButtonStatus('start-transcriber-btn', 'stop-transcriber-btn', inRoom && running);
    if (!inRoom) {
        document.getElementById('start-transcriber-btn').disabled = true;
        document.getElementById('stop-transcriber-btn').disabled = true;
    }
}

// i18n initialization
initPageI18n(updateDynamicTexts);

function updateDynamicTexts() {
    const inviteEl = document.getElementById('invite-section-el');
    if (inviteEl) {
        inviteEl.querySelector('h3').textContent = t('invite.defaultTitle');
        inviteEl.querySelector('.note').textContent = t('invite.sendInvite');
    }
    // 状态文案是 JS 写的，切语言时要重刷
    setStateText(transcriberState);
}
