// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

async function qrwCommentList(qrwSongId, qrwLimit = 20) {
  return qrwQuery(
    `SELECT c.qrw_id, c.qrw_content, c.qrw_like_count, c.qrw_created_at, u.qrw_nickname, u.qrw_avatar
     FROM qrw_comment c JOIN qrw_user u ON u.qrw_id = c.qrw_user_id
     WHERE c.qrw_song_id = ? ORDER BY c.qrw_like_count DESC LIMIT ?`,
    [qrwSongId, Number(qrwLimit)]
  );
}

async function qrwCommentCreate(qrwSongId, qrwUserId, qrwContent) {
  const qrwResult = await qrwQuery('INSERT INTO qrw_comment (qrw_song_id, qrw_user_id, qrw_content) VALUES (?, ?, ?)', [qrwSongId, qrwUserId, qrwContent]);
  return qrwResult.insertId;
}

module.exports = { qrwCommentList, qrwCommentCreate };
