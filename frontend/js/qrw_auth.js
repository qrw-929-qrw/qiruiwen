// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 登录与注册页：表单校验、验证码绘制、登录态保存

let qrwCaptchaCode = '';

function qrwSetError(qrwId, qrwText) {
  const qrwEl = document.getElementById(qrwId);
  if (qrwEl) qrwEl.textContent = qrwText || '';
  return !qrwText;
}

function qrwDrawCaptcha() {
  const qrwCanvas = document.getElementById('qrw_captcha_canvas');
  if (!qrwCanvas) return;
  const qrwCtx = qrwCanvas.getContext('2d');
  const qrwChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  qrwCaptchaCode = Array.from({ length: 4 }, () => qrwChars[Math.floor(Math.random() * qrwChars.length)]).join('');
  qrwCtx.fillStyle = '#eef3ef';
  qrwCtx.fillRect(0, 0, qrwCanvas.width, qrwCanvas.height);
  for (let qrwI = 0; qrwI < 6; qrwI++) {
    qrwCtx.strokeStyle = `rgba(${Math.random() * 120 + 60}, ${Math.random() * 120 + 80}, ${Math.random() * 120 + 60}, 0.45)`;
    qrwCtx.beginPath();
    qrwCtx.moveTo(Math.random() * qrwCanvas.width, Math.random() * qrwCanvas.height);
    qrwCtx.lineTo(Math.random() * qrwCanvas.width, Math.random() * qrwCanvas.height);
    qrwCtx.stroke();
  }
  [...qrwCaptchaCode].forEach((qrwChar, qrwIndex) => {
    qrwCtx.save();
    qrwCtx.translate(28 + qrwIndex * 42, 58);
    qrwCtx.rotate((Math.random() - 0.5) * 0.5);
    qrwCtx.font = 'bold 30px "PingFang SC", sans-serif';
    qrwCtx.fillStyle = `hsl(${Math.random() * 120 + 100}, 46%, 34%)`;
    qrwCtx.fillText(qrwChar, 0, 0);
    qrwCtx.restore();
  });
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
    if (!qrwValid) return;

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

function qrwBindRegister() {
  const qrwForm = document.getElementById('qrw_register_form');
  if (!qrwForm) return;

  document.getElementById('qrw_captcha_canvas').addEventListener('click', qrwDrawCaptcha);
  qrwDrawCaptcha();

  qrwForm.addEventListener('submit', async (qrwEvent) => {
    qrwEvent.preventDefault();
    const qrwUsername = document.getElementById('qrw_reg_username').value.trim();
    const qrwNickname = document.getElementById('qrw_reg_nickname').value.trim();
    const qrwPhone = document.getElementById('qrw_reg_phone').value.trim();
    const qrwPassword = document.getElementById('qrw_reg_password').value;
    const qrwConfirm = document.getElementById('qrw_reg_confirm').value;
    const qrwCaptcha = document.getElementById('qrw_reg_captcha').value.trim().toUpperCase();

    let qrwValid = true;
    qrwValid = qrwSetError('qrw_reg_username_error', /^[a-zA-Z][a-zA-Z0-9_]{3,19}$/.test(qrwUsername) ? '' : '需以字母开头，4-20 位字母数字下划线') && qrwValid;
    qrwValid = qrwSetError('qrw_reg_nickname_error', qrwNickname.length >= 2 ? '' : '昵称至少 2 个字符') && qrwValid;
    qrwValid = qrwSetError('qrw_reg_phone_error', !qrwPhone || /^1[3-9]\d{9}$/.test(qrwPhone) ? '' : '手机号格式不正确') && qrwValid;
    qrwValid = qrwSetError('qrw_reg_password_error', /^[\w!@#$%^&*.]{6,20}$/.test(qrwPassword) ? '' : '密码需为 6-20 位') && qrwValid;
    qrwValid = qrwSetError('qrw_reg_confirm_error', qrwConfirm === qrwPassword && qrwConfirm ? '' : '两次输入的密码不一致') && qrwValid;
    qrwValid = qrwSetError('qrw_reg_captcha_error', qrwCaptcha === qrwCaptchaCode ? '' : '验证码不正确') && qrwValid;
    if (!qrwValid) return qrwToast('请检查表单填写');

    try {
      await qrwApi('/user/register', {
        method: 'POST',
        body: JSON.stringify({ qrw_username: qrwUsername, qrw_password: qrwPassword, qrw_nickname: qrwNickname, qrw_phone: qrwPhone || null })
      });
      qrwToast('注册成功，请登录');
      setTimeout(() => { window.location.href = 'login.html'; }, 800);
    } catch (qrwErr) {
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
  document.getElementById('qrw_phone_login').addEventListener('click', () => qrwToast('演示项目请使用账号密码登录'));
  document.getElementById('qrw_scan_login').addEventListener('click', () => qrwToast('演示项目暂未开通扫码登录'));
  document.getElementById('qrw_lg_check').addEventListener('click', (qrwEvent) => {
    qrwEvent.currentTarget.classList.toggle('qrw_lg_check_on');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  qrwBindLogin();
  qrwBindRegister();
  qrwBindLoginSheet();
});
