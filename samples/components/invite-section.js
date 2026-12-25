const inviteSectionTemplate = document.createElement('template');

inviteSectionTemplate.innerHTML = `
  <section>
    <div class="invite-header">
      <h3></h3>
      <span class="field-help" tabindex="0" aria-describedby="invite-tip"
        >?<span class="field-tip" id="invite-tip" role="tooltip"
          ><span class="field-tip-body"><span class="note"></span></span
        ></span
      ></span
    >
    </div>
    <div class="copy">
      <div class="invite-actions">
        <button id="invite-btn" class="invite-action-btn" data-clipboard-target="#invite-url" title="Copy invite link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
        </button>
        <button id="invite-open-btn" class="invite-action-btn" title="Open invite link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </button>
      </div>
      <input id="invite-url" class="invite-input" readonly />
    </div>
  </section>
`;

class InviteSection extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const clone = inviteSectionTemplate.content.cloneNode(true);
        clone.querySelector('h3').textContent = this._resolveTitle();
        clone.querySelector('.note').textContent = this._resolveNote();
        this.appendChild(clone);
        // 默认不占位置，进房拿到邀请链接后由 refreshLink 打开
        this.style.display = 'none';
        // 默认文案要跟着语言变 —— 各页脚本只刷新 h3、不管 .note，气泡里的说明会停在初始语言。
        // 页面若用自定义文案，它的 lang-changed 监听在组件之后注册，会在本回调之后覆盖，不会被冲掉。
        document.addEventListener('lang-changed', () => this._applyTexts());
    }

    _resolveTitle() {
        // 传 i18n key 或直接传文案都行：t() 找不到 key 时会原样返回
        return t(this.getAttribute('data-title') || this.getAttribute('title') || 'invite.defaultTitle');
    }

    _resolveNote() {
        return t(this.getAttribute('data-note') || this.getAttribute('note') || 'invite.defaultNote');
    }

    _applyTexts() {
        const h3 = this.querySelector('h3');
        const note = this.querySelector('.note');
        if (h3) h3.textContent = this._resolveTitle();
        if (note) note.textContent = this._resolveNote();
    }
}

window.customElements.define('invite-section', InviteSection);
