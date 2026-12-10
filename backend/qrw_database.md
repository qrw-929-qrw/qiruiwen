# qrw_database.md｜QQ音乐克隆项目数据库文档

> 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash

## 一、数据库信息

- 数据库类型：MySQL 9.6.0
- 数据库名：`qrw_qqmusic`（字符集 utf8mb4）
- 连接信息：用户名、密码、主机、库名统一保存在 `backend/.env` 的 `DB_USER`、`DB_PASSWORD`、`DB_HOST`、`DB_NAME` 变量中，代码内不出现明文凭据。
- 重建方式：新建数据库 `CREATE DATABASE qrw_qqmusic DEFAULT CHARSET utf8mb4;`，然后按本文档顺序执行下方全部 SQL 即可完整重建表结构与测试数据。

## 二、数据表清单

| 表名 | 说明 | 测试数据条数 |
| --- | --- | --- |
| qrw_user | 用户表（登录、注册、后台管理员） | 8 |
| qrw_song | 歌曲表（列表页、详情页主数据） | 20 |
| qrw_playlist | 歌单表（栏目页主数据） | 8 |
| qrw_banner | 首页轮播/推荐位 | 5 |
| qrw_comment | 歌曲评论表（详情页） | 10 |
| qrw_favorite | 用户收藏表（个人中心） | 9 |
| qrw_playlist_song | 歌单-歌曲关联表（歌单详情页） | 64 |

## 三、建表与测试数据 SQL（按执行顺序）

### 2026-12-04 13:55　初始化全部表结构

```sql
SET NAMES utf8mb4;
USE qrw_qqmusic;

DROP TABLE IF EXISTS qrw_favorite;
DROP TABLE IF EXISTS qrw_comment;
DROP TABLE IF EXISTS qrw_banner;
DROP TABLE IF EXISTS qrw_playlist;
DROP TABLE IF EXISTS qrw_song;
DROP TABLE IF EXISTS qrw_user;

CREATE TABLE qrw_user (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_username VARCHAR(40) NOT NULL UNIQUE,
  qrw_password VARCHAR(160) NOT NULL,
  qrw_nickname VARCHAR(40) NOT NULL,
  qrw_avatar VARCHAR(120) DEFAULT 'images/qrw_avatar_01.svg',
  qrw_phone VARCHAR(20) DEFAULT NULL,
  qrw_role VARCHAR(10) NOT NULL DEFAULT 'user',
  qrw_status TINYINT NOT NULL DEFAULT 1,
  qrw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE qrw_song (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_song_name VARCHAR(80) NOT NULL,
  qrw_artist_name VARCHAR(60) NOT NULL,
  qrw_album_name VARCHAR(80) NOT NULL,
  qrw_cover_url VARCHAR(120) NOT NULL,
  qrw_duration INT NOT NULL DEFAULT 240,
  qrw_category VARCHAR(20) NOT NULL DEFAULT '流行',
  qrw_play_count INT NOT NULL DEFAULT 0,
  qrw_lyric TEXT,
  qrw_status TINYINT NOT NULL DEFAULT 1,
  qrw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_qrw_song_name (qrw_song_name),
  KEY idx_qrw_category (qrw_category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE qrw_playlist (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_playlist_name VARCHAR(80) NOT NULL,
  qrw_cover_url VARCHAR(120) NOT NULL,
  qrw_description VARCHAR(255) NOT NULL,
  qrw_tag VARCHAR(20) NOT NULL,
  qrw_play_count INT NOT NULL DEFAULT 0,
  qrw_song_count INT NOT NULL DEFAULT 0,
  qrw_creator VARCHAR(40) NOT NULL DEFAULT 'QQ音乐',
  qrw_status TINYINT NOT NULL DEFAULT 1,
  qrw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_qrw_tag (qrw_tag)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE qrw_banner (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_title VARCHAR(80) NOT NULL,
  qrw_subtitle VARCHAR(120) NOT NULL,
  qrw_image_url VARCHAR(120) NOT NULL,
  qrw_link_url VARCHAR(120) DEFAULT NULL,
  qrw_sort INT NOT NULL DEFAULT 0,
  qrw_status TINYINT NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE qrw_comment (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_song_id INT NOT NULL,
  qrw_user_id INT NOT NULL,
  qrw_content VARCHAR(255) NOT NULL,
  qrw_like_count INT NOT NULL DEFAULT 0,
  qrw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_qrw_song_id (qrw_song_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE qrw_favorite (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_user_id INT NOT NULL,
  qrw_song_id INT NOT NULL,
  qrw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_qrw_user_song (qrw_user_id, qrw_song_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 2026-12-04 13:56　插入测试数据

```sql
INSERT INTO qrw_user (qrw_username, qrw_password, qrw_nickname, qrw_avatar, qrw_phone, qrw_role, qrw_status) VALUES
('admin', 'ca84f7ece72f93de:ee9a0a9519ad2d6cd277495f2778f2bb4f7e98233b794607335e1828f927155d', '戚瑞雯', 'images/qrw_avatar_01.svg', '13800000001', 'admin', 1),
('mumu', '30d5421effac8ddc:fac99b5084e24084d4e84793ca3bd753e7e621e260ff3e77f296e8fe8dd97240', '木木', 'images/qrw_avatar_02.svg', '13800000002', 'user', 1),
('xiaolu', 'c8394a4a53a5ff9c:3ba16335845200e6a646808f46ceb5cc8945dcaf28f4e2b79f033bb25d68b3e6', '小鹿', 'images/qrw_avatar_03.svg', '13800000003', 'user', 1),
('lianyu', '634b493516a30230:1db64a48b97186d459624bd3725329354f4fb9b0b170fbd6c19848df824c54db', '恋雨', 'images/qrw_avatar_04.svg', '13800000004', 'user', 1),
('aqiao', 'f95f70a9a7b36614:bd69b521dfd397eeee0bf41588e837302db7c8e5c5c65bed0a7dcf30a1ea0144', '阿悄的耳机', 'images/qrw_avatar_05.svg', '13800000005', 'user', 1),
('xingye', 'ff23fddba3408730:c9559cc97ee4a48b7aa8aa189759ccd13364f6b3eeea45b9b494fff8061d07e0', '星夜', 'images/qrw_avatar_06.svg', '13800000006', 'user', 1),
('chenmo', 'ba096c58d73b5a73:f3820c17544adb720ba0c688f03ac6caf4b903514f1054ab42b2e74e92ec5805', '沉默的吉他', 'images/qrw_avatar_07.svg', '13800000007', 'user', 0),
('nannan', '30337326387f5642:bb92ee71885c6520f4d4d0774beb7ac81f167feea328ef64f927504eb96e5ce8', '南南', 'images/qrw_avatar_08.svg', '13800000008', 'user', 1);

