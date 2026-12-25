/**
 * <doc-link>：页面底部的 SDK 文档指引。
 * 页面用法：在 <main> 末尾放 <doc-link></doc-link>，并在 head 里引入本脚本。
 * Demo 与文档的对应关系维护在 DEMO_DOC_MAP 里，组件按页面路径自动匹配；
 * 匹配不到（比如新增 demo 还没登记）就不渲染，页面不会多出空元素。
 * 链接会跟随页面语言切换（中文文档在 /doc/zh-cn/，英文在 /doc/en/）。
 */

const DOC_URL_BASE = 'https://web.sdk.qcloud.com/trtc/webrtc/doc';

// demo 路径（相对 samples-v5 根目录，不含 index.html）→ 对应的文档 slug（即文档 md 文件名）
// 一个 demo 覆盖多篇文档时（如 media-device 同时讲了"开关摄像头麦克风"和"切换摄像头麦克风"），数组里放多篇
const DEMO_DOC_MAP = {
  'basic-features/quick-start': ['11-basic-video-call'],
  'basic-features/screen-sharing': ['16-basic-screencast'],
  'basic-features/live-streaming': ['12-basic-live-video'],
  'basic-features/media-device': ['15-basic-dynamic-add-video', '13-basic-switch-camera-mic'],
  'basic-features/audio-volume': ['17-basic-detect-volume'],
  'basic-features/set-encoding-profile': ['14-basic-set-video-profile'],
  'advance-features/enable-audio-mixer': ['22-advanced-audio-mixer'],
  'advance-features/enable-audio-player-bgm': ['47-advanced-audio-player-url'],
  'advance-features/enable-audio-player-pcm': ['48-advanced-audio-player-pcm'],
  'advance-features/enable-watermark': ['29-advanced-water-mark'],
  'advance-features/data-messages': ['46-advanced-data-messages'],
  'basic-features/device-check': ['23-advanced-support-detection'],
  'basic-features/network-quality': ['24-advanced-network-quality'],
  'advance-features/enable-basic-beauty': ['38-advanced-basic-beauty'],
  'advance-features/enable-virtual-background': ['36-advanced-virtual-background'],
  'advance-features/enable-ai-denoiser': ['35-advanced-ai-denoiser'],
  'advance-features/enable-voice-changer': ['37-advanced-voice-changer'],
  'advance-features/enable-face-detection': ['43-advanced-face-detection'],
  'advance-features/enable-cdn-streaming': ['26-advanced-publish-cdn-stream'],
  'advance-features/enable-cross-room': ['30-advanced-cross-room-link'],
  'advance-features/enable-realtime-transcriber': ['42-advanced-realtime-transcriber'],
  'advance-features/custom-capture': ['20-advanced-customized-capture-rendering'],
};

// 这些文档只有中文版（英文站没有对应页面），链接和文案都固定走中文
const ZH_ONLY_DOCS = new Set(['38-advanced-basic-beauty']);

// 链接文案取自文档站的 tutorials.json（en / zh-cn 各一份），在这里固化一份，避免运行时再发请求
const DOC_TITLES = {
  '11-basic-video-call': { en: 'Quick Start Call', zh: '开始集成音视频通话' },
  '12-basic-live-video': { en: 'Interactive Live Streaming', zh: '实现互动直播连麦' },
  '13-basic-switch-camera-mic': { en: 'Switching Camera/Mic', zh: '切换摄像头和麦克风' },
  '14-basic-set-video-profile': { en: 'Setting Camera Profile', zh: '设置本地视频属性' },
  '15-basic-dynamic-add-video': { en: 'Turn On/Off Camera/Mic', zh: '开关摄像头、麦克风' },
  '16-basic-screencast': { en: 'Screen Sharing', zh: '屏幕分享' },
  '17-basic-detect-volume': { en: 'Detect Audio Volume', zh: '音量大小检测' },
  '22-advanced-audio-mixer': { en: 'Enable Audio Mixer', zh: '开启混音' },
  '29-advanced-water-mark': { en: 'Enable Watermark Plugin', zh: '开启水印' },
  '46-advanced-data-messages': { en: 'Data Messages', zh: '收发 SEI 和自定义消息' },
  '47-advanced-audio-player-url': { en: 'Background Music Implementation', zh: '背景音乐实现方案' },
  '48-advanced-audio-player-pcm': { en: 'PCM Playback Solution', zh: 'PCM 播放方案' },
  '23-advanced-support-detection': { en: 'Check Environment and Device Before Calls', zh: '通话前环境与设备检测' },
  '24-advanced-network-quality': { en: 'Detect Network Quality', zh: '检测网络质量' },
  '35-advanced-ai-denoiser': { en: 'Implement AI noise reduction', zh: '开启 AI 降噪' },
  '36-advanced-virtual-background': { en: 'Enable Virtual Background', zh: '开启虚拟背景' },
  '37-advanced-voice-changer': { en: 'Enable Voice Changer', zh: '开启美声效果' },
  '38-advanced-basic-beauty': { en: 'Basic Beauty', zh: '开启基础美颜' },
  '43-advanced-face-detection': { en: 'Enable Face Detection Plugin', zh: '开启人脸检测插件' },
  '26-advanced-publish-cdn-stream': { en: 'Enable CDN Streaming', zh: '云端混流与转推CDN' },
  '30-advanced-cross-room-link': { en: 'Cross-Room Calls', zh: '实现跨房连麦' },
  '42-advanced-realtime-transcriber': { en: 'Real-time Transcriber and Translation Plugin', zh: '实时语音转录和翻译' },
  '20-advanced-customized-capture-rendering': { en: 'Custom Capturing and Rendering', zh: '自定义采集与自定义播放渲染' },
};

