/**
 * 隔离拓展语言包 1：日常实用英语 (en-US)
 * - 不混入核心纯巴葡 pt-BR 句库，使用独立进度 key `lang_pack_progress.en`
 * - 发音调用原生 en-US 语音合成
 */

export const EN_META = {
  id: 'en',
  label: '实用英语',
  lang: 'en-US',
  badge: 'EN · 美式日常',
  desc: '覆盖问候、点餐、出行、购物、职场 5 大场景高频句 + 词汇搭配，点喇叭即可跟读 en-US 原声。'
};

export const EN_SCENES = [
  { id: 'all', label: '全部' },
  { id: 'greet', label: '问候寒暄' },
  { id: 'cafe', label: '咖啡餐饮' },
  { id: 'travel', label: '出行机场' },
  { id: 'shop', label: '购物支付' },
  { id: 'work', label: '职场沟通' }
];

export const EN_SENTENCES = [
  { id: 'en_01', scene: 'greet', text: "Hey, how's it going today?", zh: '嗨，今天过得怎么样？', ipa: '/heɪ haʊz ɪt ˈɡoʊɪŋ/', note: "比 how are you 更自然的美式日常开场。" },
  { id: 'en_02', scene: 'greet', text: "Long time no see! What have you been up to?", zh: '好久不见！你最近在忙啥？', ipa: '/lɔːŋ taɪm noʊ siː/', note: 'up to = 最近在做什么。' },
  { id: 'en_03', scene: 'greet', text: "Pretty good, thanks for asking.", zh: '挺好的，谢谢关心。', ipa: '/ˈprɪti ɡʊd/', note: 'pretty 在这里表示“相当/挺”。' },
  { id: 'en_04', scene: 'greet', text: "Nice to finally meet you in person!", zh: '终于见到本人啦，真高兴！', ipa: '/ɪn ˈpɜːrsən/', note: 'in person = 线下当面。' },
  { id: 'en_05', scene: 'greet', text: "It was great catching up with you.", zh: '跟你聊近况真开心。', ipa: '/ˈkætʃɪŋ ʌp/', note: 'catch up = 叙旧、补聊近况。' },
  { id: 'en_06', scene: 'greet', text: "Take care and have a wonderful weekend!", zh: '保重，周末愉快！', ipa: '/ˈwʌndərfəl ˈwiːkend/', note: '自然又温暖的告别句。' },

  { id: 'en_07', scene: 'cafe', text: "Can I get a medium iced latte with oat milk?", zh: '能给我一杯中杯冰燕麦拿铁吗？', ipa: '/ˈmiːdiəm aɪst ˈlɑːteɪ/', note: '点咖啡最地道的是 Can I get...' },
  { id: 'en_08', scene: 'cafe', text: "Is that for here or to go?", zh: '这里喝还是打包带走？', ipa: '/fɔːr hɪr ɔːr tuː ɡoʊ/', note: 'to go = 打包（美式常用）。' },
  { id: 'en_09', scene: 'cafe', text: "Could we have the check when you get a chance?", zh: '您方便时能帮我们买单吗？', ipa: '/ɡet ə tʃæns/', note: 'when you get a chance 礼貌不催促。' },
  { id: 'en_10', scene: 'cafe', text: "No rush at all, thank you so much!", zh: '一点不急，非常感谢！', ipa: '/noʊ rʌʃ æt ɔːl/', note: 'no rush = 慢慢来别急。' },
  { id: 'en_11', scene: 'cafe', text: "Everything looks delicious, what do you recommend?", zh: '看起来都超好吃，您推荐哪个？', ipa: '/ˌrekəˈmend/', note: '餐厅让店员推荐万能句。' },
  { id: 'en_12', scene: 'cafe', text: "Could I get this without onions, please?", zh: '请问这道可以不放洋葱吗？', ipa: '/wɪˈðaʊt ˈʌnjənz/', note: '定制口味直接用 without...' },

  { id: 'en_13', scene: 'travel', text: "Excuse me, where is the boarding gate for flight 302?", zh: '打扰一下，302 航班的登机口在哪？', ipa: '/ˈbɔːrdɪŋ ɡeɪt/', note: 'boarding gate = 登机口。' },
  { id: 'en_14', scene: 'travel', text: "Would you mind if I switched to the window seat?", zh: '您介意我换到靠窗座位吗？', ipa: '/ˈwɪndoʊ siːt/', note: 'would you mind if... 礼貌程度满分。' },
  { id: 'en_15', scene: 'travel', text: "How long does it take to get downtown?", zh: '到市中心大概要多久？', ipa: '/ɡet ˌdaʊnˈtaʊn/', note: 'How long does it take... 问耗时通用句型。' },
  { id: 'en_16', scene: 'travel', text: "Could you drop me off right by the corner?", zh: '您能在拐角那儿放我下车吗？', ipa: '/drɑːp miː ɔːf/', note: 'drop off = 送达放下车。' },
  { id: 'en_17', scene: 'travel', text: "I have a reservation under the name Yan.", zh: '我有个预订，登记的名字是 Yan。', ipa: '/ˌrezərˈveɪʃən/', note: 'under the name... 酒店/餐厅报名字。' },
  { id: 'en_18', scene: 'travel', text: "Could I possibly get a late check-out tomorrow?", zh: '明天能帮忙办延迟退房吗？', ipa: '/leɪt tʃek aʊt/', note: 'possibly 让请求更委婉。' },

  { id: 'en_19', scene: 'shop', text: "Do you have this jacket in a larger size?", zh: '这件外套有大一号的尺码吗？', ipa: '/ˈlɑːrdʒər saɪz/', note: 'in a + 尺码/颜色。' },
  { id: 'en_20', scene: 'shop', text: "Can I pay by contactless card or Apple Pay?", zh: '我可以用感应刷卡或 Apple Pay 吗？', ipa: '/ˈkɑːntæktləs/', note: 'contactless = 闪付/感应支付。' },
  { id: 'en_21', scene: 'shop', text: "Just browsing for now, thanks!", zh: '我先随便看看，谢谢！', ipa: '/dʒʌst ˈbraʊzɪŋ/', note: '友好谢绝导购热情推荐。' },
  { id: 'en_22', scene: 'shop', text: "What's your return policy on sale items?", zh: '打折商品的退换政策是什么？', ipa: '/rɪˈtɜːrn ˈpɑːləsi/', note: 'return policy = 退换货规则。' },
  { id: 'en_23', scene: 'shop', text: "I'd love to try this one on.", zh: '我想试穿一下这件。', ipa: '/traɪ ðɪs wʌn ɑːn/', note: 'try on = 试穿。' },
  { id: 'en_24', scene: 'shop', text: "Could I get a receipt emailed to me?", zh: '能把电子小票发我邮箱吗？', ipa: '/rɪˈsiːt/', note: '注意 receipt 中的 p 不发音！' },

  { id: 'en_25', scene: 'work', text: "Let's quickly align on the next steps.", zh: '咱们快速对齐一下下一步安排。', ipa: '/əˈlaɪn/', note: 'align on = 职场高频“达成共识/对齐”。' },
  { id: 'en_26', scene: 'work', text: "Could you share the screen when you're ready?", zh: '准备好后能共享一下屏幕吗？', ipa: '/ʃer ðə skriːn/', note: '远程会议必背。' },
  { id: 'en_27', scene: 'work', text: "I'll follow up with a short summary by Friday.", zh: '我周五前会发一份简短总结跟进。', ipa: '/ˈfɑːloʊ ʌp/', note: 'follow up = 跟进。' },
  { id: 'en_28', scene: 'work', text: "That makes total sense, thank you for clarifying.", zh: '完全说得通，感谢解释清楚。', ipa: '/ˈklærəfaɪɪŋ/', note: '赞同对方观点超高级表达。' },
  { id: 'en_29', scene: 'work', text: "Sorry, you're cutting out a little bit.", zh: '抱歉，你那边声音有点断断续续。', ipa: '/ˈkʌtɪŋ aʊt/', note: '线上开会网络卡顿提示。' },
  { id: 'en_30', scene: 'work', text: "I'm happy to jump in and help with that.", zh: '我很乐意搭把手一起推进那件事。', ipa: '/dʒʌmp ɪn/', note: 'jump in = 加入协助。' }
];
