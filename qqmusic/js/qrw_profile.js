// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 个人中心：用户信息、最近播放、收藏歌单、登录态

function qrwMeRecent() {
  const qrwBox = document.getElementById('qrw_recent_box');
  let qrwHistory = [];
  try { qrwHistory = JSON.parse(localStorage.getItem('qrw_history') || '[]'); } catch (qrwErr) { qrwHistory = []; }
  const qrwCards = [
    { qrwTitle: '已播歌曲', qrwSub: qrwHistory.length + '首', qrwCover: 'images/qrw_cover_13.svg', qrwHref: 'player.html?id=' + (qrwHistory[0] ? qrwHistory[0].qrw_id : 1) },
    { qrwTitle: '视频', qrwSub: '22个', qrwCover: 'images/qrw_cover_08.svg', qrwHref: 'player.html?id=1' },
    { qrwTitle: '歌单', qrwSub: '木木的每日30首', qrwCover: 'images/qrw_playlist_04.svg', qrwHref: 'list.html' },
    { qrwTitle: '歌单', qrwSub: '百万收藏', qrwCover: 'images/qrw_playlist_02.svg', qrwHref: 'list.html' }
  ];
  qrwBox.innerHTML = qrwCards.map((qrwItem) => `
    <a class="qrw_me_recent_card" href="${qrwItem.qrwHref}">
      <span class="qrw_me_recent_img"><img src="${qrwItem.qrwCover}" alt=""></span>
      <p class="qrw_me_recent_title">${qrwItem.qrwTitle}</p>
      <p class="qrw_me_recent_sub">${qrwItem.qrwSub}</p>
    </a>`).join('');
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

  const qrwLoggedCard = document.getElementById('qrw_pf_usercard_logged');
  const qrwGuestCard = document.getElementById('qrw_pf_guest');
  const qrwEntries = document.getElementById('qrw_pf_entries');
  const qrwRecent = document.getElementById('qrw_pf_recent');
  const qrwPls = document.getElementById('qrw_pf_playlists');

  if (!qrwToken || !qrwUser) {
    // 未登录：显示未登录视图，隐藏个性化区块
    document.body.classList.add('qrw_pf_guest_mode');
    document.querySelectorAll('.qrw_pf_logged_only').forEach((qrwEl) => { qrwEl.style.display = 'none'; });
    if (qrwLoggedCard) qrwLoggedCard.style.display = 'none';
    if (qrwGuestCard) qrwGuestCard.style.display = 'block';
    if (qrwEntries) qrwEntries.style.display = 'none';
    if (qrwRecent) qrwRecent.style.display = 'none';
    if (qrwPls) qrwPls.style.display = 'none';
    return;
  }

  // 已登录
  document.body.classList.remove('qrw_pf_guest_mode');
  document.querySelectorAll('.qrw_pf_logged_only').forEach((qrwEl) => { qrwEl.style.display = 'block'; });
  if (qrwLoggedCard) qrwLoggedCard.style.display = 'block';
  if (qrwGuestCard) qrwGuestCard.style.display = 'none';
  if (qrwEntries) qrwEntries.style.display = 'flex';
  if (qrwRecent) qrwRecent.style.display = 'block';
  if (qrwPls) qrwPls.style.display = 'block';

  qrwMeRecent();
  qrwMePlaylists();

  document.getElementById('qrw_profile_avatar').src = qrwUser.qrw_avatar || 'images/qrw_avatar_01.svg';
  document.getElementById('qrw_profile_name').textContent = qrwUser.qrw_nickname;
  document.getElementById('qrw_admin_entry').style.display = qrwUser.qrw_role === 'admin' ? 'inline-block' : 'none';
  document.getElementById('qrw_logout_btn').style.display = 'inline-block';

  try {
    const qrwFavorites = await qrwApi('/user/favorites');
    document.getElementById('qrw_stat_fav').textContent = qrwFavorites.length;
  } catch (qrwErr) {
    console.error('[qrw_me_favorites]', qrwErr.message);
  }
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
  document.getElementById('qrw_logout_btn').addEventListener('click', () => {
    qrwClearAuth();
    qrwToast('已退出登录');
    setTimeout(() => window.location.reload(), 500);
  });
  document.getElementById('qrw_pf_name_logout').addEventListener('click', () => {
    qrwClearAuth();
    qrwToast('已退出登录');
    setTimeout(() => window.location.reload(), 500);
  });
  document.querySelectorAll('.qrw_me_pl_tab').forEach((qrwTab) => {
    qrwTab.addEventListener('click', () => {
      document.querySelectorAll('.qrw_me_pl_tab').forEach((qrwItem) => qrwItem.classList.remove('qrw_me_pl_tab_active'));
      qrwTab.classList.add('qrw_me_pl_tab_active');
    });
  });
});
