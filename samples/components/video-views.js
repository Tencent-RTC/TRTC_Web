const videoViewsTemplate = document.createElement('template');

// Inject global video constraint style to prevent horizontal scrollbar in iframe
if (!document.getElementById('video-views-style')) {
    const style = document.createElement('style');
    style.id = 'video-views-style';
    style.textContent = `
        .video-container {
            max-width: 100%;
            overflow: hidden;
        }
        .video-sub-container {
            max-width: 100%;
            box-sizing: border-box;
        }
        .video-view {
            max-width: 100%;
            overflow: hidden;
        }
        .video-view video {
            max-width: 100%;
            height: auto;
        }
        body.in-iframe main {
            overflow-x: hidden;
        }
    `;
    document.head.appendChild(style);
}

videoViewsTemplate.innerHTML = `
  <div class="video-container">
    <div class="video-sub-container" id="video-local-container">
      <div class="video-head"><h2></h2></div>
      <div class="video-view"><div class="video-placeholder"></div></div>
    </div>
    <div class="video-sub-container" id="video-remote-container">
      <div class="video-head"><h2></h2><span class="video-user-id"></span></div>
      <div class="video-view"><div class="video-placeholder"></div></div>
    </div>
  </div>
`;

// 占位文案挂 data-i18n，页面切语言时 applyI18n 会自动刷新（组件用的是 light DOM）
function setVideoPlaceholder(el, key) {
    el.setAttribute('data-i18n', key);
    el.textContent = t(key);
}

// 编码统计浮层用的样式。只在页面用上 stats 能力时才注入，
// 没开的页面 head 里不会多出这一段
function ensureVideoStatsStyle() {
    if (document.getElementById('video-stats-style')) return;
    const style = document.createElement('style');
    style.id = 'video-stats-style';
    style.textContent = `
        .video-stats-btn {
            position: absolute;
            top: 8px;
            right: 8px;
            /* 浮层铺满整个画面，按钮要压在它上面才点得到，否则展开后只能靠 Esc 关 */
            z-index: 3;
            display: none;
            align-items: center;
            justify-content: center;
            width: 26px;
            height: 26px;
            padding: 0;
            border: none;
            border-radius: 6px;
            background-color: rgba(0, 0, 0, 0.5);
            color: #ffffff;
            cursor: pointer;
            transition: background-color 0.15s ease;
        }
        .video-stats-btn:hover {
            background-color: rgba(0, 0, 0, 0.75);
        }
        .video-view.stats-on .video-stats-btn {
            display: inline-flex;
        }
        .video-stats-overlay {
            position: absolute;
            inset: 0;
            z-index: 2;
            display: none;
            padding: 11px 13px 13px;
            overflow-y: auto;
            background-color: rgba(14, 18, 26, 0.92);
            color: #ffffff;
            font-family: "Oxygen", sans-serif;
            font-size: 0.78rem;
            line-height: 1.5;
            font-variant-numeric: tabular-nums;
        }
        .video-stats-overlay.open {
            display: block;
        }
        /* 浮层是半透明的，无流时底下的 "No remote video" 占位文案会透出来，跟浮层里的空状态打架 */
        .video-view:has(.video-stats-overlay.open) .video-placeholder {
            display: none;
        }
        .video-stats-title {
            margin-bottom: 7px;
            font-size: 0.7rem;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #8b95a8;
        }
        .video-stats-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 3px;
        }
        .video-stats-row > span:first-child {
            color: #b9c1d1;
        }
        .video-stats-row > span:last-child {
            text-align: right;
        }
        .video-stats-user {
            margin-bottom: 3px;
            word-break: break-all;
        }
        .video-stats-divider {
            height: 1px;
            margin: 7px 0;
            background-color: #39404f;
        }
        .video-stats-empty {
            color: #8b95a8;
        }
    `;
    document.head.appendChild(style);
}

const VIDEO_STATS_ICON = `<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
      <rect x="2" y="9" width="3" height="5" rx="0.8" />
      <rect x="6.5" y="5" width="3" height="9" rx="0.8" />
      <rect x="11" y="2" width="3" height="12" rx="0.8" />
    </svg>`;

class VideoViews extends HTMLElement {
    constructor() {
        super();
        this._statsData = { local: null, remote: null };
        this._statsOpen = { local: false, remote: false };
        this._statsNodes = {};
    }

