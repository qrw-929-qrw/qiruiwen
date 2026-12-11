// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
// 搜索页：搜索历史交互、热门搜索/我的热搜榜单渲染、默认迷你播放器

// 热门搜索榜单
var qrwSrHotList = [
  { qrwTitle: '我不难过 李荣浩', qrwDesc: '新歌发行 抢先收听！' },
  { qrwTitle: '一眼万年', qrwDesc: '林俊杰一眼万年热度飙升，旋律动人...' },
  { qrwTitle: '恋爱的条件', qrwDesc: 'BESTie经典舞曲全开麦爆红，唤醒全...' },
  { qrwTitle: 'Waking Up The City EXO-...', qrwDesc: 'KASE大爆！世勋钟仁好棒！', qrwDot: true },
  { qrwTitle: '谢谢一辈子', qrwDesc: '周杰伦谱曲成龙演唱，感恩陪伴岁月...' },
  { qrwTitle: '初雪', qrwDesc: '初雪旋律响起，温暖回忆与期待交织' },
  { qrwTitle: '发如雪', qrwDesc: '国风经典借初雪翻红，承载青春浪漫...' },
  { qrwTitle: '传奇', qrwDesc: '经典旋律跨越时空，再次触动无数听...' },
  { qrwTitle: '邓紫棋', qrwDesc: '邓紫棋新歌任天堂热度高涨' },
  { qrwTitle: '雨中雨门尼', qrwDesc: '雨中雨太上头，期待巡演或完整版' },
  { qrwTitle: '左转灯', qrwDesc: '左转灯转输矛盾，前奏一响成年度金...' },
  { qrwTitle: '认真的雪', qrwDesc: '初雪唤起青春回忆，经典旋律深情温...' },
  { qrwTitle: '爱有奇迹', qrwDesc: '沙哑嗓音重温青春，老歌翻红温暖人...' },
  { qrwTitle: '成全', qrwDesc: '副歌金句引发冬季失恋共鸣，旋律治...' },
  { qrwTitle: '过渡期', qrwDesc: '小宇《过渡期》丝滑转音惊艳，十年...' },
  { qrwTitle: 'aespa', qrwDesc: 'aespa英文新曲与圣诞舞台助推热度' },
  { qrwTitle: '雪落下的声音', qrwDesc: '陆虎暖心演唱伴北京初雪，治愈怀旧...' },
  { qrwTitle: '请你抱着我抱着我', qrwDesc: '本周飙升黑马' },
  { qrwTitle: '好不容易', qrwDesc: '毛不易曾沛慈合唱《好不容易》破圈...' },
  { qrwTitle: '江天暮雪 河图', qrwDesc: '新歌发行 抢先收听！' },
  { qrwTitle: '时代少年团', qrwDesc: '尖叫之夜四奖加七周年新歌热搜共振' }
];

// 我的热搜榜单
var qrwSrMineList = [
  { qrwTitle: '周杰伦 珊瑚海', qrwDesc: '你的专属热搜好歌' },
  { qrwTitle: '比莉 Dear John', qrwDesc: '你的专属热搜好歌' },
  { qrwTitle: '藏海花 原著有声', qrwDesc: '为你精选的有声剧' },
  { qrwTitle: 'Gareth.T 心动', qrwDesc: '根据你常听的「Gar...」' },
  { qrwTitle: '王北车 陷阱', qrwDesc: '听「天后」的都在搜' },
  { qrwTitle: '周公 不说', qrwDesc: '听「别问很可怕」的...' },
  { qrwTitle: '温岚 夏天的风', qrwDesc: '你「最近在听」的...' },
  { qrwTitle: '林俊杰 爱笑的眼睛', qrwDesc: '从「我还想她」开始...' },
  { qrwTitle: 'F.I.R. 飞儿乐团', qrwDesc: '从「天后」开始探索...' },
  { qrwTitle: '方大同 红豆', qrwDesc: '你「最近在听」的...' },
  { qrwTitle: 'Craig David Ins...', qrwDesc: '大家都在搜的「英文...」' },
  { qrwTitle: 'Ice Paper 中间...', qrwDesc: '为你精选热门好歌' },
  { qrwTitle: '孙燕姿 样子', qrwDesc: '听「孙燕姿」的人都...' },
  { qrwTitle: '陈奕迅 不要说话', qrwDesc: '听「天后」的也喜欢...' },
  { qrwTitle: '张信哲 爱就一个字', qrwDesc: '听「爱就是你」的...' },
  { qrwTitle: '井迪 失控', qrwDesc: '你的专属热搜好歌' },
  { qrwTitle: '王杰 不浪漫罪名', qrwDesc: '为你精选热门好歌' },
  { qrwTitle: '李幸倪 红尘客栈', qrwDesc: '为你精选热门好歌' },
  { qrwTitle: 'G.E.M.邓紫棋', qrwDesc: '大家都在搜的「粤语...」' },
  { qrwTitle: '齐一 这个年纪', qrwDesc: '猜你想听的热搜歌曲' },
  { qrwTitle: '胡歌 忘记时间', qrwDesc: '你可能喜欢的热门...' }
];

