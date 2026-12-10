// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
// 底部导航「搜索」页：分类栏目数据渲染 + 默认迷你播放器

var qrwTsPalette = [
  'linear-gradient(135deg,#f7c4c9,#e88b9a)',
  'linear-gradient(135deg,#a9d4e8,#6aa8c9)',
  'linear-gradient(135deg,#c9c2e8,#9488c9)',
  'linear-gradient(135deg,#f2d3a8,#d9a56a)',
  'linear-gradient(135deg,#b7dfc2,#78bb8f)',
  'linear-gradient(135deg,#a8c8ea,#6f9ed4)',
  'linear-gradient(135deg,#e8b8d8,#c97fb0)',
  'linear-gradient(135deg,#f0c0a0,#d68a5f)'
];

var qrwTsSections = [
  { qrwTitle: '为你推荐', qrwItems: [
    { cn: '', en: '', cap: '精准射击，燃爆全场', sub: '已收录「林俊杰」 2天前搜...', img: 'images/qrw_cover_01.svg' },
    { cn: 'R&B', en: 'Rhythm&Blues', cap: '节奏与灵魂，感受律动', sub: '由歌手「袁娅维TIA RAY」...' },
    { cn: '健身', en: 'Workout', cap: '搏击暴汗，燃动全场', sub: '此时此景，随节拍出发' }
  ]},
  { qrwTitle: '曲风', qrwItems: [
    { cn: '说唱', en: 'HipHop', cap: '说唱，给你力量' },
    { cn: '国乐', en: 'Guo Yue', cap: '千年音韵焕新，聆听山河' },
    { cn: '电音', en: 'EDM', cap: '感受电流穿过身体' },
    { cn: '民谣', en: 'Folk', cap: '慢诉生活，民谣伴你同行' },
    { cn: '戏曲', en: 'Chinese Opera', cap: '听戏曲之美，感华夏之...' },
    { cn: 'R&B', en: 'Rhythm&Blues', cap: '节奏与灵魂，感受律动' }
  ]},
  { qrwTitle: '地区', qrwItems: [
    { cn: '欧美', en: 'Western', cap: '走在欧美潮流最前线', sub: '浏览过万' },
    { cn: '韩流', en: 'K-POP', cap: '新热K-POP福利都在这！' },
    { cn: '泰流', en: 'Thai', cap: 'Billkin 热歌一次听够' }
  ]},
  { qrwTitle: '发现新鲜', qrwItems: [
    { cn: '世界杯', en: 'WORLD CUP', cap: '听见世界杯，激情无国界' },
    { cn: '巅峰榜', en: 'DIANFENG', cap: '《异想天开》周榜夺冠' },
    { cn: '综艺', en: 'SHOW', cap: '天赐的声音热歌合集' },
    { cn: '银河计划', en: 'GALAXY', cap: '加入银河，点亮星光！' },
    { cn: '公告牌', en: 'BILLBOARD', cap: '全球音乐行业观察者！' },
    { cn: 'AI音乐', en: 'AI MUSIC', cap: '创作零门槛，人人都是歌手' }
  ]},
  { qrwTitle: '场景乐单', qrwItems: [
    { cn: '铃声专区', en: 'RINGZONE', cap: '潮流铃声，随心切换！' },
    { cn: '旅行', en: 'TRAVEL', cap: '音乐带你去远行~' },
    { cn: '身心', en: 'BODY&MIND', cap: '身心平衡，找回松弛感' }
  ]},
  { qrwTitle: '深度品味', qrwItems: [
    { cn: '词曲', en: 'SONGWRITING', cap: '百位词曲名家集' },
    { cn: '音乐灵感', en: 'INSPIRATION', cap: '不止听歌，更听音乐背...' },
    { cn: '正音', en: 'SOUND', cap: '让主旋律更有质感' },
    { cn: '腾飞联盟', en: 'K95S', cap: '官方助推宝藏新人集合...' },
    { cn: '词曲', en: 'GOLDENKEY', cap: '你爱听的歌，原来都出...' },
    { cn: '拿索', en: 'NAXOS', cap: '拿索斯古典音乐宝库' }
  ]},
  { qrwTitle: '影视', qrwItems: [
    { cn: '国产影视', en: 'SOUNDTRACK', cap: '限时闯关，“京”险不断' },
    { cn: '欧美影视', en: 'SOUNDTRACK', cap: '搏命一战，撕碎规则' },
    { cn: '日本影视', en: 'SOUNDTRACK', cap: '萌妹杀手，热血开场' }
  ]},
  { qrwTitle: '游戏', qrwItems: [
    { cn: '游戏', en: 'Game', cap: '让音乐吹响胜利的号角' },
    { cn: '原神', en: 'Genshin Impact', cap: '来自提瓦特大陆的音乐' },
    { cn: '侠盗猎车', en: 'GTA', cap: '在光与影的都市狂飙' },
    { cn: '无限暖暖', en: 'Infinity Nikki', cap: '收集美好的开放世界' },
    { cn: '刺客信条', en: "Assassin's Creed", cap: '万物皆虚 万事皆允' },
    { cn: '三角洲', en: 'Delta Force', cap: '冰封边境，战术先行' }
  ]},
  { qrwTitle: '二次元', qrwItems: [
    { cn: '二次元', en: 'Nijigen', cap: '二次元新热全收集！' },
    { cn: '奥特曼', en: 'ULTRAMAN', cap: '奥特曼官方音乐合集上线' },
    { cn: '吉卜力', en: 'Ghibli', cap: '走进吉卜力的夏天' },
    { cn: '灵笼', en: 'Ling Cage', cap: '聆听末日交响，感受灵...' },
    { cn: '死神', en: 'Bleach', cap: '听！斩魄刀的低语' },
    { cn: '名侦探', en: 'Detective', cap: '真相只有一个' }
  ]},
  { qrwTitle: '儿童', qrwItems: [
    { cn: '礼包专享', en: 'Learn And Grow', cap: 'Learn&Grow!' },
    { cn: '儿歌', en: "Children's Song", cap: '每天一首不重样' },
    { cn: '机器人', en: 'Robot', cap: '耳朵里的机器人朋友' },
    { cn: '勋章活动', en: 'Activities', cap: 'Something For Kids' },
    { cn: '故事', en: 'Story', cap: '永远相信童话和魔法' },
    { cn: '阿尔法', en: 'Alpha', cap: '听阿贝讲故事' }
  ]},
  { qrwTitle: '音质', qrwItems: [
    { cn: '智能混音', en: 'Smart Mix', cap: '体验无缝切换音乐' },
    { cn: '360 Reality Audio', en: '360RA', cap: '360°环绕，声临其境' },
    { cn: '黑胶', en: 'Vinyl', cap: '还原真实黑胶质感' },
    { cn: '臻品全景声', en: 'Panorama', cap: '一秒沦陷，沉浸体验' },
    { cn: '臻品母带', en: 'Master', cap: '深度还原母带品质' },
    { cn: '杜比', en: 'Dolby', cap: '全方位环绕声场' }
  ]},
  { qrwTitle: '疗愈', qrwItems: [
    { cn: '疗愈', en: 'Healing', cap: '打造多维的疗愈音乐世界', sub: '播放过万' },
    { cn: '助眠', en: 'Sleep', cap: '轻音乐助你快速入眠' },
    { cn: '专注', en: 'Focus', cap: '轻音乐陪你高效专注' }
  ]},
  { qrwTitle: '有声书', qrwItems: [
    { cn: '动漫原著', en: '', cap: '动漫党速戳！抢听名场面', img: 'images/qrw_cover_08.svg' },
    { cn: '畅销书', en: '', cap: '尽享高品质热门畅销书', img: 'images/qrw_cover_06.svg' },
    { cn: '广播剧', en: '', cap: '你喜欢的声音都在这', img: 'images/qrw_cover_07.svg' },
    { cn: '女频甜宠', en: '', cap: '女生心动精选，浪漫声...', img: 'images/qrw_cover_09.svg' },
    { cn: '影视原著', en: '', cap: '追剧不用停，剧情抢先听', img: 'images/qrw_cover_10.svg' },
    { cn: '剑来', en: '', cap: '和陈平安一起闯荡', img: 'images/qrw_cover_11.svg' }
  ]}
];

