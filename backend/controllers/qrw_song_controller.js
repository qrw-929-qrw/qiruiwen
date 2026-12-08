// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwSongModel = require('../models/qrw_song_model');
const qrwCommentModel = require('../models/qrw_comment_model');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

async function qrwList(req, res) {
  try {
    const { page = 1, size = 10, category = '', kw = '', sort = 'hot' } = req.query;
    const qrwData = await qrwSongModel.qrwSongList({ page, size, category, kw, sort });
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取歌曲列表失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwDetail(req, res) {
  try {
    const qrwSong = await qrwSongModel.qrwSongDetail(req.params.id);
    if (!qrwSong) return qrwFail(res, '歌曲不存在', 404, 404);
    const qrwComments = await qrwCommentModel.qrwCommentList(req.params.id, 10);
    qrwOk(res, { ...qrwSong, qrw_comments: qrwComments });
  } catch (qrwErr) {
    qrwFail(res, '获取歌曲详情失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwSearch(req, res) {
  try {
    const { kw = '', page = 1, size = 10 } = req.query;
    if (!kw.trim()) return qrwFail(res, '请输入搜索关键词');
    const qrwData = await qrwSongModel.qrwSongList({ page, size, kw });
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '搜索失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwHot(req, res) {
  try {
    const qrwData = await qrwSongModel.qrwSongHot(req.query.limit || 6);
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取热门歌曲失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwCategories(req, res) {
  try {
    const qrwData = await qrwSongModel.qrwSongCategories();
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取曲风失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwCommentList(req, res) {
  try {
    const qrwData = await qrwCommentModel.qrwCommentList(req.params.id, req.query.limit || 20);
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取评论失败：' + qrwErr.message, 500, 500);
  }
}

async function qrwCommentCreate(req, res) {
  try {
    const qrwContent = (req.body.qrw_content || '').trim();
    if (qrwContent.length < 2 || qrwContent.length > 100) return qrwFail(res, '评论内容需为 2-100 个字符');
    const qrwId = await qrwCommentModel.qrwCommentCreate(req.params.id, req.qrwUser.qrw_id, qrwContent);
    qrwOk(res, { qrw_id: qrwId }, '评论成功');
  } catch (qrwErr) {
    qrwFail(res, '评论失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = { qrwList, qrwDetail, qrwSearch, qrwHot, qrwCategories, qrwCommentList, qrwCommentCreate };
