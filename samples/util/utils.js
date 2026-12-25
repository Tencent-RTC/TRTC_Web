// 通过邀请链接进来的客人不再展示邀请卡片，避免链式邀请
let isInvitedUser = false;

// initialization
checkEnvironment();
handleError();
fillParamsFromUrl();

// 邀请卡片没有链接就不展示
function updateInviteSectionVisibility() {
  const link = document.getElementById('invite-url');
  const show = !!link?.value && !isInvitedUser;
  document.querySelectorAll('invite-section').forEach((el) => {
    el.style.display = show ? '' : 'none';
  });
}


// check current environment is supported TRTC or not
function checkEnvironment() {
  TRTC.isSupported().then((checkResult) => {
    console.log('checkResult', checkResult.result, 'checkDetail', checkResult.detail);
    if (!checkResult.result) {
      // 这里保留原生 alert：紧接着就要跳转到检测页，toast 会随页面卸载一起消失
      alert(t('utils.browserNotSupported'));
      window.location.href = 'https://web.sdk.qcloud.com/trtc/webrtc/demo/detect/index.html';
    }
  });
}

async function stopMediaTracks() {
  const currentFeature = document.querySelector('h1').innerHTML;
  const featuresUseVideoAndAuido = [t('quickStart.title'), t('liveStreaming.title'), t('mediaDevice.title'), t('encodingProfile.title'), t('basicBeauty.title'), t('virtualBackground.title'), t('faceDetection.title'), 'Detect Capabilities', 'Custom Capturing and Rendering'];
  const featureUseVideoOnly = [t('watermark.title')];
  const featureUseAudioOnly = [t('audioVolume.title'), t('audioMixer.title'), t('audioPlayerBgm.title'), t('audioPlayerPcm.title'), t('aiDenoiser.title'), t('voiceChanger.title')];
  let stream;
  try {
    if (featuresUseVideoAndAuido.includes(currentFeature)) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    } else if (featureUseVideoOnly.includes(currentFeature)) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
    } else if (featureUseAudioOnly.includes(currentFeature)) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } else {
      return;
    }
    stream?.getTracks().forEach(track => track.stop());
  } catch (error) {
    document.getElementById('enter-btn').disabled = true;
    throw new Error(error);
  }
}

/**
 * 页面内提示。可预期的错误/提醒都走这里，不要用原生 alert（会阻塞操作、样式与页面脱节）。
 * 容器不存在时自动创建，页面无需预置 DOM。
 * @param {string} message
 * @param {'info'|'success'|'warning'|'error'} [type='info']
 */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  // 非 error 由 CSS 动画负责淡出，这里只负责到点移除节点
  if (type !== 'error') {
    setTimeout(() => toast.remove(), 3000);
    return;
  }
  // error 去掉 CSS 自动淡出，改由 JS 控制，好在鼠标悬停时暂停计时、让用户读完
  const removeToast = () => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  };
  let timer = setTimeout(removeToast, 3000);
  toast.addEventListener('mouseenter', () => clearTimeout(timer));
  toast.addEventListener('mouseleave', () => { timer = setTimeout(removeToast, 3000); });
}

function handleError() {
  window.onunhandledrejection = (message) => {
    // reason 多为 Error 对象，直接透传会显示成 "Error: xxx"
    showToast(message.reason?.message || String(message.reason), 'error');
    console.error('ERROR: ', message);
  };
}

