// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwSongModel = require('../models/qrw_song_model');
const qrwPlaylistModel = require('../models/qrw_playlist_model');
const qrwUserModel = require('../models/qrw_user_model');
const qrwStatModel = require('../models/qrw_stat_model');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

async function qrwSongList(req, res) {
  try {
    const { page = 1, size = 8, kw = '' } = req.query;
    qrwOk(res, await qrwSongModel.qrwSongList({ page, size, kw }));
  } catch (qrwErr) {
    qrwFail(res, '查询失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwSongCreate(req, res) {
  try {
    const { qrw_song_name, qrw_artist_name, qrw_album_name, qrw_category } = req.body;
    if (!qrw_song_name || !qrw_artist_name) return qrwFail(res, '歌曲名与歌手不能为空');
    const qrwId = await qrwSongModel.qrwSongCreate({ ...req.body, qrw_album_name: qrw_album_name || '单曲', qrw_category: qrw_category || '流行' });
    qrwOk(res, { qrw_id: qrwId }, '新增成功');
  } catch (qrwErr) {
    qrwFail(res, '新增失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwSongUpdate(req, res) {
  try {
    const { qrw_song_name, qrw_artist_name } = req.body;
    if (!qrw_song_name || !qrw_artist_name) return qrwFail(res, '歌曲名与歌手不能为空');
    const qrwCount = await qrwSongModel.qrwSongUpdate(req.params.id, req.body);
    if (!qrwCount) return qrwFail(res, '歌曲不存在', 404, 404);
    qrwOk(res, null, '修改成功');
  } catch (qrwErr) {
    qrwFail(res, '修改失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwSongRemove(req, res) {
  try {
    const qrwCount = await qrwSongModel.qrwSongRemove(req.params.id);
    if (!qrwCount) return qrwFail(res, '歌曲不存在', 404, 404);
    qrwOk(res, null, '删除成功');
  } catch (qrwErr) {
    qrwFail(res, '删除失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwPlaylistList(req, res) {
  try {
    const { page = 1, size = 8, kw = '' } = req.query;
    qrwOk(res, await qrwPlaylistModel.qrwPlaylistList({ page, size, kw }));
  } catch (qrwErr) {
    qrwFail(res, '查询失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwPlaylistCreate(req, res) {
  try {
    if (!req.body.qrw_playlist_name) return qrwFail(res, '歌单名称不能为空');
    const qrwId = await qrwPlaylistModel.qrwPlaylistCreate(req.body);
    qrwOk(res, { qrw_id: qrwId }, '新增成功');
  } catch (qrwErr) {
    qrwFail(res, '新增失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwPlaylistUpdate(req, res) {
  try {
    if (!req.body.qrw_playlist_name) return qrwFail(res, '歌单名称不能为空');
    const qrwCount = await qrwPlaylistModel.qrwPlaylistUpdate(req.params.id, req.body);
    if (!qrwCount) return qrwFail(res, '歌单不存在', 404, 404);
    qrwOk(res, null, '修改成功');
  } catch (qrwErr) {
    qrwFail(res, '修改失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwPlaylistRemove(req, res) {
  try {
    const qrwCount = await qrwPlaylistModel.qrwPlaylistRemove(req.params.id);
    if (!qrwCount) return qrwFail(res, '歌单不存在', 404, 404);
    qrwOk(res, null, '删除成功');
  } catch (qrwErr) {
    qrwFail(res, '删除失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwUserList(req, res) {
  try {
    const { page = 1, size = 8, kw = '' } = req.query;
    qrwOk(res, await qrwUserModel.qrwUserList({ page, size, kw }));
  } catch (qrwErr) {
    qrwFail(res, '查询失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwUserUpdate(req, res) {
  try {
    const { qrw_nickname, qrw_phone, qrw_status } = req.body;
    if (!qrw_nickname) return qrwFail(res, '昵称不能为空');
    const qrwCount = await qrwUserModel.qrwUpdateUser(req.params.id, { qrw_nickname, qrw_phone: qrw_phone || null, qrw_status: Number(qrw_status) === 0 ? 0 : 1 });
    if (!qrwCount) return qrwFail(res, '用户不存在', 404, 404);
    qrwOk(res, null, '修改成功');
  } catch (qrwErr) {
    qrwFail(res, '修改失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwUserRemove(req, res) {
  try {
    const qrwCount = await qrwUserModel.qrwRemoveUser(req.params.id);
    if (!qrwCount) return qrwFail(res, '用户不存在或不可删除');
    qrwOk(res, null, '删除成功');
  } catch (qrwErr) {
    qrwFail(res, '删除失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwStatOverview(req, res) {
  try {
    const [qrwOverview, qrwCategory, qrwTop] = await Promise.all([
      qrwStatModel.qrwOverview(),
      qrwStatModel.qrwCategoryStat(),
      qrwStatModel.qrwTopSongs(5)
    ]);
    qrwOk(res, { qrw_overview: qrwOverview, qrw_category: qrwCategory, qrw_top: qrwTop });
  } catch (qrwErr) {
    qrwFail(res, '统计失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = {
  qrwSongList, qrwSongCreate, qrwSongUpdate, qrwSongRemove,
  qrwPlaylistList, qrwPlaylistCreate, qrwPlaylistUpdate, qrwPlaylistRemove,
  qrwUserList, qrwUserUpdate, qrwUserRemove,
  qrwStatOverview
};
