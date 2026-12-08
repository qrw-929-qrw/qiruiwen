// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

const qrwUserFields = 'qrw_id, qrw_username, qrw_nickname, qrw_avatar, qrw_phone, qrw_role, qrw_status, qrw_created_at';

async function qrwFindByUsername(qrwUsername) {
  const qrwRows = await qrwQuery('SELECT * FROM qrw_user WHERE qrw_username = ?', [qrwUsername]);
  return qrwRows[0] || null;
}

async function qrwFindById(qrwId) {
  const qrwRows = await qrwQuery(`SELECT ${qrwUserFields} FROM qrw_user WHERE qrw_id = ?`, [qrwId]);
  return qrwRows[0] || null;
}

async function qrwCreateUser(qrwData) {
  const qrwResult = await qrwQuery(
    'INSERT INTO qrw_user (qrw_username, qrw_password, qrw_nickname, qrw_avatar, qrw_phone) VALUES (?, ?, ?, ?, ?)',
    [qrwData.qrw_username, qrwData.qrw_password, qrwData.qrw_nickname, qrwData.qrw_avatar || 'images/qrw_avatar_01.svg', qrwData.qrw_phone || null]
  );
  return qrwResult.insertId;
}

async function qrwUpdateProfile(qrwId, qrwData) {
  const qrwResult = await qrwQuery('UPDATE qrw_user SET qrw_nickname = ?, qrw_phone = ? WHERE qrw_id = ?', [qrwData.qrw_nickname, qrwData.qrw_phone, qrwId]);
  return qrwResult.affectedRows;
}

async function qrwUserList({ page = 1, size = 10, kw = '' }) {
  const qrwOffset = (Number(page) - 1) * Number(size);
  const qrwWhere = ['1 = 1'];
  const qrwParams = [];
  if (kw) { qrwWhere.push('(qrw_username LIKE ? OR qrw_nickname LIKE ?)'); qrwParams.push(`%${kw}%`, `%${kw}%`); }
  const qrwTotalRows = await qrwQuery(`SELECT COUNT(*) AS qrw_total FROM qrw_user WHERE ${qrwWhere.join(' AND ')}`, qrwParams);
  const qrwRows = await qrwQuery(
    `SELECT ${qrwUserFields} FROM qrw_user WHERE ${qrwWhere.join(' AND ')} ORDER BY qrw_id ASC LIMIT ? OFFSET ?`,
    [...qrwParams, Number(size), qrwOffset]
  );
  return { total: qrwTotalRows[0].qrw_total, page: Number(page), size: Number(size), list: qrwRows };
}

async function qrwUpdateUser(qrwId, qrwData) {
  const qrwResult = await qrwQuery('UPDATE qrw_user SET qrw_nickname = ?, qrw_phone = ?, qrw_status = ? WHERE qrw_id = ?', [qrwData.qrw_nickname, qrwData.qrw_phone, qrwData.qrw_status, qrwId]);
  return qrwResult.affectedRows;
}

async function qrwRemoveUser(qrwId) {
  const qrwResult = await qrwQuery('DELETE FROM qrw_user WHERE qrw_id = ? AND qrw_role <> ?', [qrwId, 'admin']);
  return qrwResult.affectedRows;
}

module.exports = { qrwFindByUsername, qrwFindById, qrwCreateUser, qrwUpdateProfile, qrwUserList, qrwUpdateUser, qrwRemoveUser };
