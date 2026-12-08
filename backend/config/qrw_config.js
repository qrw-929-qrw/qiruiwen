// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '../.env') });

module.exports = {
  port: process.env.PORT || 8520,
  db: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    charset: 'utf8mb4',
    dateStrings: true,
    allowPublicKeyRetrieval: true
  },
  tokenSecret: process.env.TOKEN_SECRET || 'qrw_qqmusic_2026',
  tokenExpire: 60 * 60 * 24 * 7,
  llm: {
    baseUrl: process.env.LLM_BASE_URL || '',
    apiKey: process.env.LLM_API_KEY || '',
    model: process.env.LLM_MODEL || ''
  }
};