// extract params from url and fill them in the blanks
function fillParamsFromUrl() {
  const urlUserId = getQueryString('userId');
  const urlRoomId = getQueryString('roomId');
  const urlStrRoomId = getQueryString('strRoomId');
  const urlSdkAppId = getQueryString('sdkAppId');
  const urlUserSig = getQueryString('userSig');
  const urlScene = getQueryString('scene');
  const urlRole = getQueryString('role');
  const urlPrivateMapKey = getQueryString('privateMapKey');

  const advancedToggle = document.getElementById('advanced-toggle');
  if (urlScene || urlRole || urlPrivateMapKey) {
    document.getElementById('enter-scene').value = ['rtc', 'live'].includes(urlScene) ? urlScene : 'rtc';
    document.getElementById('enter-role').value = ['anchor', 'audience'].includes(urlRole) ? urlRole : '';
    document.getElementById('enter-private-map-key').value = urlPrivateMapKey || '';
    advancedToggle.checked = true;
    advancedToggle.dispatchEvent(new Event('change'));
  }

  // SDK 有 roomId 时会忽略 strRoomId，两个参数同时出现时以 roomId 为准
  const useStringRoom = !urlRoomId && Boolean(urlStrRoomId);
  const urlRoomValue = useStringRoom ? urlStrRoomId : urlRoomId;
  const roomTypeSelect = document.getElementById('room-id-type');
  const roomIdInput = document.getElementById('room-id');
  roomTypeSelect.value = useStringRoom ? 'str' : 'num';
  roomTypeSelect.dispatchEvent(new Event('change'));

  // If userSig is present in URL, this is an invited user
  if (urlUserSig && urlSdkAppId && urlUserId && (urlRoomId || urlStrRoomId)) {
    document.getElementById('user-id').value = urlUserId;
    roomIdInput.value = urlRoomValue || '';
    document.getElementById('sdk-app-id').value = urlSdkAppId;
    // Invited users cannot edit sdkAppId, userId or the room ID
    document.getElementById('user-id').readOnly = true;
    roomIdInput.readOnly = true;
    roomTypeSelect.disabled = true;
    advancedToggle.disabled = true;
    document.getElementById('enter-scene').disabled = true;
    document.getElementById('enter-role').disabled = true;
    document.getElementById('enter-private-map-key').readOnly = true;
    document.getElementById('sdk-app-id').readOnly = true;
    // Hide SDKSecretKey field for invited users (they use userSig directly)
    const secretKeyGroup = document.getElementById('sdk-secret-key')?.closest('.input-group');
    if (secretKeyGroup) {
      secretKeyGroup.style.display = 'none';
    }
    // 邀请链接已经带了 sdkAppId，展示成只读，并且不给切换 AppId 来源
    const paramsForm = document.querySelector('params-form');
    if (paramsForm) {
      paramsForm.classList.add('own-app-id');
      const appIdSwitch = paramsForm.querySelector('.app-id-switch');
      if (appIdSwitch) appIdSwitch.style.display = 'none';
    }
    isInvitedUser = true;
    updateInviteSectionVisibility();
    // Store userSig for later use
    window.inviteUserSig = urlUserSig;
  } else {
    document.getElementById('user-id').value = urlUserId || Math.floor(Math.random() * 1000000);
    roomIdInput.value = urlRoomValue || (useStringRoom ? '' : Math.floor(Math.random() * 1000));
    const storedSdkAppId = localStorage.getItem('sdkAppId');
    document.getElementById('sdk-app-id').value = urlSdkAppId || (storedSdkAppId && storedSdkAppId !== 'NaN' ? storedSdkAppId : '');
    const storedSdkSecretKey = localStorage.getItem('sdkSecretKey');
    document.getElementById('sdk-secret-key').value = storedSdkSecretKey || '';
  }
}

function getQueryString(name) {
  const reg = new RegExp(`(^|&)${name}=([^&]*)(&|$)`, 'i');
  const queryString = window.location.search.substring(1);
  const r = queryString.match(reg);
  if (r != null) {
    return decodeURIComponent(r[2]);
  }
  return null;
}

// check whether demo is running in iframe or not. If yes, captureHTMLElement function should be disabled
function checkIsInIframe() {
  if (self != top) {
    document.getElementById('iframe-note').style.display = 'inline';
    document.getElementById('capture-element').disabled = true;
  } else {
    document.getElementById('capture-element').addEventListener('change', () => {
      if (document.getElementById('capture-element').value) {
        document.getElementById('display-surface').value = 'current-tab';
        document.getElementById('display-surface').disabled = true;
      } else {
        document.getElementById('display-surface').disabled = false;
      }
    });
  }
}

function switchButtonStatus(startBtnId, endBtnId, toStart) {
  document.getElementById(startBtnId).disabled = toStart;
  document.getElementById(endBtnId).disabled = !toStart;
}

// 远端视频卡片标题行右侧显示这路流来自哪个用户，显隐交给 CSS 跟着画面走
function setRemoteVideoUser(userId, viewId = 'remote-video-view') {
  // 从 .video-head 找而不是从卡片容器找：quick-start 一个容器里塞了两张远端卡，往上找会串
  const head = document.getElementById(viewId)?.previousElementSibling;
  const label = head?.classList.contains('video-head') ? head.querySelector('.video-user-id') : null;
  if (label) label.textContent = userId || '';
}

