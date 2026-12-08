// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const { qrwQuery } = require('../config/qrw_db');

async function qrwBannerList() {
  return qrwQuery('SELECT * FROM qrw_banner WHERE qrw_status = 1 ORDER BY qrw_sort ASC');
}

module.exports = { qrwBannerList };
