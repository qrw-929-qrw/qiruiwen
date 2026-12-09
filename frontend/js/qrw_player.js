// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 播放页：模拟播放进度、歌词滚动、唱片旋转、Canvas 频谱动画

let qrwPlayer = {
  qrwSong: null,
  qrwPlaylist: [],
  qrwIndex: 0,
  qrwCurrent: 0,
  qrwPlaying: true,
  qrwTimer: null,
  qrwLyricLines: []
};

function qrwRenderLyric(qrwLyric) {
  const qrwBox = document.getElementById('qrw_lyric_box');
  qrwPlayer.qrwLyricLines = (qrwLyric || '纯音乐，请欣赏\n让音乐陪你度过此刻\n享受属于你的听觉时光').split('\n').filter(Boolean);
  qrwBox.innerHTML = qrwPlayer.qrwLyricLines.map((qrwLine, qrwIdx) =>
    `<div class="qrw_lyric_line ${qrwIdx === 0 ? 'qrw_lyric_line_active' : ''}">${qrwLine}</div>`).join('');
}

function qrwUpdatePlayState() {
  const qrwVinyl = document.getElementById('qrw_vinyl');
  const qrwBtn = document.getElementById('qrw_play_btn');
  qrwVinyl.classList.toggle('qrw_playing', qrwPlayer.qrwPlaying);
  qrwBtn.innerHTML = qrwIcon(qrwPlayer.qrwPlaying ? 'pause' : 'play', 30);
  document.getElementById('qrw_player_sub').textContent = qrwPlayer.qrwPlaying ? '正在播放' : '已暂停';
}

function qrwRefreshProgress() {
  const qrwDuration = qrwPlayer.qrwSong ? qrwPlayer.qrwSong.qrw_duration : 240;
  const qrwPercent = Math.min(100, (qrwPlayer.qrwCurrent / qrwDuration) * 100);
  document.getElementById('qrw_progress_inner').style.width = qrwPercent + '%';
  document.getElementById('qrw_progress_dot').style.left = qrwPercent + '%';
  document.getElementById('qrw_time_current').textContent = qrwFormatTime(qrwPlayer.qrwCurrent);

  const qrwLines = document.querySelectorAll('.qrw_lyric_line');
  if (!qrwLines.length) return;
  const qrwActive = Math.min(qrwLines.length - 1, Math.floor((qrwPlayer.qrwCurrent / qrwDuration) * qrwLines.length));
  qrwLines.forEach((qrwLine, qrwIdx) => qrwLine.classList.toggle('qrw_lyric_line_active', qrwIdx === qrwActive));
  const qrwBox = document.getElementById('qrw_lyric_box');
  const qrwTarget = qrwLines[qrwActive];
  if (qrwTarget) qrwBox.scrollTop = qrwTarget.offsetTop - qrwBox.clientHeight / 2 + 13;
}

function qrwStartTimer() {
  clearInterval(qrwPlayer.qrwTimer);
  qrwPlayer.qrwTimer = setInterval(() => {
    if (!qrwPlayer.qrwPlaying) return;
    qrwPlayer.qrwCurrent += 1;
    const qrwDuration = qrwPlayer.qrwSong ? qrwPlayer.qrwSong.qrw_duration : 240;
    if (qrwPlayer.qrwCurrent >= qrwDuration) {
      qrwPlayer.qrwCurrent = 0;
      qrwPlayIndex(qrwPlayer.qrwIndex + 1);
    }
    qrwRefreshProgress();
  }, 1000);
}