// 内置测试 AppId：userSig 由后台签发，单次通话限时 6 分钟，超时会被自动踢出房间
const TEST_SDK_APP_ID = 1400188366;
const TEST_USER_SIG_URL = 'https://1252463788-j9zse61451.ap-guangzhou.tencentscf.com/getUserSig';

// 配置区默认让用户填自己的 AppId，切到内置测试 AppId 时才去掉 own-app-id
function isUsingTestSdkAppId() {
  const paramsForm = document.querySelector('params-form');
  return !paramsForm || !paramsForm.classList.contains('own-app-id');
}

// 找后台换 userSig（参考 examples/api-cloud-next/background-blur/only-blur-level/common.js）
async function getUserSigFromServer(sdkAppId, userId, roomId) {
  const response = await fetch(TEST_USER_SIG_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      pwd: '12345678',
      appid: parseInt(sdkAppId),
      roomnum: parseInt(roomId),
      privMap: 255,
      identifier: userId,
      accounttype: 14418,
    }),
  });
  if (!response.ok) {
    throw new Error(t('utils.userSigFetchFailed'));
  }
  const json = await response.json();
  if (!json || json.errorCode !== 0 || !json.data?.userSig) {
    throw new Error(t('utils.userSigFetchFailed'));
  }
  return json.data.userSig;
}

// 本次进房用的 sdkAppId 是不是内置测试号：被踢时据此解释原因
let currentSessionIsTestAppId = false;

function getRoomParams() {
  const value = document.getElementById('room-id').value.trim();
  if (!value) return {};
  if (document.getElementById('room-id-type').value === 'str') return { strRoomId: value };
  const roomId = parseInt(value);
  return isNaN(roomId) ? {} : { roomId };
}

function getExtraRoomOptions() {
  if (!document.getElementById('advanced-toggle').checked) return {};
  const options = {};
  const scene = document.getElementById('enter-scene').value;
  const role = document.getElementById('enter-role').value;
  const privateMapKey = document.getElementById('enter-private-map-key').value.trim();
  if (scene) options.scene = scene;
  if (role) options.role = role;
  if (privateMapKey) options.privateMapKey = privateMapKey;
  return options;
}

// get params from input blanks
async function initParams() {
  const userId = document.getElementById('user-id').value;
  const roomParams = getRoomParams();
  const hasRoom = Boolean(roomParams.roomId || roomParams.strRoomId);
  const roomValue = roomParams.roomId || roomParams.strRoomId;

  // 邀请链接进来的用户：userSig 随链接带过来，直接用
  if (window.inviteUserSig) {
    const sdkAppId = parseInt(document.getElementById('sdk-app-id').value);
    if (!(sdkAppId && hasRoom && userId)) {
      throw new Error(t('utils.enterCorrectParams'));
    }
    currentSessionIsTestAppId = sdkAppId === TEST_SDK_APP_ID;
    return { sdkAppId, userId, userSig: window.inviteUserSig, ...roomParams };
  }

  // 内置测试 AppId：表单里没有 SDKSecretKey，userSig 找后台换
  if (isUsingTestSdkAppId()) {
    if (!(hasRoom && userId)) {
      throw new Error(t('utils.enterCorrectParamsNoKey'));
    }
    const userSig = await getUserSigFromServer(TEST_SDK_APP_ID, userId, roomValue);
    currentSessionIsTestAppId = true;
    return { sdkAppId: TEST_SDK_APP_ID, userId, userSig, ...roomParams };
  }

  const sdkAppId = parseInt(document.getElementById('sdk-app-id').value);
  const sdkSecretKey = document.getElementById('sdk-secret-key').value;
  if (!isNaN(sdkAppId)) localStorage.setItem('sdkAppId', sdkAppId);
  if (sdkSecretKey) localStorage.setItem('sdkSecretKey', sdkSecretKey);
  if (!(sdkAppId && sdkSecretKey && hasRoom && userId)) {
    throw new Error(t('utils.enterCorrectParams'));
  }
  const { userSig } = genTestUserSig({ sdkAppId, userId, sdkSecretKey });
  currentSessionIsTestAppId = sdkAppId === TEST_SDK_APP_ID;
  return { sdkAppId, sdkSecretKey, userId, userSig, ...roomParams };
}