    connectedCallback() {
        this.style.width = '100%';
        const clone = videoViewsTemplate.content.cloneNode(true);

        const localTitle = this.getAttribute('local-title') || t('video.localVideo');
        const remoteTitle = this.getAttribute('remote-title') || t('video.remoteVideo');
        const localId = this.getAttribute('local-id') || 'local-video-view';
        const remoteId = this.getAttribute('remote-id') || 'remote-video-view';
        const localPlaceholderKey = this.getAttribute('local-placeholder-key') || 'video.cameraOff';
        const remotePlaceholderKey = this.getAttribute('remote-placeholder-key') || 'video.noRemoteCamera';

        const localContainer = clone.getElementById('video-local-container');
        localContainer.querySelector('h2').textContent = localTitle;
        localContainer.querySelector('h2').classList.add('local-title');
        localContainer.querySelector('.video-view').id = localId;
        setVideoPlaceholder(localContainer.querySelector('.video-placeholder'), localPlaceholderKey);
        localContainer.removeAttribute('id');

        const remoteContainer = clone.getElementById('video-remote-container');
        remoteContainer.querySelector('h2').textContent = remoteTitle;
        remoteContainer.querySelector('h2').classList.add('remote-title');
        remoteContainer.querySelector('.video-view').id = remoteId;
        setVideoPlaceholder(remoteContainer.querySelector('.video-placeholder'), remotePlaceholderKey);
        remoteContainer.removeAttribute('id');

        this.appendChild(clone);

        if (this.hasAttribute('stats')) this._initStats(localId, remoteId);
    }

    disconnectedCallback() {
        if (this._onLangChanged) document.removeEventListener('lang-changed', this._onLangChanged);
        if (this._onStatsKeydown) document.removeEventListener('keydown', this._onStatsKeydown);
    }

    /**
     * 更新某一侧的统计数据，由 STATISTICS 事件每 2s 驱动一次
     * @param {'local'|'remote'} side - local 对应上行（推流），remote 对应下行（拉流）
     * @param {Object} data - 本地传 { videos, audio, rtt, upLoss, bytesSent }，远端传 { users, downLoss, bytesReceived }
     */
    updateStats(side, data) {
        this._statsData[side] = data;
        // 浮层收起时不必渲染，展开时现算，省掉每次事件的重排
        if (this._statsOpen[side]) this._renderStats(side);
    }

    /**
     * 进房后打开统计入口，退房后关闭并清空数据
     * @param {boolean} enabled
     */
    setStatsEnabled(enabled) {
        ['local', 'remote'].forEach((side) => {
            const node = this._statsNodes[side];
            if (!node) return;
            node.view.classList.toggle('stats-on', enabled);
            if (!enabled) this._closeStats(side);
        });
        // 每次切换都当新会话处理：退房瞬间可能还有一次残留事件写进来
        this._statsData = { local: null, remote: null };
    }

    _initStats(localId, remoteId) {
        ensureVideoStatsStyle();
        [['local', localId], ['remote', remoteId]].forEach(([side, id]) => {
            const view = this.querySelector(`#${id}`);
            if (!view) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'video-stats-btn';
            button.innerHTML = VIDEO_STATS_ICON;
            button.addEventListener('click', () => this._toggleStats(side));
            const overlay = document.createElement('div');
            overlay.className = 'video-stats-overlay';
            view.appendChild(button);
            view.appendChild(overlay);
            this._statsNodes[side] = { view, button, overlay };
        });
        this._updateStatsButtonLabels();

        this._onLangChanged = () => {
            this._updateStatsButtonLabels();
            ['local', 'remote'].forEach((side) => {
                if (this._statsOpen[side]) this._renderStats(side);
            });
        };
        document.addEventListener('lang-changed', this._onLangChanged);

        this._onStatsKeydown = (event) => {
            if (event.key !== 'Escape') return;
            this._closeStats('local');
            this._closeStats('remote');
        };
        document.addEventListener('keydown', this._onStatsKeydown);
    }

    _toggleStats(side) {
        if (this._statsOpen[side]) this._closeStats(side);
        else this._openStats(side);
    }

