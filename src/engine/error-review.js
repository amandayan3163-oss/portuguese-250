/**
 * Arara V14.0 — 全站统一错题深度复盘引擎（微课 + 50题强化 + 全 25 款小游戏通用）
 * 每次答错立即生成结构化 4 维复盘：
 *   1. ❌ 错在哪里（精准对比你的选择 vs 正确表达）
 *   2. ✅ 正确用法（地道原句 + 语法拆解 + 一键慢速/常速朗读）
 *   3. 🔗 相关用法（2–3 句当地人同场景高频替代表达，均可点读）
 *   4. ⚠️ 常犯的错误（针对中文母语者的专属避坑提醒）
 */

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const LANG_MISTAKE_TIPS = {
  'pt-BR': '中文母语者学巴葡最容易：① 漏掉名词性数一致（um/uma、o/a）；② 把 ser（本质）和 estar（状态/位置）搞混；③ 忘了缩合介词（de+o=do、em+a=na）。',
  'en-US': '中文母语者说英语常犯：① 点单/求助直译成 "I want..." 或 "How to..."（缺主语助动词）；② 吃药错说 eat medicine（应用 take）；③ 忽略第三人称单数 -s 与过去时变化。',
  'pt-PT': '学欧葡最易混淆：① 进行时必须用 estar a + 动词原形（不是巴葡 -ndo）；② 词汇差异（公交 autocarro、火车 comboio、手机 telemóvel、早餐 pequeno-almoço）。',
  'es-ES': '学西语最常踩坑：① 问地点位置错用 ser（必须用 estar）；② 忘了倒问号 ¿ 和重音符号（tú vs tu）；③ 把 gustar 当成主语“我喜欢”（实际是“某物让我喜欢”）。',
  'fr-FR': '学法语常犯错：① 没打招呼 Bonjour 就直接提问；② 把 à+le 拆开写（必须缩合为 au）；③ 点单用生硬的 Je veux 而非礼貌条件式 Je voudrais。',
  'it-IT': '学意语常犯错：① 混淆 c/g 在 e/i 前后的发音规则（ci 读“奇”，ca 读“卡”）；② 忽略双辅音（caffè/mamma）的停顿；③ 忘记名词单复数变尾（-o→-i, -a→-e）。',
  'de-DE': '学德语头号大坑：① 时间状语放句首时忘了把动词放第 2 位（Heute lerne ich）；② 名词首字母漏大写；③ 宾语阳性冠词忘变第四格（der → den / einen）。',
  'ja-JP': '学日语最易错：① 动作发生地用 で、存在地点用 に 混用；② 点单漏掉宾语助词 を；③ 委婉拒绝服务员时错用生硬的 いりません（地道用 大丈夫です）。',
  'ko-KR': '学韩语最易错：① 有无收音助词混用（을/를、이/가、은/는）；② 漏加敬语尾音 -요 显得失礼；③ 量词配错数词体系（几杯/几个必须用固有数词 한/두/세）。',
  'th-TH': '学泰语最易错：① 修饰词位置放反（泰语形容词放名词后面，如 กาแฟเย็น 冰咖啡）；② 忘记句尾礼貌敬语词 ครับ（男）/ ค่ะ（女）。',
  'ms-MY': '学马来语最易错：① 修饰语放错前后（形容词永远在名词后面，如 kopi ais）；② 忽略本地高频口语词（nak 想要、tak 不、jom 走吧、bungkus 打包）。'
};