function genTestUserSig({ sdkAppId, userId, sdkSecretKey }) {
  const EXPIRETIME = 604800;
  const generator = new LibGenerateTestUserSig(sdkAppId, sdkSecretKey, EXPIRETIME);
  const userSig = generator.genTestUserSig(userId);
  return { sdkAppId, userSig };
}

// get selected value from select input
function getSelectedElement(id) {
  const selector = document.getElementById(id);
  // 设备列表可能为空（页面刚打开、浏览器还没给采集授权），此时没有 option 可读
  const selected = selector.options[selector.selectedIndex];
  return selected ? selected.value : '';
}

// 邀请链接需要的参数：测试 AppId 模式下没有 SDKSecretKey
function getLinkParams() {
  const roomParams = getRoomParams();
  if (isUsingTestSdkAppId()) {
    return { sdkAppId: TEST_SDK_APP_ID, ...roomParams };
  }
  return {
    sdkAppId: parseInt(document.getElementById('sdk-app-id').value),
    sdkSecretKey: document.getElementById('sdk-secret-key').value,
    ...roomParams,
  };
}

// generate invite url - uses userSig instead of sdkSecretKey for security
async function refreshLink({ sdkAppId, sdkSecretKey, ...roomParams }) {
  const userId = String(Math.floor(Math.random() * 1000000));
  // 测试 AppId 没有 SDKSecretKey，邀请链接的 userSig 同样找后台换
  const userSig = sdkSecretKey
    ? genTestUserSig({ sdkAppId, userId, sdkSecretKey }).userSig
    : await getUserSigFromServer(sdkAppId, userId, roomParams.roomId || roomParams.strRoomId);
  const url = new URL(window.location.href);
  url.searchParams.set('sdkAppId', sdkAppId);
  url.searchParams.set('userId', userId);
  [...url.searchParams.keys()].filter(key => ['roomid', 'strroomid', 'scene', 'role', 'privatemapkey'].includes(key.toLowerCase()))
    .forEach(key => url.searchParams.delete(key));
  if (roomParams.roomId) url.searchParams.set('roomId', roomParams.roomId);
  if (roomParams.strRoomId) url.searchParams.set('strRoomId', roomParams.strRoomId);
  Object.entries(getExtraRoomOptions()).forEach(([key, value]) => url.searchParams.set(key, value));
  url.searchParams.set('userSig', userSig);
  // Remove sdkSecretKey from URL to prevent key leakage
  url.searchParams.delete('sdkSecretKey');
  document.getElementById('invite-url').value = url.toString();
  updateInviteSectionVisibility();
}

function cleanShareLink() {
  document.getElementById('invite-url').value = '';
  updateInviteSectionVisibility();
}

// 每个 trtc 实例只绑一次：被后台踢出时把原因说清楚（测试 AppId 限时 6 分钟，超时会被踢）
const kickedOutBoundInstances = new WeakSet();

function bindKickedOutNotice(trtc) {
  if (kickedOutBoundInstances.has(trtc)) return;
  kickedOutBoundInstances.add(trtc);
  trtc.on(TRTC.EVENT.KICKED_OUT, ({ reason }) => {
    let message;
    if (reason === 'kick') {
      message = t('utils.kickedOutKick');
    } else if (reason === 'room_disband') {
      message = t('utils.kickedOutRoomDisband');
    } else {
      // banned：测试 AppId 到时被后台踢，或管理员踢人
      message = currentSessionIsTestAppId ? t('utils.kickedOutTestTimeout') : t('utils.kickedOutBanned');
    }
    showToast(message, 'error');
    resetUiAfterKickedOut();
    window.dispatchEvent(new CustomEvent('trtc-kicked-out', { detail: { reason } }));
  });
}

// 被踢后 SDK 内部已经退房，这里只把进/退房按钮和邀请链接恢复成初始状态
function resetUiAfterKickedOut() {
  const enterBtn = document.getElementById('enter-btn');
  const exitBtn = document.getElementById('exit-btn');
  if (enterBtn && exitBtn) switchButtonStatus('enter-btn', 'exit-btn', false);
  const inviteUrl = document.getElementById('invite-url');
  if (inviteUrl) inviteUrl.value = '';
}