// 切换发现视图 / 结果视图
function qrwToggleSearchView(qrwShowResult) {
  document.getElementById('qrw_sr_discover').style.display = qrwShowResult ? 'none' : '';
  document.getElementById('qrw_sr_results').style.display = qrwShowResult ? '' : 'none';
}

// 渲染搜索结果
function qrwDoSearch(qrwWord) {
  var qrwListBox = document.getElementById('qrw_sr_results_list');
  var qrwEmpty = document.getElementById('qrw_sr_empty');
  document.querySelector('.qrw_sr_input').value = qrwWord;
  document.querySelector('.qrw_sr_bar').classList.add('qrw_sr_bar_hasword');
  qrwListBox.innerHTML = '<div class="qrw_sr_empty">搜索中...</div>';
  qrwEmpty.style.display = 'none';
  qrwToggleSearchView(true);
  qrwApi('/songs/search?kw=' + encodeURIComponent(qrwWord) + '&page=1&size=20').then(function (qrwData) {
    var qrwSongs = qrwData.list || [];
    console.log('搜索结果：', qrwData);
    qrwEmpty.style.display = qrwSongs.length ? 'none' : 'block';
    if (!qrwSongs.length) {
      qrwListBox.innerHTML = '';
      document.getElementById('qrw_sr_artist').style.display = 'none';
      document.getElementById('qrw_sr_keywords').innerHTML = '';
      return;
    }
    var qrwFirst = qrwSongs[0];
    var qrwArtist = document.getElementById('qrw_sr_artist');
    var qrwAlbums = [];
    qrwSongs.forEach(function (qrwSong) {
      if (qrwAlbums.indexOf(qrwSong.qrw_album_name) < 0) qrwAlbums.push(qrwSong.qrw_album_name);
    });
    qrwArtist.style.display = '';
    document.getElementById('qrw_sr_artist_avatar').src = qrwFirst.qrw_cover_url;
    document.getElementById('qrw_sr_artist_name').textContent = '歌手: ' + qrwFirst.qrw_artist_name;
    document.getElementById('qrw_sr_artist_stats').textContent = '歌曲:' + qrwData.total + ' 专辑:' + qrwAlbums.length + ' 视频:5524';
    document.getElementById('qrw_sr_media').innerHTML = qrwSongs.slice(0, 4).map(function (qrwSong, qrwIndex) {
      var qrwBadge = ['新歌', '数字专辑', 'MV', '新歌'][qrwIndex];
      return '<a class="qrw_sr_media_card" href="player.html?id=' + qrwSong.qrw_id + '">' +
        '<span class="qrw_sr_media_cover"><img src="' + qrwSong.qrw_cover_url + '" alt="封面"><i>' + qrwBadge + '</i><em>03:49</em></span>' +
        '<b>' + qrwSong.qrw_song_name + ' ' + qrwSong.qrw_artist_name + '</b></a>';
    }).join('');

    qrwListBox.innerHTML = qrwSongs.map(function (qrwSong, qrwIndex) {
      var qrwHot = (qrwSong.qrw_play_count / 10000).toFixed(1);
      return '<a class="qrw_sr_song" href="player.html?id=' + qrwSong.qrw_id + '">' +
        '<span class="qrw_sr_song_main">' +
        '<b class="qrw_sr_song_name">' + qrwSong.qrw_song_name + '</b>' +
        '<span class="qrw_sr_song_tags"><i class="qrw_sr_tag_vip">VIP</i><i class="qrw_sr_tag_dj">独家</i>' +
        (qrwIndex % 2 === 0 ? '<i class="qrw_sr_tag_hq">高音质</i>' : '') + '</span>' +
        '<span class="qrw_sr_song_meta">' + qrwSong.qrw_artist_name + ': ' + qrwSong.qrw_album_name + '</span>' +
        '<span class="qrw_sr_song_desc">' + qrwSong.qrw_album_name + ' · ' + qrwSong.qrw_category + ' · 热度 ' + qrwHot + '万</span>' +
        '<span class="qrw_sr_song_more">更多版本 1</span>' +
        (qrwIndex < 2 ? '<span class="qrw_sr_song_band">飙升榜No.46 · 穿越时空的温柔</span>' : '') +
        '</span>' +
        '<span class="qrw_sr_song_side">' +
        '<span class="qrw_sr_song_heart"><i data-qrw-icon="heart" data-qrw-size="14"></i>' + qrwHot + '万</span>' +
        '<i class="qrw_sr_song_act" data-qrw-icon="download" data-qrw-size="16"></i>' +
        '<i class="qrw_sr_song_act" data-qrw-icon="more" data-qrw-size="16"></i>' +
        '</span></a>';
    }).join('');
    qrwRenderIcons(qrwListBox);

    var qrwWords = [qrwFirst.qrw_artist_name, qrwFirst.qrw_song_name, '歌词卡'];
    document.getElementById('qrw_sr_keywords').innerHTML = qrwWords.map(function (qrwW) {
      return '<button class="qrw_sr_keyword" type="button" data-qrw-word="' + qrwW + '">' + qrwW + '</button>';
    }).join('');
  }).catch(function (qrwErr) {
    console.error('搜索失败：', qrwErr);
    qrwListBox.innerHTML = '';
    qrwEmpty.style.display = 'block';
    document.getElementById('qrw_sr_artist').style.display = 'none';
    qrwToast(qrwErr.message || '搜索失败');
  });
}

