// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const crypto = require('crypto');
const qrwConfig = require('../config/qrw_config');

function qrwBase64Url(qrwText) {
  return Buffer.from(qrwText).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function qrwSignToken(qrwPayload) {
  const qrwBody = qrwBase64Url(JSON.stringify({ ...qrwPayload, exp: Date.now() + qrwConfig.tokenExpire * 1000 }));
  const qrwSign = crypto.createHmac('sha256', qrwConfig.tokenSecret).update(qrwBody).digest('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${qrwBody}.${qrwSign}`;
}

function qrwVerifyToken(qrwToken) {
  if (!qrwToken || typeof qrwToken !== 'string') return null;
  const [qrwBody, qrwSign] = qrwToken.split('.');
  if (!qrwBody || !qrwSign) return null;
  const qrwExpect = crypto.createHmac('sha256', qrwConfig.tokenSecret).update(qrwBody).digest('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  if (qrwExpect !== qrwSign) return null;
  try {
    const qrwPayload = JSON.parse(Buffer.from(qrwBody.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
    if (!qrwPayload.exp || qrwPayload.exp < Date.now()) return null;
    return qrwPayload;
  } catch (qrwErr) {
    return null;
  }
}

module.exports = { qrwSignToken, qrwVerifyToken };
