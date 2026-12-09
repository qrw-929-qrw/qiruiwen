// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 公共脚本：图标、请求封装、登录态、迷你播放器与底部导航

const QRW_STORAGE_TOKEN = 'qrw_token';
const QRW_STORAGE_USER = 'qrw_user';
const QRW_STORAGE_SONG = 'qrw_current_song';

const qrwIconPaths = {
  home: '<path d="M3 10.8 12 3l9 7.8V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6L3.2 9.4l6.1-.9z"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/>',
  play: '<path d="M7 4.5 19 12 7 19.5z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor" stroke="none"/>',
  prev: '<path d="M18 5 8 12l10 7z" fill="currentColor" stroke="none"/><rect x="4.5" y="5" width="2.6" height="14" rx="1" fill="currentColor" stroke="none"/>',
  next: '<path d="M6 5l10 7-10 7z" fill="currentColor" stroke="none"/><rect x="16.9" y="5" width="2.6" height="14" rx="1" fill="currentColor" stroke="none"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3C19.5 15.4 12 20 12 20z"/>',
  list: '<path d="M4 6h11M4 12h11M4 18h7"/><circle cx="18.5" cy="6" r="1.4" fill="currentColor"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor"/>',
  back: '<path d="m14.5 5-7 7 7 7"/>',
  right: '<path d="m9.5 5 7 7-7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  more: '<circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/>',
  download: '<path d="M12 3v11m0 0 4-4m-4 4-4-4"/><path d="M4 18h16"/>',
  share: '<circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="m8.2 10.9 7.6-3.8M8.2 13.1l7.6 3.8"/>',
  comment: '<path d="M4 5.5h16v10H9l-4.5 4v-4H4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14.5 5.5 4 4"/>',
  trash: '<path d="M5 7h14M9 7V4.5h6V7m-8 0 1 13h8l1-13"/>',
  chart: '<path d="M4 20V10m5 10V5m5 15v-7m5 7V8"/>',
  scan: '<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/><path d="M4 12h16"/>',
  fire: '<path d="M12 21c4 0 6.5-2.6 6.5-6 0-4.6-4.5-6.4-4.2-11C11 6 8 8.6 8 12c0 1.4.6 2.4 1.3 3.2C9.8 12 11 10.6 12 9.6c0 3.6 1 4.6 1 7 0 1.6-.5 2.8-1 4.4z"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.4"/><path d="M20 5v6h-6"/>',
  logout: '<path d="M14 4H6v16h8"/><path d="M17 8l4 4-4 4M21 12H10"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 5 5L19 7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 12a6.5 6.5 0 0 0 13 0M12 18.5V21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8.2v7.6M9.7 10h3.2a1.7 1.7 0 0 1 0 3.4H9.7"/>',
  crown: '<path d="m4 8 3.6 3L12 5l4.4 6L20 8l-1.6 10H5.6z"/><path d="M5.6 20h12.8"/>',
  music: '<path d="M9.5 18V5.5l11-2v12.3"/><circle cx="7" cy="18" r="2.5"/><circle cx="18" cy="15.8" r="2.5"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>',
  tshirt: '<path d="M9 4 4.5 6.4 6 9.8l1.7-.8V20h8.6V9l1.7.8L19.5 6.4 15 4a3 3 0 0 1-6 0z"/>',
  wave: '<path d="M3 12h1.6l1.5-4.6 2 9.4 2-13.6 2 15 2-10.8 1.5 4.6H21"/>',
  thumb: '<path d="M7 10v10H4V10z"/><path d="M7 10l4-6a2 2 0 0 1 2 2v3h5.2a2 2 0 0 1 2 2.4l-1.3 6A2 2 0 0 1 17 19H7z"/>',
  bell: '<path d="M12 4a5 5 0 0 1 5 5v4l2 3H5l2-3V9a5 5 0 0 1 5-5z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z"/>',
  bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 12v5M15 12v5"/>',
  trophy: '<path d="M6 4h12v4a6 6 0 0 1-12 0z"/><path d="M4 6h2M18 6h2"/><path d="M9 16h6l1 4H8z"/><path d="M7 20h10"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor"/>',
  headphones: '<path d="M3 15v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  droplet: '<path d="M12 2s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  chat: '<circle cx="12" cy="10" r="3.5" fill="currentColor" stroke="none"/><circle cx="6" cy="10" r="2.5" fill="currentColor" stroke="none"/><circle cx="18" cy="10" r="2.5" fill="currentColor" stroke="none"/><path d="M4 14c1.5 3 4.5 5 8 5s6.5-2 8-5"/>',
  musicnote: '<path d="M12 3a4 4 0 0 1 4 4v9"/><circle cx="8" cy="18" r="3" fill="currentColor"/><path d="M16 7v11"/><circle cx="20" cy="15" r="3" fill="currentColor"/>',
  equalizer: '<rect x="3" y="14" width="2.5" height="6" rx="1"/><rect x="7.5" y="8" width="2.5" height="12" rx="1"/><rect x="12" y="4" width="2.5" height="16" rx="1"/><rect x="16.5" y="10" width="2.5" height="10" rx="1"/><rect x="21" y="13" width="2.5" height="7" rx="1"/>'
};

