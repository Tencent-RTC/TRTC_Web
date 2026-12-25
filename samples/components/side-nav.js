/**
 * 左侧导航栏，替代原来的顶部 header-nav。
 * 页面用法：body 直接子元素放 <side-nav></side-nav>，body 作为 flex 容器（见 assets/common.css）。
 */

const NAV_GROUPS = [
  {
    key: 'nav.basicFeatures',
    items: [
      { key: 'nav.quickStart', path: 'basic-features/quick-start/index.html' },
      { key: 'nav.screenSharing', path: 'basic-features/screen-sharing/index.html' },
      { key: 'nav.liveStreaming', path: 'basic-features/live-streaming/index.html' },
      { key: 'nav.mediaDevice', path: 'basic-features/media-device/index.html' },
      { key: 'nav.audioVolume', path: 'basic-features/audio-volume/index.html' },
      { key: 'nav.setEncodingProfile', path: 'basic-features/set-encoding-profile/index.html' },
      { key: 'nav.deviceCheck', path: 'basic-features/device-check/index.html' },
      { key: 'nav.networkQuality', path: 'basic-features/network-quality/index.html' },
    ],
  },
  {
    key: 'nav.advanceFeatures',
    items: [
      // 开启音频混音（AudioMixer 插件）是旧方案，功能已被播放背景音乐（AudioPlayer 插件）覆盖，
      // 不再放进侧栏；页面本身保留，老用户手里的文档/外链仍能打开
      { key: 'nav.audioPlayerBgm', path: 'advance-features/enable-audio-player-bgm/index.html' },
      { key: 'nav.audioPlayerPcm', path: 'advance-features/enable-audio-player-pcm/index.html' },
      { key: 'nav.enableWatermark', path: 'advance-features/enable-watermark/index.html' },
      { key: 'nav.dataMessages', path: 'advance-features/data-messages/index.html' },
      { key: 'nav.basicBeauty', path: 'advance-features/enable-basic-beauty/index.html' },
      { key: 'nav.virtualBackground', path: 'advance-features/enable-virtual-background/index.html' },
      { key: 'nav.aiDenoiser', path: 'advance-features/enable-ai-denoiser/index.html' },
      { key: 'nav.voiceChanger', path: 'advance-features/enable-voice-changer/index.html' },
      { key: 'nav.faceDetection', path: 'advance-features/enable-face-detection/index.html' },
      { key: 'nav.enableCdnStreaming', path: 'advance-features/enable-cdn-streaming/index.html' },
      { key: 'nav.enableCrossRoom', path: 'advance-features/enable-cross-room/index.html' },
      {
        key: 'nav.enableRealtimeTranscriber',
        path: 'advance-features/enable-realtime-transcriber/index.html',
      },
      { key: 'nav.customCapture', path: 'advance-features/custom-capture/index.html' },
    ],
  },
];

// 中文页面配国内文档站，其余走国际站
const NAV_DOC_URL_ZH = 'https://cloud.tencent.com/document/product/647/32398';
const NAV_DOC_URL_EN = 'https://trtc.io/document/35078?platform=web&product=rtcengine';

function navDocUrl() {
  return getLang() === 'zh' ? NAV_DOC_URL_ZH : NAV_DOC_URL_EN;
}

// 各 demo 页面层级未必一致，用脚本自身地址推根目录，避免写死 '../..'
const NAV_ROOT_URL = (document.currentScript?.src || '').replace(/components\/side-nav\.js.*$/, '');

const NAV_IN_IFRAME = window.self !== window.top;

// iframe 里没有侧栏，还要让 body 退出 flex 定高布局（见 assets/common.css），否则外层量不到真实高度
if (NAV_IN_IFRAME) {
  document.body.classList.add('in-iframe');
}

// item.path 写死了 index.html，而目录地址（.../quick-start/、file://、大小写不同）也在用同一批页面，先归一化再比，否则侧栏会一个高亮都没有
function toDemoKey(path) {
  return decodeURIComponent(path)
    .replace(/index\.html$/i, '')
    .replace(/\/+$/, '')
    .toLowerCase();
}

function buildNavGroups(activePath) {
  const activeKey = toDemoKey(activePath);
  return NAV_GROUPS.map((group) => {
    const items = group.items
      .map((item) => {
        const isActive = activeKey.endsWith(toDemoKey(item.path));
        return `
          <li>
            <a class="nav-item${isActive ? ' active' : ''}" href="${NAV_ROOT_URL}${item.path}"
              data-i18n="${item.key}"${isActive ? ' aria-current="page"' : ''}></a>
          </li>`;
      })
      .join('');

    return `
      <div class="nav-group">
        <button class="group-title" type="button" aria-expanded="true">
          <span data-i18n="${group.key}"></span>
          <img class="group-arrow" src="${NAV_ROOT_URL}icons/chevron-down.svg" alt="" />
        </button>
        <ul class="group-list">${items}</ul>
      </div>`;
  }).join('');
}

