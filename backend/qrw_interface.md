# qrw_interface.md｜QQ音乐克隆项目接口文档

> 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash

## 说明

- 服务地址：`http://localhost:8520`，所有接口统一以 `/api/` 为前缀。
- 统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`，`code=0` 成功，非 0 失败。
- 需要登录的接口在请求头携带 `Authorization: Bearer {token}`（登录接口返回）。
- 后台接口在登录基础上要求账号 `qrw_role = admin`，否则返回 403。

---

## 2026-12-04 14:05　轮播与歌单接口

### GET /api/banners
获取首页轮播推荐位。

- 请求参数：无
- 响应示例：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": [
    { "qrw_id": 1, "qrw_title": "周深新歌 本周发布", "qrw_subtitle": "《生如歌》温暖上线", "qrw_image_url": "images/qrw_banner_01.svg", "qrw_link_url": "detail.html?id=1", "qrw_sort": 1, "qrw_status": 1 }
  ]
}
```

### GET /api/playlists
歌单分页列表，支持标签筛选与关键词搜索。

- 请求参数（query）：`page`（页码，默认 1）、`size`（每页条数，默认 10）、`tag`（标签，如 推荐/粤语/国风）、`kw`（关键词）
- 请求示例：`/api/playlists?page=1&size=4&tag=粤语`
- 响应示例：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "total": 8,
    "page": 1,
    "size": 4,
    "list": [
      { "qrw_id": 3, "qrw_playlist_name": "粤语经典 | 读不尽的岁月悲欢", "qrw_cover_url": "images/qrw_playlist_03.svg", "qrw_description": "从老唱片到新港乐，把粤语的温柔都装进歌单", "qrw_tag": "粤语", "qrw_play_count": 3100000, "qrw_song_count": 137, "qrw_creator": "无迹" }
    ]
  }
}
```

### GET /api/playlists/:id
歌单详情，返回歌单信息及其歌曲列表。

- 请求示例：`/api/playlists/1`
- 响应示例：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "qrw_id": 1,
    "qrw_playlist_name": "百万收藏",
    "qrw_tag": "推荐",
    "qrw_song_count": 120,
    "qrw_songs": [
      { "qrw_id": 1, "qrw_song_name": "江南", "qrw_artist_name": "林俊杰", "qrw_album_name": "第二天堂", "qrw_cover_url": "images/qrw_cover_01.svg", "qrw_duration": 267, "qrw_category": "流行", "qrw_play_count": 13000000 }
    ]
  }
}
```

---

## 2026-12-04 14:10　歌曲与评论接口

### GET /api/songs
歌曲分页列表，支持曲风筛选、关键词与排序。

- 请求参数：`page`、`size`、`category`（曲风）、`kw`、`sort`（`hot` 按播放量 / `new` 按时间）
- 请求示例：`/api/songs?page=1&size=10&category=流行&sort=hot`
- 响应示例：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "total": 10,
    "page": 1,
    "size": 10,
    "list": [
      { "qrw_id": 1, "qrw_song_name": "江南", "qrw_artist_name": "林俊杰", "qrw_album_name": "第二天堂", "qrw_cover_url": "images/qrw_cover_01.svg", "qrw_duration": 267, "qrw_category": "流行", "qrw_play_count": 13000000 }
    ]
  }
}
```

### GET /api/songs/hot
获取热门歌曲（默认 6 首）。

- 请求示例：`/api/songs/hot?limit=5`
- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": [ { "qrw_id": 1, "qrw_song_name": "江南", "qrw_artist_name": "林俊杰", "qrw_play_count": 13000000 } ] }
```

### GET /api/songs/categories
统计各曲风歌曲数量。

- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": [ { "qrw_category": "流行", "qrw_count": 10 }, { "qrw_category": "国风", "qrw_count": 3 } ] }
```

### GET /api/songs/search
按歌曲名或歌手搜索。

- 请求参数：`kw`（必填）、`page`、`size`
- 请求示例：`/api/songs/search?kw=周杰伦&page=1&size=10`
- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": { "total": 3, "page": 1, "size": 10, "list": [ { "qrw_id": 2, "qrw_song_name": "晴天", "qrw_artist_name": "周杰伦" } ] } }
```

### GET /api/songs/:id
歌曲详情，附带热门评论。

