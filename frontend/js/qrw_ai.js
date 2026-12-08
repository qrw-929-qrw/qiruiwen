// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-06 | 大模型：Trae 专有模型
// 星光页：顶部标签切换（默认星光发现页 / AI互动保留大模型聊天）、Banner 圆点切换、默认迷你播放器

/* ---------- 原有聊天逻辑（AI互动标签） ---------- */

function qrwAppendMessage(qrwRole, qrwText, qrwSongs = []) {
  const qrwBox = document.getElementById('qrw_chat_box');
  if (!qrwBox) return;
  const qrwIsUser = qrwRole === 'user';
  const qrwNode = document.createElement('div');
  qrwNode.className = 'qrw_msg ' + (qrwIsUser ? 'qrw_msg_user' : 'qrw_msg_bot');
  const qrwSongsHtml = qrwSongs.length ? `
    <div class="qrw_ai_songs">
      ${qrwSongs.map((qrwSong) => `
        <div class="qrw_ai_song" data-qrw-id="${qrwSong.qrw_id}">
          <img src="${qrwSong.qrw_cover_url}" alt="">
          <div style="flex:1;min-width:0;">
            <p>${qrwSong.qrw_song_name}</p>
            <span>${qrwSong.qrw_artist_name}</span>
          </div>
          <span data-qrw-icon="play" data-qrw-size="18" style="color:#31c27c;"></span>
        </div>`).join('')}
    </div>` : '';
  qrwNode.innerHTML = qrwIsUser
    ? `<div class="qrw_bubble">${qrwText}</div>`
    : `<div class="qrw_msg_avatar">${qrwIcon('sparkle', 17)}</div><div class="qrw_bubble">${qrwText}${qrwSongsHtml}</div>`;
  qrwBox.appendChild(qrwNode);
  qrwRenderIcons(qrwNode);
  qrwNode.querySelectorAll('.qrw_ai_song').forEach((qrwEl) => {
    qrwEl.addEventListener('click', async () => {
      try {
        const qrwSong = await qrwApi('/songs/' + qrwEl.dataset.qrwId);
        qrwPlaySong(qrwSong);
      } catch (qrwErr) {
        qrwToast(qrwErr.message);
      }
    });
  });
  qrwBox.scrollTop = qrwBox.scrollHeight;
}

async function qrwSendMessage(qrwText) {
  const qrwMessage = (qrwText || '').trim();
  if (!qrwMessage) return qrwToast('先告诉我你想听什么');
  qrwAppendMessage('user', qrwMessage);
  const qrwInput = document.getElementById('qrw_ai_input');
  if (qrwInput) qrwInput.value = '';
  qrwAppendMessage('bot', '正在为你挑选歌曲…');
  const qrwBox = document.getElementById('qrw_chat_box');
  const qrwLoading = qrwBox ? qrwBox.lastElementChild : null;
  try {
    const qrwData = await qrwApi('/ai/chat', { method: 'POST', body: JSON.stringify({ qrw_message: qrwMessage }) });
    if (qrwLoading) qrwLoading.remove();
    qrwAppendMessage('bot', qrwData.qrw_reply, qrwData.qrw_songs || []);
  } catch (qrwErr) {
    if (qrwLoading) qrwLoading.remove();
    qrwAppendMessage('bot', '抱歉，' + qrwErr.message);
  }
}

/* ---------- 顶部标签切换 ---------- */

function qrwSwitchTab(qrwName) {
  document.querySelectorAll('.qrw_st_tab').forEach((qrwEl) => {
    qrwEl.classList.toggle('qrw_st_tab_on', qrwEl.dataset.qrwTab === qrwName);
  });
  document.querySelectorAll('.qrw_st_panel').forEach((qrwEl) => {
    const qrwMatch = qrwEl.dataset.qrwPanel === qrwName;
    qrwEl.style.display = qrwMatch ? 'block' : 'none';
    qrwEl.classList.toggle('qrw_st_panel_on', qrwMatch);
  });
}

/* ---------- Banner 轮播：自动 + 手势 ---------- */