const LANG_RELATED_FALLBACK = {
  'pt-BR': [{ text: 'Tudo bem por aí?', zh: '你那边都挺好吗？' }, { text: 'Pode deixar comigo!', zh: '交给我放心吧！' }],
  'en-US': [{ text: 'Could you say that again, please?', zh: '麻烦您能再说一遍吗？' }, { text: 'Sounds good, thanks!', zh: '听起来不错，谢啦！' }],
  'pt-PT': [{ text: 'Se faz favor, pode ajudar-me?', zh: '劳驾，能帮我一下吗？' }, { text: 'Muito obrigado pela ajuda!', zh: '非常感谢帮忙！' }],
  'es-ES': [{ text: '¿Me lo puedes repetir, por favor?', zh: '麻烦能再重复一遍吗？' }, { text: '¡Perfecto, muchas gracias!', zh: '太好了，非常感谢！' }],
  'fr-FR': [{ text: 'Vous pouvez répéter, s’il vous plaît ?', zh: '麻烦您能重复一遍吗？' }, { text: 'C’est parfait, merci beaucoup !', zh: '完美，非常感谢！' }],
  'it-IT': [{ text: 'Può ripetere più lentamente, per favore?', zh: '能请您再慢点重复一遍吗？' }, { text: 'Perfetto, grazie mille!', zh: '太好了，万分感谢！' }],
  'de-DE': [{ text: 'Können Sie das bitte wiederholen?', zh: '能请您再说一遍吗？' }, { text: 'Alles klar, vielen Dank!', zh: '明白，非常感谢！' }],
  'ja-JP': [{ text: 'もう一度ゆっくりお願いします。', zh: '麻烦再慢一点说一遍。' }, { text: 'ありがとうございます、助かりました！', zh: '非常感谢，帮大忙了！' }],
  'ko-KR': [{ text: '다시 한 번 천천히 말씀해 주세요.', zh: '请再慢慢说一遍。' }, { text: '정말 감사합니다!', zh: '非常感谢！' }],
  'th-TH': [{ text: 'ช่วยพูดช้าๆ อีกครั้งได้ไหมครับ', zh: '能麻烦再慢一点说一遍吗？' }, { text: 'ขอบคุณมากครับ!', zh: '非常感谢！' }],
  'ms-MY': [{ text: 'Boleh ulang sekali lagi pelan-pelan?', zh: '能再慢慢重复一遍吗？' }, { text: 'Terima kasih banyak!', zh: '非常感谢！' }]
};

/**
 * 构建全站统一的 4 维错题复盘对象
 */
