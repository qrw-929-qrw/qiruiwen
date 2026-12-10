// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 登录页：表单校验、登录态保存

function qrwSetError(qrwId, qrwText) {
  const qrwEl = document.getElementById(qrwId);
  if (qrwEl) qrwEl.textContent = qrwText || '';
  return !qrwText;
}

function qrwBindLogin() {
  const qrwForm = document.getElementById('qrw_login_form');
  if (!qrwForm) return;

  qrwForm.addEventListener('submit', async (qrwEvent) => {
    qrwEvent.preventDefault();
    const qrwUsername = document.getElementById('qrw_username').value.trim();
    const qrwPassword = document.getElementById('qrw_password').value;
    let qrwValid = qrwSetError('qrw_username_error', qrwUsername ? '' : '请输入用户名');
    qrwValid = qrwSetError('qrw_password_error', qrwPassword.length >= 6 ? '' : '密码至少 6 位') && qrwValid;
    if (!qrwValid) { qrwToast('请检查用户名和密码'); return; }

    try {
      const qrwData = await qrwApi('/user/login', {
        method: 'POST',
        body: JSON.stringify({ qrw_username: qrwUsername, qrw_password: qrwPassword })
      });
      qrwSetToken(qrwData.qrw_token);
      qrwSetUser(qrwData.qrw_user);
      qrwToast('登录成功');
      setTimeout(() => {
        window.location.href = qrwData.qrw_user.qrw_role === 'admin' ? 'admin.html' : 'profile.html';
      }, 600);
    } catch (qrwErr) {
      qrwSetError('qrw_password_error', qrwErr.message);
      qrwToast(qrwErr.message);
    }
  });
}

function qrwBindLoginSheet() {
  const qrwMask = document.getElementById('qrw_lg_mask');
  if (!qrwMask) return;
  const qrwOpen = () => qrwMask.classList.add('qrw_lg_open');
  const qrwClose = () => qrwMask.classList.remove('qrw_lg_open');
  document.getElementById('qrw_qq_login').addEventListener('click', qrwOpen);
  document.getElementById('qrw_wx_login').addEventListener('click', qrwOpen);
  document.getElementById('qrw_lg_close').addEventListener('click', qrwClose);
  qrwMask.addEventListener('click', (qrwEvent) => { if (qrwEvent.target === qrwMask) qrwClose(); });
  document.getElementById('qrw_phone_login').addEventListener('click', qrwOpen);
  document.getElementById('qrw_scan_login').addEventListener('click', () => qrwToast('演示项目暂未开通扫码登录'));
  document.getElementById('qrw_lg_check').addEventListener('click', (qrwEvent) => {
    qrwEvent.currentTarget.classList.toggle('qrw_lg_check_on');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  qrwBindLogin();
  qrwBindLoginSheet();
});
