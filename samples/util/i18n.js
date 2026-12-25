/**
 * i18n - Internationalization module for samples-v5 demos
 * Supports English (en) and Chinese (zh)
 */

const I18N_LANG_KEY = 'trtc_demo_lang';

const translations = {
  en: {
    // ---- Header Nav ----
    'nav.basicFeatures': 'Basic Features',
    'nav.quickStart': 'Basic Audio & Video Call',
    'nav.screenSharing': 'Start Screen Sharing',
    'nav.liveStreaming': 'Interactive Live Streaming',
    'nav.mediaDevice': 'Turn On/Off Camera/Mic',
    'nav.audioVolume': 'Detect & Adjust Audio Volume',
    'nav.setEncodingProfile': 'Set Audio & Video Encoding Profile',
    'nav.advanceFeatures': 'Advance Features',
    'nav.enableAudioMixer': 'Enable Audio Mixer',
    'nav.audioPlayerBgm': 'Play Background Music',
    'nav.audioPlayerPcm': 'Play PCM Audio',
    'nav.enableWatermark': 'Enable Video Watermark',
    'nav.dataMessages': 'Send & Receive Custom Messages',
    'nav.deviceCheck': 'Check Environment and Device',
    'nav.networkQuality': 'Detect Network Quality',
    'nav.basicBeauty': 'Basic Beauty',
    'nav.virtualBackground': 'Enable Virtual Background',
    'nav.aiDenoiser': 'Enable AI Denoiser',
    'nav.voiceChanger': 'Enable Voice Changer',
    'nav.faceDetection': 'Enable Face Detection',
    'nav.enableCdnStreaming': 'Enable Cloud Mixing and CDN Streaming',
    'nav.enableCrossRoom': 'Enable Cross-Room Link',
    'nav.enableRealtimeTranscriber': 'Enable Realtime Transcriber',
    'nav.customCapture': 'Custom Capture',
    'nav.langSwitch': 'En/中',
    'nav.menu': 'Menu',
    'nav.switchLang': 'Switch to Chinese',

    // ---- Params Form ----
    'params.configuration': 'Configuration',
    'params.getFrom': 'Get SDKAppId and SDKSecretKey from',
    'params.trtcConsole': 'TRTC Console',
    'params.trtcConsoleHref': 'https://console.trtc.io/?quickclaim=engine_trial',
    'params.warning': 'Note: This demo is for demonstration purposes only. Before official launch, please migrate SDKSecretKey and the UserSig calculation code to your own backend server to avoid unauthorized traffic use caused by the key leakage.',
    'params.learnMore': 'Learn More',
    'params.learnMoreHref': 'https://trtc.io/document/35166',
    'params.sdkAppId': 'SDKAppId',
    'params.sdkSecretKey': 'SDKSecretKey',
    'params.userId': 'UserId',
    'params.roomId': 'RoomId',
    'params.showHide': 'Show/Hide',
    'params.strRoomId': 'StrRoomId',
    'params.roomIdPlaceholder': 'Numeric room ID: 1 - 4294967294.',
    'params.strRoomIdPlaceholder': 'String room ID: up to 64 letters, digits or common symbols.',
    'params.advanced': 'Advanced enter room options',
    'params.advancedNote': 'scene defaults to rtc. These options are sent with enterRoom and added to the invite link; leave role or privateMapKey unset to skip them.',
    'params.unset': 'Not set',
    'params.useOwnAppId': 'Use my own SDKAppId',
    'params.useTestAppId': 'Use the test SDKAppId',
    'params.testAppNote': 'Using the test SDKAppId: each call is limited to 6 minutes and you will be removed automatically when time is up.',

    // ---- Invite Section ----
    'invite.defaultTitle': 'Invite other users',
    'invite.defaultNote': 'Use the link below to invite another user to join the room. The link contains a pre-signed credential (userSig) and will be updated after being copied.',
    'invite.copied': 'Copied!',
    'invite.sendInvite': 'Copy the link to send invitation. Each link can only invite one person, and the link will be updated after being copied.',

    // ---- Video Views ----
    'video.localVideo': 'Local Video',
    'video.localScreen': 'Local Screen',
    'video.remoteVideo': 'Remote Video',
    'video.cameraOff': 'Camera is off',
    'video.screenNotShared': 'Screen is not shared',
    'video.noRemoteCamera': 'No remote video',
    'video.noRemoteScreen': 'No remote screen',

    // ---- Video Stats Overlay ----
    'stats.show': 'Show statistics',
    'stats.hide': 'Hide statistics',
    'stats.localUplink': 'Local · Uplink',
    'stats.remoteDownlink': 'Remote · Downlink',
    'stats.video': 'Video',
    'stats.frameRate': 'Frame rate',
    'stats.videoBitrate': 'Video bitrate',
    'stats.audioBitrate': 'Audio bitrate',
    'stats.rtt': 'RTT',
    'stats.uplinkLoss': 'Uplink loss',
    'stats.downlinkLoss': 'Downlink loss',
    'stats.sent': 'Sent',
    'stats.received': 'Received',
    'stats.waitingLocal': 'Not publishing yet',
    'stats.waitingRemote': 'No remote user',

    // ---- Common UI ----
    'common.enterRoom': 'Enter Room',
    'common.exitRoom': 'Exit Room',
    'common.enterTheRoom': 'Enter the room',
    'common.startLocalAudio': 'Start Local Audio',
    'common.stopLocalAudio': 'Stop Local Audio',
    'common.startLocalVideo': 'Start Local Video',
    'common.stopLocalVideo': 'Stop Local Video',
    'common.openMicrophone': 'Open Microphone',
    'common.closeMicrophone': 'Close Microphone',
    'common.sdkDocGuide': 'SDK Documentation',

    // ---- Utils ----
    'utils.browserNotSupported': 'Your browser does not supported TRTC!',
    'utils.enterCorrectParams': 'Please enter the correct SDKAppId, SDKSecretKey, userId and room ID',
    'utils.enterCorrectParamsNoKey': 'Please enter the correct userId and room ID',
    'utils.userSigFetchFailed': 'Failed to get userSig from the test server. Please try again or use your own SDKAppId.',
    'utils.kickedOutTestTimeout': 'You have been removed from the room: the built-in test SDKAppId limits each call to 6 minutes. Use your own SDKAppId for longer calls.',
    'utils.kickedOutKick': 'You have been removed from the room because the same UserId joined from another client.',
    'utils.kickedOutBanned': 'You have been removed from the room by the administrator.',
    'utils.kickedOutRoomDisband': 'The room has been dismissed.',

    // ---- Quick Start ----
    'quickStart.title': 'Basic Audio & Video Call',
    'quickStart.manageLocalStream': 'Manage Local Stream',
    'quickStart.startMicrophone': 'Start Microphone',
    'quickStart.stopMicrophone': 'Stop Microphone',
    'quickStart.startCamera': 'Start Camera',
    'quickStart.stopCamera': 'Stop Camera',
    'quickStart.startScreenShare': 'Start Screen Share',
    'quickStart.stopScreenShare': 'Stop Screen Share',
    'quickStart.inviteOthers': 'Invite Others',
    'quickStart.inviteNote': 'Copy the link to invite another user to join the same room.',
    'quickStart.localStream': 'Local Stream',
    'quickStart.remoteStream': 'Remote Stream',
    'quickStart.localScreen': 'Local Screen',
    'quickStart.remoteScreen': 'Remote Screen',
    'quickStart.notPublished': 'Not published',
    'quickStart.noScreenSharing': 'No screen sharing',
    'quickStart.noRemoteUser': 'No remote user',
    'quickStart.inRoom': 'In room',
    'quickStart.enteredRoom': 'Entered room successfully',
    'quickStart.enterRoomFailed': 'Enter room failed',
    'quickStart.remoteUserJoined': 'Remote user joined',
    'quickStart.microphoneUpdated': 'Microphone updated',
    'quickStart.cameraUpdated': 'Camera updated',
    'quickStart.updateMicFailed': 'Update microphone failed',
    'quickStart.updateCamFailed': 'Update camera failed',
    'quickStart.microphoneStarted': 'Microphone started',
    'quickStart.microphoneStopped': 'Microphone stopped',
    'quickStart.cameraStarted': 'Camera started',
    'quickStart.cameraStopped': 'Camera stopped',
    'quickStart.toggleMicFailed': 'Toggle microphone failed',
    'quickStart.toggleCamFailed': 'Toggle camera failed',
    'quickStart.screenSharingStarted': 'Screen sharing started',
    'quickStart.screenSharingStopped': 'Screen sharing stopped',
    'quickStart.screenShareFailed': 'Screen share failed',
    'quickStart.exitedRoom': 'Exited room',
    'quickStart.exitRoomFailed': 'Exit room failed',
    'quickStart.noLocalStream': 'No local stream',
    'quickStart.audioStoppedVideoOn': 'Audio stopped, Video on',
    'quickStart.audioOnVideoStopped': 'Audio on, Video stopped',
    'quickStart.audioVideoPublished': 'Audio & Video published',
    'quickStart.userJoined': 'User ${userId} joined',

    // ---- Screen Sharing ----
    'screenSharing.title': 'Start Screen Sharing',
    'screenSharing.startScreenSharing': 'Start screen sharing',
    'screenSharing.iframeNote': 'You are running demo inside iframe. Therefore, capture HTMLElement is not supported.',
    'screenSharing.useSystemAudio': 'Use System Audio',
    'screenSharing.screenProfile': 'Screen Profile:',
    'screenSharing.captureElement': 'Capture HTMLElement:',
    'screenSharing.displaySurface': 'Display Surface:',
    'screenSharing.localScreen': 'Local Screen',
    'screenSharing.remoteScreen': 'Remote Screen',

    // ---- Live Streaming ----
    'liveStreaming.title': 'Interactive Live Streaming',
    'liveStreaming.enterAsAnchor': 'Enter the room as anchor',
    'liveStreaming.enterAsAudience': 'Enter the room as audience',
    'liveStreaming.copyLinkToJoin': 'Copy link to join as audience',
    'liveStreaming.switchRoles': 'Switch roles',
    'liveStreaming.audience': 'Audience',
    'liveStreaming.anchor': 'Anchor',

    // ---- Media Device ----
    'mediaDevice.title': 'Turn On/Off Camera/Mic',
    'mediaDevice.differentOptions': 'Turn On/Off Camera/Mic',
    'mediaDevice.options': 'Ways to turn off devices:',
    'mediaDevice.optionDescMute': 'Software off: keeps capturing, but outputs silent audio and black frames.',
    'mediaDevice.optionDescPublish': 'Software off: stops publishing while capture continues.',
    'mediaDevice.optionDescStop': 'Hardware off: stops capturing.',
    'mediaDevice.useMute': 'Use the mute parameter (recommended)',
    'mediaDevice.usePublish': 'Use the publish parameter',
    'mediaDevice.useStop': 'Use stopLocalVideo() & stopLocalAudio()',
    'mediaDevice.openMicrophone': 'Open Microphone',
    'mediaDevice.closeMicrophone': 'Close Microphone',
    'mediaDevice.openCamera': 'Open Camera',
    'mediaDevice.closeCamera': 'Close Camera',
    'mediaDevice.muteMicrophone': 'Mute Microphone',
    'mediaDevice.publishMicrophone': 'Publish Microphone',
    'mediaDevice.unmuteMicrophone': 'Unmute Microphone',
    'mediaDevice.unpublishMicrophone': 'Unpublish Microphone',
    'mediaDevice.muteCamera': 'Mute Camera',
    'mediaDevice.publishCamera': 'Publish Camera',
    'mediaDevice.unmuteCamera': 'Unmute Camera',
    'mediaDevice.unpublishCamera': 'Unpublish Camera',
    'mediaDevice.switchDevices': 'Switch the microphone, camera and speaker',
    'mediaDevice.microphones': 'Microphones:',
    'mediaDevice.cameras': 'Cameras:',
    'mediaDevice.speakers': 'Speakers:',
    'mediaDevice.updateMicrophone': 'Switch Microphone',
    'mediaDevice.updateCamera': 'Switch Camera',
    'mediaDevice.updateSpeaker': 'Update Speaker',

    // ---- Audio Volume ----
    'audioVolume.title': 'Detect & Adjust Audio Volume',
    'audioVolume.detectAudioVolume': 'Detect audio volume',
    'audioVolume.detectAfterMute': 'Detect speaking after mute',
    'audioVolume.localVolume': 'Local volume:',
    'audioVolume.remoteVolume': 'Remote volume:',
    'audioVolume.detectInterval': 'Detect interval:',
    'audioVolume.startDetection': 'Start Detection',
    'audioVolume.stopDetection': 'Stop Detection',
    'audioVolume.volumeOnPreview': 'Volume is shown by the green fill inside the microphone icon in the video preview.',
    'audioVolume.cameraUnavailable': 'Camera unavailable',
    'audioVolume.adjustAudioVolume': 'Adjust audio volume',
    'audioVolume.muteMicrophone': 'Mute Microphone',
    'audioVolume.unmuteMicrophone': 'Unmute Microphone',
    'audioVolume.speakingAfterMutingDetected': 'Speaking after muting microphone is detected!',

    // ---- Set Encoding Profile ----
    'encodingProfile.title': 'Set Audio & Video Encoding Profile',
    'encodingProfile.chooseProfile': 'Choose encoding profile',
    'encodingProfile.audioNote': 'Note: SDK does not support dynamic adjustment of audio profile during the call.',
    'encodingProfile.videoProfile': 'Video profile:',
    'encodingProfile.audioProfile': 'Audio profile:',
    'encodingProfile.update': 'Update',

    // ---- Enable Audio Mixer ----
    'audioMixer.title': 'Enable Audio Mixer',
    'audioMixer.addBgm': 'Add background music during a call',
    'audioMixer.loop': 'Loop',
    'audioMixer.volume': 'Volume:',
    'audioMixer.playFromSecond': 'Play audio from given second',
    'audioMixer.play': 'Play',
    'audioMixer.startMixer': 'Start Audio Mixer',
    'audioMixer.stopMixer': 'Stop Audio Mixer',
    'audioMixer.customMessageSent': 'Custom message sent!',
    'audioMixer.seiMessageSent': 'SEI message sent!',

    // ---- Audio Player BGM ----
    'audioPlayerBgm.title': 'Play Background Music',
    'audioPlayerBgm.description': 'Play background music using AudioPlayer plugin',
    'audioPlayerBgm.createPlayer': 'Create Audio Player',
    'audioPlayerBgm.toggleMic': 'Toggle Microphone',
    'audioPlayerBgm.micOn': 'Mic On',
    'audioPlayerBgm.micOff': 'Mic Off',
    'audioPlayerBgm.playerCards': 'Audio Players',
    'audioPlayerBgm.emptyState': 'No audio players created yet. Click "Create Audio Player" to add one.',
    'audioPlayerBgm.audioSource': 'Audio Source',
    'audioPlayerBgm.localFile': 'Local File (.mp3, .aac, .flac)',
    'audioPlayerBgm.selectFile': 'Select Audio File',
    'audioPlayerBgm.publish': 'Publish (mix to stream)',
    'audioPlayerBgm.loop': 'Loop',
    'audioPlayerBgm.volume': 'Volume',
    'audioPlayerBgm.playbackRate': 'Rate',
    'audioPlayerBgm.start': 'Start',
    'audioPlayerBgm.pause': 'Pause',
    'audioPlayerBgm.resume': 'Resume',
    'audioPlayerBgm.stop': 'Stop',
    'audioPlayerBgm.delete': 'Delete',
    'audioPlayerBgm.state': 'State',
    'audioPlayerBgm.currentTime': 'Time',
    'audioPlayerBgm.duration': 'Duration',
    'audioPlayerBgm.create': 'Create',
    'audioPlayerBgm.cancel': 'Cancel',
    'audioPlayerBgm.createUrlPlayer': 'Create URL Player',
    'audioPlayerBgm.selectFileFirst': 'Please select an audio file first',
    'audioPlayerBgm.playerCreated': 'Player "${id}" created',
    'audioPlayerBgm.playerDeleted': 'Player "${id}" deleted',
    'audioPlayerBgm.publishTip': 'Tip: Enter room first and allow microphone access for publish to work',

    // ---- Audio Player PCM ----
    'audioPlayerPcm.title': 'Play PCM Audio',
    'audioPlayerPcm.description': 'Play PCM audio using AudioPlayer plugin',
    'audioPlayerPcm.createPlayer': 'Create PCM Player',
    'audioPlayerPcm.micOn': 'Mic On',
    'audioPlayerPcm.micOff': 'Mic Off',
    'audioPlayerPcm.emptyState': 'No PCM players created yet. Click "Create PCM Player" to add one.',
    'audioPlayerPcm.dataSource': 'Data Source',
    'audioPlayerPcm.presetRemote': 'Preset: Remote PCM Data (16kHz)',
    'audioPlayerPcm.presetSineWave': 'Preset: 440Hz Sine Wave (48kHz)',
    'audioPlayerPcm.localFile': 'Local PCM File (.pcm, .raw)',
    'audioPlayerPcm.selectFile': 'Select PCM File',
    'audioPlayerPcm.sampleRateLabel': 'Sample Rate (Hz)',
    'audioPlayerPcm.channelsLabel': 'Channels',
    'audioPlayerPcm.publish': 'Publish (mix to stream)',
    'audioPlayerPcm.realtimeMode': 'Realtime Mode',
    'audioPlayerPcm.start': 'Start',
    'audioPlayerPcm.pause': 'Pause',
    'audioPlayerPcm.resume': 'Resume',
    'audioPlayerPcm.stop': 'Stop',
    'audioPlayerPcm.inputData': 'Input Data',
    'audioPlayerPcm.clearInput': 'Clear Input',
    'audioPlayerPcm.delete': 'Delete',
    'audioPlayerPcm.state': 'State',
    'audioPlayerPcm.currentTime': 'Time',
    'audioPlayerPcm.duration': 'Duration',
    'audioPlayerPcm.create': 'Create',
    'audioPlayerPcm.cancel': 'Cancel',
    'audioPlayerPcm.createPcmPlayer': 'Create PCM Player',
    'audioPlayerPcm.selectFileFirst': 'Please select a PCM file first',
    'audioPlayerPcm.publishTip': 'Tip: Enter room first and allow microphone access for publish to work',

    // ---- Enable Watermark ----
    'watermark.title': 'Enable Video Watermark',
    'watermark.startWatermarkPlugin': 'Start watermark plugin',
    'watermark.size': 'Size:',
    'watermark.watermarkUrl': 'Watermark URL:',
    'watermark.startWatermark': 'Start Watermark',
    'watermark.stopWatermark': 'Stop Watermark',
    'watermark.inviteNote': 'Copy the link to send invitation. Each link can only invite one person, and the link will be updated after being copied.',

    // ---- Data Messages ----
    'dataMessages.title': 'Send & Receive Custom Messages',
    'dataMessages.enterAndActivate': 'Enter the room and activate remote stream',
    'dataMessages.sendCustomMessage': 'Send custom message',
    'dataMessages.send': 'Send',
    'dataMessages.startVideoAndSei': 'Start video and send SEI message',
    'dataMessages.sendSeiMessage': 'Send SEI Message',
    'dataMessages.seiInputPlaceholder': 'Enter SEI content',
    'dataMessages.inviteNote': 'Copy the link to send invitation. Each link can only invite one person, and the link will be updated after being copied.',

    // ---- Check Environment and Device ----
    'deviceCheck.title': 'Check Environment and Device',
    'deviceCheck.detectItems': 'Detection items',
    'deviceCheck.detectNetwork': 'Detect network quality as well',
    'deviceCheck.networkNote': 'Network detection uses the RoomId above and consumes a small amount of audio/video duration.',
    'deviceCheck.startDetect': 'Start Detection',
    'deviceCheck.result': 'Detection result',
    'deviceCheck.camera': 'Camera',
    'deviceCheck.microphone': 'Microphone',
    'deviceCheck.speaker': 'Speaker',
    'deviceCheck.network': 'Network',
    'deviceCheck.passed': 'Passed',
    'deviceCheck.failed': 'Failed',

    // ---- Detect Network Quality ----
    'networkQuality.title': 'Detect Network Quality',
    'networkQuality.detectNetwork': 'Detect network quality',
    'networkQuality.note': 'The test runs for about 15 seconds and consumes a small amount of audio/video duration.',
    'networkQuality.startDetect': 'Start Detection',
    'networkQuality.detecting': 'Detecting... ${seconds}s left',
    'networkQuality.result': 'Detection result',
    'networkQuality.uplink': 'Uplink',
    'networkQuality.downlink': 'Downlink',
    'networkQuality.loss': 'Loss',
    'networkQuality.goodNetwork': 'Network is fine, no action needed.',
    'networkQuality.poorNetworkAdvice': 'Network quality is poor. Check your network or switch to another one. You can also lower the video bitrate or subscribe to the small stream.',

    // ---- Basic Beauty ----
    'basicBeauty.title': 'Basic Beauty',
    'basicBeauty.adjustBeauty': 'Adjust beauty effect',
    'basicBeauty.note': 'Start the camera first. No extra package is required.',
    'basicBeauty.beauty': 'Beauty:',
    'basicBeauty.brightness': 'Brightness:',
    'basicBeauty.ruddy': 'Ruddy:',
    'basicBeauty.startBeauty': 'Start Beauty',
    'basicBeauty.stopBeauty': 'Stop Beauty',

    // ---- Virtual Background ----
    'virtualBackground.title': 'Enable Virtual Background',
    'virtualBackground.enablePlugin': 'Enable virtual background',
    'virtualBackground.note': 'Start the camera first. The flagship plan is required.',
    'virtualBackground.backgroundType': 'Background type:',
    'virtualBackground.blur': 'Blur',
    'virtualBackground.image': 'Image',
    'virtualBackground.faceCentering': 'Keep face centered',
    'virtualBackground.blurLevel': 'Blur level:',
    'virtualBackground.imageUrl': 'Image URL:',
    'virtualBackground.imageUrlRequired': 'Please enter an image URL',
    'virtualBackground.aborted': 'Virtual background stopped unexpectedly.',
    'virtualBackground.start': 'Start Virtual Background',
    'virtualBackground.stop': 'Stop Virtual Background',

    // ---- AI Denoiser ----
    'aiDenoiser.title': 'Enable AI Denoiser',
    'aiDenoiser.enableDenoiser': 'Enable AI denoiser',
    'aiDenoiser.note': 'The microphone must be on. The premium plan is required.',
    'aiDenoiser.mode': 'Mode:',
    'aiDenoiser.normalMode': 'Normal',
    'aiDenoiser.farFieldMode': 'Far-field reduction',
    'aiDenoiser.startDenoiser': 'Start AI Denoiser',
    'aiDenoiser.stopDenoiser': 'Stop AI Denoiser',

    // ---- Voice Changer ----
    'voiceChanger.title': 'Enable Voice Changer',
    'voiceChanger.enableVoiceChanger': 'Enable voice changer',
    'voiceChanger.note': 'The microphone must be on. The flagship plan is required.',
    'voiceChanger.voiceType': 'Voice type:',
    'voiceChanger.type1': 'Naughty kid',
    'voiceChanger.type2': 'Loli',
    'voiceChanger.type3': 'Uncle',
    'voiceChanger.type4': 'Heavy metal',
    'voiceChanger.type5': 'Cold',
    'voiceChanger.type6': 'Foreign accent',
    'voiceChanger.type7': 'Trapped beast',
    'voiceChanger.type8': 'Otaku',
    'voiceChanger.type9': 'Strong current',
    'voiceChanger.type10': 'Heavy machinery',
    'voiceChanger.type11': 'Ethereal',
    'voiceChanger.startVoiceChanger': 'Start Voice Changer',
    'voiceChanger.stopVoiceChanger': 'Stop Voice Changer',

    // ---- Face Detection ----
    'faceDetection.title': 'Enable Face Detection',
    'faceDetection.detectFace': 'Detect face',
    'faceDetection.note': 'Start the camera first. SDK 5.15.0 or later is required.',
    'faceDetection.notDetecting': 'Detection is not started',
    'faceDetection.faceDetected': 'Face detected',
    'faceDetection.faceNotDetected': 'No face detected',
    'faceDetection.detectionInterval': 'Detection interval:',
    'faceDetection.minConfidence': 'Min confidence:',
    'faceDetection.missingTimeout': 'Missing timeout:',
    'faceDetection.startFaceDetection': 'Start Face Detection',
    'faceDetection.stopFaceDetection': 'Stop Face Detection',

    // ---- Enable Cloud Mixing and CDN Streaming ----
    'cdnStreaming.title': 'Enable Cloud Mixing and CDN Streaming',
    'cdnStreaming.publishToCdn': 'Publish streams to CDN',
    // 末尾的不换行空格是它与下面链接之间的空格（英文句子要断在这里，中文版是「需先在腾讯云控制台…」，不加）
    'cdnStreaming.relayTipConfig': 'CDN relay must be enabled for the app in the\u00A0',
    'cdnStreaming.relayTipConsole': 'TRTC console',
    'cdnStreaming.relayTipConsoleHref': 'https://console.trtc.io/app',
    'cdnStreaming.relayTipRest': '. If the app uses Global auto relay, streams are relayed by the console.',
    'cdnStreaming.publishMode': 'Publish mode:',
    'cdnStreaming.modeMain': 'Main stream (camera) to CDN',
    'cdnStreaming.modeSub': 'Sub stream (screen) to CDN',
    'cdnStreaming.modeMixCdn': 'Mixed stream to CDN',
    'cdnStreaming.modeMixRoom': 'Mixed stream back to room',
    'cdnStreaming.streamId': 'StreamId:',
    'cdnStreaming.streamIdPlaceholder': 'Auto generated',
    'cdnStreaming.robotRoomId': 'Robot roomId:',
    'cdnStreaming.robotUserId': 'Robot userId:',
    'cdnStreaming.robotRequired': 'Please enter the robot roomId and userId',
    'cdnStreaming.startScreenShare': 'Start Screen Share',
    'cdnStreaming.stopScreenShare': 'Stop Screen Share',
    'cdnStreaming.start': 'Start CDN Streaming',
    'cdnStreaming.stop': 'Stop CDN Streaming',
    'cdnStreaming.stopNotSupportedInAutoMode': 'This app uses "Global auto relay": streams are relayed by the TRTC console and cannot be stopped here. Turn that switch off (or switch to "Designated stream relay") to control the relay from this page.',
    'cdnStreaming.notPublishing': 'Not publishing to CDN',
    'cdnStreaming.publishing': 'Publishing to CDN: ${mode}',
    'cdnStreaming.publishingAutoRelay': 'Relaying automatically (Global auto relay — cannot be stopped from here)',
    'cdnStreaming.playUrl': 'Play URL:',
    'cdnStreaming.playUrlPlaceholder': 'Auto generated, or paste a full URL',
    'cdnStreaming.playback': 'Play the CDN output',
    // 末尾的不换行空格是它与下面链接之间的空格（英文句子要断在这里，中文版是「播放域名获取：」，不加）
    'cdnStreaming.playDomainHint': 'How to get a playback domain:\u00A0',
    'cdnStreaming.playDomainDoc': 'Adding Your Own Domain',
    'cdnStreaming.playDomainDocHref': 'https://intl.cloud.tencent.com/document/product/267/35970?lang=en',
    'cdnStreaming.playDomainLooksLikePush': 'This looks like a push domain (livepush). Playback needs a playback domain, which you add under "Domain Management" in the CSS console.',
    'cdnStreaming.playDomain': 'Play domain:',
    'cdnStreaming.playProtocol': 'Protocol:',
    'cdnStreaming.protocolHls': 'HLS (m3u8)',
    'cdnStreaming.protocolFlv': 'FLV (flv)',
    'cdnStreaming.protocolWebrtc': 'LEB (webrtc://)',
    'cdnStreaming.play': 'Play',
    'cdnStreaming.stopPlay': 'Stop Playing',
    'cdnStreaming.mute': 'Mute',
    'cdnStreaming.unmute': 'Unmute',
    'cdnStreaming.playerIdle': 'Not playing',
    'cdnStreaming.playing': 'Playing the relayed stream',
    'cdnStreaming.playDomainRequired': 'Enter the play domain first',
    'cdnStreaming.playerError': 'Playback error: ${message}',
    'cdnStreaming.playerLibFailed': 'Failed to load the player library. Check your network and try again.',
    'cdnStreaming.playAutoplayBlocked': 'Autoplay was blocked. Click the player to start.',

    // ---- Enable Cross-Room Link ----
    'crossRoom.title': 'Enable Cross-Room Link',
    'crossRoom.linkRooms': 'Link another room',
    'crossRoom.note': 'Room-level and user-level links cannot be used together. Leave userId empty to link all anchors of the target room.',
    'crossRoom.targetRoomId': 'Target roomId:',
    'crossRoom.targetUserId': 'Target userId:',
    'crossRoom.targetUserIdPlaceholder': 'Empty = room-level',
    'crossRoom.roomIdRequired': 'Please enter the target roomId',
    'crossRoom.start': 'Start Cross-Room Link',
    'crossRoom.stop': 'Stop Cross-Room Link',
    'crossRoom.linked': 'Linked: ${target}',
    'crossRoom.notLinked': 'Not linked',
    'crossRoom.muteTitle': 'Mute the linked anchor',
    'crossRoom.muteNote': 'Applies to everyone in this room. Muted streams can no longer be received or subscribed.',
    'crossRoom.muteAudio': 'Mute audio',
    'crossRoom.muteVideo': 'Mute main video',
    'crossRoom.muteSubStream': 'Mute sub video',
    'crossRoom.applyMute': 'Apply',
    'crossRoom.openAnotherRoom': 'Open Another Room',
    'crossRoom.anotherRoomOpened': 'Opened room ${roomId} in a new tab. Enter that room and start the link there.',
    'crossRoom.targetPrefilled': 'Target roomId prefilled with ${target}. Enter the room and start the link.',

    // ---- Enable Realtime Transcriber ----
    'realtimeTranscriber.title': 'Enable Realtime Transcriber',
    'realtimeTranscriber.startTranscribing': 'Start transcription',
    'realtimeTranscriber.note': 'SDK 5.15.0 or later is required. The microphone is turned on after entering the room — speak to see the transcript.',
    'realtimeTranscriber.sourceLanguage': 'Source language:',
    'realtimeTranscriber.translationLanguages': 'Translate to:',
    'realtimeTranscriber.userIds': 'Users to transcribe:',
    'realtimeTranscriber.userIdsPlaceholder': 'all',
    'realtimeTranscriber.start': 'Start Transcription',
    'realtimeTranscriber.stop': 'Stop Transcription',
    'realtimeTranscriber.idle': 'Transcription is not started',
    'realtimeTranscriber.running': 'Transcribing...',
    'realtimeTranscriber.stopped': 'Transcription stopped',
    'realtimeTranscriber.transcript': 'Transcript',
    'realtimeTranscriber.empty': 'No transcript yet. Start the transcription and speak.',
    'realtimeTranscriber.resourceLimited': 'The ASR/translation service is temporarily limited. Try again later or contact us to raise the concurrency limit.',

    // ---- Custom Capture ----
    'customCapture.title': 'Custom Capture',
    'customCapture.enterNote': 'This demo pushes a local video file instead of the camera. No camera or microphone is used.',
    'customCapture.pickFile': 'Pick a local video file',
    'customCapture.pickFileNote': 'The file plays locally and is captured by the browser; it is never uploaded.',
    'customCapture.videoFile': 'Video file:',
    'customCapture.noFile': 'No file selected',
    'customCapture.fileInfo': '${name} · ${resolution} · ${duration} · ${audio}',
    'customCapture.withAudio': 'with audio',
    'customCapture.withoutAudio': 'no audio',
    'customCapture.localPlaceholder': 'Not publishing',
    'customCapture.publish': 'Publish the captured stream',
    'customCapture.startPublish': 'Start Publish',
    'customCapture.stopPublish': 'Stop Publish',
    'customCapture.publishStarted': 'Publishing the captured video and audio',
    'customCapture.publishStartedVideoOnly': 'Publishing the captured video (the file has no audio track)',
    'customCapture.autoplayMuted': 'The browser blocked autoplay with sound, so the file is playing muted.',
    'customCapture.unsupported': 'This browser cannot capture a stream from a video element. Use Chrome or Edge.',

    // ---- Network Quality Levels ----
    'quality.unknown': 'Unknown',
    'quality.excellent': 'Excellent',
    'quality.good': 'Good',
    'quality.fair': 'Fair',
    'quality.poor': 'Poor',
    'quality.bad': 'Very poor',
    'quality.disconnected': 'Disconnected',

    // ---- Message Float ----
    'messageLog.title': 'Received messages',
    'messageLog.total': 'Total ${count} · ${rate}/s',
    'messageLog.rows': 'Showing ${count} / ${rows} rows',
    'messageLog.loadEarlier': 'Load ${count} earlier rows',
    'messageLog.dropped': '${count} older rows dropped',
    'messageLog.overflow': '${count} more messages not recorded',
    'messageLog.paused': 'Paused · ${count} new',
    'messageLog.newMessages': '${count} new messages',
    'messageLog.pause': 'Pause view',
    'messageLog.resume': 'Resume',
    'messageLog.expand': 'Expand',
    'messageLog.collapse': 'Collapse',
    'messageLog.repeat': '×${count}',
    'messageLog.clear': 'Clear messages',
    'messageLog.hide': 'Collapse',
    'messageLog.show': 'Expand',
    'messageLog.toggle': 'Show/Hide messages',
    'messageLog.showRaw': 'Show raw payload',
    'messageLog.showDecoded': 'Show decoded text',
    'messageLog.empty': 'No messages',
    'messageLog.filter.all': 'All',
    'messageLog.filter.sei': 'SEI',
    'messageLog.filter.custom': 'Custom',
    'messageLog.kind.sei': 'SEI',
    'messageLog.kind.custom': 'Custom message',
  },

  zh: {
    // ---- Header Nav ----
    'nav.basicFeatures': '基础功能',
    'nav.quickStart': '基础音视频通话',
    'nav.screenSharing': '开启屏幕分享',
    'nav.liveStreaming': '实现互动直播连麦',
    'nav.mediaDevice': '开启/关闭麦克风、摄像头',
    'nav.audioVolume': '检测音量大小和调节音量',
    'nav.setEncodingProfile': '设置音视频编码参数',
    'nav.advanceFeatures': '高级功能',
    'nav.enableAudioMixer': '开启音频混音',
    'nav.audioPlayerBgm': '播放背景音乐',
    'nav.audioPlayerPcm': '播放 PCM 音频',
    'nav.enableWatermark': '开启视频水印',
    'nav.dataMessages': '收发自定义消息',
    'nav.deviceCheck': '通话前环境与设备检测',
    'nav.networkQuality': '检测网络质量',
    'nav.basicBeauty': '开启基础美颜',
    'nav.virtualBackground': '开启虚拟背景',
    'nav.aiDenoiser': '开启 AI 降噪',
    'nav.voiceChanger': '开启美声效果',
    'nav.faceDetection': '开启人脸检测',
    'nav.enableCdnStreaming': '开启云端混流和转推 CDN',
    'nav.enableCrossRoom': '开启跨房连麦',
    'nav.enableRealtimeTranscriber': '开启实时语音转录',
    'nav.customCapture': '自定义采集',
    'nav.langSwitch': 'En/中',
    'nav.menu': '菜单',
    'nav.switchLang': '切换为英文',

    // ---- Params Form ----
    'params.configuration': '配置',
    'params.getFrom': '从',
    'params.trtcConsole': 'TRTC 控制台获取 SDKAppId 和 SDKSecretKey',
    'params.trtcConsoleHref': 'https://console.cloud.tencent.com/trtc/app',
    'params.warning': '注意：此 Demo 仅用于演示。正式上线前，请将 SDKSecretKey 和 UserSig 计算代码迁移到您自己的后端服务器，以避免密钥泄露导致的流量盗用。',
    'params.learnMore': '了解更多',
    'params.learnMoreHref': 'https://cloud.tencent.com/document/product/647/17275#UserSig',
    'params.sdkAppId': 'SDKAppId',
    'params.sdkSecretKey': 'SDKSecretKey',
    'params.userId': 'UserId',
    'params.roomId': 'RoomId',
    'params.showHide': '显示/隐藏',
    'params.strRoomId': 'StrRoomId',
    'params.roomIdPlaceholder': '数字房间号，范围 1 ~ 4294967294。',
    'params.strRoomIdPlaceholder': '字符串房间号，最长 64 位，可用字母、数字和常见符号。',
    'params.advanced': '额外进房配置',
    'params.advancedNote': 'scene 默认是 rtc。这些参数会传给 enterRoom，也会带进邀请链接；role 和 privateMapKey 留「未设置」或空白时不传。',
    'params.unset': '未设置',
    'params.useOwnAppId': '使用自己的 SDKAppId',
    'params.useTestAppId': '使用测试 SDKAppId',
    'params.testAppNote': '当前使用测试 SDKAppId：单次通话限时 6 分钟，超时后会被自动移出房间。',

    // ---- Invite Section ----
    'invite.defaultTitle': '邀请其他用户',
    'invite.defaultNote': '使用以下链接邀请其他用户加入房间。链接包含预签名的凭证（userSig），将在复制后更新。',
    'invite.copied': '已复制！',
    'invite.sendInvite': '复制链接发送邀请。每个链接只能邀请一人，链接将在复制后更新。',

    // ---- Video Views ----
    'video.localVideo': '本地视频',
    'video.localScreen': '本地屏幕',
    'video.remoteVideo': '远端视频',
    'video.cameraOff': '摄像头未开启',
    'video.screenNotShared': '屏幕未共享',
    'video.noRemoteCamera': '暂无远端视频',
    'video.noRemoteScreen': '暂无远端画面',

    // ---- Video Stats Overlay ----
    'stats.show': '查看统计数据',
    'stats.hide': '隐藏统计数据',
    'stats.localUplink': '本地 · 上行',
    'stats.remoteDownlink': '远端 · 下行',
    'stats.video': '视频',
    'stats.frameRate': '帧率',
    'stats.videoBitrate': '视频码率',
    'stats.audioBitrate': '音频码率',
    'stats.rtt': 'RTT',
    'stats.uplinkLoss': '上行丢包',
    'stats.downlinkLoss': '下行丢包',
    'stats.sent': '已发送',
    'stats.received': '已接收',
    'stats.waitingLocal': '尚未推流',
    'stats.waitingRemote': '无远端用户',

    // ---- Common UI ----
    'common.enterRoom': '进入房间',
    'common.exitRoom': '退出房间',
    'common.enterTheRoom': '进入房间',
    'common.startLocalAudio': '开启本地音频',
    'common.stopLocalAudio': '停止本地音频',
    'common.startLocalVideo': '开启本地视频',
    'common.stopLocalVideo': '停止本地视频',
    'common.openMicrophone': '开启麦克风',
    'common.closeMicrophone': '关闭麦克风',
    'common.sdkDocGuide': 'SDK 开发指引',

    // ---- Utils ----
    'utils.browserNotSupported': '您的浏览器不支持 TRTC！',
    'utils.enterCorrectParams': '请输入正确的 SDKAppId、SDKSecretKey、userId 和房间号',
    'utils.enterCorrectParamsNoKey': '请输入正确的 userId 和房间号',
    'utils.userSigFetchFailed': '获取 userSig 失败，请重试或改用自有 SDKAppId。',
    'utils.kickedOutTestTimeout': '你已被移出房间：内置测试 SDKAppId 单次通话限时 6 分钟，超时后会自动移出。如需继续体验，请使用自有 SDKAppId。',
    'utils.kickedOutKick': '你已被移出房间：相同的 UserId 在另一处加入了同一房间。',
    'utils.kickedOutBanned': '你已被管理员移出房间。',
    'utils.kickedOutRoomDisband': '房间已被解散。',

    // ---- Quick Start ----
    'quickStart.title': '基础音视频通话',
    'quickStart.manageLocalStream': '管理本地流',
    'quickStart.startMicrophone': '开启麦克风',
    'quickStart.stopMicrophone': '关闭麦克风',
    'quickStart.startCamera': '开启摄像头',
    'quickStart.stopCamera': '关闭摄像头',
    'quickStart.startScreenShare': '开启屏幕分享',
    'quickStart.stopScreenShare': '停止屏幕分享',
    'quickStart.inviteOthers': '邀请他人',
    'quickStart.inviteNote': '复制链接邀请其他用户加入同一房间。',
    'quickStart.localStream': '本地流',
    'quickStart.remoteStream': '远端流',
    'quickStart.localScreen': '本地屏幕',
    'quickStart.remoteScreen': '远端屏幕',
    'quickStart.notPublished': '未发布',
    'quickStart.noScreenSharing': '无屏幕分享',
    'quickStart.noRemoteUser': '无远端用户',
    'quickStart.inRoom': '已进房',
    'quickStart.enteredRoom': '进房成功',
    'quickStart.enterRoomFailed': '进房失败',
    'quickStart.remoteUserJoined': '远端用户加入',
    'quickStart.microphoneUpdated': '麦克风已更新',
    'quickStart.cameraUpdated': '摄像头已更新',
    'quickStart.updateMicFailed': '更新麦克风失败',
    'quickStart.updateCamFailed': '更新摄像头失败',
    'quickStart.microphoneStarted': '麦克风已开启',
    'quickStart.microphoneStopped': '麦克风已关闭',
    'quickStart.cameraStarted': '摄像头已开启',
    'quickStart.cameraStopped': '摄像头已关闭',
    'quickStart.toggleMicFailed': '切换麦克风失败',
    'quickStart.toggleCamFailed': '切换摄像头失败',
    'quickStart.screenSharingStarted': '屏幕分享已开启',
    'quickStart.screenSharingStopped': '屏幕分享已关闭',
    'quickStart.screenShareFailed': '屏幕分享失败',
    'quickStart.exitedRoom': '已退出房间',
    'quickStart.exitRoomFailed': '退出房间失败',
    'quickStart.noLocalStream': '无本地流',
    'quickStart.audioStoppedVideoOn': '音频已停，视频开启',
    'quickStart.audioOnVideoStopped': '音频开启，视频已停',
    'quickStart.audioVideoPublished': '音视频已发布',
    'quickStart.userJoined': '用户 ${userId} 加入',

    // ---- Screen Sharing ----
    'screenSharing.title': '开启屏幕分享',
    'screenSharing.startScreenSharing': '开始屏幕分享',
    'screenSharing.iframeNote': '您正在 iframe 中运行 Demo，因此不支持捕获 HTMLElement。',
    'screenSharing.useSystemAudio': '使用系统音频',
    'screenSharing.screenProfile': '屏幕参数：',
    'screenSharing.captureElement': '捕获 HTMLElement：',
    'screenSharing.displaySurface': '显示画面：',
    'screenSharing.localScreen': '本地屏幕',
    'screenSharing.remoteScreen': '远端屏幕',

    // ---- Live Streaming ----
    'liveStreaming.title': '实现互动直播连麦',
    'liveStreaming.enterAsAnchor': '以主播身份进入房间',
    'liveStreaming.enterAsAudience': '以观众身份进入房间',
    'liveStreaming.copyLinkToJoin': '复制链接以观众身份加入',
    'liveStreaming.switchRoles': '切换角色',
    'liveStreaming.audience': '观众',
    'liveStreaming.anchor': '主播',

    // ---- Media Device ----
    'mediaDevice.title': '开启/关闭麦克风、摄像头',
    'mediaDevice.differentOptions': '开启/关闭麦克风、摄像头',
    'mediaDevice.options': '关闭设备的方式：',
    'mediaDevice.optionDescMute': '软件关闭，通过采集输出静音黑屏帧实现',
    'mediaDevice.optionDescPublish': '软件关闭，通过停止推流实现，正常采集',
    'mediaDevice.optionDescStop': '硬件关闭',
    'mediaDevice.useMute': '使用 mute 参数（推荐）',
    'mediaDevice.usePublish': '使用 publish 参数',
    'mediaDevice.useStop': '使用 stopLocalVideo() & stopLocalAudio()',
    'mediaDevice.openMicrophone': '打开麦克风',
    'mediaDevice.closeMicrophone': '关闭麦克风',
    'mediaDevice.openCamera': '打开摄像头',
    'mediaDevice.closeCamera': '关闭摄像头',
    'mediaDevice.muteMicrophone': 'mute 麦克风',
    'mediaDevice.publishMicrophone': '发布麦克风',
    'mediaDevice.unmuteMicrophone': 'unmute 麦克风',
    'mediaDevice.unpublishMicrophone': '取消发布麦克风',
    'mediaDevice.muteCamera': 'mute 摄像头',
    'mediaDevice.publishCamera': '发布摄像头',
    'mediaDevice.unmuteCamera': 'unmute 摄像头',
    'mediaDevice.unpublishCamera': '取消发布摄像头',
    'mediaDevice.switchDevices': '切换麦克风、摄像头和扬声器',
    'mediaDevice.microphones': '麦克风：',
    'mediaDevice.cameras': '摄像头：',
    'mediaDevice.speakers': '扬声器：',
    'mediaDevice.updateMicrophone': '切换麦克风',
    'mediaDevice.updateCamera': '切换摄像头',
    'mediaDevice.updateSpeaker': '更新扬声器',

    // ---- Audio Volume ----
    'audioVolume.title': '检测音量大小和调节音量',
    'audioVolume.detectAudioVolume': '检测音量',
    'audioVolume.detectAfterMute': '静音后检测说话',
    'audioVolume.localVolume': '本地音量：',
    'audioVolume.remoteVolume': '远端音量：',
    'audioVolume.detectInterval': '检测间隔：',
    'audioVolume.startDetection': '开始检测',
    'audioVolume.stopDetection': '停止检测',
    'audioVolume.volumeOnPreview': '音量显示在视频预览框麦克风图标里。',
    'audioVolume.cameraUnavailable': '摄像头不可用',
    'audioVolume.adjustAudioVolume': '调节音量',
    'audioVolume.muteMicrophone': '静音麦克风',
    'audioVolume.unmuteMicrophone': '取消静音',
    'audioVolume.speakingAfterMutingDetected': '检测到静音后说话！',

    // ---- Set Encoding Profile ----
    'encodingProfile.title': '设置音视频编码参数',
    'encodingProfile.chooseProfile': '选择编码参数',
    'encodingProfile.audioNote': '注意：SDK 不支持在通话过程中动态调整音频参数。',
    'encodingProfile.videoProfile': '视频参数：',
    'encodingProfile.audioProfile': '音频参数：',
    'encodingProfile.update': '更新',

    // ---- Enable Audio Mixer ----
    'audioMixer.title': '开启音频混音',
    'audioMixer.addBgm': '通话中添加背景音乐',
    'audioMixer.loop': '循环',
    'audioMixer.volume': '音量：',
    'audioMixer.playFromSecond': '从指定秒数播放音频',
    'audioMixer.play': '播放',
    'audioMixer.startMixer': '开启混音',
    'audioMixer.stopMixer': '停止混音',
    'audioMixer.customMessageSent': '自定义消息已发送！',
    'audioMixer.seiMessageSent': 'SEI 消息已发送！',

    // ---- Audio Player BGM ----
    'audioPlayerBgm.title': '播放背景音乐',
    'audioPlayerBgm.description': '使用 AudioPlayer 插件播放背景音乐',
    'audioPlayerBgm.createPlayer': '创建音频播放器',
    'audioPlayerBgm.toggleMic': '切换麦克风',
    'audioPlayerBgm.micOn': '麦克风开',
    'audioPlayerBgm.micOff': '麦克风关',
    'audioPlayerBgm.playerCards': '音频播放器',
    'audioPlayerBgm.emptyState': '暂无音频播放器。点击"创建音频播放器"添加。',
    'audioPlayerBgm.audioSource': '音频源',
    'audioPlayerBgm.localFile': '本地文件 (.mp3, .aac, .flac)',
    'audioPlayerBgm.selectFile': '选择音频文件',
    'audioPlayerBgm.publish': '发布（让远端听到）',
    'audioPlayerBgm.loop': '循环',
    'audioPlayerBgm.volume': '音量',
    'audioPlayerBgm.playbackRate': '倍速',
    'audioPlayerBgm.start': '开始',
    'audioPlayerBgm.pause': '暂停',
    'audioPlayerBgm.resume': '恢复',
    'audioPlayerBgm.stop': '停止',
    'audioPlayerBgm.delete': '删除',
    'audioPlayerBgm.state': '状态',
    'audioPlayerBgm.currentTime': '时间',
    'audioPlayerBgm.duration': '时长',
    'audioPlayerBgm.create': '创建',
    'audioPlayerBgm.cancel': '取消',
    'audioPlayerBgm.createUrlPlayer': '创建 URL 播放器',
    'audioPlayerBgm.selectFileFirst': '请先选择音频文件',
    'audioPlayerBgm.playerCreated': '播放器 "${id}" 已创建',
    'audioPlayerBgm.playerDeleted': '播放器 "${id}" 已删除',
    'audioPlayerBgm.publishTip': '提示：进入房间并允许使用麦克风才能推送给远端',

    // ---- Audio Player PCM ----
    'audioPlayerPcm.title': '播放 PCM 音频',
    'audioPlayerPcm.description': '使用 AudioPlayer 插件播放 PCM 音频',
    'audioPlayerPcm.createPlayer': '创建 PCM 播放器',
    'audioPlayerPcm.micOn': '麦克风开',
    'audioPlayerPcm.micOff': '麦克风关',
    'audioPlayerPcm.emptyState': '暂无 PCM 播放器。点击"创建 PCM 播放器"添加。',
    'audioPlayerPcm.dataSource': '数据源',
    'audioPlayerPcm.presetRemote': '预设：远程 PCM 数据 (16kHz)',
    'audioPlayerPcm.presetSineWave': '预设：440Hz 正弦波 (48kHz)',
    'audioPlayerPcm.localFile': '本地 PCM 文件 (.pcm, .raw)',
    'audioPlayerPcm.selectFile': '选择 PCM 文件',
    'audioPlayerPcm.sampleRateLabel': '采样率 (Hz)',
    'audioPlayerPcm.channelsLabel': '声道数',
    'audioPlayerPcm.publish': '发布（让远端听到）',
    'audioPlayerPcm.realtimeMode': '实时模式',
    'audioPlayerPcm.start': '开始',
    'audioPlayerPcm.pause': '暂停',
    'audioPlayerPcm.resume': '恢复',
    'audioPlayerPcm.stop': '停止',
    'audioPlayerPcm.inputData': '输入数据',
    'audioPlayerPcm.clearInput': '清空输入',
    'audioPlayerPcm.delete': '删除',
    'audioPlayerPcm.state': '状态',
    'audioPlayerPcm.currentTime': '时间',
    'audioPlayerPcm.duration': '时长',
    'audioPlayerPcm.create': '创建',
    'audioPlayerPcm.cancel': '取消',
    'audioPlayerPcm.createPcmPlayer': '创建 PCM 播放器',
    'audioPlayerPcm.selectFileFirst': '请先选择 PCM 文件',
    'audioPlayerPcm.publishTip': '提示：进入房间并允许使用麦克风才能推送给远端',

    // ---- Enable Watermark ----
    'watermark.title': '开启视频水印',
    'watermark.startWatermarkPlugin': '启用水印插件',
    'watermark.size': '尺寸：',
    'watermark.watermarkUrl': '水印 URL：',
    'watermark.startWatermark': '开启水印',
    'watermark.stopWatermark': '关闭水印',
    'watermark.inviteNote': '复制链接发送邀请。每个链接只能邀请一人，链接将在复制后更新。',

    // ---- Data Messages ----
    'dataMessages.title': '收发自定义消息',
    'dataMessages.enterAndActivate': '进入房间并激活远端流',
    'dataMessages.sendCustomMessage': '发送自定义消息',
    'dataMessages.send': '发送',
    'dataMessages.startVideoAndSei': '开启视频并发送 SEI 消息',
    'dataMessages.sendSeiMessage': '发送 SEI 消息',
    'dataMessages.seiInputPlaceholder': '输入 SEI 内容',
    'dataMessages.inviteNote': '复制链接发送邀请。每个链接只能邀请一人，链接将在复制后更新。',

    // ---- 通话前环境与设备检测 ----
    'deviceCheck.title': '通话前环境与设备检测',
    'deviceCheck.detectItems': '检测项',
    'deviceCheck.detectNetwork': '同时检测网络质量',
    'deviceCheck.networkNote': '网络检测会使用上方填写的 RoomId，并产生少量音视频时长费用。',
    'deviceCheck.startDetect': '开始检测',
    'deviceCheck.result': '检测结果',
    'deviceCheck.camera': '摄像头',
    'deviceCheck.microphone': '麦克风',
    'deviceCheck.speaker': '扬声器',
    'deviceCheck.network': '网络',
    'deviceCheck.passed': '通过',
    'deviceCheck.failed': '未通过',

    // ---- 检测网络质量 ----
    'networkQuality.title': '检测网络质量',
    'networkQuality.detectNetwork': '检测网络质量',
    'networkQuality.note': '检测约持续 15 秒，会产生少量音视频时长费用。',
    'networkQuality.startDetect': '开始检测',
    'networkQuality.detecting': '检测中……剩余 ${seconds} 秒',
    'networkQuality.result': '检测结果',
    'networkQuality.uplink': '上行',
    'networkQuality.downlink': '下行',
    'networkQuality.loss': '丢包',
    'networkQuality.goodNetwork': '网络正常，无需处理。',
    'networkQuality.poorNetworkAdvice': '网络质量较差，建议检查网络或更换网络环境，也可以降低视频码率或订阅小流。',

    // ---- 开启基础美颜 ----
    'basicBeauty.title': '开启基础美颜',
    'basicBeauty.adjustBeauty': '调整美颜效果',
    'basicBeauty.note': '需先开启摄像头，无需额外套餐。',
    'basicBeauty.beauty': '美颜：',
    'basicBeauty.brightness': '明亮：',
    'basicBeauty.ruddy': '红润：',
    'basicBeauty.startBeauty': '开启美颜',
    'basicBeauty.stopBeauty': '关闭美颜',

    // ---- 开启虚拟背景 ----
    'virtualBackground.title': '开启虚拟背景',
    'virtualBackground.enablePlugin': '开启虚拟背景',
    'virtualBackground.note': '需先开启摄像头，且需旗舰版套餐。',
    'virtualBackground.backgroundType': '背景类型：',
    'virtualBackground.blur': '虚化',
    'virtualBackground.image': '图片',
    'virtualBackground.faceCentering': '人脸居中',
    'virtualBackground.blurLevel': '虚化强度：',
    'virtualBackground.imageUrl': '图片地址：',
    'virtualBackground.imageUrlRequired': '请先填写图片地址',
    'virtualBackground.aborted': '虚拟背景已中断。',
    'virtualBackground.start': '开启虚拟背景',
    'virtualBackground.stop': '关闭虚拟背景',

    // ---- 开启 AI 降噪 ----
    'aiDenoiser.title': '开启 AI 降噪',
    'aiDenoiser.enableDenoiser': '开启 AI 降噪',
    'aiDenoiser.note': '需先开启麦克风，且需尊享版套餐。',
    'aiDenoiser.mode': '模式：',
    'aiDenoiser.normalMode': '通用',
    'aiDenoiser.farFieldMode': '远场消除',
    'aiDenoiser.startDenoiser': '开启降噪',
    'aiDenoiser.stopDenoiser': '关闭降噪',

    // ---- 开启美声效果 ----
    'voiceChanger.title': '开启美声效果',
    'voiceChanger.enableVoiceChanger': '开启美声效果',
    'voiceChanger.note': '需先开启麦克风，且需旗舰版套餐。',
    'voiceChanger.voiceType': '音色：',
    'voiceChanger.type1': '熊孩子',
    'voiceChanger.type2': '萝莉',
    'voiceChanger.type3': '大叔',
    'voiceChanger.type4': '重金属',
    'voiceChanger.type5': '感冒',
    'voiceChanger.type6': '外语腔',
    'voiceChanger.type7': '困兽',
    'voiceChanger.type8': '肥宅',
    'voiceChanger.type9': '强电流',
    'voiceChanger.type10': '重机械',
    'voiceChanger.type11': '空灵',
    'voiceChanger.startVoiceChanger': '开启变声',
    'voiceChanger.stopVoiceChanger': '关闭变声',

    // ---- 开启人脸检测 ----
    'faceDetection.title': '开启人脸检测',
    'faceDetection.detectFace': '检测人脸',
    'faceDetection.note': '需先开启摄像头，且需 SDK 5.15.0 及以上版本。',
    'faceDetection.notDetecting': '未开启检测',
    'faceDetection.faceDetected': '检测到人脸',
    'faceDetection.faceNotDetected': '未检测到人脸',
    'faceDetection.detectionInterval': '检测间隔：',
    'faceDetection.minConfidence': '最小置信度：',
    'faceDetection.missingTimeout': '消失确认时间：',
    'faceDetection.startFaceDetection': '开启检测',
    'faceDetection.stopFaceDetection': '关闭检测',

    // ---- 开启云端混流和转推 CDN ----
    'cdnStreaming.title': '开启云端混流和转推 CDN',
    'cdnStreaming.publishToCdn': '转推流到 CDN',
    'cdnStreaming.relayTipConfig': '需先在',
    'cdnStreaming.relayTipConsole': '腾讯云控制台（实时音视频）',
    'cdnStreaming.relayTipConsoleHref': 'https://console.cloud.tencent.com/trtc/app',
    'cdnStreaming.relayTipRest': '为应用开启旁路推流。应用若配成「全局自动旁路」，流会由控制台自动转推。',
    'cdnStreaming.publishMode': '转推模式：',
    'cdnStreaming.modeMain': '摄像头主流转推 CDN',
    'cdnStreaming.modeSub': '屏幕分享辅流转推 CDN',
    'cdnStreaming.modeMixCdn': '混流转推 CDN',
    'cdnStreaming.modeMixRoom': '混流回推到房间',
    'cdnStreaming.streamId': 'StreamId：',
    'cdnStreaming.streamIdPlaceholder': '自动生成',
    'cdnStreaming.robotRoomId': '机器人房间号：',
    'cdnStreaming.robotUserId': '机器人 userId：',
    'cdnStreaming.robotRequired': '请填写机器人的房间号和 userId',
    'cdnStreaming.startScreenShare': '开启屏幕共享',
    'cdnStreaming.stopScreenShare': '停止屏幕共享',
    'cdnStreaming.start': '开始转推',
    'cdnStreaming.stop': '停止转推',
    'cdnStreaming.stopNotSupportedInAutoMode': '当前应用开了「全局自动旁路」：流由腾讯云控制台自动转推，这里停不掉。要改由本页控制，请在控制台关掉该开关或改成「指定流旁路」。',
    'cdnStreaming.notPublishing': '未开始转推',
    'cdnStreaming.publishing': '正在转推：${mode}',
    'cdnStreaming.publishingAutoRelay': '正在自动转推（全局自动旁路，这里停不掉）',
    'cdnStreaming.playUrl': '播放地址：',
    'cdnStreaming.playUrlPlaceholder': '自动生成，也可以直接粘贴完整地址',
    'cdnStreaming.playback': '播放转推结果',
    'cdnStreaming.playDomainHint': '播放域名获取：',
    'cdnStreaming.playDomainDoc': '添加自有域名',
    'cdnStreaming.playDomainDocHref': 'https://cloud.tencent.com/document/product/267/20381',
    'cdnStreaming.playDomainLooksLikePush': '这看起来是推流域名（livepush）。播放要用播放域名，需要在云直播控制台的「域名管理」中添加。',
    'cdnStreaming.playDomain': '播放域名：',
    'cdnStreaming.playProtocol': '播放协议：',
    'cdnStreaming.protocolHls': 'HLS（m3u8）',
    'cdnStreaming.protocolFlv': 'FLV（flv）',
    'cdnStreaming.protocolWebrtc': '快直播（webrtc://）',
    'cdnStreaming.play': '播放',
    'cdnStreaming.stopPlay': '停止播放',
    'cdnStreaming.mute': '静音',
    'cdnStreaming.unmute': '取消静音',
    'cdnStreaming.playerIdle': '未播放',
    'cdnStreaming.playing': '正在播放转推流',
    'cdnStreaming.playDomainRequired': '请先填写播放域名',
    'cdnStreaming.playerError': '播放出错：${message}',
    'cdnStreaming.playerLibFailed': '播放器依赖加载失败，请检查网络后重试。',
    'cdnStreaming.playAutoplayBlocked': '自动播放被浏览器拦截，点击播放器即可开始播放。',

    // ---- 开启跨房连麦 ----
    'crossRoom.title': '开启跨房连麦',
    'crossRoom.linkRooms': '连接其他房间',
    'crossRoom.note': '房间级与用户级连麦不能混用。userId 留空表示与目标房间的所有主播连麦。',
    'crossRoom.targetRoomId': '目标房间号：',
    'crossRoom.targetUserId': '目标主播 userId：',
    'crossRoom.targetUserIdPlaceholder': '留空表示房间级连麦',
    'crossRoom.roomIdRequired': '请填写目标房间号',
    'crossRoom.start': '开始跨房连麦',
    'crossRoom.stop': '停止跨房连麦',
    'crossRoom.linked': '正在连麦：${target}',
    'crossRoom.notLinked': '未连麦',
    'crossRoom.muteTitle': '屏蔽连麦主播',
    'crossRoom.muteNote': '对当前房间内所有用户生效。被屏蔽的流无法接收，也无法订阅。',
    'crossRoom.muteAudio': '屏蔽音频',
    'crossRoom.muteVideo': '屏蔽主路视频',
    'crossRoom.muteSubStream': '屏蔽辅路视频',
    'crossRoom.applyMute': '应用',
    'crossRoom.openAnotherRoom': '打开另一个房间',
    'crossRoom.anotherRoomOpened': '已在新标签页打开房间 ${roomId}，在新页面进房后点「开始跨房连麦」。',
    'crossRoom.targetPrefilled': '目标房间号已填为 ${target}，进房后点「开始跨房连麦」即可。',

    // ---- 开启实时语音转录 ----
    'realtimeTranscriber.title': '开启实时语音转录',
    'realtimeTranscriber.startTranscribing': '开启转录',
    'realtimeTranscriber.note': '需要 SDK 5.15.0 及以上版本。进房后已自动开启麦克风，说话即可看到转录结果。',
    'realtimeTranscriber.sourceLanguage': '源语言：',
    'realtimeTranscriber.translationLanguages': '翻译为：',
    'realtimeTranscriber.userIds': '转录用户：',
    'realtimeTranscriber.userIdsPlaceholder': 'all',
    'realtimeTranscriber.start': '开始转录',
    'realtimeTranscriber.stop': '停止转录',
    'realtimeTranscriber.idle': '未开启转录',
    'realtimeTranscriber.running': '正在转录……',
    'realtimeTranscriber.stopped': '转录已停止',
    'realtimeTranscriber.transcript': '转录结果',
    'realtimeTranscriber.empty': '暂无转录结果。开启转录后说话即可看到。',
    'realtimeTranscriber.resourceLimited': 'ASR／翻译服务当前资源受限，请稍后重试，或联系我们提升并发上限。',

    // ---- 自定义采集 ----
    'customCapture.title': '自定义采集',
    'customCapture.enterNote': '本 Demo 用本地视频文件代替摄像头推流，全程不采集摄像头和麦克风。',
    'customCapture.pickFile': '选择本地视频文件',
    'customCapture.pickFileNote': '视频只在本地播放并被浏览器采集，不会上传到服务器。',
    'customCapture.videoFile': '视频文件：',
    'customCapture.noFile': '未选择文件',
    'customCapture.fileInfo': '${name} · ${resolution} · ${duration} · ${audio}',
    'customCapture.withAudio': '含音轨',
    'customCapture.withoutAudio': '无音轨',
    'customCapture.localPlaceholder': '未推流',
    'customCapture.publish': '推流自定义采集的画面',
    'customCapture.startPublish': '开始推流',
    'customCapture.stopPublish': '停止推流',
    'customCapture.publishStarted': '已推送自定义采集的音视频',
    'customCapture.publishStartedVideoOnly': '已推送自定义采集的视频（该文件没有音轨）',
    'customCapture.autoplayMuted': '浏览器拦截了带声音的自动播放，已静音播放。',
    'customCapture.unsupported': '当前浏览器不支持从 video 标签采集视频流，请改用 Chrome 或 Edge。',

    // ---- 网络质量等级 ----
    'quality.unknown': '未知',
    'quality.excellent': '极佳',
    'quality.good': '较好',
    'quality.fair': '一般',
    'quality.poor': '差',
    'quality.bad': '极差',
    'quality.disconnected': '已断开',

    // ---- 消息浮窗 ----
    'messageLog.title': '收到的消息',
    'messageLog.total': '共 ${count} 条 · ${rate}/s',
    'messageLog.rows': '显示 ${count} 行 / 共 ${rows} 行',
    'messageLog.loadEarlier': '查看更早 ${count} 行',
    'messageLog.dropped': '更早 ${count} 行已丢弃',
    'messageLog.overflow': '另有 ${count} 条来不及记录',
    'messageLog.paused': '暂停中 · 新增 ${count} 条',
    'messageLog.newMessages': '${count} 条新消息',
    'messageLog.pause': '暂停画面',
    'messageLog.resume': '继续刷新',
    'messageLog.expand': '展开',
    'messageLog.collapse': '收起',
    'messageLog.repeat': '×${count}',
    'messageLog.clear': '清空消息',
    'messageLog.hide': '收起',
    'messageLog.show': '展开',
    'messageLog.toggle': '显示/隐藏消息',
    'messageLog.showRaw': '显示原始 payload',
    'messageLog.showDecoded': '显示解码内容',
    'messageLog.empty': '暂无消息',
    'messageLog.filter.all': '全部',
    'messageLog.filter.sei': 'SEI',
    'messageLog.filter.custom': '自定义',
    'messageLog.kind.sei': 'SEI',
    'messageLog.kind.custom': '自定义消息',
  },
};

