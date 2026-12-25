const paramsFormTemplate = document.createElement('template');

// 默认用用户自己的 AppId；只有显式切到测试 AppId 时才记下来（存 '0'）
const USE_OWN_APP_ID_KEY = 'trtc_demo_use_own_app_id';

// Inject global params-form styles (shared across all demos)
if (!document.getElementById('params-form-style')) {
    const style = document.createElement('style');
    style.id = 'params-form-style';
    style.textContent = `
        .step-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background-color: #1c66e5;
            color: #ffffff;
            font-size: 0.75rem;
            font-weight: 700;
            margin-right: 8px;
            vertical-align: middle;
        }

        /* Configuration form layout */
        params-form {
            --label-w: 7rem;
            --help-icon-w: 16px;
            /* 问号左沿到 .input-group 左沿的距离 = label 边框 1px + 左内边距 8px + (label 内容宽 - 问号宽) */
            --help-icon-x: calc(var(--label-w) - var(--help-icon-w) + 9px);
        }

        params-form .input-list {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            /* 两列各占 50%、缝由 space-between 撑出来，所以这里必须显式写 gap: 0。
               页面自己的 .input-list 规则会漏进组件（如跨房连麦 style.css 里的 gap: 4px 24px），
               两个 50% 再加 24px 就超过一行，四个字段会被挤成一行一个 */
            gap: 0;
            margin-top: 8px;
        }

        params-form .input-group {
            flex-basis: calc(50% - 4px);
            min-width: 0;
            display: flex;
        }

        /* 切到内置测试 AppId 时 SDKAppId / SDKSecretKey 不展示，只在下方留一行说明和切换入口 */
        params-form:not(.own-app-id) #app-id-row {
            display: none;
        }

        params-form.own-app-id .test-app-note,
        params-form.own-app-id .link-use-own {
            display: none;
        }

        params-form:not(.own-app-id) .link-use-test {
            display: none;
        }

        params-form .app-id-switch {
            margin-top: 8px;
            font-family: "Oxygen";
            font-size: 0.78rem;
            line-height: 1.5;
        }

        params-form .test-app-note {
            color: #b26b00;
        }

        /* 文案型按钮：长得像链接，避免再出现一个"选择题"控件 */
        params-form .app-id-switch-link {
            padding: 0;
            border: none;
            background: none;
            font: inherit;
            color: #1c66e5;
            cursor: pointer;
            text-decoration: underline;
        }

        params-form .input-group label {
            /* 7rem 而非 6rem：label 现在是「文字 + 问号」的 flex 行，SDKSecretKey 文字 88px + 问号 16px 才放得下 */
            width: var(--label-w);
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 0.85rem;
            font-family: "Oxygen";
            background-color: #f2f5fc;
            padding: 8px;
            border: 1px solid #ced4da;
            border-right: none;
            border-top-left-radius: 8px;
            border-bottom-left-radius: 8px;
        }

        /* 字段说明问号 + hover 气泡 */
        params-form .field-help {
            position: relative;
            flex: 0 0 auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: var(--help-icon-w);
            height: var(--help-icon-w);
            border-radius: 50%;
            background-color: #1c66e5;
            color: #ffffff;
            font-size: 0.7rem;
            font-weight: 700;
            line-height: 1;
            cursor: help;
        }

        params-form .field-tip {
            position: absolute;
            top: 100%;
            /* 左沿对齐输入框整列而不是以问号为中点：居中会让气泡左右都探出输入框 */
            left: calc(-1 * var(--help-icon-x));
            z-index: 10;
            /* 视觉间距用透明内边距撑，别用 top 偏移：气泡是问号的子元素，留缝会让鼠标移进气泡时中途掉 hover */
            padding-top: 6px;
            width: max-content;
            max-width: min(240px, calc(100vw - 48px));
            font-family: "Oxygen";
            font-size: 0.78rem;
            font-weight: 400;
            line-height: 1.5;
            text-align: left;
            color: #4f586b;
            cursor: auto;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.15s ease;
        }

        params-form .field-tip-body {
            display: block;
            padding: 8px 10px;
            background-color: #ffffff;
            border: 1px solid #ced4da;
            border-radius: 8px;
            box-shadow: 0 8px 24px rgba(66, 110, 175, 0.18);
        }

        params-form .field-tip--warning .field-tip-body {
            color: #d93026;
        }

        /* :visited 单独给色，否则点过之后变成浏览器默认的紫色 */
        params-form .field-tip a,
        params-form .field-tip a:visited {
            color: #1c66e5;
        }

        /* keep-all 让中文链接只在空格处折行：短语（如「了解更多」）不会被腰斩，长链接（含空格）仍能折成多行不撑破气泡 */
        params-form .field-tip a {
            word-break: keep-all;
        }

        params-form .field-help:hover .field-tip,
        params-form .field-help:focus-visible .field-tip {
            opacity: 1;
            visibility: visible;
        }

        /* .collapsible-content 是 overflow:hidden，不放开裁切的话气泡会在框外被切掉 */
        params-form:not(.collapsed):has(.field-help:hover, .field-help:focus-visible) .collapsible-content {
            overflow: visible;
        }

        params-form .form-control {
            width: auto;
            min-width: 0;
            flex: 1;
            padding: 8px;
            border: 1px solid #ced4da;
            border-top-right-radius: 8px;
            border-bottom-right-radius: 8px;
            color: #4f586b;
        }

        params-form .input-group:has(.toggle-password-btn) .form-control {
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
            border-right: none;
        }

        params-form .toggle-password-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            padding: 0;
            border: 1px solid #ced4da;
            border-left: none;
            border-top-right-radius: 8px;
            border-bottom-right-radius: 8px;
            background: #fff;
            cursor: pointer;
            font-size: 0.85rem;
            color: #4f586b;
            flex-shrink: 0;
        }

        params-form .toggle-password-btn:hover {
            background-color: #f2f5fc;
        }

        params-form .room-type-select {
            width: var(--label-w);
            flex-shrink: 0;
            box-sizing: content-box;
            appearance: none;
            color: inherit;
            background-color: #f2f5fc;
            padding: 8px;
            border: 1px solid #ced4da;
            border-right: none;
            border-radius: 8px 0 0 8px;
            font-size: 0.85rem;
            font-family: "Oxygen";
            cursor: pointer;
        }

        params-form .input-group:has(.room-type-select) {
            position: relative;
        }

        params-form .input-group:has(.room-type-select)::after {
            content: '';
            position: absolute;
            left: calc(var(--label-w) - 10px);
            top: 50%;
            transform: translateY(-50%);
            border-left: 4px solid transparent;
            border-right: 4px solid transparent;
            border-top: 5px solid #4f586b;
            pointer-events: none;
        }

        params-form .form-select {
            width: auto;
            min-width: 0;
            flex: 1;
            padding: 8px;
            border: 1px solid #ced4da;
            border-radius: 0 8px 8px 0;
            color: #4f586b;
            font-size: 0.85rem;
            background: #fff;
        }

        params-form .advanced-section {
            margin-top: 14px;
            padding-top: 12px;
            border-top: 0.5px solid #ced4da;
        }

        params-form .advanced-header {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.85rem;
        }

        params-form .advanced-header label {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
        }

        params-form .advanced-section:not(.open) .collapse-icon {
            transform: rotate(-90deg);
        }

        params-form .advanced-content {
            display: none;
        }

        params-form .advanced-section.open .advanced-content {
            display: block;
        }

        params-form .advanced-note {
            display: block;
            margin-top: 6px;
            font-size: 0.8rem;
        }

        /* Collapsible Configuration */
        .collapsible-header {
            cursor: pointer;
            user-select: none;
            display: flex;
            align-items: center;
        }

        .collapse-icon {
            margin-left: auto;
            font-size: 0.7rem;
            transition: transform 0.25s ease;
        }

        .collapsed .collapse-icon {
            transform: rotate(-90deg);
        }

        .collapsible-content {
            /* flow-root 撑出 BFC：不加的话 .input-list 的 margin-top 会穿出去，悬停问号把 overflow 放开时高度会跳 8px */
            display: flow-root;
            overflow: hidden;
            transition: max-height 0.3s ease, opacity 0.3s ease;
            max-height: 1000px;
            opacity: 1;
        }

        .collapsed .collapsible-content {
            max-height: 0;
            opacity: 0;
        }

        /* 窄屏下两列并排会把输入框压到 40px 上下（390px 视口只看得见 5 个字符），改成一行一项 */
        @media screen and (max-width: 600px) {
            params-form .input-list {
                flex-direction: column;
                row-gap: 8px;
            }

            params-form .input-group {
                flex-basis: 100%;
            }
        }
    `;
    document.head.appendChild(style);
}