function qrwLoadSong(qrwSong) {
  qrwPlayer.qrwSong = qrwSong;
  qrwPlayer.qrwIndex = qrwPlayer.qrwPlaylist.findIndex((qrwItem) => qrwItem.qrw_id === qrwSong.qrw_id);
  if (qrwPlayer.qrwIndex < 0) qrwPlayer.qrwIndex = 0;

  document.getElementById('qrw_player_cover').src = qrwSong.qrw_cover_url;
  document.getElementById('qrw_player_name').textContent = qrwSong.qrw_song_name;
  document.getElementById('qrw_player_artist').textContent = qrwSong.qrw_artist_name;
  document.getElementById('qrw_player_plays').textContent = qrwFormatCount(qrwSong.qrw_play_count) + '人在听';
  document.getElementById('qrw_player_album').textContent = qrwSong.qrw_album_name;
  document.getElementById('qrw_time_total').textContent = qrwFormatTime(qrwSong.qrw_duration);
  document.title = qrwSong.qrw_song_name + ' - ' + qrwSong.qrw_artist_name;
  qrwRenderLyric(qrwSong.qrw_lyric);
  qrwPlayer.qrwCurrent = 0;
  qrwRefreshProgress();
  qrwSaveCurrentSong(qrwSong);
}

async function qrwPlayIndex(qrwIndex) {
  if (!qrwPlayer.qrwPlaylist.length) return;
  const qrwNextIndex = (qrwIndex + qrwPlayer.qrwPlaylist.length) % qrwPlayer.qrwPlaylist.length;
  const qrwBasic = qrwPlayer.qrwPlaylist[qrwNextIndex];
  try {
    const qrwData = await qrwApi('/songs/' + qrwBasic.qrw_id);
    qrwLoadSong(qrwData);
    history.replaceState(null, '', 'player.html?id=' + qrwData.qrw_id);
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

function qrwDrawSpectrum() {
  const qrwCanvas = document.getElementById('qrw_spectrum_canvas');
  const qrwCtx = qrwCanvas.getContext('2d');
  const qrwBars = 56;
  const qrwStep = qrwCanvas.width / qrwBars;
  let qrwFrame = 0;
  function qrwLoop() {
    qrwCtx.clearRect(0, 0, qrwCanvas.width, qrwCanvas.height);
    qrwFrame += qrwPlayer.qrwPlaying ? 0.06 : 0.008;
    for (let qrwI = 0; qrwI < qrwBars; qrwI++) {
      const qrwEnergy = Math.abs(Math.sin(qrwFrame + qrwI * 0.42)) * 0.55 + Math.abs(Math.cos(qrwFrame * 0.7 + qrwI * 0.18)) * 0.35;
      const qrwHeight = Math.max(4, qrwEnergy * qrwCanvas.height * 0.92);
      const qrwGradient = qrwCtx.createLinearGradient(0, qrwCanvas.height - qrwHeight, 0, qrwCanvas.height);
      qrwGradient.addColorStop(0, 'rgba(49, 194, 124, 0.85)');
      qrwGradient.addColorStop(1, 'rgba(109, 156, 255, 0.25)');
      qrwCtx.fillStyle = qrwGradient;
      qrwCtx.fillRect(qrwI * qrwStep + 2, (qrwCanvas.height - qrwHeight) / 2, qrwStep - 4, qrwHeight);
    }
    requestAnimationFrame(qrwLoop);
  }
  qrwLoop();
}

async function qrwInitPlayer() {
  try {
    const qrwId = new URLSearchParams(location.search).get('id') || '1';
    const [qrwHot, qrwSong] = await Promise.all([
      qrwApi('/songs/hot?limit=10'),
      qrwApi('/songs/' + qrwId)
    ]);
    qrwPlayer.qrwPlaylist = qrwHot;
    qrwLoadSong(qrwSong);
    qrwUpdatePlayState();
    qrwStartTimer();
    qrwDrawSpectrum();
    qrwRefreshProgress();
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

function qrwBindSwipe() {
  const qrwPage = document.getElementById('qrw_player_page');
  let qrwStartX = 0, qrwStartY = 0, qrwActive = false;
  const qrwMinDx = 80;   // 水平位移阈值
  const qrwMaxDy = 60;   // 允许的纵向偏移（超过则当作纵向滚动）

  function qrwDoSwipe() {
    const qrwPlaylistId = 1;
    qrwPage.style.transition = 'transform 0.28s ease-out, opacity 0.28s ease-out';
    qrwPage.style.transform = 'translateX(-40%)';
    qrwPage.style.opacity = '0';
    setTimeout(() => {
      window.location.href = 'detail.html?id=' + qrwPlaylistId;
    }, 260);
  }

  // 统一的起点记录
  function qrwOnStart(qrwX, qrwY) {
    qrwStartX = qrwX; qrwStartY = qrwY; qrwActive = true;
  }
  function qrwOnMove(qrwX, qrwY) {
    if (!qrwActive) return;
    const qrwDx = qrwX - qrwStartX;
    const qrwDy = Math.abs(qrwY - qrwStartY);
    if (qrwDy > qrwMaxDy && Math.abs(qrwDx) < qrwDy) qrwActive = false;
  }
  function qrwOnEnd(qrwX, qrwY) {
    if (!qrwActive) return;
    const qrwDx = qrwX - qrwStartX;
    const qrwDy = Math.abs(qrwY - qrwStartY);
    qrwActive = false;
    if (qrwDx < -qrwMinDx && qrwDy < qrwMaxDy) qrwDoSwipe();
  }

  // 手机 touch 事件
  qrwPage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    qrwOnStart(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  qrwPage.addEventListener('touchmove', (e) => {
    if (!qrwActive) return;
    qrwOnMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  qrwPage.addEventListener('touchend', (e) => {
    if (!qrwActive) return;
    qrwOnEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
  }, { passive: true });

  // 电脑 mouse 事件（模拟左滑）
  qrwPage.addEventListener('mousedown', (e) => qrwOnStart(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => { if (qrwActive) qrwOnMove(e.clientX, e.clientY); });
  window.addEventListener('mouseup', (e) => { if (qrwActive) qrwOnEnd(e.clientX, e.clientY); });
}

document.addEventListener('DOMContentLoaded', () => {
  qrwInitPlayer();
  qrwBindSwipe();

  // 轻点唱片下方空白区域显示 / 隐藏歌词
  document.getElementById('qrw_lyric_toggle').addEventListener('click', () => {
    document.getElementById('qrw_player_page').classList.toggle('qrw_show_lyric');
  });

  document.getElementById('qrw_play_btn').addEventListener('click', () => {
    qrwPlayer.qrwPlaying = !qrwPlayer.qrwPlaying;
    qrwUpdatePlayState();
  });
  document.getElementById('qrw_prev_btn').addEventListener('click', () => qrwPlayIndex(qrwPlayer.qrwIndex - 1));
  document.getElementById('qrw_next_btn').addEventListener('click', () => qrwPlayIndex(qrwPlayer.qrwIndex + 1));
  document.getElementById('qrw_like_btn').addEventListener('click', async (qrwEvent) => {
    if (!qrwPlayer.qrwSong) return;
    if (!qrwGetToken()) return qrwToast('请先登录后收藏');
    try {
      await qrwApi('/user/favorites/' + qrwPlayer.qrwSong.qrw_id, { method: 'POST' });
      qrwEvent.currentTarget.classList.add('qrw_liked');
      qrwToast('已添加到我的喜欢');
    } catch (qrwErr) {
      qrwToast(qrwErr.message);
    }
  });
  document.getElementById('qrw_progress_bar').addEventListener('click', (qrwEvent) => {
    if (!qrwPlayer.qrwSong) return;
    const qrwRect = qrwEvent.currentTarget.getBoundingClientRect();
    const qrwRatio = Math.min(1, Math.max(0, (qrwEvent.clientX - qrwRect.left) / qrwRect.width));
    qrwPlayer.qrwCurrent = Math.floor(qrwRatio * qrwPlayer.qrwSong.qrw_duration);
    qrwRefreshProgress();
  });
});
