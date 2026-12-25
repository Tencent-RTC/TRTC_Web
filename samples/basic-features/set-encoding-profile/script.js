const trtc = TRTC.create();
const videoViews = document.querySelector('video-views');

// listen for event
trtc.on(TRTC.EVENT.REMOTE_VIDEO_AVAILABLE, ({ userId, streamType }) => {
    trtc.startRemoteVideo({ userId, streamType, view: 'remote-video-view' });
    setRemoteVideoUser(userId);
});

// SDK 每 2s 抛一次。本地那一侧只取 localStatistics（上行编码数据），
// 远端那一侧取 remoteStatistics（每个远端用户的下行编码数据）
trtc.on(TRTC.EVENT.STATISTICS, (statistics) => {
    videoViews.updateStats('local', {
        videos: statistics.localStatistics.video,
        audio: statistics.localStatistics.audio,
        rtt: statistics.rtt,
        upLoss: statistics.upLoss,
        bytesSent: statistics.bytesSent,
    });
    videoViews.updateStats('remote', {
        users: statistics.remoteStatistics,
        downLoss: statistics.downLoss,
        bytesReceived: statistics.bytesReceived,
    });
});


// --------functions----------
async function enterRoom() {
    await demoEnterRoom(trtc, {
        afterEnter: async () => {
            document.getElementById('start-audio-btn').disabled = false;
            document.getElementById('start-video-btn').disabled = false;
            videoViews.setStatsEnabled(true);
        }
    });
}

async function exitRoom() {
    await demoExitRoom(trtc, {
        afterExit: async () => {
            // 原实现退房时没有停本地流，按钮禁用了但采集还在跑
            await stopLocalAudio();
            await stopLocalVideo();
            videoViews.setStatsEnabled(false);
            document.getElementById('start-audio-btn').disabled = true;
            document.getElementById('start-video-btn').disabled = true;
        }
    });
}

async function startLocalAudio() {
    const profile = getSelectedElement('audio-profile');
    await trtc.startLocalAudio({ option: { profile } });
    switchElementStatusOnAudioChange(true);
}

async function stopLocalAudio() {
    await trtc.stopLocalAudio();
    switchElementStatusOnAudioChange(false);
}

async function startLocalVideo() {
    const profile = getSelectedElement('video-profile');
    await trtc.startLocalVideo({ view: 'local-video-view', option: { profile } });
    switchElementStatusOnVideoChange(true);
}

async function stopLocalVideo() {
    await trtc.stopLocalVideo();
    switchElementStatusOnVideoChange(false);
}

async function updateVideoProfile() {
    const profile = getSelectedElement('video-profile');
    await trtc.updateLocalVideo({ option: { profile } });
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
});
