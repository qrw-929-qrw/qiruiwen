// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
function qrwOk(res, data = null, msg = '操作成功') {
  res.json({ code: 0, msg, data });
}

function qrwFail(res, msg = '操作失败', code = 1, httpStatus = 200) {
  res.status(httpStatus).json({ code, msg, data: null });
}

module.exports = { qrwOk, qrwFail };