async function handleDeviceChange(deviceType) {
  let devices;
  if (deviceType === 'microphone') {
    devices = await TRTC.getMicrophoneList();
  } else if (deviceType === 'camera') {
    devices = await TRTC.getCameraList();
  } else if (deviceType === 'speaker') {
    devices = await TRTC.getSpeakerList();
  } else {
    return;
  }
  const deviceSelect = document.getElementById(`${deviceType}-select`);
  deviceSelect.innerHTML = '';
  devices?.forEach((device) => {
    const option = document.createElement('option');
    option.value = device.deviceId;
    option.text = device.label;
    deviceSelect.appendChild(option);
  });
}

// called in Live Streaming
function changePageDisplay() {
  if (isInvited) {
    document.getElementById('enter-room-title').innerHTML = `<span class="step-badge">2</span>${t('liveStreaming.enterAsAudience')}`;
    document.getElementById('invite-container').style.display = 'none';
    document.getElementById('role-switch-container').style.display = 'block';
  }
}

// called in Audio Volume
function switchOptionStatusOnDetectionChange(toDetect) {
  switchButtonStatus('start-detect-btn', 'stop-detect-btn', toDetect);
  document.getElementById('detect-interval').disabled = toDetect;
}

// called in Audio Volume
function switchElementStatusOnRoomStatus(toEnter) {
  const elementIds = ['local-mic-btn', 'start-detect-btn', 'local-volume-input', 'remote-volume-input'];
  elementIds.forEach((id) => {
    document.getElementById(id).disabled = !toEnter;
  });
  switchButtonStatus('enter-btn', 'exit-btn', toEnter);
}

// called in Set Encoding Profile
function switchElementStatusOnAudioChange(toStart) {
  switchButtonStatus('start-audio-btn', 'stop-audio-btn', toStart);
  document.getElementById('audio-profile').disabled = toStart;
}

function switchElementStatusOnVideoChange(toStart) {
  switchButtonStatus('start-video-btn', 'stop-video-btn', toStart);
  document.getElementById('update-video-btn').disabled = !toStart;
}

// called in Enable Audio Mixer
function switchElementStatusOnAudioMixer(toStart) {
  switchButtonStatus('start-mixer-btn', 'stop-mixer-btn', toStart);
  document.getElementById('play-btn').disabled = !toStart;
  if (!toStart) document.getElementById('play-icon').src = pauseIconUrl;
}

// handle the logic of toastify-js
function toastify(text) {
  Toastify({
    text,
    gravity: 'top',
    position: 'center',
    style: { background: '#0D6EFD' }
  }).showToast();
}

// handle the logic of clipboard
let clipboard;
const inviteBtn = document.getElementById('invite-btn');
if (inviteBtn) {
  clipboard = new ClipboardJS('#invite-btn');
  clipboard.on('success', async (e) => {
    await refreshLink(getLinkParams());
    showTooltip(e.trigger, t('invite.copied'));
  });
  inviteBtn.addEventListener('mouseleave', clearTooltip);
  inviteBtn.addEventListener('blur', clearTooltip);
}

// handle the logic of open invite link
const inviteOpenBtn = document.getElementById('invite-open-btn');
if (inviteOpenBtn) {
  inviteOpenBtn.addEventListener('click', async () => {
    const inviteUrl = document.getElementById('invite-url').value;
    if (inviteUrl) {
      window.open(inviteUrl, '_blank');
    }
    await refreshLink(getLinkParams());
  });
}

function clearTooltip(e) {
  e.currentTarget.setAttribute('class', 'invite-action-btn');
  e.currentTarget.removeAttribute('aria-label');
}

function showTooltip(elem, msg) {
  elem.setAttribute('class', 'invite-action-btn tooltipped tooltipped-s');
  elem.setAttribute('aria-label', msg);
}

