/**
 * Arara 多语言统一课程包：🇺🇸 实用英语 (en-US)
 * 包含：6 大主题单元（60 句核心精学）+ 36 高频词典（含用法/音标/例句）+ 6 套多轮语音通话剧本
 * 独立进度存储于 IndexedDB inventory，绝不污染巴西葡语核心库！
 */

export const EN_COURSE_META = {
  id: 'en-US',
  shortLabel: '英语',
  label: '实用英语',
  ttsLang: 'en-US',
  badge: 'EN-US · 美式实用',
  mascot: 'sami',
  pastel: { bg: '#EDF6FF', bd: '#C4DFFA', ink: '#1B4E7A', node: '#64B5F6', deep: '#3E92D6' },
  desc: '覆盖问候寒暄、咖啡餐饮、出行机场、购物退换、远程职场、日常社交 6 大单元，全部支持 en-US 原声跟读、电话对话与 4 款小游戏！'
};

export const EN_SENTENCES = [
  // Unit 1: 问候寒暄 (10)
  { id: 'en_001', tier: 'U1', scene: '问候寒暄', register: '日常', pt_br: "Hey, how's it going today?", zh: '嗨，今天过得怎么样？', ipa_hint: '/heɪ haʊz ɪt ˈɡoʊɪŋ/' },
  { id: 'en_002', tier: 'U1', scene: '问候寒暄', register: '口语', pt_br: "Pretty good, thanks for asking!", zh: '挺好的，谢谢关心！', ipa_hint: '/ˈprɪti ɡʊd/' },
  { id: 'en_003', tier: 'U1', scene: '问候寒暄', register: '口语', pt_br: "Long time no see! What have you been up to?", zh: '好久不见！你最近在忙啥？', ipa_hint: '/lɔːŋ taɪm noʊ siː/' },
  { id: 'en_004', tier: 'U1', scene: '问候寒暄', register: '礼貌', pt_br: "Nice to finally meet you in person.", zh: '终于见到本人了，真高兴。', ipa_hint: '/ɪn ˈpɜːrsən/' },
  { id: 'en_005', tier: 'U1', scene: '问候寒暄', register: '日常', pt_br: "It was great catching up with you.", zh: '跟你聊近况真开心。', ipa_hint: '/ˈkætʃɪŋ ʌp/' },
  { id: 'en_006', tier: 'U1', scene: '问候寒暄', register: '日常', pt_br: "Have a wonderful weekend ahead!", zh: '祝你周末愉快！', ipa_hint: '/ˈwʌndərfəl ˈwiːkend/' },
  { id: 'en_007', tier: 'U1', scene: '问候寒暄', register: '礼貌', pt_br: "Excuse me, do you have a quick second?", zh: '打扰一下，有空聊一秒钟吗？', ipa_hint: '/kwɪk ˈsekənd/' },
  { id: 'en_008', tier: 'U1', scene: '问候寒暄', register: '日常', pt_br: "No worries at all, take your time.", zh: '完全没事，你慢慢来。', ipa_hint: '/noʊ ˈwɜːriz/' },
  { id: 'en_009', tier: 'U1', scene: '问候寒暄', register: '口语', pt_br: "Sounds like a plan, see you tomorrow!", zh: '就这么定了，明天见！', ipa_hint: '/saʊndz laɪk ə plæn/' },
  { id: 'en_010', tier: 'U1', scene: '问候寒暄', register: '礼貌', pt_br: "Thanks so much for your help today.", zh: '今天非常感谢你的帮忙。', ipa_hint: '/θæŋks soʊ mʌtʃ/' },

  // Unit 2: 咖啡餐饮 (10)
  { id: 'en_011', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: "Can I get a medium iced latte with oat milk?", zh: '能给我一杯中杯冰燕麦拿铁吗？', ipa_hint: '/ˈmiːdiəm aɪst ˈlɑːteɪ/' },
  { id: 'en_012', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: "Is that for here or to go?", zh: '这里喝还是打包带走？', ipa_hint: '/fɔːr hɪr ɔːr tuː ɡoʊ/' },
  { id: 'en_013', tier: 'U2', scene: '咖啡餐饮', register: '礼貌', pt_br: "To go please, and light on the ice.", zh: '打包带走，少冰，谢谢。', ipa_hint: '/laɪt ɑːn ði aɪs/' },
  { id: 'en_014', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: "Do you have any decaf options available?", zh: '请问有低因咖啡可以选择吗？', ipa_hint: '/ˈdiːkæf ˈɑːpʃənz/' },
  { id: 'en_015', tier: 'U2', scene: '咖啡餐饮', register: '礼貌', pt_br: "Everything looks great, what do you recommend?", zh: '看起来都超棒，您推荐哪个？', ipa_hint: '/ˌrekəˈmend/' },
  { id: 'en_016', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: "Could I get this dish without onions?", zh: '请问这道菜可以不放洋葱吗？', ipa_hint: '/wɪˈðaʊt ˈʌnjənz/' },
  { id: 'en_017', tier: 'U2', scene: '咖啡餐饮', register: '礼貌', pt_br: "Could we have a glass of tap water?", zh: '能给我们来杯白水吗？', ipa_hint: '/tæp ˈwɔːtər/' },
  { id: 'en_018', tier: 'U2', scene: '咖啡餐饮', register: '礼貌', pt_br: "Could we get the check when you have a chance?", zh: '您方便时能帮我们买单吗？', ipa_hint: '/ɡet ðə tʃek/' },
  { id: 'en_019', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: "Can we split the bill between two cards?", zh: '我们可以分两张卡结账吗？', ipa_hint: '/splɪt ðə bɪl/' },
  { id: 'en_020', tier: 'U2', scene: '咖啡餐饮', register: '口语', pt_br: "This meal was absolutely delicious!", zh: '这顿饭真的太好吃了！', ipa_hint: '/ˌæbsəˈluːtli dɪˈlɪʃəs/' },

  // Unit 3: 出行机场 (10)
  { id: 'en_021', tier: 'U3', scene: '出行机场', register: '礼貌', pt_br: "Where is the boarding gate for flight 302?", zh: '302 航班的登机口在哪里？', ipa_hint: '/ˈbɔːrdɪŋ ɡeɪt/' },
  { id: 'en_022', tier: 'U3', scene: '出行机场', register: '礼貌', pt_br: "Would you mind if I took the window seat?", zh: '您介意我坐靠窗的位置吗？', ipa_hint: '/ˈwɪndoʊ siːt/' },
  { id: 'en_023', tier: 'U3', scene: '出行机场', register: '日常', pt_br: "How long does it take to get downtown?", zh: '到市中心大概要多久？', ipa_hint: '/ɡet ˌdaʊnˈtaʊn/' },
  { id: 'en_024', tier: 'U3', scene: '出行机场', register: '日常', pt_br: "Could you drop me off right by the corner?", zh: '您能在拐角那儿放我下车吗？', ipa_hint: '/drɑːp miː ɔːf/' },
  { id: 'en_025', tier: 'U3', scene: '出行机场', register: '日常', pt_br: "Does this train stop at Central Station?", zh: '这趟列车在中央车站停吗？', ipa_hint: '/ˈsentrəl ˈsteɪʃən/' },
  { id: 'en_026', tier: 'U3', scene: '出行机场', register: '礼貌', pt_br: "I have a reservation under the name Yan.", zh: '我有个预订，登记名字是 Yan。', ipa_hint: '/ˌrezərˈveɪʃən/' },
  { id: 'en_027', tier: 'U3', scene: '出行机场', register: '礼貌', pt_br: "Is breakfast included with the room?", zh: '请问房费里包含早餐吗？', ipa_hint: '/ɪnˈkluːdɪd/' },
  { id: 'en_028', tier: 'U3', scene: '出行机场', register: '礼貌', pt_br: "Could I request a late check-out tomorrow?", zh: '明天能帮忙申请延迟退房吗？', ipa_hint: '/leɪt tʃek aʊt/' },
  { id: 'en_029', tier: 'U3', scene: '出行机场', register: '日常', pt_br: "My luggage didn't show up on the belt.", zh: '我的行李没有出现在转盘上。', ipa_hint: '/ˈlʌɡɪdʒ/' },
  { id: 'en_030', tier: 'U3', scene: '出行机场', register: '日常', pt_br: "Could you store my bags until five pm?", zh: '能帮我寄存行李到下午五点吗？', ipa_hint: '/stɔːr maɪ bæɡz/' },

  // Unit 4: 购物支付 (10)
  { id: 'en_031', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "Do you have this jacket in a larger size?", zh: '这件外套有大一号的尺码吗？', ipa_hint: '/ˈlɑːrdʒər saɪz/' },
  { id: 'en_032', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "Where are the fitting rooms located?", zh: '请问试衣间在哪里？', ipa_hint: '/ˈfɪtɪŋ ruːmz/' },
  { id: 'en_033', tier: 'U4', scene: '购物支付', register: '口语', pt_br: "Just browsing for now, thank you!", zh: '我先随便看看，谢谢！', ipa_hint: '/dʒʌst ˈbraʊzɪŋ/' },
  { id: 'en_034', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "Can I pay by contactless card or Apple Pay?", zh: '能用闪付银行卡或 Apple Pay 吗？', ipa_hint: '/ˈkɑːntæktləs/' },
  { id: 'en_035', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "What's your return policy on sale items?", zh: '打折商品的退换货政策是什么？', ipa_hint: '/rɪˈtɜːrn ˈpɑːləsi/' },
  { id: 'en_036', tier: 'U4', scene: '购物支付', register: '礼貌', pt_br: "Could I get a digital receipt by email?", zh: '能把电子小票发到我邮箱吗？', ipa_hint: '/rɪˈsiːt/' },
  { id: 'en_037', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "Do you offer a discount for paying cash?", zh: '请问付现金有折扣吗？', ipa_hint: '/ˈdɪskaʊnt/' },
  { id: 'en_038', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "This sweater fits me really well.", zh: '这件毛衣我穿起来特别合身。', ipa_hint: '/fɪts miː ˈriːəli wel/' },
  { id: 'en_039', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "Is this item still covered under warranty?", zh: '这件商品还在质保期内吗？', ipa_hint: '/ˈwɔːrənti/' },
  { id: 'en_040', tier: 'U4', scene: '购物支付', register: '日常', pt_br: "I'd like to exchange this for a smaller size.", zh: '我想把这个换成小一号的。', ipa_hint: '/ɪksˈtʃeɪndʒ/' },

  // Unit 5: 职场沟通 (10)
  { id: 'en_041', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Let's quickly align on the next steps.", zh: '咱们快速对齐一下下一步计划。', ipa_hint: '/əˈlaɪn/' },
  { id: 'en_042', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Could you share your screen when you're ready?", zh: '准备好后能共享一下屏幕吗？', ipa_hint: '/ʃer jʊr skriːn/' },
  { id: 'en_043', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Sorry, you're cutting out a little bit.", zh: '抱歉，你那边声音有点卡顿。', ipa_hint: '/ˈkʌtɪŋ aʊt/' },
  { id: 'en_044', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "I'll follow up with a summary by Friday.", zh: '我周五前会发一份总结跟进。', ipa_hint: '/ˈfɑːloʊ ʌp/' },
  { id: 'en_045', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "That makes total sense, thanks for clarifying.", zh: '完全说得通，感谢解释清楚。', ipa_hint: '/ˈklærəfaɪɪŋ/' },
  { id: 'en_046', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "I'm happy to jump in and help with that.", zh: '我很乐意搭把手一起推进。', ipa_hint: '/dʒʌmp ɪn/' },
  { id: 'en_047', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Could we push the meeting back by thirty minutes?", zh: '我们能把会议往后推三十分钟吗？', ipa_hint: '/pʊʃ bæk/' },
  { id: 'en_048', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Let's wrap up early to give everyone time back.", zh: '咱们提前收尾，给大家留点时间。', ipa_hint: '/ræp ʌp/' },
  { id: 'en_049', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Please keep me posted on any updates.", zh: '有最新进展随时同步我。', ipa_hint: '/kiːp miː ˈpoʊstɪd/' },
  { id: 'en_050', tier: 'U5', scene: '职场沟通', register: '商务', pt_br: "Appreciate everyone's hard work on this launch!", zh: '感谢大家为这次上线的辛苦付出！', ipa_hint: '/əˈpriːʃieɪt/' },

  // Unit 6: 社交情绪 (10)
  { id: 'en_051', tier: 'U6', scene: '社交情绪', register: '口语', pt_br: "I'm really looking forward to our trip.", zh: '我超级期待咱们的旅行。', ipa_hint: '/ˈlʊkɪŋ ˈfɔːrwərd/' },
  { id: 'en_052', tier: 'U6', scene: '社交情绪', register: '口语', pt_br: "That totally made my day, thank you!", zh: '真的让我开心一整天，谢谢！', ipa_hint: '/meɪd maɪ deɪ/' },
  { id: 'en_053', tier: 'U6', scene: '社交情绪', register: '日常', pt_br: "To be honest, I need a bit more time to decide.", zh: '老实说，我还需要一点时间决定。', ipa_hint: '/tuː biː ˈɑːnɪst/' },
  { id: 'en_054', tier: 'U6', scene: '社交情绪', register: '口语', pt_br: "Count me in for dinner this Saturday!", zh: '这周六晚饭算我一个！', ipa_hint: '/kaʊnt miː ɪn/' },
  { id: 'en_055', tier: 'U6', scene: '社交情绪', register: '口语', pt_br: "I'm feeling a little under the weather today.", zh: '我今天感觉身体有点不太舒服。', ipa_hint: '/ˈʌndər ðə ˈweðər/' },
  { id: 'en_056', tier: 'U6', scene: '社交情绪', register: '日常', pt_br: "You totally nailed that presentation!", zh: '你那次汇报讲得太绝了！', ipa_hint: '/neɪld ðæt/' },
  { id: 'en_057', tier: 'U6', scene: '社交情绪', register: '口语', pt_br: "Let's play it by ear and see how we feel.", zh: '咱们看情况随机应变吧。', ipa_hint: '/pleɪ ɪt baɪ ɪr/' },
  { id: 'en_058', tier: 'U6', scene: '社交情绪', register: '日常', pt_br: "I'll text you as soon as I get home.", zh: '我一到家就给你发消息。', ipa_hint: '/æz suːn æz/' },
  { id: 'en_059', tier: 'U6', scene: '社交情绪', register: '口语', pt_br: "Fingers crossed everything works out smoothly!", zh: '祈祷一切顺利搞定！', ipa_hint: '/ˈfɪŋɡərz krɔːst/' },
  { id: 'en_060', tier: 'U6', scene: '社交情绪', register: '日常', pt_br: "Always happy to stay in touch with you.", zh: '很开心能一直和你保持联系。', ipa_hint: '/steɪ ɪn tʌtʃ/' }
];

export const EN_DICT = [
  { id: 'ed_catchup', word: 'catch up', pos: 'phr.v.', zh: '叙旧；补聊近况；赶进度', ipa_hint: '/kætʃ ʌp/', usage: '朋友见面常用 Let’s catch up soon!（回头约着叙叙旧！）。', collocations: ['catch up with friends', 'catch up on work'], example_pt: "Let's grab coffee and catch up next week.", example_zh: '咱们下周喝杯咖啡叙叙旧吧。' },
  { id: 'ed_recommend', word: 'recommend', pos: 'v.', zh: '推荐；建议', ipa_hint: '/ˌrekəˈmend/', usage: '后接名词或 doing（不接 to do）。What do you recommend?', collocations: ['highly recommend', 'recommend trying'], example_pt: 'I highly recommend the matcha latte here.', example_zh: '我强烈推荐这里的抹茶拿铁。' },
  { id: 'ed_receipt', word: 'receipt', pos: 'n.', zh: '收据；小票', ipa_hint: '/rɪˈsiːt/', usage: '注意字母 p 不发音！区分 recipe（食谱）。', collocations: ['digital receipt', 'keep the receipt'], example_pt: 'Could I have the receipt in the bag?', example_zh: '能把小票放袋子里吗？' },
  { id: 'ed_align', word: 'align', pos: 'v.', zh: '对齐；达成一致', ipa_hint: '/əˈlaɪn/', usage: '职场高频词：align on priorities（在优先级上达成共识）。', collocations: ['align on next steps', 'closely aligned'], example_pt: 'Let’s align on the timeline before Monday.', example_zh: '咱们周一前先把时间表对齐。' },
  { id: 'ed_followup', word: 'follow up', pos: 'phr.v.', zh: '跟进；后续联系', ipa_hint: '/ˈfɑːloʊ ʌp/', usage: '开会/发邮件收尾必用：follow up with + 人/物。', collocations: ['follow up by email', 'quick follow-up'], example_pt: "I'll follow up with you tomorrow morning.", example_zh: '我明早再跟你跟进一下。' },
  { id: 'ed_browse', word: 'browse', pos: 'v.', zh: '随便看看；浏览', ipa_hint: '/braʊz/', usage: '店员问需要帮忙吗，回 Just browsing, thanks! 礼貌又自然。', collocations: ['just browsing', 'browse online'], example_pt: "Thanks, I'm just browsing for a few minutes.", example_zh: '谢谢，我先随便逛几分钟。' },
  { id: 'ed_split', word: 'split', pos: 'v.', zh: '平分；拆分', ipa_hint: '/splɪt/', usage: '餐厅 AA 结账：split the bill / split the check。', collocations: ['split the bill', 'split evenly'], example_pt: 'Should we split the appetizer?', example_zh: '前菜咱们一起分着吃吗？' },
  { id: 'ed_wrapup', word: 'wrap up', pos: 'phr.v.', zh: '收尾；结束', ipa_hint: '/ræp ʌp/', usage: '会议或项目收官超地道说法。', collocations: ['wrap up the meeting', 'wrap things up'], example_pt: "Let's wrap up in five minutes.", example_zh: '咱们五分钟内结束吧。' },
  { id: 'ed_downtown', word: 'downtown', pos: 'n./adv.', zh: '市中心；商业区', ipa_hint: '/ˌdaʊnˈtaʊn/', usage: '前面不加 to：go downtown（去市中心）。', collocations: ['head downtown', 'downtown area'], example_pt: 'The bus goes straight downtown.', example_zh: '这趟公交直达市中心。' },
  { id: 'ed_reservation', word: 'reservation', pos: 'n.', zh: '预订（酒店/餐厅）', ipa_hint: '/ˌrezərˈveɪʃən/', usage: 'make a reservation（预订）、cancel a reservation（取消）。', collocations: ['have a reservation', 'under the name'], example_pt: 'We have a dinner reservation at seven.', example_zh: '我们订了七点的晚饭位置。' },
  { id: 'ed_contactless', word: 'contactless', pos: 'adj.', zh: '无接触感应支付的', ipa_hint: '/ˈkɑːntæktləs/', usage: '英美刷卡/手机支付通用词。', collocations: ['contactless payment', 'tap to pay'], example_pt: 'Do you take contactless payment?', example_zh: '这里支持感应支付吗？' },
  { id: 'ed_exchange', word: 'exchange', pos: 'v./n.', zh: '换货；交换', ipa_hint: '/ɪksˈtʃeɪndʒ/', usage: 'exchange A for B（把 A 换成 B）。', collocations: ['exchange for a larger size', 'gift exchange'], example_pt: 'Can I exchange this shirt for a medium?', example_zh: '我能把这件衬衫换成中号吗？' },
  { id: 'ed_clarify', word: 'clarify', pos: 'v.', zh: '澄清；解释清楚', ipa_hint: '/ˈklærəfaɪ/', usage: '职场沟通避免误解的神词：Let me clarify that.', collocations: ['thanks for clarifying', 'quick clarification'], example_pt: 'Could you clarify the deadline for us?', example_zh: '您能帮我们明确一下截止日期吗？' },
  { id: 'ed_posted', word: 'keep posted', pos: 'phr.', zh: '随时同步；保持通知', ipa_hint: '/kiːp ˈpoʊstɪd/', usage: 'keep me posted = 有消息告诉我！', collocations: ['keep me posted', 'stay posted'], example_pt: 'Thanks, I will keep you posted on the delivery.', example_zh: '谢啦，有物流消息我随时同步你。' },
  { id: 'ed_rush', word: 'no rush', pos: 'phr.', zh: '不着急；慢慢来', ipa_hint: '/noʊ rʌʃ/', usage: '超级温暖礼貌的减压表达。', collocations: ['no rush at all', 'take your time'], example_pt: 'Reply whenever you can, no rush!', example_zh: '方便再回就好，完全不急！' },
  { id: 'ed_weather', word: 'under the weather', pos: 'idiom', zh: '身体略微不适', ipa_hint: '/ˈʌndər ðə ˈweðər/', usage: '日常请假或关心朋友地道习语。', collocations: ['feel under the weather'], example_pt: "I'm feeling a bit under the weather today.", example_zh: '我今天感觉有点不太舒服。' },
  { id: 'ed_ear', word: 'play it by ear', pos: 'idiom', zh: '随机应变；到时候再看', ipa_hint: '/pleɪ ɪt baɪ ɪr/', usage: '不想提前定死行程时的万能说法。', collocations: ["let's play it by ear"], example_pt: 'If it rains, we can play it by ear.', example_zh: '要是下雨，咱们就看情况调整。' },
  { id: 'ed_nail', word: 'nail it', pos: 'idiom', zh: '完美搞定；表现满分', ipa_hint: '/neɪl ɪt/', usage: '夸朋友面试/演讲/做饭超棒：You nailed it!', collocations: ['nailed the interview', 'totally nailed it'], example_pt: 'You nailed that client pitch today!', example_zh: '你今天客户提案讲得太赞了！' },
  { id: 'ed_count', word: 'count me in', pos: 'phr.', zh: '算我一个！', ipa_hint: '/kaʊnt miː ɪn/', usage: '热情加入朋友活动；反义 count me out。', collocations: ['count me in for dinner'], example_pt: 'Hiking this Sunday? Count me in!', example_zh: '这周日去徒步？算我一个！' },
  { id: 'ed_warranty', word: 'warranty', pos: 'n.', zh: '保修；质保', ipa_hint: '/ˈwɔːrənti/', usage: 'under warranty（在保修期内）。', collocations: ['one-year warranty', 'under warranty'], example_pt: 'The headphones come with a two-year warranty.', example_zh: '这款耳机带两年质保。' },
  { id: 'ed_cutoff', word: 'cut out', pos: 'phr.v.', zh: '声音断断续续；中断', ipa_hint: '/kʌt aʊt/', usage: '视频会议信号差高频词。', collocations: ['you are cutting out', 'audio cut out'], example_pt: 'Hold on, your voice is cutting out.', example_zh: '等一下，你那边声音有点断。' },
  { id: 'ed_jumpin', word: 'jump in', pos: 'phr.v.', zh: '加入帮忙；插话补充', ipa_hint: '/dʒʌmp ɪn/', usage: 'Can I jump in for a second?（我能补充一句吗？）。', collocations: ['jump in and help', 'jump in on the call'], example_pt: 'Feel free to jump in with any questions.', example_zh: '有问题随时插话提问。' },
  { id: 'ed_forward', word: 'look forward to', pos: 'phr.v.', zh: '期待；盼望', ipa_hint: '/lʊk ˈfɔːrwərd tuː/', usage: '注意 to 是介词，后接名词或动词 -ing！', collocations: ['look forward to seeing you', 'looking forward to it'], example_pt: "I'm looking forward to hearing from you.", example_zh: '期待收到你的回复。' },
  { id: 'ed_touch', word: 'stay in touch', pos: 'phr.', zh: '保持联系', ipa_hint: '/steɪ ɪn tʌtʃ/', usage: '告别时温柔地道的一句话。', collocations: ['keep in touch', 'stay in touch'], example_pt: "Let's definitely stay in touch!", example_zh: '咱们一定要保持联系！' }
];

export const EN_CALLS = [
  {
    id: 'ecall_01', year: 1, level: 'A1', duration: '约 1 分钟', icon: '☕', mascot: 'sami',
    color: '#64B5F6', deep: '#3E92D6', sceneTag: '咖啡点单', title: '点一杯冰燕麦拿铁', partner: 'Emma (Barista)',
    turns: [
      { partner_pt: "Hi there! Welcome to Bluebird Café. What can I get started for you?", partner_zh: '你好！欢迎来到蓝鸟咖啡，想点些什么？',
        replies: [
          { pt: "Can I get a medium iced latte with oat milk, please?", zh: '能给我一杯中杯冰燕麦拿铁吗？', hint: '最地道点单句' },
          { pt: "Hi! What kind of pastries do you recommend today?", zh: '嗨！今天有什么甜点推荐吗？', hint: '先问推荐' }
        ]
      },
      { partner_pt: "Sure thing! Is that for here or to go?", partner_zh: '没问题！这里喝还是打包？',
        replies: [
          { pt: "To go please, and light on the ice.", zh: '打包带走，少冰，谢谢。', hint: 'light on the ice = 少冰' },
          { pt: "For here, thanks! Do you have Wi-Fi?", zh: '这里喝，谢谢！店里有 Wi-Fi 吗？', hint: '堂食顺便问网' }
        ]
      },
      { partner_pt: "Awesome, your total is six fifty. Tap whenever you're ready!", partner_zh: '好嘞，一共六块五，随时刷卡！',
        replies: [
          { pt: "All set! Thank you so much, have a great day!", zh: '付好啦！非常感谢，祝你今天愉快！', hint: '礼貌收尾' },
          { pt: "Thanks! Could I grab a napkin too?", zh: '谢谢！能顺便拿张纸巾吗？', hint: '礼貌要纸巾' }
        ]
      }
    ]
  },
  {
    id: 'ecall_02', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🏨', mascot: 'leo',
    color: '#72D1BE', deep: '#4DB19D', sceneTag: '酒店前台', title: '预订确认与延迟退房', partner: 'Mark (Front Desk)',
    turns: [
      { partner_pt: "Good afternoon, Harbor Hotel front desk. How may I help you?", partner_zh: '下午好，港湾酒店前台，有什么可以帮您？',
        replies: [
          { pt: "Hi, I have a reservation under the name Yan for tonight.", zh: '你好，我订了今晚的房间，名字是 Yan。', hint: '报预订名字' },
          { pt: "Hello, could I confirm my check-in time today?", zh: '你好，我想确认下今天的入住时间。', hint: '确认时间' }
        ]
      },
      { partner_pt: "Yes, I see it right here! Is there anything special you need?", partner_zh: '查到啦！请问还有什么特别需要吗？',
        replies: [
          { pt: "Could I possibly request a quiet room on a higher floor?", zh: '能安排一间高楼层安静点的房间吗？', hint: '委婉提偏好' },
          { pt: "Is breakfast included in my rate?", zh: '我的房费里包含早餐吗？', hint: '问早餐' }
        ]
      },
      { partner_pt: "Absolutely, we'll get that sorted for you. See you soon!", partner_zh: '完全没问题，这就给您安排好，待会见！',
        replies: [
          { pt: "Thank you so much, really appreciate it!", zh: '非常感谢，太贴心了！', hint: '地道致谢' },
          { pt: "Great, I'll be there around four pm!", zh: '太好了，我下午四点左右到！', hint: '告知抵达时间' }
        ]
      }
    ]
  },
  {
    id: 'ecall_03', year: 1, level: 'A2', duration: '约 1 分钟', icon: '🚗', mascot: 'mia',
    color: '#F5B567', deep: '#D89646', sceneTag: '网约车协调', title: '确认上车点与目的地', partner: 'Chris (Driver)',
    turns: [
      { partner_pt: "Hey, I'm two minutes away. Are you standing by the main entrance?", partner_zh: '嗨，我还有两分钟到，你在正门吗？',
        replies: [
          { pt: "Yes! I'm right by the corner in a blue jacket.", zh: '对！我穿蓝外套就在拐角这儿。', hint: '报穿着方便认' },
          { pt: "Almost there, give me one quick minute!", zh: '快到门口啦，等我一分钟！', hint: '礼貌让司机等一下' }
        ]
      },
      { partner_pt: "Got it, I see you! Heading to the airport terminal two?", partner_zh: '看到你啦！去机场 T2 航站楼对吧？',
        replies: [
          { pt: "Yes, terminal two departures, please. No rush!", zh: '对，T2 出发层，不急稳妥开就好！', hint: 'no rush 友好轻松' },
          { pt: "Yes, please! How's traffic looking today?", zh: '是的！今天路况怎么样？', hint: '轻松寒暄' }
        ]
      }
    ]
  },
  {
    id: 'ecall_04', year: 2, level: 'B1', duration: '约 1.5 分钟', icon: '💼', mascot: 'arara',
    color: '#C2A5F2', deep: '#9F80D6', sceneTag: '职场会议', title: '远程站会与时间表对齐', partner: 'Sarah (Product Lead)',
    turns: [
      { partner_pt: "Morning! Ready to quickly align on the sprint goals?", partner_zh: '早！准备好快速对齐一下迭代目标了吗？',
        replies: [
          { pt: "Morning! Yes, let me share my screen.", zh: '早！可以，我来共享一下屏幕。', hint: '远程会议开场' },
          { pt: "Sounds good! Should we start with the top blockers?", zh: '好呀！咱们先从核心卡点开始吗？', hint: '高效推进' }
        ]
      },
      { partner_pt: "Wait, sorry, you're cutting out a little. Could you repeat that?", partner_zh: '等下，抱歉你声音有点断，能再说一遍吗？',
        replies: [
          { pt: "Sure! Let me switch to audio only for a better connection.", zh: '当然！我关下视频保证连接稳定。', hint: '职场应急' },
          { pt: "No problem, I'll drop the key points in the chat right now.", zh: '没问题，我直接把要点发在聊天框。', hint: '超实用解法' }
        ]
      },
      { partner_pt: "Awesome, thanks for clarifying! Let's wrap up early today.", partner_zh: '太棒了，谢谢说清楚！咱们今天就提前收尾吧。',
        replies: [
          { pt: "Thanks everyone! I'll follow up with a summary by Friday.", zh: '谢谢大家！我周五前发总结跟进。', hint: '专业收尾' },
          { pt: "Sounds great, keep me posted on any updates!", zh: '好嘞，有进展随时同步我！', hint: 'keep me posted' }
        ]
      }
    ]
  }
];
