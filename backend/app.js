// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const path = require('path');
const express = require('express');
const cors = require('cors');
const qrwConfig = require('./config/qrw_config');
const qrwApiRouter = require('./routes/qrw_api');

const qrwApp = express();

qrwApp.use(cors());
qrwApp.use(express.json());
qrwApp.use(express.urlencoded({ extended: true }));

qrwApp.use(express.static(path.join(__dirname, '../frontend'), {
  maxAge: 0,
  etag: false,
  lastModified: false,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
}));

qrwApp.use('/api', (req, res, next) => {
  console.log(`[API] ${req.method} ${req.originalUrl}`);
  next();
}, qrwApiRouter);

qrwApp.use('/api', (req, res) => {
  res.status(404).json({ code: 404, msg: '接口不存在', data: null });
});

qrwApp.use((qrwErr, req, res, next) => {
  console.error('服务器异常：', qrwErr);
  res.status(500).json({ code: 500, msg: '服务器内部错误', data: null });
});

qrwApp.listen(qrwConfig.port, () => {
  console.log(`QQ音乐克隆项目服务已启动：http://localhost:${qrwConfig.port}`);
});
