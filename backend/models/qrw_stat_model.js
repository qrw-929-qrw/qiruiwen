// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

async function qrwOverview() {
  const qrwRows = await qrwQuery(`SELECT
    (SELECT COUNT(*) FROM qrw_song) AS qrw_song_total,
    (SELECT COUNT(*) FROM qrw_playlist) AS qrw_playlist_total,
    (SELECT COUNT(*) FROM qrw_user) AS qrw_user_total,
    (SELECT COUNT(*) FROM qrw_comment) AS qrw_comment_total,
    (SELECT COUNT(*) FROM qrw_favorite) AS qrw_favorite_total,
    (SELECT IFNULL(SUM(qrw_play_count), 0) FROM qrw_song) AS qrw_play_total`);
  return qrwRows[0];
}

async function qrwCategoryStat() {
  return qrwQuery('SELECT qrw_category AS qrw_name, COUNT(*) AS qrw_value FROM qrw_song GROUP BY qrw_category ORDER BY qrw_value DESC');
}

async function qrwTopSongs(qrwLimit = 5) {
  return qrwQuery('SELECT qrw_song_name AS qrw_name, qrw_play_count AS qrw_value FROM qrw_song ORDER BY qrw_play_count DESC LIMIT ?', [Number(qrwLimit)]);
}

module.exports = { qrwOverview, qrwCategoryStat, qrwTopSongs };