- 请求示例：`/api/songs/1`
- 响应示例：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "qrw_id": 1,
    "qrw_song_name": "江南",
    "qrw_artist_name": "林俊杰",
    "qrw_lyric": "风到这里就是粘\n粘住过客的思念",
    "qrw_comments": [ { "qrw_id": 1, "qrw_content": "前奏一响，整个青春都回来了。", "qrw_like_count": 1280, "qrw_nickname": "木木", "qrw_avatar": "images/qrw_avatar_02.svg" } ]
  }
}
```

### GET /api/songs/:id/comments
获取歌曲评论列表。

- 请求参数：`limit`（默认 20）
- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": [ { "qrw_id": 1, "qrw_content": "前奏一响，整个青春都回来了。", "qrw_like_count": 1280, "qrw_nickname": "木木" } ] }
```

### POST /api/songs/:id/comments
发表评论（需登录）。

- 请求体示例：
```json
{ "qrw_content": "这首歌陪我走过了很多个夜晚。" }
```
- 响应示例：
```json
{ "code": 0, "msg": "评论成功", "data": { "qrw_id": 11 } }
```

---

## 2026-12-04 14:18　用户与收藏接口

### POST /api/user/register
用户注册。

- 请求体示例：
```json
{ "qrw_username": "xiaoyu", "qrw_password": "123456", "qrw_nickname": "小雨", "qrw_phone": "13800000009" }
```
- 响应示例：
```json
{ "code": 0, "msg": "注册成功", "data": { "qrw_id": 9, "qrw_username": "xiaoyu" } }
```
- 失败示例：
```json
{ "code": 1, "msg": "用户名已被注册", "data": null }
```

### POST /api/user/login
登录并签发 Token（有效期 7 天）。

- 请求体示例：
```json
{ "qrw_username": "mumu", "qrw_password": "123456" }
```
- 响应示例：
```json
{
  "code": 0,
  "msg": "登录成功",
  "data": {
    "qrw_token": "eyJxcndfaWQiOjIsInFyd19yb2xlIjoidXNlciJ9.xxxx",
    "qrw_user": { "qrw_id": 2, "qrw_username": "mumu", "qrw_nickname": "木木", "qrw_avatar": "images/qrw_avatar_02.svg", "qrw_role": "user" }
  }
}
```

### GET /api/user/profile
获取当前登录用户资料（需登录）。

- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": { "qrw_id": 2, "qrw_username": "mumu", "qrw_nickname": "木木", "qrw_phone": "13800000002", "qrw_role": "user", "qrw_status": 1 } }
```

### PUT /api/user/profile
修改昵称与手机号（需登录）。

- 请求体示例：
```json
{ "qrw_nickname": "木木同学", "qrw_phone": "13800000002" }
```
- 响应示例：
```json
{ "code": 0, "msg": "资料已更新", "data": null }
```

### GET /api/user/favorites
获取当前用户收藏的歌曲（需登录）。

- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": [ { "qrw_id": 1, "qrw_song_name": "江南", "qrw_artist_name": "林俊杰", "qrw_cover_url": "images/qrw_cover_01.svg", "qrw_fav_time": "2026-12-04 13:56:00" } ] }
```

### POST /api/user/favorites/:songId
收藏歌曲（需登录）。

- 请求示例：`/api/user/favorites/3`
- 响应示例：
```json
{ "code": 0, "msg": "已收藏", "data": null }
```

### DELETE /api/user/favorites/:songId
取消收藏（需登录）。

- 响应示例：
```json
{ "code": 0, "msg": "已取消收藏", "data": null }
```

---

## 2026-12-04 14:25　AI 音乐助手接口

### POST /api/ai/chat
根据自然语言描述推荐歌曲。已接入大模型（OpenAI 兼容协议）时返回模型回复；未配置 `LLM_API_KEY` 时自动降级为本地关键词推荐算法，保证功能可用。

- 请求体示例：
```json
{ "qrw_message": "晚上想听点安静的国风" }
```
- 响应示例（本地降级）：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "qrw_reply": "根据你的描述，我为你挑选了 国风旋律 方向的 3 首歌：《娃娃脸》- 后弦、《茉莉雨》- 林俊杰、《生如歌》- 周深。",
    "qrw_songs": [ { "qrw_id": 11, "qrw_song_name": "娃娃脸", "qrw_artist_name": "后弦", "qrw_cover_url": "images/qrw_cover_11.svg" } ],
    "qrw_source": "local"
  }
}
```

---

## 2026-12-04 14:32　后台管理接口（均需管理员 Token）

### GET /api/admin/songs
歌曲管理分页列表。

- 请求参数：`page`、`size`、`kw`
- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": { "total": 20, "page": 1, "size": 6, "list": [ { "qrw_id": 1, "qrw_song_name": "江南", "qrw_artist_name": "林俊杰", "qrw_category": "流行", "qrw_play_count": 13000000 } ] } }
```