// Current language: URL param > localStorage > default 'en'
const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = urlLang || localStorage.getItem(I18N_LANG_KEY) || 'en';
// Persist URL-specified language
if (urlLang && (urlLang === 'en' || urlLang === 'zh')) {
  localStorage.setItem(I18N_LANG_KEY, urlLang);
}

/**
 * Get translation for a key
 * @param {string} key - Translation key
 * @param {object} params - Optional template parameters, e.g. { userId: '123' }
 * @returns {string} Translated text
 */
function t(key, params) {
  let text = translations[currentLang]?.[key] || translations.en?.[key] || key;
  if (params) {
    Object.keys(params).forEach((k) => {
      text = text.replace(new RegExp(`\\$\\{${k}\\}`, 'g'), params[k]);
    });
  }
  return text;
}

/**
 * Get current language
 * @returns {string} Current language code ('en' or 'zh')
 */
function getLang() {
  return currentLang;
}

/**
 * Set language and persist to localStorage
 * @param {string} lang - Language code ('en' or 'zh')
 */
function setLang(lang) {
  if (lang !== 'en' && lang !== 'zh') return;
  currentLang = lang;
  localStorage.setItem(I18N_LANG_KEY, lang);
}

/**
 * Toggle language between en and zh
 * @returns {string} New language code
 */
