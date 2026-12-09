// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-08 | 大模型：DeepSeek-V4.1-Flash
// 歌曲详情页：拉 /api/songs/:id 并按参考图渲染

async function qrwLoadSongDetail() {
  try {
    var qrwSongId = new URLSearchParams(location.search).get('songId')
      || new URLSearchParams(location.search).get('id')
      || '1';
    var qrwData = await qrwApi('/songs/' + qrwSongId);
    var s = qrwData;

    document.title = s.qrw_song_name + ' - QQ音乐';

    // 动态填充
    document.getElementById('qrw_sd_name').textContent = s.qrw_song_name;
    document.getElementById('qrw_sd_artist').textContent = s.qrw_artist_name;
    document.getElementById('qrw_sd_album').textContent = s.qrw_album_name;
    document.getElementById('qrw_sd_release').textContent = s.qrw_created_at
      ? s.qrw_created_at.slice(0, 10).replace(/-/g, '年') + '日发行'
      : '2004年06月04日发行';
    document.getElementById('qrw_sd_likes').textContent = qrwFormatCount(Math.round(s.qrw_play_count * 0.0039));
    document.getElementById('qrw_sd_listening').textContent = qrwFormatCount(Math.round(s.qrw_play_count * 0.0008));
    document.getElementById('qrw_sd_fx_artist').textContent = s.qrw_artist_name;
    document.getElementById('qrw_sd_article_song').textContent = s.qrw_song_name;
    document.getElementById('qrw_sd_article_song2').textContent = s.qrw_song_name;
    document.getElementById('qrw_sd_article_album').textContent = s.qrw_album_name;
    document.getElementById('qrw_sd_cover').src = s.qrw_cover_url;
    document.getElementById('qrw_sd_mini_name').textContent = s.qrw_song_name + ' - ' + s.qrw_artist_name;
  } catch (qrwErr) {
    console.error('[detail]', qrwErr);
    qrwToast('加载失败：' + qrwErr.message);
  }
}

document.addEventListener('DOMContentLoaded', function() {
  qrwLoadSongDetail();
});