    _openStats(side) {
        const node = this._statsNodes[side];
        if (!node) return;
        this._statsOpen[side] = true;
        node.overlay.classList.add('open');
        this._updateStatsButtonLabels();
        this._renderStats(side);
    }

    _closeStats(side) {
        const node = this._statsNodes[side];
        if (!node || !this._statsOpen[side]) return;
        this._statsOpen[side] = false;
        node.overlay.classList.remove('open');
        this._updateStatsButtonLabels();
    }

    _updateStatsButtonLabels() {
        ['local', 'remote'].forEach((side) => {
            const node = this._statsNodes[side];
            if (!node) return;
            const label = t(this._statsOpen[side] ? 'stats.hide' : 'stats.show');
            node.button.title = label;
            node.button.setAttribute('aria-label', label);
            node.button.setAttribute('aria-expanded', String(this._statsOpen[side]));
        });
    }

    _renderStats(side) {
        const node = this._statsNodes[side];
        if (!node) return;
        node.overlay.innerHTML = side === 'local' ? this._buildLocalStats() : this._buildRemoteStats();
    }

    _buildLocalStats() {
        const data = this._statsData.local;
        const videos = (data && data.videos) || [];
        const audio = (data && data.audio) || {};
        if (!videos.length && !(audio.bitrate > 0)) {
            return `<div class="video-stats-empty">${t('stats.waitingLocal')}</div>`;
        }
        let html = `<div class="video-stats-title">${t('stats.localUplink')}</div>`;
        videos.forEach((video, index) => {
            if (index > 0) html += '<div class="video-stats-divider"></div>';
            html += this._statsVideoRows(video);
        });
        if (audio.bitrate > 0) html += this._statsRow(t('stats.audioBitrate'), `${Math.round(audio.bitrate)} kbps`);
        html += '<div class="video-stats-divider"></div>';
        html += this._statsRow(t('stats.rtt'), `${data.rtt} ms`);
        html += this._statsRow(t('stats.uplinkLoss'), `${data.upLoss} %`);
        html += this._statsRow(t('stats.sent'), this._formatBytes(data.bytesSent));
        return html;
    }

    _buildRemoteStats() {
        const data = this._statsData.remote;
        const users = (data && data.users) || [];
        let html = `<div class="video-stats-title">${t('stats.remoteDownlink')}</div>`;
        if (!users.length) return html + `<div class="video-stats-empty">${t('stats.waitingRemote')}</div>`;
        users.forEach((user, index) => {
            if (index > 0) html += '<div class="video-stats-divider"></div>';
            html += `<div class="video-stats-user">${this._escape(user.userId)}</div>`;
            (user.video || []).forEach((video) => {
                html += this._statsVideoRows(video);
            });
            if (user.audio && user.audio.bitrate > 0) {
                html += this._statsRow(t('stats.audioBitrate'), `${Math.round(user.audio.bitrate)} kbps`);
            }
        });
        html += '<div class="video-stats-divider"></div>';
        html += this._statsRow(t('stats.downlinkLoss'), `${data.downLoss} %`);
        html += this._statsRow(t('stats.received'), this._formatBytes(data.bytesReceived));
        return html;
    }

    _statsVideoRows(video) {
        // SDK 给的 bitrate / frameRate 是浮点数，直接渲染会出现 414.749 kbps 这种噪声
        return this._statsRow(`${t('stats.video')} · ${video.videoType}`, `${video.width}×${video.height}`)
            + this._statsRow(t('stats.frameRate'), `${Math.round(video.frameRate)} fps`)
            + this._statsRow(t('stats.videoBitrate'), `${Math.round(video.bitrate)} kbps`);
    }

    _statsRow(label, value) {
        return `<div class="video-stats-row"><span>${label}</span><span>${value}</span></div>`;
    }

    _formatBytes(bytes) {
        if (!bytes) return '0 B';
        const units = ['B', 'KB', 'MB', 'GB', 'TB'];
        let value = bytes;
        let index = 0;
        while (value >= 1024 && index < units.length - 1) {
            value /= 1024;
            index += 1;
        }
        return `${index === 0 ? value : value.toFixed(1)} ${units[index]}`;
    }

    // userId 由对端决定，可能含 < > 等字符，拼进 innerHTML 前必须转义
    _escape(text) {
        return String(text).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        }[char]));
    }
}

window.customElements.define('video-views', VideoViews);
