// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwUserModel = require('../models/qrw_user_model');
const { qrwHashPassword, qrwCheckPassword } = require('../utils/qrw_password');
const { qrwSignToken } = require('../utils/qrw_token');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

async function qrwRegister(req, res) {
  try {
    const { qrw_username, qrw_password, qrw_nickname, qrw_phone } = req.body;
    if (!/^[a-zA-Z][a-zA-Z0-9_]{3,19}$/.test(qrw_username || '')) return qrwFail(res, '用户名需以字母开头，4-20位字母数字下划线');
    if (!/^[\w!@#$%^&*.]{6,20}$/.test(qrw_password || '')) return qrwFail(res, '密码长度需为 6-20 位');
    if (!qrw_nickname || qrw_nickname.trim().length < 2) return qrwFail(res, '昵称至少 2 个字符');
    if (qrw_phone && !/^1[3-9]\d{9}$/.test(qrw_phone)) return qrwFail(res, '手机号格式不正确');
    const qrwExist = await qrwUserModel.qrwFindByUsername(qrw_username);
    if (qrwExist) return qrwFail(res, '用户名已被注册');
    const qrwId = await qrwUserModel.qrwCreateUser({
      qrw_username,
      qrw_password: qrwHashPassword(qrw_password),
      qrw_nickname: qrw_nickname.trim(),
      qrw_phone: qrw_phone || null
    });
    qrwOk(res, { qrw_id: qrwId, qrw_username }, '注册成功');
  } catch (qrwErr) {
    qrwFail(res, '注册失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwLogin(req, res) {
  try {
    const { qrw_username, qrw_password } = req.body;
    const qrwUser = await qrwUserModel.qrwFindByUsername(qrw_username || '');
    if (!qrwUser || !qrwCheckPassword(qrw_password || '', qrwUser.qrw_password)) return qrwFail(res, '用户名或密码错误');
    if (qrwUser.qrw_status !== 1) return qrwFail(res, '账号已被禁用');
    const qrwToken = qrwSignToken({ qrw_id: qrwUser.qrw_id, qrw_username: qrwUser.qrw_username, qrw_role: qrwUser.qrw_role });
    qrwOk(res, {
      qrw_token: qrwToken,
      qrw_user: {
        qrw_id: qrwUser.qrw_id,
        qrw_username: qrwUser.qrw_username,
        qrw_nickname: qrwUser.qrw_nickname,
        qrw_avatar: qrwUser.qrw_avatar,
        qrw_role: qrwUser.qrw_role
      }
    }, '登录成功');
  } catch (qrwErr) {
    qrwFail(res, '登录失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwProfile(req, res) {
  try {
    const qrwUser = await qrwUserModel.qrwFindById(req.qrwUser.qrw_id);
    if (!qrwUser) return qrwFail(res, '用户不存在');
    qrwOk(res, qrwUser);
  } catch (qrwErr) {
    qrwFail(res, '查询失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwUpdateProfile(req, res) {
  try {
    const { qrw_nickname, qrw_phone } = req.body;
    if (!qrw_nickname || qrw_nickname.trim().length < 2) return qrwFail(res, '昵称至少 2 个字符');
    if (qrw_phone && !/^1[3-9]\d{9}$/.test(qrw_phone)) return qrwFail(res, '手机号格式不正确');
    await qrwUserModel.qrwUpdateProfile(req.qrwUser.qrw_id, { qrw_nickname: qrw_nickname.trim(), qrw_phone: qrw_phone || null });
    qrwOk(res, null, '资料已更新');
  } catch (qrwErr) {
    qrwFail(res, '更新失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = { qrwRegister, qrwLogin, qrwProfile, qrwUpdateProfile };