INSERT INTO qrw_song (qrw_song_name, qrw_artist_name, qrw_album_name, qrw_cover_url, qrw_duration, qrw_category, qrw_play_count, qrw_lyric) VALUES
('江南', '林俊杰', '第二天堂', 'images/qrw_cover_01.svg', 267, '流行', 13000000, '风到这里就是粘\n粘住过客的思念\n雨到了这里缠成线\n缠着我们留恋人世间\n你在身边就是缘\n缘分写在三生石上面\n爱有万分之一甜\n宁愿我就葬在这一点\n圈圈圆圆圈圈\n天天年年天天的我\n深深看你的脸\n生气的温柔 埋怨的温柔的脸'),
('晴天', '周杰伦', '叶惠美', 'images/qrw_cover_02.svg', 269, '流行', 9800000, '故事的小黄花\n从出生那年就飘着\n童年的荡秋千\n随记忆一直晃到现在\n吹着前奏望着天空\n我想起花瓣试着掉落\n为你翘课的那一天\n花落的那一天\n教室的那一间\n我怎么看不见'),
('传奇', '王菲', '传奇', 'images/qrw_cover_03.svg', 268, '流行', 8600000, '只是因为在人群中多看了你一眼\n再也没能忘掉你容颜\n梦想着偶然能有一天再相见\n从此我开始孤单思念\n想你时你在天边\n想你时你在眼前\n想你时你在脑海\n想你时你在心田'),
('十年', '陈奕迅', '黑白灰', 'images/qrw_cover_04.svg', 205, '粤语', 7600000, '如果那两个字没有颤抖\n我不会发现我难受\n怎么说出口\n也不过是分手\n十年之前 我不认识你 你不属于我\n我们还是一样 陪在一个陌生人左右\n走过渐渐熟悉的街头'),
('光年之外', '邓紫棋', '光年之外', 'images/qrw_cover_05.svg', 235, '流行', 7200000, '感受停在我发端的指尖\n如何瞬间冻结时间\n记住望着我坚定的双眼\n也许已经 没有明天\n面对浩瀚的星海\n我们微小得像尘埃\n漂浮在一片无奈'),
('起风了', '买辣椒也用券', '起风了', 'images/qrw_cover_06.svg', 325, '流行', 6900000, '我曾难自拔于世界之大\n也沉溺于其中梦话\n不得真假 不做挣扎 不惧笑话\n我曾将青春翻涌成她\n也曾指尖弹出盛夏\n心之所动 且就随缘去吧'),
('爱一点', '王力宏/章子怡', '爱一点', 'images/qrw_cover_07.svg', 214, '流行', 5300000, '你说想我 我就出现\n你说想我 我就出现\n爱一点 再爱一点\n把你的手放在我手心\n爱一点 再爱一点\n让我感觉你的真心'),
('等你下课 (with 杨瑞代)', '周杰伦', '等你下课', 'images/qrw_cover_08.svg', 245, '流行', 5100000, NULL),
('别问很可怕', 'J.Sheon', '别问很可怕', 'images/qrw_cover_09.svg', 226, '说唱', 3200000, NULL),
('海海海', '阿悄', '海海海', 'images/qrw_cover_10.svg', 231, '民谣', 2800000, NULL),
('娃娃脸', '后弦', '娃娃脸', 'images/qrw_cover_11.svg', 238, '国风', 2600000, NULL),
('一生的爱', '林俊杰', 'JJ陆', 'images/qrw_cover_12.svg', 256, '流行', 2400000, NULL),
('天后', '陈势安', '天后', 'images/qrw_cover_13.svg', 272, '流行', 2200000, NULL),
('Why Would I Ever', 'Paula DeAnda', 'Paula DeAnda', 'images/qrw_cover_14.svg', 224, '电子', 1800000, NULL),
('第二个100天', '林俊杰', '100天', 'images/qrw_cover_15.svg', 252, '流行', 1600000, NULL),
('You Are Beautiful', '刘沁', 'You Are Beautiful', 'images/qrw_cover_16.svg', 210, '民谣', 1400000, NULL),
('하루하루 (一天一天)', 'BIGBANG', 'Stand Up', 'images/qrw_cover_17.svg', 245, '电子', 1200000, NULL),
('茉莉雨', '林俊杰', '和自己对话', 'images/qrw_cover_18.svg', 258, '国风', 1000000, NULL),
('生如歌', '周深', '生如歌', 'images/qrw_cover_19.svg', 241, '国风', 900000, NULL),
('夜曲', '周杰伦', '十一月的萧邦', 'images/qrw_cover_20.svg', 226, '说唱', 11000000, NULL);

