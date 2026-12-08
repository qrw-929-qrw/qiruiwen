// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

async function qrwFavoriteList(qrwUserId) {
  return qrwQuery(
    `SELECT s.qrw_id, s.qrw_song_name, s.qrw_artist_name, s.qrw_album_name, s.qrw_cover_url, s.qrw_duration, s.qrw_category, s.qrw_play_count, f.qrw_created_at AS qrw_fav_time
     FROM qrw_favorite f JOIN qrw_song s ON s.qrw_id = f.qrw_song_id
     WHERE f.qrw_user_id = ? ORDER BY f.qrw_id DESC`,
    [qrwUserId]
  );
}

async function qrwFavoriteAdd(qrwUserId, qrwSongId) {
  await qrwQuery('INSERT IGNORE INTO qrw_favorite (qrw_user_id, qrw_song_id) VALUES (?, ?)', [qrwUserId, qrwSongId]);
}

async function qrwFavoriteRemove(qrwUserId, qrwSongId) {
  await qrwQuery('DELETE FROM qrw_favorite WHERE qrw_user_id = ? AND qrw_song_id = ?', [qrwUserId, qrwSongId]);
}

module.exports = { qrwFavoriteList, qrwFavoriteAdd, qrwFavoriteRemove };