export function buildErrorReview({
  lang = 'pt-BR',
  sentence = null,
  userChoice = '',
  correctText = '',
  zh = '',
  modal = '',
  mode = '',
  extraTip = '',
  course = null
}) {
  const targetPt = correctText || sentence?.pt_br || '';
  const targetZh = zh || sentence?.zh || '';

  // 1. ❌ 错在哪里
  let wrongPoint = '';
  if (userChoice && targetPt && userChoice !== targetPt) {
    if (modal === 'listen') {
      wrongPoint = `你选了「${userChoice}」，但音频实际表达的是「${targetZh || targetPt}」。注意听清句首关键词与重读音节，先慢速听一遍拆清词界。`;
    } else if (modal === 'read') {
      wrongPoint = `你把「${targetPt}」理解成了「${userChoice}」，实际对应中文是「${targetZh}」。留意核心动词与礼貌语气词。`;
    } else if (modal === 'write') {
      wrongPoint = `你拼出的语序是「${userChoice}」，而母语者自然语序是「${targetPt}」。检查主语、动词与修饰语的前后位置。`;
    } else if (modal === 'speak') {
      wrongPoint = `刚才识别为「${userChoice}」，与标准句「${targetPt}」略有出入。点慢速跟读把重音和词尾咬清楚。`;
    } else {
      wrongPoint = `你选择了「${userChoice}」，这里正确形式应为「${targetPt}」${targetZh ? `（${targetZh}）` : ''}。${extraTip ? extraTip : ''}`;
    }
  } else {
    wrongPoint = extraTip
      ? `这一题容易混淆：${extraTip}`
      : `注意区分相近表达，这里最自然的标准说法是「${targetPt}」${targetZh ? `（${targetZh}）` : ''}。`;
  }

  // 2. ✅ 正确用法
  const grammarNote = sentence?.grammar || extraTip || '记住整块短语搭配，不要按中文逐字硬凑。';
  const ipaNote = sentence?.ipa_hint ? `（发音提示：${sentence.ipa_hint}）` : '';
  const correctUsage = targetPt
    ? `「${targetPt}」${targetZh ? ` = ${targetZh}` : ''}${ipaNote}。用法要点：${grammarNote}`
    : grammarNote;

  // 3. 🔗 相关用法（优先取该句自带 related / v2 / v3，再从同课程找同场景地道句，最后用语种保底）
  const relatedUsages = [];
  const pushRel = (text, meaning) => {
    const clean = String(text || '').trim();
    if (!clean || clean === targetPt || relatedUsages.some(x => x.text === clean)) return;
    relatedUsages.push({ text: clean, zh: String(meaning || '').trim() });
  };
  if (Array.isArray(sentence?.related)) {
    for (const r of sentence.related) pushRel(r.text, r.zh);
  }
  if (sentence?.v2) pushRel(sentence.v2, sentence.v2_zh || '进阶自然变式');
  if (sentence?.v3 && relatedUsages.length < 2) pushRel(sentence.v3, sentence.v3_zh || '母语地道延伸');
  if (relatedUsages.length < 2 && course?.sentences?.length) {
    const sameScene = course.sentences.filter(s => s.pt_br && s.pt_br !== targetPt && (!sentence?.scene || s.scene === sentence.scene)).slice(0, 3);
    for (const s of sameScene) {
      if (relatedUsages.length >= 2) break;
      pushRel(s.pt_br, s.zh);
    }
  }
  if (relatedUsages.length < 2) {
    for (const fb of (LANG_RELATED_FALLBACK[lang] || LANG_RELATED_FALLBACK['en-US'])) {
      if (relatedUsages.length >= 2) break;
      pushRel(fb.text, fb.zh);
    }
  }

  // 4. ⚠️ 常犯的错误
  const commonMistakes = sentence?.mistake || LANG_MISTAKE_TIPS[lang] || LANG_MISTAKE_TIPS['en-US'];

  return {
    targetPt,
    targetZh,
    wrongPoint,
    correctUsage,
    relatedUsages: relatedUsages.slice(0, 3),
    commonMistakes
  };
}

/**
 * 渲染紧凑美观的 4 维错题复盘卡片（可点读每一条正确/相关表达）
 */
export function renderErrorReviewCard(review, ttsLang = 'pt-BR') {
  if (!review) return '';
  return `
    <div class="v14-review-card" role="region" aria-label="错题深度复盘">
      <div class="v14-review-head">
        <span>🔍 错题深度复盘 · 彻底搞懂不再错</span>
        ${review.targetPt ? `
          <span style="display:inline-flex;gap:5px">
            <button class="v14-rev-spk" data-action="speak-text" data-lang="${esc(ttsLang)}" data-text="${esc(review.targetPt)}" title="听标准原音">🔊 原音</button>
            <button class="v14-rev-spk slow" data-action="v8-play-slow" data-lang="${esc(ttsLang)}" data-text="${esc(review.targetPt)}" title="慢速听清每个音">🐢 慢速</button>
          </span>
        ` : ''}
      </div>

      <div class="v14-rev-row wrong">
        <strong>❌ 错在哪里</strong>
        <div>${esc(review.wrongPoint)}</div>
      </div>

      <div class="v14-rev-row ok">
        <strong>✅ 正确用法</strong>
        <div>${esc(review.correctUsage)}</div>
      </div>

      ${review.relatedUsages?.length ? `
        <div class="v14-rev-row rel">
          <strong>🔗 相关地道用法（点任意句听发音）</strong>
          <div class="v14-rel-list">
            ${review.relatedUsages.map(r => `
              <button class="v14-rel-chip" data-action="speak-text" data-lang="${esc(ttsLang)}" data-text="${esc(r.text)}">
                <span class="pt">🔊 ${esc(r.text)}</span>
                ${r.zh ? `<span class="zh">${esc(r.zh)}</span>` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="v14-rev-row warn">
        <strong>⚠️ 常犯的错误</strong>
        <div>${esc(review.commonMistakes)}</div>
      </div>
    </div>
  `;
}