function qrwBindBanner() {
  const qrwTrack = document.getElementById('qrw_st_banner_track');
  const qrwDots = document.querySelectorAll('.qrw_st_dot');
  if (!qrwTrack || !qrwDots.length) return;

  const qrwBanner = qrwTrack.parentElement;
  const qrwTotal = qrwDots.length;
  let qrwIndex = 2; // 默认显示第 3 张（李卿·一见卿心）
  let qrwAutoplay = null;
  let qrwPaused = false;
  let qrwStartX = 0, qrwDeltaX = 0, qrwWidth = 0, qrwDragging = false;

  function qrwGo(qrwI, qrwAnimate = true) {
    qrwIndex = (qrwI + qrwTotal) % qrwTotal;
    qrwTrack.style.transition = qrwAnimate ? 'transform 0.28s ease' : 'none';
    qrwTrack.style.transform = `translateX(-${qrwIndex * 100}%)`;
    qrwDots.forEach((qrwD, qrwIdx) => qrwD.classList.toggle('qrw_st_dot_on', qrwIdx === qrwIndex));
  }

  function qrwNext() { qrwGo(qrwIndex + 1, true); }
  function qrwPrev() { qrwGo(qrwIndex - 1, true); }

  function qrwStartAuto() {
    qrwStopAuto();
    qrwAutoplay = setInterval(() => { if (!qrwPaused) qrwNext(); }, 2000);
  }
  function qrwStopAuto() { if (qrwAutoplay) { clearInterval(qrwAutoplay); qrwAutoplay = null; } }

  // 点击圆点
  qrwDots.forEach((qrwDot, qrwIdx) => {
    qrwDot.addEventListener('click', () => {
      qrwGo(qrwIdx, true);
      qrwStartAuto();
    });
  });

  // 手势
  qrwBanner.addEventListener('touchstart', (qrwE) => {
    qrwDragging = true;
    qrwStartX = qrwE.touches[0].clientX;
    qrwDeltaX = 0;
    qrwWidth = qrwBanner.offsetWidth;
    qrwPaused = true;
    qrwTrack.style.transition = 'none';
  }, { passive: true });

  qrwBanner.addEventListener('touchmove', (qrwE) => {
    if (!qrwDragging) return;
    qrwDeltaX = qrwE.touches[0].clientX - qrwStartX;
    const qrwOffset = -qrwIndex * 100 + (qrwDeltaX / qrwWidth) * 100;
    qrwTrack.style.transform = `translateX(${qrwOffset}%)`;
  }, { passive: true });

  qrwBanner.addEventListener('touchend', () => {
    if (!qrwDragging) return;
    qrwDragging = false;
    const qrwThreshold = qrwWidth * 0.18;
    if (qrwDeltaX < -qrwThreshold) qrwNext();
    else if (qrwDeltaX > qrwThreshold) qrwPrev();
    else qrwGo(qrwIndex, true);
    qrwDeltaX = 0;
    qrwPaused = false;
    qrwStartAuto();
  });

  qrwBanner.addEventListener('mouseenter', () => { qrwPaused = true; });
  qrwBanner.addEventListener('mouseleave', () => { qrwPaused = false; });

  // 初始化
  qrwGo(qrwIndex, false);
  qrwStartAuto();
}

/* ---------- 默认迷你播放器（明日坐标） ---------- */

function qrwInitStarMini() {
  const qrwMini = document.querySelector('.qrw_star_mini');
  if (!qrwMini) return;
  qrwMini.style.display = 'flex';
  if (qrwGetCurrentSong()) return; // 已有播放歌曲时由 qrw_common.js 填充
  const qrwName = qrwMini.querySelector('.qrw_mini_name');
  const qrwArtist = qrwMini.querySelector('.qrw_mini_artist');
  const qrwCover = qrwMini.querySelector('.qrw_mini_cover');
  const qrwTag = qrwMini.querySelector('.qrw_sp_tag');
  if (qrwName) qrwName.textContent = '明日坐标';
  if (qrwArtist) qrwArtist.textContent = '林俊杰 / 王者荣耀';
  if (qrwCover) qrwCover.src = 'images/qrw_cover_05.svg';
  if (qrwTag) qrwTag.textContent = '明日坐标';
  const qrwLeft = qrwMini.querySelector('.qrw_mini_left');
  if (qrwLeft) qrwLeft.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwPlay = qrwMini.querySelector('.qrw_mini_play');
  if (qrwPlay) qrwPlay.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwList = qrwMini.querySelector('.qrw_mini_list');
  if (qrwList) qrwList.onclick = () => { window.location.href = 'detail.html?id=1'; };
  const qrwHeart = qrwMini.querySelector('.qrw_star_heart');
  if (qrwHeart) qrwHeart.onclick = () => qrwToast('已收藏');
}

/* ---------- 初始化 ---------- */

document.addEventListener('DOMContentLoaded', () => {
  // 顶部标签
  document.querySelectorAll('.qrw_st_tab').forEach((qrwEl) => {
    qrwEl.addEventListener('click', (qrwEvent) => {
      qrwEvent.preventDefault();
      qrwSwitchTab(qrwEl.dataset.qrwTab);
    });
  });
  qrwBindBanner();
  qrwInitStarMini();

  // AI 互动聊天（元素默认隐藏但仍在 DOM 中）
  const qrwSend = document.getElementById('qrw_ai_send');
  const qrwInput = document.getElementById('qrw_ai_input');
  if (qrwSend) qrwSend.addEventListener('click', () => qrwSendMessage(qrwInput ? qrwInput.value : ''));
  if (qrwInput) qrwInput.addEventListener('keydown', (qrwEvent) => {
    if (qrwEvent.key === 'Enter') qrwSendMessage(qrwEvent.target.value);
  });
  document.querySelectorAll('[data-qrw-suggest]').forEach((qrwEl) => {
    qrwEl.addEventListener('click', () => qrwSendMessage(qrwEl.dataset.qrwSuggest));
  });
});
