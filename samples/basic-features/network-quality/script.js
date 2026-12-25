// 检测时长：文档建议 15s 左右，取这段时间内的平均值
const TEST_DURATION = 15;

let uplinkTRTC = null;
let downlinkTRTC = null;
let isTesting = false;
let countdownTimer = null;
let remainingSeconds = 0;

const testResult = {
    uplinkNetworkQualities: [],
    downlinkNetworkQualities: [],
    uplinkRTT: null,
    uplinkLoss: null,
    downlinkRTT: null,
    downlinkLoss: null,
    average: { uplinkNetworkQuality: 0, downlinkNetworkQuality: 0 },
};

// --------functions----------
async function startNetworkQualityTest() {
    if (isTesting) return;
    const params = await initParams();
    isTesting = true;
    resetTestResult();
    document.getElementById('start-network-test-btn').disabled = true;
    try {
        await enterTestRooms(params);
        startCountdown();
        reportSuccessEvent('networkQualityTest', params.sdkAppId);
    } catch (error) {
        reportFailedEvent({ name: 'networkQualityTest', roomId: params.roomId || params.strRoomId, error });
        await stopTestRooms();
        throw error;
    }
}

async function enterTestRooms({ sdkAppId, userId, sdkSecretKey, ...roomParams }) {
    // 一个实例推流测上行，一个实例拉流测下行，两个 userId 不能相同
    const roomValue = roomParams.roomId || roomParams.strRoomId;
    const uplinkUserId = `${userId}_up`;
    const downlinkUserId = `${userId}_down`;
    const [uplinkUserSig, downlinkUserSig] = await Promise.all([
        genUserSig(sdkAppId, uplinkUserId, roomValue, sdkSecretKey),
        genUserSig(sdkAppId, downlinkUserId, roomValue, sdkSecretKey),
    ]);

    uplinkTRTC = TRTC.create();
    downlinkTRTC = TRTC.create();

    // 推流实例的回调里只取上行数据
    uplinkTRTC.on(TRTC.EVENT.NETWORK_QUALITY, (event) => {
        testResult.uplinkNetworkQualities.push(event.uplinkNetworkQuality);
        testResult.uplinkRTT = event.uplinkRTT;
        testResult.uplinkLoss = event.uplinkLoss;
        renderLiveStats();
    });
    // 拉流实例的回调里只取下行数据
    downlinkTRTC.on(TRTC.EVENT.NETWORK_QUALITY, (event) => {
        testResult.downlinkNetworkQualities.push(event.downlinkNetworkQuality);
        testResult.downlinkRTT = event.downlinkRTT;
        testResult.downlinkLoss = event.downlinkLoss;
        renderLiveStats();
    });

    await uplinkTRTC.enterRoom({ ...roomParams, sdkAppId, userId: uplinkUserId, userSig: uplinkUserSig, scene: 'rtc', ...getExtraRoomOptions() });
    await downlinkTRTC.enterRoom({
        ...roomParams,
        sdkAppId,
        userId: downlinkUserId,
        userSig: downlinkUserSig,
        scene: 'rtc',
        autoReceiveVideo: true,
        ...getExtraRoomOptions(),
    });
    await uplinkTRTC.startLocalVideo();
}

// 两个实例的 userSig 必须按各自的 userId 单独签，测试 AppId 走后台换签
function genUserSig(sdkAppId, userId, roomId, sdkSecretKey) {
    return sdkSecretKey
        ? Promise.resolve(genTestUserSig({ sdkAppId, userId, sdkSecretKey }).userSig)
        : getUserSigFromServer(sdkAppId, userId, roomId);
}

function startCountdown() {
    remainingSeconds = TEST_DURATION;
    renderCountdown();
    countdownTimer = setInterval(() => {
        remainingSeconds -= 1;
        renderCountdown();
        if (remainingSeconds <= 0) finishTest();
    }, 1000);
}

async function finishTest() {
    clearInterval(countdownTimer);
    countdownTimer = null;
    computeAverage();
    renderResult();
    await stopTestRooms();
    isTesting = false;
    document.getElementById('start-network-test-btn').disabled = false;
}

async function stopTestRooms() {
    if (uplinkTRTC) {
        await uplinkTRTC.stopLocalVideo().catch(() => { });
        await uplinkTRTC.exitRoom().catch(() => { });
        uplinkTRTC = null;
    }
    if (downlinkTRTC) {
        await downlinkTRTC.exitRoom().catch(() => { });
        downlinkTRTC = null;
    }
}

// 只统计 1~5 的有效等级：0 表示还没建连、6 表示已断开，算平均值时要排除
function averageQuality(list) {
    const valid = list.filter((value) => value >= 1 && value <= 5);
    if (!valid.length) return 0;
    return Math.ceil(valid.reduce((sum, value) => sum + value, 0) / valid.length);
}

function computeAverage() {
    testResult.average.uplinkNetworkQuality = averageQuality(testResult.uplinkNetworkQualities);
    testResult.average.downlinkNetworkQuality = averageQuality(testResult.downlinkNetworkQualities);
}

function renderCountdown() {
    document.getElementById('test-status').textContent = t('networkQuality.detecting', {
        seconds: remainingSeconds,
    });
}

// 检测过程中的实时数据，先让用户看到当前 RTT 和丢包
function renderLiveStats() {
    renderQualityDetail('uplink', testResult.uplinkRTT, testResult.uplinkLoss);
    renderQualityDetail('downlink', testResult.downlinkRTT, testResult.downlinkLoss);
}

function renderQualityDetail(type, rtt, loss) {
    if (rtt === null && loss === null) return;
    document.getElementById(`${type}-detail`).textContent =
        `RTT ${rtt ?? '-'}ms · ${t('networkQuality.loss')} ${loss ?? '-'}%`;
}

function renderResult() {
    const { uplinkNetworkQuality, downlinkNetworkQuality } = testResult.average;
    document.getElementById('uplink-quality').textContent = t(networkQualityKey(uplinkNetworkQuality));
    document.getElementById('downlink-quality').textContent = t(networkQualityKey(downlinkNetworkQuality));

    const isPoor = uplinkNetworkQuality > 3 || downlinkNetworkQuality > 3;
    const advice = document.getElementById('test-advice');
    advice.textContent = isPoor ? t('networkQuality.poorNetworkAdvice') : t('networkQuality.goodNetwork');
    advice.classList.toggle('poor', isPoor);
    document.getElementById('test-status').textContent = '';
}

function resetTestResult() {
    testResult.uplinkNetworkQualities = [];
    testResult.downlinkNetworkQualities = [];
    testResult.uplinkRTT = null;
    testResult.uplinkLoss = null;
    testResult.downlinkRTT = null;
    testResult.downlinkLoss = null;
    testResult.average.uplinkNetworkQuality = 0;
    testResult.average.downlinkNetworkQuality = 0;
    ['uplink', 'downlink'].forEach((type) => {
        document.getElementById(`${type}-quality`).textContent = '-';
        document.getElementById(`${type}-detail`).textContent = '';
    });
    const advice = document.getElementById('test-advice');
    advice.textContent = '';
    advice.classList.remove('poor');
}

// i18n initialization
initPageI18n(() => {
    // 倒计时和建议文案是 JS 写的，切语言时要重刷
    if (isTesting) {
        renderCountdown();
        renderLiveStats();
        return;
    }
    if (testResult.average.uplinkNetworkQuality || testResult.average.downlinkNetworkQuality) {
        renderResult();
    }
});