function qrwIcon(qrwName, qrwSize = 20) {
  const qrwPath = qrwIconPaths[qrwName] || '';
  return `<svg viewBox="0 0 24 24" width="${qrwSize}" height="${qrwSize}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${qrwPath}</svg>`;
}

function qrwRenderIcons(qrwRoot = document) {
  qrwRoot.querySelectorAll('[data-qrw-icon]').forEach((qrwEl) => {
    qrwEl.innerHTML = qrwIcon(qrwEl.dataset.qrwIcon, Number(qrwEl.dataset.qrwSize) || 20);
  });
}

function qrwGetToken() {
  return localStorage.getItem(QRW_STORAGE_TOKEN) || '';
}

function qrwSetToken(qrwToken) {
  localStorage.setItem(QRW_STORAGE_TOKEN, qrwToken);
}

function qrwGetUser() {
  try { return JSON.parse(localStorage.getItem(QRW_STORAGE_USER) || 'null'); } catch (qrwErr) { return null; }
}

function qrwSetUser(qrwUser) {
  localStorage.setItem(QRW_STORAGE_USER, JSON.stringify(qrwUser));
}

function qrwClearAuth() {
  localStorage.removeItem(QRW_STORAGE_TOKEN);
  localStorage.removeItem(QRW_STORAGE_USER);
}

async function qrwApi(qrwPath, qrwOptions = {}) {
  const qrwHeaders = { 'Content-Type': 'application/json', ...(qrwOptions.headers || {}) };
  const qrwToken = qrwGetToken();
  if (qrwToken) qrwHeaders.Authorization = 'Bearer ' + qrwToken;
  try {
    const qrwResp = await fetch('/api' + qrwPath, { ...qrwOptions, headers: qrwHeaders });
    const qrwText = await qrwResp.text();
    let qrwJson;
    try {
      qrwJson = JSON.parse(qrwText);
    } catch (qrwParseErr) {
      console.error('[qrw_api_non_json]', qrwPath, qrwResp.status, qrwText.slice(0, 120));
      throw new Error('接口返回的不是 JSON，请通过 http://localhost:8520 打开页面并确认后端已启动');
    }
    console.log('[qrw_api]', qrwPath, qrwJson);
    if (qrwJson.code === 401) {
      qrwClearAuth();
      throw new Error('登录已过期，请重新登录');
    }
    if (qrwJson.code !== 0) throw new Error(qrwJson.msg || '请求失败');
    return qrwJson.data;
  } catch (qrwErr) {
    console.error('[qrw_api_error]', qrwPath, qrwErr.message);
    throw qrwErr;
  }
}

function qrwFormatCount(qrwNum) {
  const qrwValue = Number(qrwNum) || 0;
  if (qrwValue >= 100000000) return (qrwValue / 100000000).toFixed(1) + '亿';
  if (qrwValue >= 10000) return Math.round(qrwValue / 10000) + '万';
  return String(qrwValue);
}

