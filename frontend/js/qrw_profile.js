// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
// 个人中心：用户信息、最近播放、收藏歌单、登录态

/* 最近播放：单张堆叠封面卡片（与参考图一致） */
function qrwMeRecent() {
  const qrwBox = document.getElementById('qrw_recent_box');
  if (!qrwBox) return;
  let qrwHistory = [];
  try { qrwHistory = JSON.parse(localStorage.getItem('qrw_history') || '[]'); } catch (qrwErr) { qrwHistory = []; }
  const qrwHref = 'player.html?id=' + (qrwHistory[0] ? qrwHistory[0].qrw_id : 1);
  const qrwCount = qrwHistory.length || 1929;
  qrwBox.innerHTML = `
    <a class="qrw_pf2_recent_card" href="${qrwHref}">
      <span class="qrw_pf2_stackwrap">
        <img class="qrw_pf2_stackimg" src="images/qrw_cover_06.svg" alt="">
        <img class="qrw_pf2_recentimg" src="images/qrw_cover_05.svg" alt="已播歌曲">
        <i class="qrw_pf2_playbadge"><svg viewBox="0 0 24 24" width="11" height="11" fill="#101216"><path d="M8 5.5v13l10-6.5z"/></svg></i>
      </span>
      <p class="qrw_pf2_recent_title">已播歌曲</p>
      <p class="qrw_pf2_recent_sub">${qrwCount}首</p>
    </a>`;
}

/* 未登录：收藏歌单占位 */
function qrwMePlaylistGuest() {
  const qrwCount = document.getElementById('qrw_me_plcount');
  if (qrwCount) { qrwCount.textContent = ''; qrwCount.style.display = 'none'; }
  const qrwBox = document.getElementById('qrw_me_playlists');
  if (!qrwBox) return;
  qrwBox.innerHTML = `
    <div class="qrw_pf2_plguest">
      <i><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20.1S4 15.4 4 9.7A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.7c0 5.7-8 10.4-8 10.4z"/></svg></i>
      <span>登录查看收藏歌单</span>
    </div>`;
}

async function qrwMePlaylists() {
  const qrwBox = document.getElementById('qrw_me_playlists');
  try {
    const qrwData = await qrwApi('/playlists?page=1&size=8');
    document.getElementById('qrw_me_plcount').textContent = qrwData.total;
    qrwBox.innerHTML = qrwData.list.map((qrwItem) => `
      <a class="qrw_me_pl" href="detail.html?id=${qrwItem.qrw_id}">
        <img src="${qrwItem.qrw_cover_url}" alt="">
        <div class="qrw_me_pl_info">
          <div class="qrw_me_pl_name">${qrwItem.qrw_playlist_name}</div>
          <div class="qrw_me_pl_sub">${qrwItem.qrw_song_count} 首 · 精选歌单</div>
        </div>
        <span data-qrw-icon="right" data-qrw-size="15"></span>
      </a>`).join('');
    qrwRenderIcons(qrwBox);
  } catch (qrwErr) {
    qrwBox.innerHTML = '<div class="qrw_empty">歌单加载失败</div>';
    console.error('[qrw_me_playlists]', qrwErr.message);
  }
}

async function qrwRenderProfile() {
  const qrwUser = qrwGetUser();
  const qrwToken = qrwGetToken();

  const qrwUserRow = document.getElementById('qrw_pf_usercard_logged');
  const qrwGuestRow = document.getElementById('qrw_pf_guest');
  const qrwEntries = document.getElementById('qrw_pf_entries');
  const qrwRecent = document.getElementById('qrw_pf_recent');
  const qrwPls = document.getElementById('qrw_pf_playlists');

  if (qrwEntries) qrwEntries.style.display = 'grid';
  if (qrwRecent) qrwRecent.style.display = 'block';
  if (qrwPls) qrwPls.style.display = 'block';

  if (!qrwToken || !qrwUser) {
    // 未登录：登录卡 + 游客歌单占位，其余区块照常显示（与参考图一致）
    if (qrwUserRow) qrwUserRow.style.display = 'none';
    if (qrwGuestRow) qrwGuestRow.style.display = 'flex';
    qrwMeRecent();
    qrwMePlaylistGuest();
    return;
  }

  // 已登录
  if (qrwUserRow) qrwUserRow.style.display = 'flex';
  if (qrwGuestRow) qrwGuestRow.style.display = 'none';

  document.getElementById('qrw_profile_avatar').src = qrwUser.qrw_avatar || 'images/qrw_avatar_01.svg';
  document.getElementById('qrw_profile_name').textContent = qrwUser.qrw_nickname;
  const qrwAdminEntry = document.getElementById('qrw_admin_entry');
  if (qrwAdminEntry) qrwAdminEntry.style.display = qrwUser.qrw_role === 'admin' ? 'inline-block' : 'none';

  qrwMeRecent();
  qrwMePlaylists();
}

function qrwMeMini() {
  const qrwMini = document.querySelector('.qrw_mini_player');
  if (!qrwMini || qrwGetCurrentSong()) return;
  qrwMini.style.display = 'flex';
  const qrwLeft = qrwMini.querySelector('.qrw_mini_left');
  if (qrwLeft) qrwLeft.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwPlay = qrwMini.querySelector('.qrw_mini_play');
  if (qrwPlay) qrwPlay.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwList = qrwMini.querySelector('.qrw_mini_list');
  if (qrwList) qrwList.onclick = () => { window.location.href = 'detail.html?id=1'; };
}

document.addEventListener('DOMContentLoaded', () => {
  qrwRenderProfile();
  qrwMeMini();
  const qrwLogout = document.getElementById('qrw_logout_btn');
  if (qrwLogout) {
    qrwLogout.addEventListener('click', () => {
      qrwClearAuth();
      qrwToast('已退出登录');
      setTimeout(() => window.location.reload(), 500);
    });
  }
  const qrwBannerClose = document.getElementById('qrw_pf2_banner_close');
  if (qrwBannerClose) {
    qrwBannerClose.addEventListener('click', () => {
      document.getElementById('qrw_pf2_banner').style.display = 'none';
    });
  }
  document.querySelectorAll('.qrw_me_pl_tab').forEach((qrwTab) => {
    qrwTab.addEventListener('click', () => {
      document.querySelectorAll('.qrw_me_pl_tab').forEach((qrwItem) => qrwItem.classList.remove('qrw_me_pl_tab_active'));
      qrwTab.classList.add('qrw_me_pl_tab_active');
    });
  });
});
