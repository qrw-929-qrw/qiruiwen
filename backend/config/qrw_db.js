// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const mysql = require('mysql2/promise');
const qrwConfig = require('./qrw_config');

const qrwPool = mysql.createPool(qrwConfig.db);

async function qrwQuery(sql, params = []) {
  const [rows] = await qrwPool.query(sql, params);
  return rows;
}

module.exports = { qrwPool, qrwQuery };