// demo 路径大小写、index.html 后缀都可能不规整，先归一化再用后缀匹配
function getDemoDocSlugs() {
  const path = decodeURIComponent(window.location.pathname)
    .replace(/index\.html$/i, '')
    .replace(/\/+$/, '')
    .toLowerCase();
  const matchedKey = Object.keys(DEMO_DOC_MAP).find((key) => path.endsWith(`/${key}`));
  return matchedKey ? DEMO_DOC_MAP[matchedKey] : [];
}

function buildDocUrl(slug) {
  const docLang = getLang() === 'zh' || ZH_ONLY_DOCS.has(slug) ? 'zh-cn' : 'en';
  return `${DOC_URL_BASE}/${docLang}/tutorial-${slug}.html`;
}

// 样式只在首次使用时注入一份，多个页面共用；grid-column 让链接条跟在视频那一栏下面
const DOC_LINK_STYLE = `
  doc-link {
    display: block;
    margin-top: 4px;
  }
  /* 嵌入文档站时，宿主页面本身就是这篇文档，底部再挂一遍文档链接纯属重复占高度 */
  body.in-iframe doc-link {
    display: none;
  }
  @media screen and (min-width: 1280px) {
    main:has(> .video-container, > video-views) doc-link {
      /* 视频栏是第 2 栏。若让它横跨整行，左栏（配置卡片）比视频短，链接条会孤零零落在两栏下方 */
      grid-column: 2;
    }
  }
  .doc-link-box {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 16px;
    padding: 16px 0 8px;
    font-size: 0.85rem;
    color: #636363;
  }
  .doc-link-box a {
    color: #1c66e5;
    text-decoration: none;
  }
  .doc-link-box a:hover {
    text-decoration: underline;
  }
`;

class DocLink extends HTMLElement {
  connectedCallback() {
    const slugs = getDemoDocSlugs();
    // 没登记文档的页面直接不渲染
    if (!slugs.length) return;

    if (!document.getElementById('doc-link-style')) {
      const style = document.createElement('style');
      style.id = 'doc-link-style';
      style.textContent = DOC_LINK_STYLE;
      document.head.appendChild(style);
    }

    this.innerHTML = `
      <div class="doc-link-box">
        <span data-i18n="common.sdkDocGuide">SDK Documentation</span>
        ${slugs
          .map(
            (slug) =>
              `<a data-doc="${slug}" href="${buildDocUrl(slug)}" target="_blank" rel="noopener noreferrer">${DOC_TITLES[slug]?.en || slug}</a>`
          )
          .join('')}
      </div>`;

    this._refresh();
    this._onLangChanged = () => this._refresh();
    document.addEventListener('lang-changed', this._onLangChanged);
  }

  disconnectedCallback() {
    document.removeEventListener('lang-changed', this._onLangChanged);
  }

  // 语言切换后同步两处：链接指向的文档语言、链接文案
  _refresh() {
    this.querySelectorAll('a[data-doc]').forEach((a) => {
      const slug = a.getAttribute('data-doc');
      a.href = buildDocUrl(slug);
      // 只有中文版的文档，英文界面下也显示中文标题（否则点进去是中文页面、标题却是英文）
      const titleLang = ZH_ONLY_DOCS.has(slug) ? 'zh' : getLang();
      a.textContent = DOC_TITLES[slug]?.[titleLang] || slug;
    });
  }
}

window.customElements.define('doc-link', DocLink);
