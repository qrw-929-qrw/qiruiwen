// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 我的收藏页：收藏歌曲列表、关键词过滤、全部播放

const qrwFavState = { songs: [], kw: '' };

function qrwFavRender() {
  const qrwBox = document.getElementById('qrw_fav_list');
  const qrwList = qrwFavState.songs.filter((qrwItem) =>
    !qrwFavState.kw ||
    qrwItem.qrw_song_name.includes(qrwFavState.kw) ||
    qrwItem.qrw_artist_name.includes(qrwFavState.kw)
  );
  document.getElementById('qrw_fav_count').textContent = qrwFavState.songs.length;
  document.getElementById('qrw_fav_all').textContent = qrwFavState.songs.length;
  if (!qrwList.length) {
    qrwBox.innerHTML = '<div class="qrw_empty">没有找到匹配的歌曲</div>';
    return;
  }
  qrwBox.innerHTML = qrwList.map((qrwItem, qrwIndex) => `
    <div class="qrw_fav_row" data-qrw-song='${JSON.stringify(qrwItem).replace(/'/g, '&#39;')}'>
      <span class="qrw_fav_idx">${qrwIndex + 1}</span>
      <div class="qrw_fav_meta">
        <div class="qrw_fav_name">${qrwItem.qrw_song_name}<em>VIP</em></div>
        <div class="qrw_fav_sub">${qrwItem.qrw_artist_name} · ${qrwItem.qrw_album_name}</div>
      </div>
      <span class="qrw_fav_add" data-qrw-icon="plus" data-qrw-size="19"></span>
      <span class="qrw_fav_more" data-qrw-icon="more" data-qrw-size="19"></span>
    </div>`).join('');
  qrwRenderIcons(qrwBox);
  qrwBox.querySelectorAll('.qrw_fav_row').forEach((qrwRow) => {
    const qrwSong = JSON.parse(qrwRow.dataset.qrwSong.replace(/&#39;/g, "'"));
    qrwRow.addEventListener('click', () => qrwPlaySong(qrwSong));
    qrwRow.querySelector('.qrw_fav_add').addEventListener('click', (qrwEvent) => {
      qrwEvent.stopPropagation();
      qrwToast('已收藏');
    });
    qrwRow.querySelector('.qrw_fav_more').addEventListener('click', (qrwEvent) => {
      qrwEvent.stopPropagation();
      qrwToast(qrwSong.qrw_song_name + ' · ' + qrwSong.qrw_artist_name);
    });
  });
}

async function qrwFavLoad() {
  let qrwSongs = [];
  try {
    if (!qrwGetToken()) throw new Error('未登录');
    qrwSongs = await qrwApi('/user/favorites');
  } catch (qrwErr) {
    console.log('[qrw_fav_fallback]', qrwErr.message);
    try {
      const qrwData = await qrwApi('/songs?page=1&size=20');
      qrwSongs = qrwData.list;
      document.querySelector('.qrw_fav_head h1').textContent = '热门歌曲';
    } catch (qrwErr2) {
      qrwToast(qrwErr2.message);
      qrwSongs = [];
    }
  }
  qrwFavState.songs = qrwSongs;
  try {
    const qrwPl = await qrwApi('/playlists?page=1&size=1');
    document.getElementById('qrw_fav_plcount').textContent = qrwPl.total;
  } catch (qrwErr) {
    console.error('[qrw_fav_playlist_error]', qrwErr.message);
  }
  qrwFavRender();
}

function qrwFavBind() {
  let qrwTimer = null;
  document.getElementById('qrw_fav_kw').addEventListener('input', (qrwEvent) => {
    clearTimeout(qrwTimer);
    qrwTimer = setTimeout(() => {
      qrwFavState.kw = qrwEvent.target.value.trim();
      qrwFavRender();
    }, 200);
  });
  document.getElementById('qrw_fav_playall').addEventListener('click', () => {
    if (!qrwFavState.songs.length) return qrwToast('还没有收藏歌曲');
    qrwPlaySong(qrwFavState.songs[0]);
  });
  document.querySelectorAll('#qrw_fav_tabs .qrw_fav_tab').forEach((qrwTab) => {
    qrwTab.addEventListener('click', () => {
      document.querySelectorAll('#qrw_fav_tabs .qrw_fav_tab').forEach((qrwItem) => qrwItem.classList.remove('qrw_fav_tab_active'));
      qrwTab.classList.add('qrw_fav_tab_active');
    });
  });
}

function qrwFavMini() {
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
  qrwFavBind();
  qrwFavLoad();
  qrwFavMini();
});
