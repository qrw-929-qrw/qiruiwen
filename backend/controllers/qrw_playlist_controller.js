// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwPlaylistModel = require('../models/qrw_playlist_model');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

async function qrwList(req, res) {
  try {
    const { page = 1, size = 10, tag = '', kw = '' } = req.query;
    const qrwData = await qrwPlaylistModel.qrwPlaylistList({ page, size, tag, kw });
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取歌单列表失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwDetail(req, res) {
  try {
    const qrwData = await qrwPlaylistModel.qrwPlaylistDetail(req.params.id);
    if (!qrwData) return qrwFail(res, '歌单不存在', 404, 404);
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取歌单详情失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = { qrwList, qrwDetail };