### POST /api/admin/songs
新增歌曲。

- 请求体示例：
```json
{ "qrw_song_name": "裹着心的光", "qrw_artist_name": "林俊杰", "qrw_album_name": "幸存者", "qrw_category": "流行", "qrw_duration": 240 }
```
- 响应示例：
```json
{ "code": 0, "msg": "新增成功", "data": { "qrw_id": 21 } }
```

### PUT /api/admin/songs/:id
修改歌曲。

- 请求体示例：
```json
{ "qrw_song_name": "江南", "qrw_artist_name": "林俊杰", "qrw_album_name": "第二天堂", "qrw_category": "流行", "qrw_duration": 267 }
```
- 响应示例：
```json
{ "code": 0, "msg": "修改成功", "data": null }
```

### DELETE /api/admin/songs/:id
删除歌曲。

- 响应示例：
```json
{ "code": 0, "msg": "删除成功", "data": null }
```

### GET /api/admin/playlists
歌单管理分页列表，参数与新增/修改/删除同歌曲管理。

- 请求参数：`page`、`size`、`kw`
- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": { "total": 8, "page": 1, "size": 6, "list": [ { "qrw_id": 1, "qrw_playlist_name": "百万收藏", "qrw_tag": "推荐", "qrw_play_count": 8600000 } ] } }
```

### POST /api/admin/playlists
新增歌单。

- 请求体示例：
```json
{ "qrw_playlist_name": "深夜自习室", "qrw_description": "适合专注的纯音乐", "qrw_tag": "场景", "qrw_song_count": 30, "qrw_creator": "戚瑞雯" }
```
- 响应示例：
```json
{ "code": 0, "msg": "新增成功", "data": { "qrw_id": 9 } }
```

### PUT /api/admin/playlists/:id
修改歌单，字段同新增。

### DELETE /api/admin/playlists/:id
删除歌单（同时清理歌单歌曲关系）。

- 响应示例：
```json
{ "code": 0, "msg": "删除成功", "data": null }
```

### GET /api/admin/users
用户管理分页列表，支持 `kw` 搜索用户名/昵称。

- 响应示例：
```json
{ "code": 0, "msg": "操作成功", "data": { "total": 8, "page": 1, "size": 6, "list": [ { "qrw_id": 1, "qrw_username": "admin", "qrw_nickname": "戚瑞雯", "qrw_role": "admin", "qrw_status": 1 } ] } }
```

### PUT /api/admin/users/:id
修改用户昵称、手机号与状态。

- 请求体示例：
```json
{ "qrw_nickname": "木木", "qrw_phone": "13800000002", "qrw_status": 1 }
```
- 响应示例：
```json
{ "code": 0, "msg": "修改成功", "data": null }
```

### DELETE /api/admin/users/:id
删除用户（管理员账号不可删除）。

- 响应示例：
```json
{ "code": 0, "msg": "删除成功", "data": null }
```

### GET /api/admin/stat/overview
后台仪表盘统计数据。

- 响应示例：
```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "qrw_overview": { "qrw_song_total": 20, "qrw_playlist_total": 8, "qrw_user_total": 8, "qrw_comment_total": 10, "qrw_favorite_total": 9, "qrw_play_total": 95600000 },
    "qrw_category": [ { "qrw_name": "流行", "qrw_value": 10 }, { "qrw_name": "国风", "qrw_value": 3 } ],
    "qrw_top": [ { "qrw_name": "江南", "qrw_value": 13000000 } ]
  }
}
```

## /api/ai/chat（2026-12-10 更新）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：

```json
{
  "qrw_message": "推荐几首安静的歌",
  "qrw_history": [
    { "role": "user", "content": "在干嘛" },
    { "role": "assistant", "content": "在等你点歌呀" }
  ]
}
```

`qrw_history` 可选，最多取最近 6 条，用于多轮对话。

- **响应格式**：

```json
{
  "code": 0,
  "msg": "操作成功",
  "data": {
    "qrw_reply": "想听安静一点的，我给你挑三首……",
    "qrw_songs": [],
    "qrw_source": "llm"
  }
}
```

- **修改时间**：2026-12-10
