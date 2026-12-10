// 姓名：【戚瑞雯】 | 学号：【24002120520】 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
const qrwConfig = require('../config/qrw_config');
const qrwSongModel = require('../models/qrw_song_model');
const { qrwOk, qrwFail } = require('../utils/qrw_response');

const qrwMoodRules = [
  { qrwKeys: ['粤语', '港乐', 'beyond', '陈奕迅'], qrwCategory: '粤语', qrwTip: '粤语金曲' },
  { qrwKeys: ['国风', '古风', '戏腔', '周深', '后弦'], qrwCategory: '国风', qrwTip: '国风旋律' },
  { qrwKeys: ['说唱', 'rap', '节奏', '提神', '通勤'], qrwCategory: '说唱', qrwTip: '节奏说唱' },
  { qrwKeys: ['民谣', '安静', '睡前', '深夜', '治愈'], qrwCategory: '民谣', qrwTip: '安静民谣' },
  { qrwKeys: ['电子', '运动', '跑步', '蹦迪', 'dj'], qrwCategory: '电子', qrwTip: '电子律动' },
  { qrwKeys: ['流行', '热门', '华语', '失恋', '难过'], qrwCategory: '流行', qrwTip: '华语流行' }
];

async function qrwLocalRecommend(qrwMessage) {
  const qrwText = (qrwMessage || '').toLowerCase();
  const qrwMatched = qrwMoodRules.find((qrwRule) => qrwRule.qrwKeys.some((qrwKey) => qrwText.includes(qrwKey.toLowerCase())));
  const qrwCategory = qrwMatched ? qrwMatched.qrwCategory : '流行';
  const qrwTip = qrwMatched ? qrwMatched.qrwTip : '华语热歌';
  const qrwData = await qrwSongModel.qrwSongList({ page: 1, size: 5, category: qrwCategory });
  const qrwSongs = qrwData.list;
  const qrwNames = qrwSongs.map((qrwItem) => `《${qrwItem.qrw_song_name}》- ${qrwItem.qrw_artist_name}`).join('、');
  const qrwReply = qrwSongs.length
    ? `根据你的描述，我为你挑选了 ${qrwTip} 方向的 ${qrwSongs.length} 首歌：${qrwNames}。先从《${qrwSongs[0].qrw_song_name}》开始听，前奏很适合现在的你。`
    : `暂时没有找到合适的歌曲，试试换个关键词，比如「安静」「提神」「国风」。`;
  return { qrw_reply: qrwReply, qrw_songs: qrwSongs, qrw_source: 'local' };
}

async function qrwChat(req, res) {
  try {
    const qrwMessage = (req.body.qrw_message || '').trim();
    if (!qrwMessage) return qrwFail(res, '请描述你的心情或想听的类型');
    if (qrwMessage.length > 200) return qrwFail(res, '描述请控制在 200 字以内');

    if (qrwConfig.llm.apiKey && qrwConfig.llm.baseUrl && qrwConfig.llm.model) {
      const qrwCandidates = await qrwSongModel.qrwSongHot(8);
      const qrwSongText = qrwCandidates.map((qrwItem) => `${qrwItem.qrw_song_name}-${qrwItem.qrw_artist_name}`).join('；');
      const qrwSystem = `你是QQ音乐里的AI音乐助手「元宝」，说话自然、亲切，像懂音乐的朋友在聊天。`
        + `候选歌曲：${qrwSongText}。`
        + `规则：`
        + `1. 用户想听歌或描述场景时，先用一句话共情或描绘氛围，再从候选里推荐2-3首，每首都说明歌手、听感特点和适合的时刻，最后给一句收听建议或自然反问。`
        + `2. 用户闲聊或提问时，像朋友一样认真回应，可以补充一个音乐相关的小观点或冷知识，再自然反问一句。`
        + `3. 回复写3-6句话，150-300字，可以换行分段，语气口语化，不要只回一句，不要用 Markdown 列表或分点罗列。`;
      const qrwHistory = Array.isArray(req.body.qrw_history) ? req.body.qrw_history.slice(-6) : [];
      const qrwMessages = [{ role: 'system', content: qrwSystem }];
      qrwHistory.forEach((qrwItem) => {
        if (qrwItem && (qrwItem.role === 'user' || qrwItem.role === 'assistant') && typeof qrwItem.content === 'string') {
          qrwMessages.push({ role: qrwItem.role, content: qrwItem.content.slice(0, 300) });
        }
      });
      qrwMessages.push({ role: 'user', content: qrwMessage });
      try {
        const qrwResp = await fetch(`${qrwConfig.llm.baseUrl.replace(/\/$/, '')}/chat/completions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${qrwConfig.llm.apiKey}` },
          body: JSON.stringify({ model: qrwConfig.llm.model, messages: qrwMessages, temperature: 0.85, max_tokens: 700 }),
          signal: AbortSignal.timeout(45000)
        });
        const qrwJson = await qrwResp.json();
        const qrwReply = qrwJson?.choices?.[0]?.message?.content;
        if (qrwReply) {
          const qrwSongs = /推荐|歌单|来点|想听|适合|助眠|提神|安静|通勤|运动/.test(qrwMessage) ? qrwCandidates.slice(0, 3) : [];
          return qrwOk(res, { qrw_reply: qrwReply, qrw_songs: qrwSongs, qrw_source: 'llm' });
        }
      } catch (qrwLlmErr) {
        console.error('LLM 调用失败，降级为本地推荐：', qrwLlmErr.message);
      }
    }

    qrwOk(res, await qrwLocalRecommend(qrwMessage));
  } catch (qrwErr) {
    qrwFail(res, 'AI 推荐失败：' + qrwErr.message, 500, 500);
  }
}

module.exports = { qrwChat };