INSERT INTO qrw_playlist (qrw_playlist_name, qrw_cover_url, qrw_description, qrw_tag, qrw_play_count, qrw_song_count, qrw_creator) VALUES
('百万收藏', 'images/qrw_playlist_01.svg', '全站收藏量最高的华语热歌，每一首都值得单曲循环', '推荐', 8600000, 120, 'QQ音乐'),
('木木的每日30首', 'images/qrw_playlist_02.svg', '根据你的听歌口味，每天更新30首私人推荐', '私人', 4200000, 30, '木木'),
('粤语经典 | 读不尽的岁月悲欢', 'images/qrw_playlist_03.svg', '从老唱片到新港乐，把粤语的温柔都装进歌单', '粤语', 3100000, 137, '无迹'),
('华语新歌速递', 'images/qrw_playlist_04.svg', '每周五更新，第一时间收录华语新歌', '新歌', 2800000, 60, 'QQ音乐'),
('深夜emo电台', 'images/qrw_playlist_05.svg', '凌晨两点的情绪，交给这些慢歌慢慢消化', '情感', 1900000, 48, '星夜'),
('通勤提神榜', 'images/qrw_playlist_06.svg', '地铁与早高峰的节奏补给，出门就开播', '场景', 1700000, 55, '小鹿'),
('国风新势力', 'images/qrw_playlist_07.svg', '戏腔、民乐与流行交织，听见东方旋律的新表达', '国风', 1500000, 66, '恋雨'),
('经典老歌回忆录', 'images/qrw_playlist_08.svg', '爸妈的青春，也是我们的宝藏', '怀旧', 1200000, 88, 'QQ音乐');

INSERT INTO qrw_banner (qrw_title, qrw_subtitle, qrw_image_url, qrw_link_url, qrw_sort, qrw_status) VALUES
('周深新歌 本周发布', '《生如歌》温暖上线', 'images/qrw_banner_01.svg', 'detail.html?id=1', 1, 1),
('一窗花信', '「一窗花信」系列盲盒正式上线', 'images/qrw_banner_02.svg', 'list.html', 2, 1),
('QQ音乐 2026 年度音乐诗篇', '年度听歌报告开启', 'images/qrw_banner_03.svg', 'profile.html', 3, 1),
('For You 猜你喜欢', '沉浸刷歌，只推你爱听的', 'images/qrw_banner_04.svg', 'list.html', 4, 1),
('每日30首', '今天也为你准备了好音乐', 'images/qrw_banner_05.svg', 'list.html', 5, 1);

