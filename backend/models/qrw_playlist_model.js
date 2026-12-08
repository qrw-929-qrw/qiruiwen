// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

async function qrwPlaylistList({ page = 1, size = 10, tag = '', kw = '' }) {
  const qrwOffset = (Number(page) - 1) * Number(size);
  const qrwWhere = ['qrw_status = 1'];
  const qrwParams = [];
  if (tag) { qrwWhere.push('qrw_tag = ?'); qrwParams.push(tag); }
  if (kw) { qrwWhere.push('(qrw_playlist_name LIKE ? OR qrw_description LIKE ?)'); qrwParams.push(`%${kw}%`, `%${kw}%`); }
  const qrwTotalRows = await qrwQuery(`SELECT COUNT(*) AS qrw_total FROM qrw_playlist WHERE ${qrwWhere.join(' AND ')}`, qrwParams);
  const qrwRows = await qrwQuery(
    `SELECT * FROM qrw_playlist WHERE ${qrwWhere.join(' AND ')} ORDER BY qrw_play_count DESC LIMIT ? OFFSET ?`,
    [...qrwParams, Number(size), qrwOffset]
  );
  return { total: qrwTotalRows[0].qrw_total, page: Number(page), size: Number(size), list: qrwRows };
}

async function qrwPlaylistDetail(qrwId) {
  const qrwRows = await qrwQuery('SELECT * FROM qrw_playlist WHERE qrw_id = ? AND qrw_status = 1', [qrwId]);
  const qrwPlaylist = qrwRows[0];
  if (!qrwPlaylist) return null;
  const qrwSongs = await qrwQuery(
    `SELECT s.qrw_id, s.qrw_song_name, s.qrw_artist_name, s.qrw_album_name, s.qrw_cover_url, s.qrw_duration, s.qrw_category, s.qrw_play_count
     FROM qrw_playlist_song ps JOIN qrw_song s ON s.qrw_id = ps.qrw_song_id
     WHERE ps.qrw_playlist_id = ? ORDER BY ps.qrw_sort ASC`,
    [qrwId]
  );
  return { ...qrwPlaylist, qrw_songs: qrwSongs };
}

async function qrwPlaylistCreate(qrwData) {
  const qrwResult = await qrwQuery(
    'INSERT INTO qrw_playlist (qrw_playlist_name, qrw_cover_url, qrw_description, qrw_tag, qrw_play_count, qrw_song_count, qrw_creator) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [qrwData.qrw_playlist_name, qrwData.qrw_cover_url || 'images/qrw_playlist_01.svg', qrwData.qrw_description || '', qrwData.qrw_tag || '推荐', qrwData.qrw_play_count || 0, qrwData.qrw_song_count || 0, qrwData.qrw_creator || '戚瑞雯']
  );
  return qrwResult.insertId;
}

async function qrwPlaylistUpdate(qrwId, qrwData) {
  const qrwResult = await qrwQuery(
    'UPDATE qrw_playlist SET qrw_playlist_name = ?, qrw_cover_url = ?, qrw_description = ?, qrw_tag = ?, qrw_song_count = ? WHERE qrw_id = ?',
    [qrwData.qrw_playlist_name, qrwData.qrw_cover_url || 'images/qrw_playlist_01.svg', qrwData.qrw_description || '', qrwData.qrw_tag || '推荐', qrwData.qrw_song_count || 0, qrwId]
  );
  return qrwResult.affectedRows;
}

async function qrwPlaylistRemove(qrwId) {
  await qrwQuery('DELETE FROM qrw_playlist_song WHERE qrw_playlist_id = ?', [qrwId]);
  const qrwResult = await qrwQuery('DELETE FROM qrw_playlist WHERE qrw_id = ?', [qrwId]);
  return qrwResult.affectedRows;
}

module.exports = { qrwPlaylistList, qrwPlaylistDetail, qrwPlaylistCreate, qrwPlaylistUpdate, qrwPlaylistRemove };