paramsFormTemplate.innerHTML = `
  <section>
    <h3 class="collapsible-header"><span class="step-badge">1</span><span data-i18n="params.configuration">Configuration</span><span class="collapse-icon">▼</span></h3>
    <div class="collapsible-content">
    <div class="input-list" id="app-id-row">
      <div class="input-group">
        <label for="sdk-app-id">
          <span data-i18n="params.sdkAppId">SDKAppId</span>
          <span class="field-help" tabindex="0" aria-describedby="tip-sdk-app-id"
            >?<span class="field-tip" id="tip-sdk-app-id" role="tooltip"
              ><span class="field-tip-body"
                ><span data-i18n="params.getFrom">Get SDKAppId and SDKSecretKey from</span>
                <a
                  target="_top"
                  href="https://console.trtc.io/?quickclaim=engine_trial"
                  data-i18n-href="params.trtcConsoleHref"
                  data-i18n="params.trtcConsole"
                >TRTC Console</a
                ></span
              ></span
            ></span
          >
        </label>
        <input
          id="sdk-app-id"
          type="text"
          inputmode="numeric"
          class="form-control"
          data-i18n-placeholder="params.sdkAppId"
          placeholder="SDKAppId"
        />
      </div>
      <div class="input-group">
        <label for="sdk-secret-key">
          <span data-i18n="params.sdkSecretKey">SDKSecretKey</span>
          <span class="field-help" tabindex="0" aria-describedby="tip-sdk-secret-key"
            >?<span class="field-tip field-tip--warning" id="tip-sdk-secret-key" role="tooltip"
              ><span class="field-tip-body"
                ><span data-i18n="params.warning">Note: This demo is for demonstration purposes only. Before
                official launch, please migrate SDKSecretKey and the UserSig calculation code
                to your own backend server to avoid unauthorized traffic use caused
                by the key leakage.</span>
                <a target="_top" href="https://trtc.io/document/35166"
                  data-i18n-href="params.learnMoreHref"
                  data-i18n="params.learnMore"
                >Learn More</a
                ></span
              ></span
            ></span
          >
        </label>
        <input
          id="sdk-secret-key"
          type="password"
          class="form-control"
          data-i18n-placeholder="params.sdkSecretKey"
          placeholder="SDKSecretKey"
        />
        <button type="button" class="toggle-password-btn" data-i18n-title="params.showHide" title="Show/Hide">👁</button>
      </div>
    </div>
    <p class="app-id-switch">
      <span class="test-app-note" data-i18n="params.testAppNote">Using the test SDKAppId: each call is limited to 6 minutes and you will be removed automatically when time is up.</span>
      <button type="button" class="app-id-switch-link" id="app-id-switch-link"><span class="link-use-own" data-i18n="params.useOwnAppId">Use my own SDKAppId</span><span class="link-use-test" data-i18n="params.useTestAppId">Use the test SDKAppId</span></button>
    </p>
    <div class="input-list">
      <div class="input-group">
        <label for="user-id" data-i18n="params.userId">UserId</label>
        <input id="user-id" type="text" class="form-control" />
      </div>
      <div class="input-group">
        <select id="room-id-type" class="room-type-select" aria-label="Room ID type">
          <option value="num" data-i18n="params.roomId">RoomId</option>
          <option value="str" data-i18n="params.strRoomId">StrRoomId</option>
        </select>
        <input id="room-id" type="text" inputmode="numeric" class="form-control" />
      </div>
    </div>
    <div class="advanced-section" id="advanced-section">
      <div class="advanced-header">
        <label for="advanced-toggle"><input type="checkbox" id="advanced-toggle"><span data-i18n="params.advanced">Advanced enter room options</span></label>
        <span class="collapse-icon">▼</span>
      </div>
      <div class="advanced-content">
        <div class="input-list">
          <div class="input-group">
            <label for="enter-scene">scene</label>
            <select id="enter-scene" class="form-select">
              <option value="rtc">rtc</option>
              <option value="live">live</option>
            </select>
          </div>
          <div class="input-group">
            <label for="enter-role">role</label>
            <select id="enter-role" class="form-select">
              <option value="" data-i18n="params.unset">Not set</option>
              <option value="anchor">anchor</option>
              <option value="audience">audience</option>
            </select>
          </div>
        </div>
        <div class="input-list">
          <div class="input-group">
            <label for="enter-private-map-key">privateMapKey</label>
            <input id="enter-private-map-key" type="text" class="form-control" />
          </div>
        </div>
        <span class="note advanced-note" data-i18n="params.advancedNote">scene defaults to rtc. These options are sent with enterRoom and added to the invite link; leave role or privateMapKey unset to skip them.</span>
      </div>
    </div>
    </div>
  </section>
`;