// 渲染单个榜单
function qrwRenderRank(qrwBox, qrwList) {
  if (!qrwBox) return;
  qrwBox.innerHTML = qrwList.map(function (qrwItem, qrwIndex) {
    var qrwNo = qrwItem.qrwDot ? '<i class="qrw_sr_dot"></i>' : (qrwIndex + 1);
    var qrwNoClass = qrwIndex < 3 ? ' qrw_sr_no_top' : '';
    return '<button class="qrw_sr_rank_item" type="button" data-qrw-title="' + qrwItem.qrwTitle + '">' +
      '<span class="qrw_sr_no' + qrwNoClass + '">' + qrwNo + '</span>' +
      '<span class="qrw_sr_rank_text"><b>' + qrwItem.qrwTitle + '</b><em>' + qrwItem.qrwDesc + '</em></span>' +
      '</button>';
  }).join('');
}

// 搜索页交互
function qrwInitSearchPage() {
  qrwRenderRank(document.getElementById('qrw_sr_hot_list'), qrwSrHotList);
  qrwRenderRank(document.getElementById('qrw_sr_mine_list'), qrwSrMineList);

  var qrwInput = document.getElementById('qrw_sr_input');
  var qrwForm = document.getElementById('qrw_sr_form');

  qrwForm.addEventListener('submit', function (qrwE) {
    qrwE.preventDefault();
    var qrwWord = qrwInput.value.trim();
    if (!qrwWord) {
      qrwToast('请输入搜索内容');
      return;
    }
    qrwInput.value = qrwWord;
    qrwDoSearch(qrwWord);
  });

  // 历史标签：点击填入搜索框
  document.getElementById('qrw_sr_chips').addEventListener('click', function (qrwE) {
    var qrwChip = qrwE.target.closest('.qrw_sr_chip');
    if (!qrwChip) return;
    if (qrwChip.classList.contains('qrw_sr_chip_more')) {
      qrwToast('已展开全部搜索历史');
      return;
    }
    qrwInput.value = qrwChip.textContent.trim();
    qrwDoSearch(qrwInput.value);
  });

  // 返回：结果视图下先回到发现页
  document.querySelector('.qrw_sr_back').addEventListener('click', function (qrwE) {
    if (document.getElementById('qrw_sr_results').style.display !== 'none') {
      qrwE.preventDefault();
      qrwToggleSearchView(false);
      qrwInput.value = '';
    }
  });

  // 清空搜索历史
  document.getElementById('qrw_sr_history_clear').addEventListener('click', function () {
    document.getElementById('qrw_sr_chips').innerHTML = '';
    qrwToast('搜索历史已清空');
  });

  // 搜索发现：点击填入关键词
  document.querySelector('.qrw_sr_find_grid').addEventListener('click', function (qrwE) {
    var qrwItem = qrwE.target.closest('.qrw_sr_find_item');
    if (!qrwItem) return;
    qrwInput.value = qrwItem.getAttribute('data-qrw-word');
    qrwDoSearch(qrwInput.value);
  });

  // 清空搜索框并回到发现页
  document.getElementById('qrw_sr_clear').addEventListener('click', function () {
    qrwInput.value = '';
    document.querySelector('.qrw_sr_bar').classList.remove('qrw_sr_bar_hasword');
    qrwToggleSearchView(false);
    qrwInput.focus();
  });

  // 换一批
  document.getElementById('qrw_sr_refresh').addEventListener('click', function () {
    qrwToast('已为你换一批');
  });

  // 结果页分类标签
  document.getElementById('qrw_sr_tabs').addEventListener('click', function (qrwE) {
    var qrwTab = qrwE.target.closest('.qrw_sr_tab');
    if (!qrwTab) return;
    document.querySelectorAll('.qrw_sr_tab').forEach(function (qrwT) { qrwT.classList.remove('qrw_sr_tab_on'); });
    qrwTab.classList.add('qrw_sr_tab_on');
    if (qrwTab.textContent !== '综合') qrwToast('已切换到「' + qrwTab.textContent + '」');
  });

  // 全部展开
  document.getElementById('qrw_sr_expand').addEventListener('click', function () {
    qrwToast('已展开全部单曲');
  });

  // 关键词点击继续搜索
  document.getElementById('qrw_sr_keywords').addEventListener('click', function (qrwE) {
    var qrwWord = qrwE.target.closest('.qrw_sr_keyword');
    if (qrwWord) qrwDoSearch(qrwWord.getAttribute('data-qrw-word'));
  });

  // 榜单点击进入歌曲详情
  document.querySelector('.qrw_sr_ranks').addEventListener('click', function (qrwE) {
    var qrwItem = qrwE.target.closest('.qrw_sr_rank_item');
    if (!qrwItem) return;
    window.location.href = 'detail.html?id=1';
  });

  // 关闭广告横幅
  document.querySelector('.qrw_sr_banner_close').addEventListener('click', function () {
    document.querySelector('.qrw_sr_banner').style.display = 'none';
  });
}

