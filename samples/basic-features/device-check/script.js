const trtc = TRTC.create({ plugins: [DeviceDetector] });

// 设备检测在进房前做，插件自己会采集并释放设备
const RESULT_TYPES = ['camera', 'microphone', 'speaker', 'network'];

// --------functions----------
async function startDeviceCheck() {
    const params = await initParams();
    const options = {
        // 插件的默认 UI 跟着页面语言走
        language: getLang(),
        allowSkip: true,
    };
    if (document.getElementById('detect-network').checked) {
        options.networkDetect = await buildNetworkDetectOptions(params);
    }

    clearResults();
    document.getElementById('start-detect-btn').disabled = true;
    try {
        const result = await trtc.startPlugin('DeviceDetector', options);
        renderResult(result);
        reportSuccessEvent('deviceCheck', params.sdkAppId);
    } catch (error) {
        reportFailedEvent({ name: 'deviceCheck', roomId: 0, error, type: 'plugin' });
        throw error;
    } finally {
        document.getElementById('start-detect-btn').disabled = false;
    }
}

// 下行检测要用另一个 userId，userSig 得按这个 userId 单独签一份
async function buildNetworkDetectOptions({ sdkAppId, userId, userSig, sdkSecretKey, ...roomParams }) {
    // 插件的下行检测只认数字房间号，字符串房号取数字部分
    const roomValue = roomParams.roomId || roomParams.strRoomId;
    const downlinkUserId = `${userId}_down`;
    const downlinkUserSig = sdkSecretKey
        ? genTestUserSig({ sdkAppId, userId: downlinkUserId, sdkSecretKey }).userSig
        : await getUserSigFromServer(sdkAppId, downlinkUserId, roomValue);
    return { sdkAppId, userId, userSig, roomId: parseInt(roomValue), downlinkUserId, downlinkUserSig };
}

function renderResult(result) {
    if (!result) return;
    ['camera', 'microphone', 'speaker'].forEach((type) => {
        setResultItem(type, result[type]?.isSuccess, result[type]?.device?.label || '');
    });
    if (result.network) {
        const network = result.network.result;
        const detail = network
            ? `${t(networkQualityKey(network.quality))} · RTT ${network.rtt}ms`
            : '';
        setResultItem('network', result.network.isSuccess, detail);
    }
}

function setResultItem(type, isSuccess, detail) {
    const item = document.getElementById(`result-${type}`);
    item.classList.remove('success', 'failed');
    item.classList.add(isSuccess ? 'success' : 'failed');
    item.querySelector('.result-status').textContent = isSuccess
        ? t('deviceCheck.passed')
        : t('deviceCheck.failed');
    item.querySelector('.result-detail').textContent = detail;
}

function clearResults() {
    RESULT_TYPES.forEach((type) => {
        const item = document.getElementById(`result-${type}`);
        item.classList.remove('success', 'failed');
        item.querySelector('.result-status').textContent = '';
        item.querySelector('.result-detail').textContent = '';
    });
}

// i18n initialization
initPageI18n();
