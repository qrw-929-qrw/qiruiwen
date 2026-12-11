// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 后台管理：登录鉴权、统计图表（Canvas）、三类实体增删改查、搜索与分页

const qrwAdminState = { entity: 'songs', page: 1, size: 6, kw: '', total: 0, list: [] };

const qrwAdminConfig = {
  songs: {
    title: '歌曲',
    fields: [
      { key: 'qrw_song_name', label: '歌曲名称', type: 'text', required: true },
      { key: 'qrw_artist_name', label: '歌手', type: 'text', required: true },
      { key: 'qrw_album_name', label: '专辑', type: 'text' },
      { key: 'qrw_category', label: '曲风', type: 'select', options: ['流行', '国风', '民谣', '电子', '说唱', '粤语'] },
      { key: 'qrw_duration', label: '时长（秒）', type: 'number' }
    ],
    columns: ['封面', '歌曲名称', '歌手', '曲风', '播放量', '操作']
  },
  playlists: {
    title: '歌单',
    fields: [
      { key: 'qrw_playlist_name', label: '歌单名称', type: 'text', required: true },
      { key: 'qrw_description', label: '简介', type: 'text' },
      { key: 'qrw_tag', label: '标签', type: 'text' },
      { key: 'qrw_song_count', label: '歌曲数', type: 'number' },
      { key: 'qrw_creator', label: '创建者', type: 'text' }
    ],
    columns: ['封面', '歌单名称', '标签', '播放量', '歌曲数', '操作']
  },
  users: {
    title: '用户',
    fields: [
      { key: 'qrw_nickname', label: '昵称', type: 'text', required: true },
      { key: 'qrw_phone', label: '手机号', type: 'text' },
      { key: 'qrw_status', label: '状态（1正常/0禁用）', type: 'number' }
    ],
    columns: ['头像', '用户名', '昵称', '角色', '状态', '操作']
  }
};

function qrwShowMain() {
  document.getElementById('qrw_admin_login').style.display = 'none';
  document.getElementById('qrw_admin_main').style.display = 'block';
  const qrwUser = qrwGetUser();
  document.getElementById('qrw_admin_user').textContent = qrwUser ? `${qrwUser.qrw_nickname}（${qrwUser.qrw_role}）` : '';
  qrwLoadStats();
  qrwLoadTable();
}

