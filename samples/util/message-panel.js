/**
 * 页面内消息列表的共享状态：攒批写入、相邻相同内容合并、限长存储。
 * 页面按需引入，纯静态 demo 没有框架，用订阅回调通知消息组件重画。
 */
(function () {
  const MAX_STORED_ROWS = 1000;
  const MAX_PENDING = 2000;
  const MAX_CONTENT = 512;
  const FLUSH_INTERVAL = 100;
  const VISIBLE_KEY = 'samples-v5-message-log-expanded';

  const listeners = new Set();
  const pending = [];
  const recentTimestamps = [];
  let nextId = 0;
  let flushTimer = null;
  let pendingCount = 0;
  let pendingOverflow = 0;

  const state = {
    rows: [],
    visible: readVisible(),
    paused: false,
    showRaw: false,
    filter: 'all',
    renderLimit: 80,
    unread: 0,
    total: 0,
    dropped: 0,
    overflow: 0,
    rate: 0,
  };

  function readVisible() {
    try {
      return localStorage.getItem(VISIBLE_KEY) !== 'false';
    } catch (e) {
      return true;
    }
  }

  function saveVisible(visible) {
    try {
      localStorage.setItem(VISIBLE_KEY, String(visible));
    } catch (e) {
      // 隐私模式下写不了，隐藏状态只在本次页面有效
    }
  }

  function formatTime(timestamp) {
    const now = new Date(timestamp);
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`;
  }

  function countRecent(now = Date.now()) {
    while (recentTimestamps.length && now - recentTimestamps[0] > 1000) recentTimestamps.shift();
    return recentTimestamps.length;
  }

  function notify() {
    listeners.forEach(fn => fn(state));
  }

  // 每 100ms 只通知一次，60 条/秒时列表也只重画 10 次
  function flush() {
    flushTimer = null;
    const batch = pending.splice(0);
    if (batch.length === 0 && pendingOverflow === 0) return;

    const rows = state.rows.slice();
    for (const item of batch) {
      const last = rows[rows.length - 1];
      if (last && last.kind === item.kind && last.userId === item.userId
        && last.content === item.content && last.raw === item.raw && last.meta === item.meta) {
        rows[rows.length - 1] = { ...last, count: last.count + 1, lastTime: formatTime(item.timestamp) };
      } else {
        rows.push({
          id: ++nextId,
          kind: item.kind,
          userId: item.userId,
          content: item.content,
          raw: item.raw,
          meta: item.meta,
          time: formatTime(item.timestamp),
          lastTime: formatTime(item.timestamp),
          count: 1,
        });
      }
    }
    if (rows.length > MAX_STORED_ROWS) {
      state.dropped += rows.length - MAX_STORED_ROWS;
      rows.splice(0, rows.length - MAX_STORED_ROWS);
    }

    const added = pendingCount;
    pendingCount = 0;
    state.rows = rows;
    state.total += added;
    if (pendingOverflow > 0) {
      state.overflow += pendingOverflow;
      pendingOverflow = 0;
    }
    if (!state.visible) state.unread += added;
    state.rate = countRecent();
    notify();
  }

  function add(message) {
    const timestamp = Date.now();
    recentTimestamps.push(timestamp);
    if (pending.length >= MAX_PENDING) {
      pendingOverflow += 1;
      return;
    }
    pending.push({
      kind: message.kind,
      userId: String(message.userId ?? ''),
      content: String(message.content ?? '').slice(0, MAX_CONTENT),
      raw: String(message.raw ?? '').slice(0, MAX_CONTENT),
      meta: String(message.meta ?? ''),
      timestamp,
    });
    pendingCount += 1;
    if (flushTimer === null) flushTimer = setTimeout(flush, FLUSH_INTERVAL);
  }

  function setVisible(visible) {
    state.visible = visible;
    saveVisible(visible);
    if (visible) state.unread = 0;
    notify();
  }

  function toggleVisible() {
    setVisible(!state.visible);
  }

  function togglePaused() {
    state.paused = !state.paused;
    notify();
  }

  function toggleRaw() {
    state.showRaw = !state.showRaw;
    notify();
  }

  function clear() {
    pending.length = 0;
    pendingCount = 0;
    pendingOverflow = 0;
    recentTimestamps.length = 0;
    state.rows = [];
    state.total = 0;
    state.dropped = 0;
    state.overflow = 0;
    state.unread = 0;
    state.rate = 0;
    notify();
  }

  function setFilter(filter) {
    state.filter = filter;
    state.renderLimit = 80;
    notify();
  }

  function bumpRenderLimit() {
    state.renderLimit += 200;
    notify();
  }

  function subscribe(fn) {
    listeners.add(fn);
    fn(state);
    return () => listeners.delete(fn);
  }

  window.MessagePanel = {
    add,
    setVisible,
    toggleVisible,
    togglePaused,
    toggleRaw,
    clear,
    setFilter,
    bumpRenderLimit,
    subscribe,
    getState: () => state,
  };

  setInterval(() => {
    const rate = countRecent();
    if (rate !== state.rate) {
      state.rate = rate;
      notify();
    }
  }, 1000);
}());