// 渲染全部栏目
function qrwRenderTsSections() {
  var qrwBox = document.getElementById('qrw_ts_sections');
  qrwBox.innerHTML = qrwTsSections.map(function (qrwSec) {
    var qrwCards = qrwSec.qrwItems.map(function (qrwItem, qrwIndex) {
      var qrwPicStyle = qrwItem.img ? '' : 'background:' + qrwTsPalette[qrwIndex % qrwTsPalette.length] + ';';
      var qrwImg = qrwItem.img ? '<img src="' + qrwItem.img + '" alt="">' : '';
      var qrwLabel = (qrwItem.cn || qrwItem.en) ? '<span class="qrw_ts_card_labels"><i>' + qrwItem.cn + '</i><em>' + qrwItem.en + '</em></span>' : '';
      return '<a class="qrw_ts_card" href="list.html">' +
        '<span class="qrw_ts_pic" style="' + qrwPicStyle + '">' + qrwImg + qrwLabel + '</span>' +
        '<b>' + qrwItem.cap + '</b>' +
        (qrwItem.sub ? '<span class="qrw_ts_sub">' + qrwItem.sub + '</span>' : '') +
        '</a>';
    }).join('');
    return '<section class="qrw_ts_section"><h2>' + qrwSec.qrwTitle + '</h2>' +
      '<div class="qrw_ts_row">' + qrwCards + '</div></section>';
  }).join('');
}

// 默认迷你播放器
function qrwInitTsMini() {
  var qrwMini = document.querySelector('.qrw_ts_mini');
  if (!qrwMini) return;
  qrwMini.style.display = 'flex';
  if (qrwGetCurrentSong()) return;
  var qrwLeft = qrwMini.querySelector('.qrw_mini_left');
  if (qrwLeft) qrwLeft.onclick = function () { window.location.href = 'player.html?id=1'; };
  var qrwPlay = qrwMini.querySelector('.qrw_mini_play');
  if (qrwPlay) qrwPlay.onclick = function () { window.location.href = 'player.html?id=1'; };
  var qrwList = qrwMini.querySelector('.qrw_mini_list');
  if (qrwList) qrwList.onclick = function () { window.location.href = 'detail.html?id=1'; };
  var qrwHeart = qrwMini.querySelector('.qrw_mini_heart');
  if (qrwHeart) qrwHeart.onclick = function () { qrwToast('已收藏'); };
}

document.addEventListener('DOMContentLoaded', function () {
  qrwRenderTsSections();
  qrwInitTsMini();
});
