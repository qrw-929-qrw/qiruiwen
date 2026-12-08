// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

const qrwSongFields = 'qrw_id, qrw_song_name, qrw_artist_name, qrw_album_name, qrw_cover_url, qrw_duration, qrw_category, qrw_play_count, qrw_created_at';

async function qrwSongList({ page = 1, size = 10, category = '', kw = '', sort = 'hot' }) {
  const qrwOffset = (Number(page) - 1) * Number(size);
  const qrwWhere = ['qrw_status = 1'];
  const qrwParams = [];
  if (category) { qrwWhere.push('qrw_category = ?'); qrwParams.push(category); }
  if (kw) { qrwWhere.push('(qrw_song_name LIKE ? OR qrw_artist_name LIKE ?)'); qrwParams.push(`%${kw}%`, `%${kw}%`); }
  const qrwOrder = sort === 'new' ? 'qrw_created_at DESC, qrw_id DESC' : 'qrw_play_count DESC';
  const qrwTotalRows = await qrwQuery(`SELECT COUNT(*) AS qrw_total FROM qrw_song WHERE ${qrwWhere.join(' AND ')}`, qrwParams);
  const qrwRows = await qrwQuery(
    `SELECT ${qrwSongFields} FROM qrw_song WHERE ${qrwWhere.join(' AND ')} ORDER BY ${qrwOrder} LIMIT ? OFFSET ?`,
    [...qrwParams, Number(size), qrwOffset]
  );
  return { total: qrwTotalRows[0].qrw_total, page: Number(page), size: Number(size), list: qrwRows };
}

async function qrwSongDetail(qrwId) {
  const qrwRows = await qrwQuery('SELECT * FROM qrw_song WHERE qrw_id = ? AND qrw_status = 1', [qrwId]);
  return qrwRows[0] || null;
}

async function qrwSongHot(qrwLimit = 6) {
  return qrwQuery(`SELECT ${qrwSongFields} FROM qrw_song WHERE qrw_status = 1 ORDER BY qrw_play_count DESC LIMIT ?`, [Number(qrwLimit)]);
}

async function qrwSongCategories() {
  return qrwQuery('SELECT qrw_category, COUNT(*) AS qrw_count FROM qrw_song WHERE qrw_status = 1 GROUP BY qrw_category ORDER BY qrw_count DESC');
}

async function qrwSongCreate(qrwData) {
  const qrwResult = await qrwQuery(
    'INSERT INTO qrw_song (qrw_song_name, qrw_artist_name, qrw_album_name, qrw_cover_url, qrw_duration, qrw_category, qrw_play_count, qrw_lyric) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [qrwData.qrw_song_name, qrwData.qrw_artist_name, qrwData.qrw_album_name, qrwData.qrw_cover_url || 'images/qrw_cover_01.svg', qrwData.qrw_duration || 240, qrwData.qrw_category || '流行', qrwData.qrw_play_count || 0, qrwData.qrw_lyric || null]
  );
  return qrwResult.insertId;
}

async function qrwSongUpdate(qrwId, qrwData) {
  const qrwResult = await qrwQuery(
    'UPDATE qrw_song SET qrw_song_name = ?, qrw_artist_name = ?, qrw_album_name = ?, qrw_cover_url = ?, qrw_duration = ?, qrw_category = ? WHERE qrw_id = ?',
    [qrwData.qrw_song_name, qrwData.qrw_artist_name, qrwData.qrw_album_name, qrwData.qrw_cover_url || 'images/qrw_cover_01.svg', qrwData.qrw_duration || 240, qrwData.qrw_category || '流行', qrwId]
  );
  return qrwResult.affectedRows;
}

async function qrwSongRemove(qrwId) {
  const qrwResult = await qrwQuery('DELETE FROM qrw_song WHERE qrw_id = ?', [qrwId]);
  return qrwResult.affectedRows;
}

module.exports = { qrwSongList, qrwSongDetail, qrwSongHot, qrwSongCategories, qrwSongCreate, qrwSongUpdate, qrwSongRemove };
