// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwVerifyToken } = require('../utils/qrw_token');
const { qrwFail } = require('../utils/qrw_response');

function qrwReadToken(req) {
  const qrwHeader = req.headers.authorization || '';
  if (qrwHeader.startsWith('Bearer ')) return qrwHeader.slice(7);
  return req.headers.token || '';
}

function qrwAuth(req, res, next) {
  const qrwPayload = qrwVerifyToken(qrwReadToken(req));
  if (!qrwPayload) return qrwFail(res, '未登录或登录已过期', 401, 401);
  req.qrwUser = qrwPayload;
  next();
}

function qrwAdminAuth(req, res, next) {
  if (req.qrwUser && req.qrwUser.qrw_role === 'admin') return next();
  return qrwFail(res, '无管理员权限', 403, 403);
}

module.exports = { qrwAuth, qrwAdminAuth };
