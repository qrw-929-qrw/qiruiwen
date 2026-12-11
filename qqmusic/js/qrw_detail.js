// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 歌单详情页：URL 传参取 id、歌曲列表渲染、播放全部

let qrwDetailSongs = [];

function qrwRenderDetail(qrwData) {
  document.title = qrwData.qrw_playlist_name + ' - QQ音乐';
  document.getElementById('qrw_detail_cover').src = qrwData.qrw_cover_url;
  document.getElementById('qrw_detail_name').textContent = qrwData.qrw_playlist_name;
  document.getElementById('qrw_detail_creator').textContent = qrwData.qrw_creator;
  document.getElementById('qrw_detail_stat').textContent = `${qrwFormatCount(qrwData.qrw_play_count)} 次播放 · ${qrwData.qrw_tag} · ${qrwData.qrw_song_count} 首`;
  document.getElementById('qrw_detail_desc').textContent = qrwData.qrw_description;
  document.getElementById('qrw_song_count').innerHTML = `歌曲 <span>(${qrwData.qrw_songs.length})</span>`;

  qrwDetailSongs = qrwData.qrw_songs;
  const qrwBox = document.getElementById('qrw_song_list');
  if (!qrwDetailSongs.length) {
    qrwBox.innerHTML = '<div class="qrw_empty">该歌单暂时没有歌曲</div>';
    return;
  }
  qrwBox.innerHTML = qrwDetailSongs.map((qrwItem, qrwIndex) => `
    <div class="qrw_song_item" data-qrw-index="${qrwIndex}">
      <span class="qrw_song_rank ${qrwIndex < 3 ? 'qrw_song_rank_hot' : ''}">${qrwIndex + 1}</span>
      <img class="qrw_song_cover" src="${qrwItem.qrw_cover_url}" alt="">
      <div class="qrw_song_meta">
        <div class="qrw_song_name">${qrwItem.qrw_song_name}<span class="qrw_vip">VIP</span></div>
        <div class="qrw_song_artist">${qrwItem.qrw_artist_name} · ${qrwItem.qrw_album_name}</div>
      </div>
      <span class="qrw_song_play" data-qrw-icon="play"></span>
    </div>`).join('');
  qrwRenderIcons(qrwBox);
  qrwBox.querySelectorAll('.qrw_song_item').forEach((qrwEl) => {
    qrwEl.addEventListener('click', () => qrwPlaySong(qrwDetailSongs[Number(qrwEl.dataset.qrwIndex)]));
  });
}

async function qrwLoadDetail() {
  try {
    const qrwId = new URLSearchParams(location.search).get('id') || '1';
    const qrwData = await qrwApi('/playlists/' + qrwId);
    qrwRenderDetail(qrwData);

    const qrwRelated = await qrwApi('/playlists?page=1&size=6');
    document.getElementById('qrw_related_box').innerHTML = qrwRelated.list
      .filter((qrwItem) => String(qrwItem.qrw_id) !== String(qrwId))
      .slice(0, 5)
      .map((qrwItem) => `
        <a class="qrw_pl_card" href="detail.html?id=${qrwItem.qrw_id}">
          <img src="${qrwItem.qrw_cover_url}" alt="">
          <div class="qrw_pl_card_name">${qrwItem.qrw_playlist_name}</div>
          <div class="qrw_pl_card_sub">${qrwItem.qrw_tag}</div>
        </a>`).join('');

    document.getElementById('qrw_play_all_btn').addEventListener('click', () => {
      if (qrwDetailSongs.length) qrwPlaySong(qrwDetailSongs[0]);
    });
    document.getElementById('qrw_collect_btn').addEventListener('click', async () => {
      if (!qrwGetToken()) return qrwToast('请先登录');
      try {
        await qrwApi('/user/favorites/' + qrwDetailSongs[0].qrw_id, { method: 'POST' });
        qrwToast('已收藏到我的喜欢');
      } catch (qrwErr) {
        qrwToast(qrwErr.message);
      }
    });
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const qrwBack = document.getElementById('qrw_detail_back');
  if (qrwBack) qrwBack.addEventListener('click', (qrwEvent) => {
    qrwEvent.preventDefault();
    if (history.length > 1) history.back();
    else window.location.href = 'index.html';
  });
  qrwLoadDetail();
});