// handle the logic of report
const isProd = location.origin === 'https://web.sdk.qcloud.com';
const isDev = location.origin.includes('localhost') || location.origin.includes('127.0.0.1');
const DEMOKEY = isProd ? 'v5SamplesV5' : 'v5SamplesV5Dev';
// dev 和 prod 共用同一个上报 key，两侧数据靠 ext2 的 DEMOKEY 区分
const AEGIS_ID = {
  dev: 'aZ4YnHDzvqKLzz7o56',
  prod: 'aZ4YnHDzvqKLzz7o56',
};

let aegis;

if (isProd || isDev) {
  try {
    aegis = new Aegis({
      id: isProd ? AEGIS_ID.prod : AEGIS_ID.dev,
      uin: '',
      reportApiSpeed: false,
      reportAssetSpeed: false,
      // 显式写出来：采集域名按地域分（境内 rumt-zh.com，境外另有），换地域只改这一处
      hostUrl: 'https://rumt-zh.com',
    });
  } catch (e) {
    console.warn('Aegis initialization failed:', e);
  }
}

function reportSuccessEvent(name, sdkAppId) {
  aegis?.reportEvent({
    name,
    ext1: `${name}-success${window.self !== window.top ? '-iframe' : ''}`,
    ext2: DEMOKEY,
    ext3: sdkAppId,
  });
}

function reportFailedEvent({ name, error, type = 'rtc', roomId }) {
  aegis?.reportEvent({
    name,
    ext1: `${name}-failed#${roomId}*${type}*${error.message}`,
    ext2: DEMOKEY,
    ext3: 0,
  });
}

// report loaded event
try {
  reportSuccessEvent('loaded', 0);
} catch (e) {
  console.warn('Failed to report loaded event:', e);
}

// When running inside an iframe, report the content height to the parent window
(function autoResizeIframe() {
  if (window.self === window.top) return;

  // 视频区最小缩到一半，再小画面就没法看了；宁可让宿主自己出滚动条
  const MIN_VIDEO_SCALE = 0.5;
  // 浏览器自身 chrome（标签页 + 地址栏 + 书签栏）的高度，各浏览器 90-170px 不等，取偏大的值：
  // 额度估小只是视频略小，估大了宿主框会出滚动条
  const BROWSER_CHROME_HEIGHT = 150;
  let timer = null;
  let fitTimer = null;
  let boxHeight = 0;
  let boxFromHost = false;

  // 报的是 body 的高度，不是 documentElement.scrollHeight：后者的下限是 iframe 当前的视口高度，
  // 宿主把 iframe 撑高之后这个值就再也降不下来，内容比视口矮时会在下面白留一块
  // 延迟一拍再报：加载过程中还没套上样式的那一瞬间页面会明显更高，直接报会让宿主按瞬时值撑开
  function postHeight() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const height = document.body.scrollHeight;
      window.parent.postMessage({ type: 'trtc-demo-resize', height }, '*');
    }, 120);
  }

  // 宿主没告知额度时自己估一个，不用任何宿主配合：iframe 里唯一问得到的宿主线索是 outerHeight，
  // 它是顶层浏览器窗口的外沿高度（实测跨域也能读，父页面别的属性一律 SecurityError），
  // 减掉浏览器 chrome 就是宿主页面视口高；文档站那个框是视口高的 80vh 再扣掉上下内边距
  function estimateBox() {
    const outer = Number(window.outerHeight);
    if (!(outer > 200)) return 0;
    return (outer - BROWSER_CHROME_HEIGHT) * 0.8 - 32;
  }

  // 一屏放不下就把视频区整个缩窄 —— 卡窄了 16:9 的高度跟着降，页面就矮了。
  // 缩放系数在真实布局上二分试出来，不用管当前是上下堆叠还是左右分栏、页面里有几张卡片
  function fitToBox() {
    if (!boxHeight) return;
    const root = document.documentElement;
    const fits = () => document.body.scrollHeight <= boxHeight - 2;
    const scaleTo = (value) => root.style.setProperty('--demo-video-scale', String(value));

    scaleTo(1);
    const natural = document.body.scrollHeight;
    if (fits()) return;

    // 二分找「还能塞进额度」的最大系数，视频能不缩就不缩
    let lo = MIN_VIDEO_SCALE;
    let hi = 1;
    for (let i = 0; i < 5; i += 1) {
      const mid = (lo + hi) / 2;
      scaleTo(mid);
      if (fits()) lo = mid;
      else hi = mid;
    }
    scaleTo(lo);

    // 走到这儿说明按额度没塞下。额度是估算的时候可能偏小，所以只要确实明显变矮了就留着（哪怕还差几十像素，
    // 也总比完全不缩强）；反过来缩了却矮不到 40px 的，说明撑高度的是卡片区而不是视频，恢复原尺寸别白缩
    if (!fits() && document.body.scrollHeight > natural - 40) scaleTo(1);
  }

  // 额度会变（拖动宿主窗口、宿主改主意），内容也会变（进房多出邀请卡、切语言），
  // 统一收口到这里重算一次缩放，再把新高度报回去
  function refresh() {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => {
      if (!boxFromHost) boxHeight = Math.round(estimateBox());
      fitToBox();
      postHeight();
    }, 120);
  }

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.type !== 'trtc-demo-box') return;
    const height = Number(data.height);
    // 宿主那边是外部页面，只认一个合理区间，免得离谱的值把 demo 压没
    if (!(height >= 200 && height <= 5000)) return;
    // 宿主给的是准确值，比 outerHeight 估算准，收到就固定用它（之后每次都会重发同样的值）
    boxFromHost = true;
    if (height === boxHeight) return;
    boxHeight = height;
    refresh();
  });

  window.addEventListener('load', refresh);
  window.addEventListener('resize', refresh);
  // 字体没到位时量出来的高度偏矮，等字体到了再算一次（老浏览器没有 document.fonts，跳过）
  document.fonts?.ready.then(refresh);
  const observer = new MutationObserver(refresh);
  observer.observe(document.body, { childList: true, subtree: true, attributes: true });

  // 只拖动浏览器窗口时 iframe 自己的尺寸没变、收不到 resize，能变的只有 outerHeight，所以轮询它
  let lastOuter = Number(window.outerHeight);
  setInterval(() => {
    const outer = Number(window.outerHeight);
    if (outer === lastOuter) return;
    lastOuter = outer;
    refresh();
  }, 500);

  // iframe 是懒加载的，宿主得等这一声才知道可以发额度了；不发额度的宿主就走上面的估算
  window.parent.postMessage({ type: 'trtc-demo-ready' }, '*');
}());

