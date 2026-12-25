/** 页面内的消息列表：状态由 util/message-panel.js 攒批后通知，这里只负责画最近若干行。 */
(function () {
  const FILTERS = ['all', 'sei', 'custom'];

  const ICONS = {
    pause: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M5.5 4.5h3v11h-3zM11.5 4.5h3v11h-3z"/></svg>',
    play: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M6 4.5l9 5.5-9 5.5z"/></svg>',
    clear: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 6h12M8 6V4.5h4V6M6 6l.7 10h6.6L14 6M9 9v4M11 9v4"/></svg>',
  };

  class MessageLog extends HTMLElement {
    constructor() {
      super();
      this.rowNodes = new Map();
      this.expandedIds = new Set();
      this.atBottom = true;
      this.newCount = 0;
      this.lastTotal = 0;
      this.frozenRows = null;
      this.loadEarlierPending = false;
    }

    connectedCallback() {
      this.innerHTML = `
        <div class="message-log-card">
          <div class="message-log-toolbar">
            <span class="message-log-count" id="count"></span>
            <div class="message-log-actions">
              <button class="log-icon-btn" id="pause-btn">${ICONS.pause}</button>
              <button class="log-icon-btn" id="clear-btn">${ICONS.clear}</button>
              <button class="log-toggle-btn" id="raw-btn"><span id="raw-label"></span></button>
              <button class="log-toggle-btn" id="toggle-btn">
                <span id="toggle-label"></span><span class="log-badge" id="badge" hidden></span>
              </button>
            </div>
          </div>
          <div class="message-log-body" id="body">
            <div class="message-log-filters" id="filter-bar"></div>
            <div class="message-log-status">
              <span id="status"></span>
              <button class="message-link-btn" id="earlier-btn" hidden></button>
              <span class="message-muted-hint" id="extra-hint"></span>
            </div>
            <div class="message-log-list-wrap">
              <div class="message-log-list" id="list">
                <div class="message-log-empty" id="empty"></div>
              </div>
              <button class="message-new-btn" id="new-btn" hidden></button>
            </div>
          </div>
        </div>
      `;

      this.body = this.$('body');
      this.list = this.$('list');
      this.count = this.$('count');
      this.status = this.$('status');
      this.empty = this.$('empty');
      this.earlierBtn = this.$('earlier-btn');
      this.extraHint = this.$('extra-hint');
      this.newBtn = this.$('new-btn');
      this.badge = this.$('badge');
      this.toggleBtn = this.$('toggle-btn');
      this.toggleLabel = this.$('toggle-label');
      this.rawBtn = this.$('raw-btn');
      this.rawLabel = this.$('raw-label');
      this.pauseBtn = this.$('pause-btn');

      this.filterBtns = FILTERS.map(kind => {
        const btn = document.createElement('button');
        btn.className = 'message-filter-btn';
        btn.dataset.kind = kind;
        btn.addEventListener('click', () => {
          window.MessagePanel.setFilter(kind);
          this.atBottom = true;
          this.newCount = 0;
        });
        this.$('filter-bar').appendChild(btn);
        return btn;
      });

      this.pauseBtn.addEventListener('click', () => {
        const state = window.MessagePanel.getState();
        if (!state.paused) this.frozenRows = this.currentRows(state);
        else this.frozenRows = null;
        window.MessagePanel.togglePaused();
        if (state.paused) {
          this.atBottom = true;
          this.newCount = 0;
          this.scrollToBottom();
        }
      });
      this.$('clear-btn').addEventListener('click', () => {
        this.rowNodes.clear();
        this.frozenRows = null;
        this.newCount = 0;
        window.MessagePanel.clear();
      });
      this.toggleBtn.addEventListener('click', () => window.MessagePanel.toggleVisible());
      this.rawBtn.addEventListener('click', () => window.MessagePanel.toggleRaw());
      this.earlierBtn.addEventListener('click', () => {
        this.loadEarlierPending = true;
        this.atBottom = false;
        window.MessagePanel.bumpRenderLimit();
      });
      this.newBtn.addEventListener('click', () => this.scrollToBottom());
      this.list.addEventListener('scroll', () => {
        const el = this.list;
        this.atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
        if (this.atBottom) this.newCount = 0;
        this.renderControls(window.MessagePanel.getState());
      }, { passive: true });

      this.unsubscribe = window.MessagePanel.subscribe(state => this.render(state));
      this.onLangChanged = () => {
        this.applyTexts();
        this.render(window.MessagePanel.getState());
      };
      document.addEventListener('lang-changed', this.onLangChanged);
    }

    disconnectedCallback() {
      this.unsubscribe?.();
      document.removeEventListener('lang-changed', this.onLangChanged);
    }

    $(id) {
      return this.querySelector(`#${id}`);
    }

    applyTexts() {
      const state = window.MessagePanel.getState();
      this.empty.textContent = t('messageLog.empty');
      this.rawLabel.textContent = state.showRaw ? t('messageLog.showDecoded') : t('messageLog.showRaw');
      this.pauseBtn.title = state.paused ? t('messageLog.resume') : t('messageLog.pause');
      this.$('clear-btn').title = t('messageLog.clear');
      this.filterBtns.forEach(btn => {
        btn.textContent = t(`messageLog.filter.${btn.dataset.kind}`);
      });
    }

    filteredRows(state) {
      return state.filter === 'all' ? state.rows : state.rows.filter(row => row.kind === state.filter);
    }

    currentRows(state) {
      if (state.paused) return this.frozenRows || [];
      return this.filteredRows(state).slice(-state.renderLimit);
    }

    scrollToBottom() {
      this.atBottom = true;
      this.newCount = 0;
      this.list.scrollTop = this.list.scrollHeight;
      this.renderControls(window.MessagePanel.getState());
    }

    createRow(row) {
      const node = document.createElement('div');
      node.className = 'message-row';
      const meta = document.createElement('div');
      meta.className = 'message-meta';
      const kind = document.createElement('span');
      kind.className = `kind-tag ${row.kind}`;
      const repeat = document.createElement('span');
      repeat.className = 'repeat-tag';
      const time = document.createElement('span');
      time.className = 'message-time';
      const user = document.createElement('span');
      user.className = 'message-user';
      const metaInfo = document.createElement('span');
      metaInfo.className = 'message-meta-info';
      meta.append(kind, repeat, time, user, metaInfo);
      const content = document.createElement('div');
      content.className = 'message-content';
      const expand = document.createElement('button');
      expand.className = 'message-expand-btn';
      expand.addEventListener('click', () => {
        if (this.expandedIds.has(row.id)) this.expandedIds.delete(row.id);
        else this.expandedIds.add(row.id);
        this.render(window.MessagePanel.getState());
      });
      node.append(meta, content, expand);
      return { node, kind, repeat, time, user, metaInfo, content, expand };
    }

    updateRow(entry, row, state) {
      const text = state.showRaw ? row.raw : row.content;
      entry.kind.textContent = t(`messageLog.kind.${row.kind}`);
      entry.repeat.textContent = row.count > 1 ? t('messageLog.repeat', { count: row.count }) : '';
      entry.repeat.hidden = row.count <= 1;
      entry.time.textContent = row.count > 1 ? `${row.time} ~ ${row.lastTime}` : row.time;
      entry.user.textContent = row.userId;
      entry.metaInfo.textContent = row.meta;
      entry.metaInfo.hidden = !row.meta;
      entry.content.textContent = text;
      entry.content.classList.toggle('expanded', this.expandedIds.has(row.id));
      entry.expand.hidden = text.length <= 120;
      entry.expand.textContent = this.expandedIds.has(row.id) ? t('messageLog.collapse') : t('messageLog.expand');
    }

    renderRows(state) {
      const rows = this.currentRows(state);
      const entries = rows.map(row => {
        let entry = this.rowNodes.get(row.id);
        if (!entry) {
          entry = this.createRow(row);
          this.rowNodes.set(row.id, entry);
        }
        this.updateRow(entry, row, state);
        return entry;
      });
      const keepIds = new Set(rows.map(row => row.id));
      this.rowNodes.forEach((entry, id) => {
        if (!keepIds.has(id)) this.rowNodes.delete(id);
      });

      const prevTop = this.list.scrollTop;
      const prevHeight = this.list.scrollHeight;
      this.list.replaceChildren(this.empty, ...entries.map(entry => entry.node));
      this.empty.hidden = rows.length > 0;
      if (this.atBottom && !state.paused) {
        this.list.scrollTop = this.list.scrollHeight;
      } else {
        const topShift = this.loadEarlierPending ? this.list.scrollHeight - prevHeight : 0;
        this.list.scrollTop = prevTop + topShift;
      }
      this.loadEarlierPending = false;
    }

    renderControls(state) {
      this.body.hidden = !state.visible;
      this.toggleLabel.textContent = state.visible ? t('messageLog.hide') : t('messageLog.show');
      this.toggleBtn.classList.toggle('active', state.visible);
      this.rawLabel.textContent = state.showRaw ? t('messageLog.showDecoded') : t('messageLog.showRaw');
      this.rawBtn.classList.toggle('active', state.showRaw);
      this.badge.hidden = state.unread === 0;
      this.badge.textContent = state.unread > 99 ? '99+' : String(state.unread);
      this.count.textContent = t('messageLog.total', { count: state.total, rate: state.rate });
      this.pauseBtn.innerHTML = state.paused ? ICONS.play : ICONS.pause;
      this.pauseBtn.classList.toggle('active', state.paused);
      this.pauseBtn.title = state.paused ? t('messageLog.resume') : t('messageLog.pause');
      this.filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.kind === state.filter));

      const filteredCount = this.filteredRows(state).length;
      const shown = this.currentRows(state).length;
      const hiddenCount = filteredCount - this.filteredRows(state).slice(-state.renderLimit).length;
      this.status.className = state.paused ? 'message-paused-hint' : '';
      this.status.textContent = state.paused
        ? t('messageLog.paused', { count: this.newCount })
        : t('messageLog.rows', { count: shown, rows: filteredCount });
      this.earlierBtn.hidden = hiddenCount <= 0 || state.paused;
      this.earlierBtn.textContent = t('messageLog.loadEarlier', { count: hiddenCount });
      const hints = [];
      if (state.dropped > 0) hints.push(t('messageLog.dropped', { count: state.dropped }));
      if (state.overflow > 0) hints.push(t('messageLog.overflow', { count: state.overflow }));
      this.extraHint.textContent = hints.join(' · ');
      this.newBtn.hidden = this.newCount <= 0 || state.paused || this.atBottom || !state.visible;
      this.newBtn.textContent = `${t('messageLog.newMessages', { count: this.newCount })} ↓`;
    }

    render(state) {
      const delta = state.total - this.lastTotal;
      this.lastTotal = state.total;
      if (state.visible && (state.paused || !this.atBottom) && delta > 0) this.newCount += delta;
      this.applyTexts();
      this.renderRows(state);
      this.renderControls(state);
    }
  }

  customElements.define('message-log', MessageLog);
}());
