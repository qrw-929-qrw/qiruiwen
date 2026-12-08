// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwFavoriteModel = require('../models/qrw_favorite_model');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

async function qrwList(req, res) {
  try {
    const qrwData = await qrwFavoriteModel.qrwFavoriteList(req.qrwUser.qrw_id);
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取收藏失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwAdd(req, res) {
  try {
    await qrwFavoriteModel.qrwFavoriteAdd(req.qrwUser.qrw_id, req.params.songId);
    qrwOk(res, null, '已收藏');
  } catch (qrwErr) {
    qrwFail(res, '收藏失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwRemove(req, res) {
  try {
    await qrwFavoriteModel.qrwFavoriteRemove(req.qrwUser.qrw_id, req.params.songId);
    qrwOk(res, null, '已取消收藏');
  } catch (qrwErr) {
    qrwFail(res, '取消收藏失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = { qrwList, qrwAdd, qrwRemove };
