// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-06 | 大模型：DeepSeek-V4.1-Flash
// 首页脚本：默认迷你播放器（江南 - 林俊杰 VIP），其余由 qrw_common.js 统一渲染图标与播放态

function qrwInitDefaultMini() {
  const qrwMini = document.querySelector('.qrw_h2_mini');
  if (!qrwMini) return;
  qrwMini.style.display = 'flex';
  if (qrwGetCurrentSong()) return; // 已有播放歌曲时由 qrw_common.js 填充
  const qrwName = qrwMini.querySelector('.qrw_mini_name');
  const qrwArtist = qrwMini.querySelector('.qrw_mini_artist');
  const qrwCover = qrwMini.querySelector('.qrw_mini_cover');
  if (qrwName) qrwName.innerHTML = '江南 <span class="qrw_h2_vip_tag">VIP</span>';
  if (qrwArtist) qrwArtist.textContent = '林俊杰';
  if (qrwCover) qrwCover.src = 'images/qrw_cover_01.svg';
  const qrwLeft = qrwMini.querySelector('.qrw_mini_left');
  if (qrwLeft) qrwLeft.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwPlay = qrwMini.querySelector('.qrw_mini_play');
  if (qrwPlay) qrwPlay.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwList = qrwMini.querySelector('.qrw_mini_list');
  if (qrwList) qrwList.onclick = () => { window.location.href = 'detail.html?id=1'; };
  const qrwHeart = qrwMini.querySelector('.qrw_h2_heart');
  if (qrwHeart) qrwHeart.onclick = () => qrwToast('已收藏');
}

document.addEventListener('DOMContentLoaded', () => {
  qrwInitDefaultMini();
});
