// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
// 歌曲详情页：播放页右滑进入，展示歌曲信息、歌手音效、介绍与成就勋章

function qrwSdId() {
  var qrwMatch = window.location.search.match(/[?&]id=(\d+)/);
  if (qrwMatch) return qrwMatch[1];
  var qrwCurrent = qrwGetCurrentSong();
  return qrwCurrent ? qrwCurrent.qrw_id : '';
}

function qrwSdFill(qrwSong) {
  var qrwName = qrwSong.qrw_song_name || '未知歌曲';
  var qrwArtist = qrwSong.qrw_artist_name || '未知歌手';
  var qrwAlbum = qrwSong.qrw_album_name || '未知专辑';
  document.getElementById('qrw_sd_name').textContent = qrwName;
  document.getElementById('qrw_sd_artist').textContent = qrwArtist;
  document.getElementById('qrw_sd_album').textContent = qrwAlbum;
  document.getElementById('qrw_sd_art_name').textContent = qrwName;
  document.getElementById('qrw_sd_art_name2').textContent = qrwName;
  document.getElementById('qrw_sd_art_artist').textContent = qrwArtist;
  document.getElementById('qrw_sd_medal_name').textContent = qrwName;
  document.getElementById('qrw_sd_fx_name').textContent = '沉浸式感受' + qrwArtist + '原声';
  document.getElementById('qrw_sd_fx_avatar').src = qrwSong.qrw_cover_url || 'images/qrw_cover_01.svg';
  var qrwOnline = Math.max(1, Math.round((qrwSong.qrw_play_count || 10000) / 1050));
  document.getElementById('qrw_sd_online').textContent = qrwOnline.toLocaleString() + '人在听';
  if (qrwSong.qrw_created_at) {
    var qrwDate = String(qrwSong.qrw_created_at).slice(0, 10).split('-');
    if (qrwDate.length === 3) {
      document.getElementById('qrw_sd_release').textContent = qrwDate[0] + '年' + qrwDate[1] + '月' + qrwDate[2] + '日发行';
    }
  }
}

async function qrwSdLoad() {
  var qrwId = qrwSdId();
  var qrwCurrent = qrwGetCurrentSong();
  if (qrwCurrent) qrwSdFill(qrwCurrent);
  if (!qrwId) return;
  try {
    var qrwSong = await qrwApi('/songs/' + qrwId);
    console.log('歌曲详情：', qrwSong);
    qrwSdFill(qrwSong);
  } catch (qrwErr) {
    console.error('歌曲详情加载失败：', qrwErr);
  }
}

function qrwSdBindSwipe() {
  var qrwPage = document.getElementById('qrw_sd_page');
  var qrwStartX = 0;
  var qrwStartY = 0;
  function qrwBackToPlayer() {
    var qrwId = qrwSdId();
    window.location.href = 'player.html' + (qrwId ? '?id=' + qrwId : '');
  }
  qrwPage.addEventListener('touchstart', function (qrwE) {
    qrwStartX = qrwE.touches[0].clientX;
    qrwStartY = qrwE.touches[0].clientY;
  }, { passive: true });
  qrwPage.addEventListener('touchend', function (qrwE) {
    var qrwDx = qrwE.changedTouches[0].clientX - qrwStartX;
    var qrwDy = qrwE.changedTouches[0].clientY - qrwStartY;
    if (qrwDx < -80 && Math.abs(qrwDx) > Math.abs(qrwDy) * 1.5) qrwBackToPlayer();
  }, { passive: true });
  document.getElementById('qrw_sd_back').addEventListener('click', qrwBackToPlayer);
}

document.addEventListener('DOMContentLoaded', function () {
  qrwSdLoad();
  qrwSdBindSwipe();
  document.getElementById('qrw_sd_fx_btn').addEventListener('click', function () {
    qrwToast('已开启沉浸式歌手音效');
  });
  document.getElementById('qrw_sd_expand').addEventListener('click', function (qrwE) {
    var qrwArticle = document.querySelector('.qrw_sd_article');
    qrwArticle.classList.toggle('qrw_sd_expanded');
    qrwE.currentTarget.innerHTML = qrwArticle.classList.contains('qrw_sd_expanded')
      ? '收起 <i data-qrw-icon="down" data-qrw-size="12"></i>'
      : '展开 <i data-qrw-icon="down" data-qrw-size="12"></i>';
    qrwRenderIcons(qrwE.currentTarget);
  });
});