async function qrwAdminLogin() {
  const qrwUsername = document.getElementById('qrw_admin_username').value.trim();
  const qrwPassword = document.getElementById('qrw_admin_password').value;
  if (!qrwUsername || !qrwPassword) return qrwToast('请输入账号和密码');
  try {
    const qrwData = await qrwApi('/user/login', { method: 'POST', body: JSON.stringify({ qrw_username: qrwUsername, qrw_password: qrwPassword }) });
    if (qrwData.qrw_user.qrw_role !== 'admin') return qrwToast('该账号不是管理员');
    qrwSetToken(qrwData.qrw_token);
    qrwSetUser(qrwData.qrw_user);
    qrwToast('登录成功');
    qrwShowMain();
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

function qrwDrawBarChart(qrwBox, qrwData) {
  const qrwCanvas = document.getElementById('qrw_bar_canvas');
  const qrwDpr = window.devicePixelRatio || 1;
  const qrwWidth = qrwBox.clientWidth;
  const qrwHeight = 240;
  qrwCanvas.width = qrwWidth * qrwDpr;
  qrwCanvas.height = qrwHeight * qrwDpr;
  const qrwCtx = qrwCanvas.getContext('2d');
  qrwCtx.scale(qrwDpr, qrwDpr);
  qrwCtx.clearRect(0, 0, qrwWidth, qrwHeight);

  const qrwMax = Math.max(...qrwData.map((qrwItem) => qrwItem.qrw_value), 1);
  const qrwPad = 36;
  const qrwChartH = qrwHeight - 56;
  const qrwBarW = Math.min(44, (qrwWidth - qrwPad * 2) / qrwData.length - 12);

  qrwCtx.strokeStyle = '#eef0f3';
  qrwCtx.lineWidth = 1;
  for (let qrwI = 0; qrwI <= 4; qrwI++) {
    const qrwY = qrwPad + (qrwChartH / 4) * qrwI;
    qrwCtx.beginPath();
    qrwCtx.moveTo(qrwPad, qrwY);
    qrwCtx.lineTo(qrwWidth - 10, qrwY);
    qrwCtx.stroke();
  }

  qrwData.forEach((qrwItem, qrwIndex) => {
    const qrwSlot = (qrwWidth - qrwPad - 20) / qrwData.length;
    const qrwX = qrwPad + qrwSlot * qrwIndex + (qrwSlot - qrwBarW) / 2;
    const qrwBarH = (qrwItem.qrw_value / qrwMax) * qrwChartH;
    const qrwY = qrwPad + qrwChartH - qrwBarH;
    const qrwGradient = qrwCtx.createLinearGradient(0, qrwY, 0, qrwPad + qrwChartH);
    qrwGradient.addColorStop(0, '#31c27c');
    qrwGradient.addColorStop(1, '#a6e7c6');
    qrwCtx.fillStyle = qrwGradient;
    qrwCtx.beginPath();
    qrwCtx.roundRect(qrwX, qrwY, qrwBarW, qrwBarH, 6);
    qrwCtx.fill();

    qrwCtx.fillStyle = '#4a5058';
    qrwCtx.font = '11px "PingFang SC", sans-serif';
    qrwCtx.textAlign = 'center';
    qrwCtx.fillText(qrwItem.qrw_value, qrwX + qrwBarW / 2, qrwY - 6);
    qrwCtx.fillStyle = '#8a9099';
    qrwCtx.fillText(qrwItem.qrw_name, qrwX + qrwBarW / 2, qrwPad + qrwChartH + 20);
  });
}

function qrwDrawDonutChart(qrwBox, qrwData) {
  const qrwCanvas = document.getElementById('qrw_donut_canvas');
  const qrwDpr = window.devicePixelRatio || 1;
  const qrwWidth = qrwBox.clientWidth;
  const qrwHeight = 240;
  qrwCanvas.width = qrwWidth * qrwDpr;
  qrwCanvas.height = qrwHeight * qrwDpr;
  const qrwCtx = qrwCanvas.getContext('2d');
  qrwCtx.scale(qrwDpr, qrwDpr);
  qrwCtx.clearRect(0, 0, qrwWidth, qrwHeight);

  const qrwColors = ['#31c27c', '#6d9cff', '#f7c96b', '#ff8f6b', '#b58bff'];
  const qrwTotal = qrwData.reduce((qrwSum, qrwItem) => qrwSum + Number(qrwItem.qrw_value), 0) || 1;
  const qrwCx = 108;
  const qrwCy = qrwHeight / 2;
  const qrwRadius = 74;
  let qrwStart = -Math.PI / 2;

  qrwData.forEach((qrwItem, qrwIndex) => {
    const qrwAngle = (qrwItem.qrw_value / qrwTotal) * Math.PI * 2;
    qrwCtx.beginPath();
    qrwCtx.arc(qrwCx, qrwCy, qrwRadius, qrwStart, qrwStart + qrwAngle);
    qrwCtx.strokeStyle = qrwColors[qrwIndex % qrwColors.length];
    qrwCtx.lineWidth = 24;
    qrwCtx.stroke();
    qrwStart += qrwAngle;
  });

  qrwCtx.fillStyle = '#14171a';
  qrwCtx.font = 'bold 18px "PingFang SC", sans-serif';
  qrwCtx.textAlign = 'center';
  qrwCtx.fillText(qrwFormatCount(qrwTotal), qrwCx, qrwCy + 2);
  qrwCtx.fillStyle = '#8a9099';
  qrwCtx.font = '11px "PingFang SC", sans-serif';
  qrwCtx.fillText('TOP5 播放', qrwCx, qrwCy + 20);

  qrwData.forEach((qrwItem, qrwIndex) => {
    const qrwY = 52 + qrwIndex * 38;
    qrwCtx.fillStyle = qrwColors[qrwIndex % qrwColors.length];
    qrwCtx.beginPath();
    qrwCtx.arc(222, qrwY - 4, 5, 0, Math.PI * 2);
    qrwCtx.fill();
    qrwCtx.fillStyle = '#4a5058';
    qrwCtx.textAlign = 'left';
    qrwCtx.font = '12px "PingFang SC", sans-serif';
    qrwCtx.fillText(qrwItem.qrw_name, 236, qrwY);
    qrwCtx.fillStyle = '#8a9099';
    qrwCtx.fillText(qrwFormatCount(qrwItem.qrw_value), 236, qrwY + 16);
  });
}

async function qrwLoadStats() {
  try {
    const qrwData = await qrwApi('/admin/stat/overview');
    const qrwOverview = qrwData.qrw_overview;
    const qrwCards = [
      { qrwLabel: '歌曲总数', qrwValue: qrwOverview.qrw_song_total },
      { qrwLabel: '歌单总数', qrwValue: qrwOverview.qrw_playlist_total },
      { qrwLabel: '用户总数', qrwValue: qrwOverview.qrw_user_total },
      { qrwLabel: '评论总数', qrwValue: qrwOverview.qrw_comment_total },
      { qrwLabel: '累计播放', qrwValue: qrwFormatCount(qrwOverview.qrw_play_total) }
    ];
    document.getElementById('qrw_stat_cards').innerHTML = qrwCards.map((qrwItem) => `
      <div class="qrw_admin_card"><span>${qrwItem.qrwLabel}</span><strong>${qrwItem.qrwValue}</strong></div>`).join('');

    qrwDrawBarChart(document.querySelector('.qrw_chart_card'), qrwData.qrw_category);
    qrwDrawDonutChart(document.querySelectorAll('.qrw_chart_card')[1], qrwData.qrw_top);
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

function qrwCellContent(qrwEntity, qrwItem) {
  if (qrwEntity === 'songs') {
    return `<td><img src="${qrwItem.qrw_cover_url}" alt=""></td>
      <td>${qrwItem.qrw_song_name}</td><td>${qrwItem.qrw_artist_name}</td>
      <td>${qrwItem.qrw_category}</td><td>${qrwFormatCount(qrwItem.qrw_play_count)}</td>`;
  }
  if (qrwEntity === 'playlists') {
    return `<td><img src="${qrwItem.qrw_cover_url}" alt=""></td>
      <td>${qrwItem.qrw_playlist_name}</td><td>${qrwItem.qrw_tag}</td>
      <td>${qrwFormatCount(qrwItem.qrw_play_count)}</td><td>${qrwItem.qrw_song_count}</td>`;
  }
  return `<td><img src="${qrwItem.qrw_avatar}" alt="" style="border-radius:50%;"></td>
    <td>${qrwItem.qrw_username}</td><td>${qrwItem.qrw_nickname}</td>
    <td>${qrwItem.qrw_role}</td><td>${qrwItem.qrw_status === 1 ? '正常' : '禁用'}</td>`;
}

async function qrwLoadTable() {
  const qrwConfig = qrwAdminConfig[qrwAdminState.entity];
  try {
    const qrwQuery = new URLSearchParams({ page: qrwAdminState.page, size: qrwAdminState.size, kw: qrwAdminState.kw });
    const qrwData = await qrwApi('/admin/' + qrwAdminState.entity + '?' + qrwQuery.toString());
    qrwAdminState.list = qrwData.list;
    qrwAdminState.total = qrwData.total;

    document.getElementById('qrw_table_head').innerHTML =
      '<tr>' + qrwConfig.columns.map((qrwCol) => `<th>${qrwCol}</th>`).join('') + '</tr>';
    document.getElementById('qrw_table_body').innerHTML = qrwData.list.map((qrwItem) => `
      <tr>
        ${qrwCellContent(qrwAdminState.entity, qrwItem)}
        <td>
          <div class="qrw_table_actions">
            <button data-qrw-edit="${qrwItem.qrw_id}">编辑</button>
            <button class="qrw_del" data-qrw-del="${qrwItem.qrw_id}">删除</button>
          </div>
        </td>
      </tr>`).join('');

    const qrwPages = Math.max(1, Math.ceil(qrwData.total / qrwAdminState.size));
    document.getElementById('qrw_admin_page_info').textContent = `第 ${qrwAdminState.page} / ${qrwPages} 页 · 共 ${qrwData.total} 条`;
    document.getElementById('qrw_admin_prev').disabled = qrwAdminState.page <= 1;
    document.getElementById('qrw_admin_next').disabled = qrwAdminState.page >= qrwPages;

    document.querySelectorAll('[data-qrw-edit]').forEach((qrwEl) => {
      qrwEl.addEventListener('click', () => qrwOpenModal(Number(qrwEl.dataset.qrwEdit)));
    });
    document.querySelectorAll('[data-qrw-del]').forEach((qrwEl) => {
      qrwEl.addEventListener('click', () => qrwDelete(Number(qrwEl.dataset.qrwDel)));
    });
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

function qrwOpenModal(qrwId) {
  const qrwConfig = qrwAdminConfig[qrwAdminState.entity];
  const qrwItem = qrwId ? qrwAdminState.list.find((qrwRow) => qrwRow.qrw_id === qrwId) : {};
  document.getElementById('qrw_modal_title').textContent = (qrwId ? '编辑' : '新增') + qrwConfig.title;
  document.getElementById('qrw_modal_form').innerHTML = qrwConfig.fields.map((qrwField) => {
    const qrwValue = qrwItem[qrwField.key] !== undefined ? qrwItem[qrwField.key] : '';
    if (qrwField.type === 'select') {
      return `<div class="qrw_field"><label>${qrwField.label}</label>
        <select name="${qrwField.key}" style="width:100%;height:42px;border-radius:10px;border:1px solid #eef0f3;padding:0 10px;background:#f7f8fa;">
          ${qrwField.options.map((qrwOpt) => `<option value="${qrwOpt}" ${qrwOpt === qrwValue ? 'selected' : ''}>${qrwOpt}</option>`).join('')}
        </select></div>`;
    }
    return `<div class="qrw_field"><label>${qrwField.label}</label>
      <input name="${qrwField.key}" type="${qrwField.type}" value="${qrwValue}" placeholder="请输入${qrwField.label}" style="border-radius:10px;"></div>`;
  }).join('');
  document.getElementById('qrw_modal').classList.add('qrw_modal_show');
  document.getElementById('qrw_modal').dataset.qrwId = qrwId || '';
}

async function qrwSaveModal() {
  const qrwConfig = qrwAdminConfig[qrwAdminState.entity];
  const qrwForm = document.getElementById('qrw_modal_form');
  const qrwData = {};
  qrwConfig.fields.forEach((qrwField) => {
    const qrwEl = qrwForm.elements[qrwField.key];
    qrwData[qrwField.key] = qrwField.type === 'number' ? Number(qrwEl.value || 0) : qrwEl.value.trim();
  });
  const qrwMissing = qrwConfig.fields.find((qrwField) => qrwField.required && !qrwData[qrwField.key]);
  if (qrwMissing) return qrwToast('请填写' + qrwMissing.label);

  const qrwId = document.getElementById('qrw_modal').dataset.qrwId;
  try {
    await qrwApi('/admin/' + qrwAdminState.entity + (qrwId ? '/' + qrwId : ''), {
      method: qrwId ? 'PUT' : 'POST',
      body: JSON.stringify(qrwData)
    });
    qrwToast(qrwId ? '修改成功' : '新增成功');
    document.getElementById('qrw_modal').classList.remove('qrw_modal_show');
    qrwLoadTable();
    qrwLoadStats();
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

async function qrwDelete(qrwId) {
  if (!window.confirm('确定删除这条记录吗？')) return;
  try {
    await qrwApi('/admin/' + qrwAdminState.entity + '/' + qrwId, { method: 'DELETE' });
    qrwToast('删除成功');
    qrwLoadTable();
    qrwLoadStats();
  } catch (qrwErr) {
    qrwToast(qrwErr.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const qrwUser = qrwGetUser();
  if (qrwGetToken() && qrwUser && qrwUser.qrw_role === 'admin') {
    qrwShowMain();
  } else if (qrwGetToken()) {
    qrwToast('当前账号无后台权限，请使用管理员登录');
  }

  document.getElementById('qrw_admin_login_btn').addEventListener('click', qrwAdminLogin);
  document.getElementById('qrw_admin_password').addEventListener('keydown', (qrwEvent) => {
    if (qrwEvent.key === 'Enter') qrwAdminLogin();
  });
  document.getElementById('qrw_admin_logout').addEventListener('click', () => {
    qrwClearAuth();
    window.location.reload();
  });

  document.querySelectorAll('.qrw_admin_tabs button').forEach((qrwTab) => {
    qrwTab.addEventListener('click', () => {
      document.querySelectorAll('.qrw_admin_tabs button').forEach((qrwEl) => qrwEl.classList.remove('qrw_admin_tab_active'));
      qrwTab.classList.add('qrw_admin_tab_active');
      qrwAdminState.entity = qrwTab.dataset.qrwEntity;
      qrwAdminState.page = 1;
      qrwAdminState.kw = '';
      document.getElementById('qrw_admin_kw').value = '';
      qrwLoadTable();
    });
  });

  let qrwDebounce = null;
  document.getElementById('qrw_admin_kw').addEventListener('input', (qrwEvent) => {
    clearTimeout(qrwDebounce);
    qrwDebounce = setTimeout(() => {
      qrwAdminState.kw = qrwEvent.target.value.trim();
      qrwAdminState.page = 1;
      qrwLoadTable();
    }, 300);
  });

  document.getElementById('qrw_admin_prev').addEventListener('click', () => {
    if (qrwAdminState.page > 1) { qrwAdminState.page -= 1; qrwLoadTable(); }
  });
  document.getElementById('qrw_admin_next').addEventListener('click', () => {
    qrwAdminState.page += 1;
    qrwLoadTable();
  });
  document.getElementById('qrw_admin_add').addEventListener('click', () => qrwOpenModal(0));
  document.getElementById('qrw_modal_cancel').addEventListener('click', () => {
    document.getElementById('qrw_modal').classList.remove('qrw_modal_show');
  });
  document.getElementById('qrw_modal_save').addEventListener('click', qrwSaveModal);
});