class ParamsForm extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.appendChild(paramsFormTemplate.content.cloneNode(true));
        const header = this.querySelector('.collapsible-header');
        header.addEventListener('click', () => this.toggleCollapse());

        const toggleBtn = this.querySelector('.toggle-password-btn');
        const secretKeyInput = this.querySelector('#sdk-secret-key');
        toggleBtn.addEventListener('click', () => {
            const isPassword = secretKeyInput.type === 'password';
            secretKeyInput.type = isPassword ? 'text' : 'password';
            toggleBtn.textContent = isPassword ? '🙈' : '👁';
        });

        if (localStorage.getItem(USE_OWN_APP_ID_KEY) !== '0') {
            this.classList.add('own-app-id');
        }
        this.querySelector('#app-id-switch-link').addEventListener('click', () => {
            this.classList.toggle('own-app-id');
            localStorage.setItem(USE_OWN_APP_ID_KEY, this.classList.contains('own-app-id') ? '1' : '0');
        });

        // 问号在 label 里，点击默认会转发给输入框，移动端会顺带弹出键盘
        this.querySelectorAll('.field-help').forEach((el) => {
            el.addEventListener('click', (e) => e.preventDefault());
        });

        const roomTypeSelect = this.querySelector('#room-id-type');
        const roomIdInput = this.querySelector('#room-id');
        const updateRoomInput = () => {
            const isStringRoom = roomTypeSelect.value === 'str';
            roomIdInput.inputMode = isStringRoom ? 'text' : 'numeric';
            roomIdInput.maxLength = isStringRoom ? 64 : 10;
            roomIdInput.placeholder = t(isStringRoom ? 'params.strRoomIdPlaceholder' : 'params.roomIdPlaceholder');
            roomIdInput.title = roomIdInput.placeholder;
        };
        // 换房型后旧值属于另一种房间号，留着会进错房
        roomTypeSelect.addEventListener('change', () => {
            roomIdInput.value = '';
            updateRoomInput();
        });
        document.addEventListener('lang-changed', updateRoomInput);
        updateRoomInput();

        const advancedSection = this.querySelector('#advanced-section');
        const advancedToggle = this.querySelector('#advanced-toggle');
        advancedToggle.addEventListener('change', () => {
            advancedSection.classList.toggle('open', advancedToggle.checked);
        });
    }

    toggleCollapse() {
        this.classList.toggle('collapsed');
    }

    collapse() {
        this.classList.add('collapsed');
    }

    expand() {
        this.classList.remove('collapsed');
    }
}

window.customElements.define('params-form', ParamsForm);