function qrwInitSearchMini() {
  const qrwMini = document.querySelector('.qrw_sp_mini');
  if (!qrwMini) return;
  qrwMini.style.display = 'flex';
  if (qrwGetCurrentSong()) return; // 已有播放歌曲时由 qrw_common.js 填充
  const qrwName = qrwMini.querySelector('.qrw_mini_name');
  const qrwArtist = qrwMini.querySelector('.qrw_mini_artist');
  const qrwCover = qrwMini.querySelector('.qrw_mini_cover');
  const qrwTag = qrwMini.querySelector('.qrw_sp_tag');
  if (qrwName) qrwName.textContent = '明日坐标';
  if (qrwArtist) qrwArtist.textContent = ' -';
  if (qrwCover) qrwCover.src = 'images/qrw_cover_05.svg';
  if (qrwTag) qrwTag.textContent = '明日坐标';
  const qrwLeft = qrwMini.querySelector('.qrw_mini_left');
  if (qrwLeft) qrwLeft.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwPlay = qrwMini.querySelector('.qrw_mini_play');
  if (qrwPlay) qrwPlay.onclick = () => { window.location.href = 'player.html?id=1'; };
  const qrwList = qrwMini.querySelector('.qrw_mini_list');
  if (qrwList) qrwList.onclick = () => { window.location.href = 'detail.html?id=1'; };
  const qrwHeart = qrwMini.querySelector('.qrw_mini_heart');
  if (qrwHeart) qrwHeart.onclick = () => qrwToast('已收藏');
}

document.addEventListener('DOMContentLoaded', () => {
  qrwInitSearchPage();
  qrwInitSearchMini();
});
