// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
// 元宝 AI 对话页：推荐卡片进入对话，调用后端 /api/ai/chat（已配置大模型时走 LLM）

var qrwAcHistory = [];

function qrwAcEscape(qrwText) {
  return String(qrwText).replace(/[&<>"']/g, function (qrwCh) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[qrwCh];
  });
}

// 从推荐态切到对话态
function qrwAcShowChat() {
  document.getElementById('qrw_ac_body').style.display = 'none';
  document.getElementById('qrw_ac_chat').style.display = 'flex';
}

// 回到推荐态
function qrwAcReset() {
  qrwAcHistory = [];
  document.getElementById('qrw_ac_chat').innerHTML = '';
  document.getElementById('qrw_ac_chat').style.display = 'none';
  document.getElementById('qrw_ac_body').style.display = '';
  document.getElementById('qrw_ac_input').value = '';
  qrwAcToggleBar();
}

// 追加一条消息
function qrwAcAppend(qrwRole, qrwText, qrwSongs) {
  var qrwBox = document.getElementById('qrw_ac_chat');
  var qrwNode = document.createElement('div');
  qrwNode.className = 'qrw_ac_msg ' + (qrwRole === 'user' ? 'qrw_ac_msg_user' : 'qrw_ac_msg_bot');
  var qrwSongsHtml = '';
  if (qrwSongs && qrwSongs.length) {
    qrwSongsHtml = '<div class="qrw_ac_songs">' + qrwSongs.map(function (qrwSong) {
      return '<a class="qrw_ac_song" href="player.html?id=' + qrwSong.qrw_id + '">' +
        '<img src="' + qrwSong.qrw_cover_url + '" alt="">' +
        '<span><b>' + qrwAcEscape(qrwSong.qrw_song_name) + '</b><em>' + qrwAcEscape(qrwSong.qrw_artist_name) + '</em></span>' +
        '<i data-qrw-icon="play" data-qrw-size="16"></i></a>';
    }).join('') + '</div>';
  }
  qrwNode.innerHTML = qrwRole === 'user'
    ? '<div class="qrw_ac_bubble">' + qrwAcEscape(qrwText) + '</div>'
    : '<span class="qrw_ac_bot_avatar">元</span><div class="qrw_ac_bubble qrw_ac_bubble_bot">' + qrwAcEscape(qrwText).replace(/\n/g, '<br>') + qrwSongsHtml + '</div>';
  qrwBox.appendChild(qrwNode);
  qrwRenderIcons(qrwNode);
  qrwBox.scrollTop = qrwBox.scrollHeight;
  return qrwNode;
}

// 发送消息并请求大模型
async function qrwAcSend(qrwText) {
  var qrwMessage = (qrwText || '').trim();
  if (!qrwMessage) return qrwToast('先告诉我你想听什么');
  if (qrwMessage.length > 200) return qrwToast('描述请控制在 200 字以内');
  qrwAcShowChat();
  document.getElementById('qrw_ac_input').value = '';
  qrwAcToggleBar();
  qrwAcAppend('user', qrwMessage);
  var qrwLoading = qrwAcAppend('bot', '正在想…');
  try {
    var qrwData = await qrwApi('/ai/chat', { method: 'POST', body: JSON.stringify({ qrw_message: qrwMessage, qrw_history: qrwAcHistory }) });
    console.log('元宝回复：', qrwData);
    qrwLoading.remove();
    qrwAcAppend('bot', qrwData.qrw_reply, qrwData.qrw_songs || []);
    qrwAcHistory.push({ role: 'user', content: qrwMessage }, { role: 'assistant', content: qrwData.qrw_reply });
    if (qrwAcHistory.length > 10) qrwAcHistory = qrwAcHistory.slice(-10);
  } catch (qrwErr) {
    console.error('AI 对话失败：', qrwErr);
    qrwLoading.remove();
    qrwAcAppend('bot', '抱歉，' + (qrwErr.message || '网络开小差了，再试一次'));
  }
}

// 输入框有内容时显示发送按钮
function qrwAcToggleBar() {
  var qrwHasText = document.getElementById('qrw_ac_input').value.trim().length > 0;
  document.getElementById('qrw_ac_send').style.display = qrwHasText ? '' : 'none';
  document.getElementById('qrw_ac_camera').style.display = qrwHasText ? 'none' : '';
}

document.addEventListener('DOMContentLoaded', function () {
  var qrwInput = document.getElementById('qrw_ac_input');

  qrwInput.addEventListener('input', qrwAcToggleBar);
  qrwInput.addEventListener('keydown', function (qrwE) {
    if (qrwE.key === 'Enter') {
      qrwE.preventDefault();
      qrwAcSend(qrwInput.value);
    }
  });

  document.getElementById('qrw_ac_send').addEventListener('click', function () {
    qrwAcSend(qrwInput.value);
  });

  // 推荐卡片：点击直接对话
  document.querySelectorAll('.qrw_ac_card').forEach(function (qrwCard) {
    qrwCard.addEventListener('click', function () {
      qrwAcSend(qrwCard.getAttribute('data-qrw-ask'));
    });
  });

  // 新对话
  document.getElementById('qrw_ac_new').addEventListener('click', qrwAcReset);

  // 快捷问题
  document.getElementById('qrw_ac_more').addEventListener('click', function () {
    qrwInput.value = ['今天适合听什么歌？', '推荐几首提神的歌', '来点适合睡前听的'][Math.floor(Math.random() * 3)];
    qrwAcToggleBar();
    qrwInput.focus();
  });

  document.getElementById('qrw_ac_camera').addEventListener('click', function () {
    qrwToast('拍照识歌功能开发中');
  });
});
