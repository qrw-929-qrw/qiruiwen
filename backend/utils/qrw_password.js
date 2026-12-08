// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const crypto = require('crypto');

function qrwHashPassword(qrwPlain) {
  const qrwSalt = crypto.randomBytes(8).toString('hex');
  const qrwHash = crypto.scryptSync(qrwPlain, qrwSalt, 32).toString('hex');
  return `${qrwSalt}:${qrwHash}`;
}

function qrwCheckPassword(qrwPlain, qrwStored) {
  if (!qrwStored || !qrwStored.includes(':')) return false;
  const [qrwSalt, qrwHash] = qrwStored.split(':');
  const qrwCalc = crypto.scryptSync(qrwPlain, qrwSalt, 32).toString('hex');
  return qrwCalc === qrwHash;
}

module.exports = { qrwHashPassword, qrwCheckPassword };