const sideNavTemplate = document.createElement('template');

sideNavTemplate.innerHTML = `
  <style>
    :host {
      --nav-width: 240px;
      --nav-accent: #1c66e5;
      --nav-text: #333333;
      --nav-muted: #636363;
      /* 分组标签专用：比 --nav-muted 更浅，靠"更小更浅"和 .nav-item 拉开层级 */
      --nav-label: #98a1b3;
      --nav-line: #ececf0;
      --nav-hover-bg: #f4f6fb;
      --nav-active-bg: #edf2fc;

      display: flex;
      flex: 0 0 var(--nav-width);
      width: var(--nav-width);
      height: 100vh;
      background-color: #ffffff;
      box-shadow: 1px 0 20px rgba(32, 77, 141, 0.08);
      font-family: "Inter", "Oxygen", sans-serif;
      color: var(--nav-text);
      letter-spacing: -0.2px;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    button {
      font: inherit;
      color: inherit;
      border: none;
      background: none;
      cursor: pointer;
    }

    .nav-panel {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      min-height: 0;
      background-color: #ffffff;
    }

    .nav-brand {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 16px;
      border-bottom: 1px solid var(--nav-line);
    }

    .nav-logo {
      display: flex;
      min-width: 0;
    }

    .nav-logo img {
      display: block;
      width: 104px;
      max-width: 100%;
    }

    .nav-menu {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 12px 0;
    }

    .nav-group + .nav-group {
      margin-top: 8px;
    }

    .group-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 8px 20px;
      /* 字号必须明显小于 .nav-item 的 0.875rem：差得少（曾用 0.95rem/600）时两边视觉重量持平，
         会被当成同一层级的条目，加深颜色也抵消不了 */
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      /* 英文界面下 "Basic Features" 变成全大写小标签；中文无大小写不受影响 */
      text-transform: uppercase;
      color: var(--nav-label);
    }

    .group-title:hover {
      color: var(--nav-accent);
    }

    .group-arrow {
      width: 14px;
      height: 14px;
      /* 箭头跟着 currentColor 走，标签本身已经很浅，再乘 0.55 就基本看不见了 */
      opacity: 0.8;
      transition: transform 0.2s ease;
    }

    .nav-group.collapsed .group-arrow {
      transform: rotate(-90deg);
    }

    .group-list {
      overflow: hidden;
      max-height: 420px;
      transition: max-height 0.25s ease;
    }

    .nav-group.collapsed .group-list {
      max-height: 0;
    }

    .nav-item {
      display: block;
      padding: 8px 20px 8px 20px;
      border-left: 3px solid transparent;
      font-size: 0.875rem;
      line-height: 1.3;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .nav-item:hover {
      background-color: var(--nav-hover-bg);
      border-left-color: var(--nav-accent);
      color: var(--nav-accent);
    }

    .nav-item.active {
      background-color: var(--nav-active-bg);
      border-left-color: var(--nav-accent);
      color: var(--nav-accent);
      font-weight: 500;
    }

    .lang-switch {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 5px 8px;
      border: 1px solid var(--nav-line);
      border-radius: 6px;
      font-size: 0.75rem;
      line-height: 1;
      color: var(--nav-muted);
      white-space: nowrap;
      transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
    }

    .lang-switch:hover {
      border-color: var(--nav-accent);
      background-color: var(--nav-hover-bg);
      color: var(--nav-accent);
    }

    .lang-switch-icon {
      width: 13px;
      height: 13px;
    }

    .nav-toggle,
    .nav-backdrop {
      display: none;
    }

    .nav-toggle .icon-close,
    :host([open]) .nav-toggle .icon-menu {
      display: none;
    }

    :host([open]) .nav-toggle .icon-close {
      display: block;
    }

    /* 小屏：侧栏收成抽屉，开关按钮固定在抽屉外，所以用 fixed 定位 */
    @media (max-width: 768px) {
      :host {
        flex: 0 0 0;
        width: 0;
        height: auto;
        box-shadow: none;
      }

      .nav-panel {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: var(--nav-width);
        height: 100vh;
        /* 阴影只挂在展开态（见下条）：收起时面板整个在视口外，阴影仍会往右漏 20px 到屏幕左边，
           而 :host 上的阴影早已归零，很容易漏掉这一处 */
        transform: translateX(-100%);
        transition: transform 0.25s ease, box-shadow 0.25s ease;
        z-index: 100;
      }

      :host([open]) .nav-panel {
        transform: translateX(0);
        box-shadow: 1px 0 20px rgba(32, 77, 141, 0.16);
      }

      /* 开关固定在视口左上角，展开时也不移动——挪到抽屉右侧会压住品牌行的语言开关 */
      .nav-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: fixed;
        top: 12px;
        left: 12px;
        width: 38px;
        height: 38px;
        border-radius: 8px;
        background-color: #ffffff;
        box-shadow: 0 2px 8px rgba(32, 77, 141, 0.16);
        z-index: 101;
      }

      .nav-toggle svg {
        width: 20px;
        height: 20px;
      }

      /* 顶部给开关让位，240px 放不下 logo + 开关并排时自动换行 */
      .nav-brand {
        flex-wrap: wrap;
        padding-top: 56px;
      }

      .nav-backdrop {
        display: block;
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.35);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.25s ease;
        z-index: 99;
      }

      :host([open]) .nav-backdrop {
        opacity: 1;
        pointer-events: auto;
      }
    }
  </style>

  <div class="nav-backdrop"></div>
  <button class="nav-toggle" type="button">
    <svg class="icon-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
    <svg class="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  </button>
  <div class="nav-panel">
    <div class="nav-brand">
      <a class="nav-logo" href="${navDocUrl()}" target="_blank" rel="noopener noreferrer">
        <img src="${NAV_ROOT_URL}assets/headLogo.avif" alt="TRTC" />
      </a>
      <button class="lang-switch" type="button">
        <svg class="lang-switch-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
        </svg>
        <span class="lang-switch-text"></span>
      </button>
    </div>
    <nav class="nav-menu">${buildNavGroups(window.location.pathname)}</nav>
  </div>
`;