INSERT INTO qrw_comment (qrw_song_id, qrw_user_id, qrw_content, qrw_like_count) VALUES
(1, 2, '前奏一响，整个青春都回来了。', 1280),
(1, 3, '林俊杰的转音真的百听不厌。', 960),
(1, 4, '每次加班到深夜，都会单曲循环这首。', 735),
(1, 5, '2004年的歌，2026年听起来还是这么超前。', 612),
(2, 6, '夏天的操场、耳机和暗恋的人。', 588),
(2, 2, '杰伦的钢琴前奏永远的神。', 466),
(3, 7, '王菲一开口就是时代的回声。', 402),
(4, 8, '十年之后，我们还是朋友。', 388),
(5, 3, '高音部分太燃了，跑步必备。', 265),
(6, 4, '这首歌适合在回家的高铁上听。', 210);

INSERT INTO qrw_favorite (qrw_user_id, qrw_song_id) VALUES
(2, 1), (2, 2), (2, 3), (2, 4), (2, 5), (2, 6), (2, 7), (2, 8), (2, 9);
```

### 2026-12-04 14:00　新增歌单-歌曲关系表（支撑歌单详情页）

```sql
CREATE TABLE qrw_playlist_song (
  qrw_id INT AUTO_INCREMENT PRIMARY KEY,
  qrw_playlist_id INT NOT NULL,
  qrw_song_id INT NOT NULL,
  qrw_sort INT NOT NULL DEFAULT 0,
  KEY idx_qrw_playlist_id (qrw_playlist_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO qrw_playlist_song (qrw_playlist_id, qrw_song_id, qrw_sort) VALUES
(1,1,1),(1,2,2),(1,3,3),(1,4,4),(1,5,5),(1,6,6),(1,7,7),(1,19,8),(1,20,9),
(2,2,1),(2,5,2),(2,8,3),(2,9,4),(2,14,5),(2,16,6),(2,17,7),(2,18,8),
(3,4,1),(3,1,2),(3,12,3),(3,13,4),(3,20,5),(3,3,6),(3,15,7),(3,11,8),
(4,19,1),(4,5,2),(4,6,3),(4,18,4),(4,15,5),(4,10,6),(4,7,7),(4,17,8),
(5,3,1),(5,6,2),(5,10,3),(5,16,4),(5,12,5),(5,1,6),(5,4,7),(5,18,8),
(6,9,1),(6,17,2),(6,14,3),(6,7,4),(6,11,5),(6,13,6),(6,2,7),(6,8,8),
(7,11,1),(7,18,2),(7,19,3),(7,6,4),(7,10,5),(7,3,6),(7,1,7),(7,16,8),
(8,12,1),(8,13,2),(8,15,3),(8,4,4),(8,3,5),(8,1,6),(8,2,7),(8,18,8);
```

### 2026-12-04 14:02　表清单补充

- `qrw_playlist_song`：歌单与歌曲的多对多关联表，共 64 条测试数据（每个歌单 8-9 首）。

### 2026-12-10 20:10　首页歌单卡与歌单详情页数据对齐

- 首页轮播四张歌单卡改为跳转歌单详情页，同步更新 1~4 号歌单的展示信息：

```sql
UPDATE qrw_playlist SET qrw_playlist_name='For You', qrw_cover_url='images/qrw_cover_06.svg', qrw_description='热门好歌立刻追，每天为你更新精选歌单', qrw_tag='推荐' WHERE qrw_id=1;
UPDATE qrw_playlist SET qrw_playlist_name='Daily 30', qrw_cover_url='images/qrw_cover_10.svg', qrw_description='解读你的今日歌单，每天更新30首私人推荐', qrw_tag='私人' WHERE qrw_id=2;
UPDATE qrw_playlist SET qrw_playlist_name='Mojito', qrw_cover_url='images/qrw_cover_12.svg', qrw_description='夏日特调微醺歌单，一杯 Mojito 的松弛感', qrw_tag='夏日' WHERE qrw_id=3;
UPDATE qrw_playlist SET qrw_playlist_name='热歌榜', qrw_cover_url='images/qrw_cover_15.svg', qrw_description='当下最火都在这，实时更新华语热歌', qrw_tag='热歌' WHERE qrw_id=4;
```