/**
 * Initialize i18n for a demo page with optional dynamic content callback.
 * This eliminates the repetitive applyI18n + lang-changed listener boilerplate.
 * @param {Function} [updateDynamicContent] - Callback to re-apply dynamic texts on language change
 */
function initPageI18n(updateDynamicContent) {
  applyI18n();
  if (updateDynamicContent) updateDynamicContent();
  document.addEventListener('lang-changed', () => {
    applyI18n();
    if (updateDynamicContent) updateDynamicContent();
  });
}

/**
 * Auto-detect iframe mode and add 'in-iframe' class to body.
 * Call this early in each demo's script.js if needed.
 */
function detectIframeMode() {
  if (window.self !== window.top) {
    document.body.classList.add('in-iframe');
  }
}

// 插件依赖的静态资源目录（虚拟背景、AI 降噪、人脸检测都要下载模型/wasm 文件）。
// 本地开发也走线上 CDN，省得每个页面自己部署一份 assets
const TRTC_ASSETS_PATH = 'https://web.sdk.qcloud.com/trtc/webrtc/v5/dist/assets';

/**
 * 把滑块的当前值同步到旁边的数值展示上。
 * 页面约定：数值元素的 id 是 `<滑块 id>-value`。
 * @param {string} inputId - 滑块元素 id
 */
function syncSliderValue(inputId) {
  const input = document.getElementById(inputId);
  const display = document.getElementById(`${inputId}-value`);
  if (input && display) display.textContent = input.value;
}

/**
 * 网络质量等级转文案 key。
 * 等级含义见 NETWORK_QUALITY 事件：0 未知、1 极佳、2 较好、3 一般、4 差、5 极差、6 已断开。
 * @param {number} level - 网络质量等级
 * @returns {string} i18n key
 */
function networkQualityKey(level) {
  const keys = {
    1: 'quality.excellent',
    2: 'quality.good',
    3: 'quality.fair',
    4: 'quality.poor',
    5: 'quality.bad',
    6: 'quality.disconnected',
  };
  return keys[level] || 'quality.unknown';
}
