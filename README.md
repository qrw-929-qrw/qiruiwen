# QQ音乐移动端网站（高级网页设计I 三级项目）

姓名：戚瑞雯　学号：24002120520

一个使用原生 HTML5、CSS3、JavaScript 实现的移动端 QQ 音乐模仿项目，配套 Node.js + Express 后端与 MySQL 数据库，包含前台播放、搜索、AI 对话和后台管理。

## 项目概况

- 端与路径：移动端（430px 设计宽度），路径 A（真实后端 + 真实数据库）
- 前台页面 12 个：首页、列表、歌单详情、播放页、歌曲详情、搜索发现、搜索 Tab、视频、AI 助手、元宝对话、登录、我的
- 后台管理 1 个：`admin.html`，管理歌曲、歌单、用户 3 个实体
- 页面还原：参照 QQ 音乐 App 截图逐页还原，参考图放在仓库 `report_assets/` 与本地 `QQ音乐原图/`
- 大模型能力：元宝 AI 对话页调用后端 `/api/ai/chat`，后端转发至大模型
- 发布地址：https://github.com/qrw-929-qrw/qiruiwen （分支 `qqmusic`）

## 技术架构

| 层次 | 技术 |
|---|---|
| 前端 | 原生 HTML5、CSS3（Flex/Grid、transition、keyframes）、原生 JavaScript（ES6+、fetch、Canvas） |
| 后端 | Node.js、Express、RESTful + MVC，端口 8520 |
| 数据库 | MySQL，7 张表，统一 `qrw_` 前缀 |
| 鉴权 | HMAC-SHA256 签名 Token，密码 scrypt 加盐哈希 |
| AI | 后端调用兼容 OpenAI 协议的大模型接口，密钥保存在 `.env` |
| 图标 | 本地内联 SVG，无 CDN、无第三方框架 |

### 目录结构

```
三级项目/
├── frontend/            # 前端页面
│   ├── index.html       # 首页
│   ├── list.html        # 歌单列表
│   ├── detail.html      # 歌单详情
│   ├── player.html      # 播放页
│   ├── song_detail.html # 歌曲详情（播放页右滑进入）
│   ├── search.html      # 首页搜索入口（发现 + 结果）
│   ├── search_tab.html  # 底部导航搜索页
│   ├── video.html       # 视频页
│   ├── ai.html          # AI 助手
│   ├── ai_chat.html     # 元宝对话
│   ├── login.html       # 登录页
│   ├── profile.html     # 我的
│   ├── admin.html       # 后台管理
│   ├── css/             # qiruiwen.css
│   ├── js/              # 公共脚本与各页面脚本
│   ├── images/          # 本地图片
│   └── fonts/           # 本地字体
├── backend/
│   ├── app.js           # 服务入口
│   ├── controllers/     # 控制器
│   ├── models/          # 数据模型
│   ├── routes/          # 路由
│   ├── qrw_interface.md # 接口文档
│   └── qrw_database.md  # 数据库文档（可据此重建）
├── report_assets/       # 报告截图素材
├── qiruiwen_prompt.md   # 开发提示词记录
├── AGENTS.md            # 项目规则
└── README.md
```

## 本地运行步骤

### 1. 准备环境

- Node.js 18 及以上
- MySQL 8 及以上

### 2. 初始化数据库

按 `backend/qrw_database.md` 中的 SQL 顺序执行，创建数据库与 7 张表，并插入测试数据。

### 3. 配置后端

在 `backend/` 下创建 `.env` 文件：

```env
DB_USER=root
DB_PASSWORD=你的数据库密码
DB_HOST=127.0.0.1
DB_NAME=你的数据库名
PORT=8520
```

如需启用 AI 对话，再补充大模型配置：

```env
LLM_BASE_URL=https://你的模型服务地址/v1
LLM_API_KEY=你的密钥
LLM_MODEL=模型名称
```

### 4. 安装依赖

```bash
cd backend
npm config set registry https://registry.npmmirror.com
npm install
```

### 5. 启动服务

```bash
cd backend
node app.js
```

### 6. 访问项目

- 前台：http://localhost:8520/index.html
- 后台：http://localhost:8520/admin.html
- 后台账号：`admin` / `qrw123456`

> 必须通过 `http://localhost:8520` 访问页面，不要直接双击 HTML 文件，否则接口请求会失败。

## 主要接口

| 接口 | 方法 | 说明 |
|---|---|---|
| `/api/songs` | GET | 歌曲分页列表 |
| `/api/songs/:id` | GET | 歌曲详情 |
| `/api/songs/search?kw=` | GET | 关键词搜索 |
| `/api/playlists` | GET | 歌单列表 |
| `/api/playlists/:id` | GET | 歌单详情 |
| `/api/banners` | GET | 首页轮播 |
| `/api/user/login` | POST | 登录，返回 Token |
| `/api/user/register` | POST | 注册 |
| `/api/user/favorites` | GET | 我的收藏 |
| `/api/ai/chat` | POST | 元宝 AI 对话（调用大模型） |
| `/api/admin/songs` | GET/POST | 后台歌曲管理 |
| `/api/admin/stat/overview` | GET | 仪表盘统计数据 |

完整参数与响应示例见 `backend/qrw_interface.md`，数据库结构见 `backend/qrw_database.md`。

## 开发记录

- 提示词记录：`qiruiwen_prompt.md`
- 接口文档：`backend/qrw_interface.md`
- 数据库文档：`backend/qrw_database.md`
- 项目规则：`AGENTS.md`