function toggleLang() {
  const newLang = currentLang === 'en' ? 'zh' : 'en';
  setLang(newLang);
  return newLang;
}

/**
 * Apply i18n to all elements with data-i18n attribute
 * Elements with data-i18n="key" will have their textContent set
 * Elements with data-i18n-placeholder="key" will have their placeholder set
 * Elements with data-i18n-title="key" will have their title set
 */
function applyI18n() {
  // 各页 html 标签写死 lang="en"，切到中文也不同步，影响读屏和浏览器翻译提示
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  // Text content
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  // Placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  // Title attribute
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
  });
  // Href attribute
  document.querySelectorAll('[data-i18n-href]').forEach((el) => {
    const key = el.getAttribute('data-i18n-href');
    el.href = t(key);
  });
}

/**
 * Get the alternate language label for the switch button
 * @returns {string} Language label
 */
function getLangSwitchLabel() {
  return t('nav.langSwitch');
}

// defer 脚本按文档顺序串行执行，i18n.js 排首位：此刻组件（params-form / invite-section 等）
// 还没升级、内容没进 DOM，只能刷到 HTML 里写死的文案。而组件内容要等各自的 defer 脚本，
// 页面自己的 script.js 又排在队尾（前面堵着 aegis 和 1.1MB 的 trtc.js），
// 等它调 initPageI18n 时首屏早已画出英文（实测首屏 288ms、转中文 678ms）
applyI18n();

(function applyI18nToLateNodes() {
  const MARKERS = '[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-href]';
  // 已经加载完说明没有待升级的组件，后续动态文案由 lang-changed 触发 applyI18n
  if (document.readyState === 'complete') return;
  const observer = new MutationObserver((records) => {
    const touched = records.some((record) => {
      // 只看元素节点：applyI18n 改 textContent 产生的是文本节点，不会被这里再次命中
      for (const node of record.addedNodes) {
        if (node.nodeType === 1 && (node.matches(MARKERS) || node.querySelector(MARKERS))) return true;
      }
      return false;
    });
    if (touched) applyI18n();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', () => observer.disconnect(), { once: true });
})();