function qrwFormatTime(qrwSeconds) {
  const qrwTotal = Math.max(0, Math.floor(Number(qrwSeconds) || 0));
  const qrwMin = String(Math.floor(qrwTotal / 60)).padStart(2, '0');
  const qrwSec = String(qrwTotal % 60).padStart(2, '0');
  return qrwMin + ':' + qrwSec;
}

let qrwToastTimer = null;
function qrwToast(qrwText) {
  let qrwEl = document.querySelector('.qrw_toast');
  if (!qrwEl) {
    qrwEl = document.createElement('div');
    qrwEl.className = 'qrw_toast';
    document.body.appendChild(qrwEl);
  }
  qrwEl.textContent = qrwText;
  qrwEl.classList.add('qrw_toast_show');
  clearTimeout(qrwToastTimer);
  qrwToastTimer = setTimeout(() => qrwEl.classList.remove('qrw_toast_show'), 1800);
}

function qrwGetCurrentSong() {
  try { return JSON.parse(localStorage.getItem(QRW_STORAGE_SONG) || 'null'); } catch (qrwErr) { return null; }
}

function qrwSaveCurrentSong(qrwSong) {
  localStorage.setItem(QRW_STORAGE_SONG, JSON.stringify(qrwSong));
  try {
    const qrwHistory = JSON.parse(localStorage.getItem('qrw_history') || '[]')
      .filter((qrwItem) => qrwItem.qrw_id !== qrwSong.qrw_id);
    qrwHistory.unshift(qrwSong);
    localStorage.setItem('qrw_history', JSON.stringify(qrwHistory.slice(0, 8)));
  } catch (qrwErr) {
    console.error('[qrw_history_error]', qrwErr.message);
  }
  qrwRenderMiniPlayer();
}

function qrwPlaySong(qrwSong, qrwRedirect = true) {
  qrwSaveCurrentSong({
    qrw_id: qrwSong.qrw_id,
    qrw_song_name: qrwSong.qrw_song_name,
    qrw_artist_name: qrwSong.qrw_artist_name,
    qrw_cover_url: qrwSong.qrw_cover_url,
    qrw_duration: qrwSong.qrw_duration || 240
  });
  if (qrwRedirect) window.location.href = 'player.html?id=' + qrwSong.qrw_id;
}

function qrwRenderMiniPlayer() {
  const qrwBox = document.querySelector('.qrw_mini_player');
  if (!qrwBox) return;
  const qrwSong = qrwGetCurrentSong();
  if (!qrwSong) {
    qrwBox.style.display = 'none';
    return;
  }
  qrwBox.style.display = 'flex';
  const qrwCover = qrwBox.querySelector('.qrw_mini_cover');
  const qrwName = qrwBox.querySelector('.qrw_mini_name');
  const qrwArtist = qrwBox.querySelector('.qrw_mini_artist');
  if (qrwCover) qrwCover.src = qrwSong.qrw_cover_url;
  if (qrwName) qrwName.textContent = qrwSong.qrw_song_name;
  if (qrwArtist) qrwArtist.textContent = qrwSong.qrw_artist_name + ' -';
  const qrwLeft = qrwBox.querySelector('.qrw_mini_left');
  if (qrwLeft) qrwLeft.onclick = () => { window.location.href = 'player.html?id=' + qrwSong.qrw_id; };
  const qrwListBtn = qrwBox.querySelector('.qrw_mini_list');
  if (qrwListBtn) qrwListBtn.onclick = () => { window.location.href = 'detail.html?id=1'; };
}

document.addEventListener('DOMContentLoaded', () => {
  qrwRenderIcons();
  qrwRenderMiniPlayer();
  const qrwPlayBtn = document.querySelector('.qrw_mini_play');
  if (qrwPlayBtn) {
    qrwPlayBtn.onclick = () => {
      const qrwSong = qrwGetCurrentSong();
      if (!qrwSong) return qrwToast('还没有播放歌曲');
      window.location.href = 'player.html?id=' + qrwSong.qrw_id;
    };
  }
});