// 语言切换时页面的 applyI18n 进不了 shadow DOM，需要单独刷一遍
function applyShadowI18n(shadowRoot) {
  shadowRoot.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
}

// 按钮文案用目标语言的自称（英文/中文），一眼能看出点下去会变成什么
const LANG_SWITCH_TEXT = { en: 'English', zh: '中文' };

function updateLangSwitch(btn) {
  const targetLang = getLang() === 'en' ? 'zh' : 'en';
  btn.querySelector('.lang-switch-text').textContent = LANG_SWITCH_TEXT[targetLang];
  btn.title = t('nav.switchLang');
  btn.setAttribute('aria-label', t('nav.switchLang'));
}

class SideNav extends HTMLElement {
  constructor() {
    super();
    // iframe 里导航由外层页面提供
    if (NAV_IN_IFRAME) {
      this.style.display = 'none';
      return;
    }

    const _shadowRoot = this.attachShadow({ mode: 'open' });
    _shadowRoot.appendChild(sideNavTemplate.content.cloneNode(true));

    applyShadowI18n(_shadowRoot);

    const _toggleBtn = _shadowRoot.querySelector('.nav-toggle');
    _toggleBtn.setAttribute('aria-label', t('nav.menu'));
    _toggleBtn.addEventListener('click', () => this.toggleAttribute('open'));

    _shadowRoot.querySelector('.nav-backdrop').addEventListener('click', () => {
      this.removeAttribute('open');
    });

    // 小屏下选完功能就收起抽屉
    _shadowRoot.querySelector('.nav-menu').addEventListener('click', (e) => {
      if (e.target.closest('.nav-item')) this.removeAttribute('open');
    });

    _shadowRoot.querySelectorAll('.group-title').forEach((title) => {
      title.addEventListener('click', () => {
        const group = title.closest('.nav-group');
        const collapsed = group.classList.toggle('collapsed');
        title.setAttribute('aria-expanded', String(!collapsed));
      });
    });

    _shadowRoot.querySelector('.nav-logo').addEventListener('click', () => {
      aegis?.reportEvent({
        name: 'jumpDocInfo',
        ext1: 'jumpDocInfo',
        ext2: DEMOKEY,
        ext3: 0,
      });
    });

    const _langSwitch = _shadowRoot.querySelector('.lang-switch');
    updateLangSwitch(_langSwitch);
    _langSwitch.addEventListener('click', () => {
      toggleLang();
      applyI18n();
      applyShadowI18n(_shadowRoot);
      updateLangSwitch(_langSwitch);
      _shadowRoot.querySelector('.nav-logo').href = navDocUrl();
      document.dispatchEvent(new CustomEvent('lang-changed', { detail: { lang: getLang() } }));
    });
  }
}

window.customElements.define('side-nav', SideNav);
