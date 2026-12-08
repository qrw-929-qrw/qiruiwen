// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwBannerModel = require('../models/qrw_banner_model');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

async function qrwList(req, res) {
  try {
    const qrwData = await qrwBannerModel.qrwBannerList();
    qrwOk(res, qrwData);
  } catch (qrwErr) {
    qrwFail(res, '获取轮播数据失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = { qrwList };
