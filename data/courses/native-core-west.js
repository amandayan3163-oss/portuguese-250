/**
 * Arara V14.0 — 西方 6 门语言原汁原味渐进核心课程（A1 → A2 → B1 → B2）
 * 覆盖：en-US（美式英语）、pt-PT（欧洲葡语）、es-ES（西班牙语）、fr-FR（法语）、it-IT（意大利语）、de-DE（德语）
 * 100% 当地人真实日常口语，绝无机器直译；每句自带：
 *   - pt_br / zh / ipa_hint（第 1 遍★ 清晰入门原句）
 *   - v2 / v2_zh（第 2 遍★★ 语境自然变式升级）
 *   - v3 / v3_zh（第 3 遍★★★ 母语快语/进阶地道表达）
 *   - grammar / related / mistake（答错即时深度复盘数据）
 */

export const NATIVE_CORE_WEST = {
  'en-US': [
    // === A1 阶段：问候与破冰 (Day 1) ===
    {
      sc: 0, lv: 'A1', reg: '口语',
      pt_br: "Hey, how's it going?", zh: '嗨，最近怎么样？', ipa_hint: "/heɪ haʊz ɪt ˈɡoʊɪŋ/ · how's it 连读成 how-zit",
      v2: "Hey! How's your week going so far?", v2_zh: '嗨！这周到目前为止过得怎么样？',
      v3: "Hey, long time no see! How've you been?", v3_zh: '嗨，好久不见！你最近过得怎么样？',
      grammar: "美国人打招呼最常用的自然问句，比教科书里的 How are you doing 轻松得多。",
      related: [{ text: "How's everything?", zh: '一切都好吗？' }, { text: "What's up?", zh: '最近忙啥呢？(熟人)' }],
      mistake: "中文母语者常按字面说 'How do you do?'（太古老）或回 'I am fine, thank you, and you?'；地道回复是 'Pretty good, you?' 或 'Not bad, thanks!'"
    },
    {
      sc: 0, lv: 'A1', reg: '口语',
      pt_br: "Pretty good, thanks! How about you?", zh: '挺好的，谢啦！你呢？', ipa_hint: "/ˈprɪti ɡʊd θæŋks/ · pretty 里的 tt 轻闪成 d",
      v2: "Doing great, thanks for asking! What about you?", v2_zh: '过得超棒，谢谢关心！你那边呢？',
      v3: "Can't complain! Keeping busy lately. And you?", v3_zh: '挺满意的，最近挺充实的，你呢？',
      grammar: "pretty good 表示‘相当不错’，thanks 后自然反问 How about you? 把话接下去。",
      related: [{ text: "Not bad at all!", zh: '还真不错！' }, { text: "Same old, same old.", zh: '老样子啦。' }],
      mistake: "注意别把 pretty 当成‘漂亮’理解，在形容词前 pretty = quite（挺、相当）。"
    },
    {
      sc: 0, lv: 'A1', reg: '礼貌',
      pt_br: "Nice to meet you! I'm Alex.", zh: '很高兴认识你！我叫亚历克斯。', ipa_hint: "/naɪs tə miːt ju/ · meet you 连读成 mee-chu",
      v2: "So nice to finally meet you in person!", v2_zh: '终于见到本人了，太开心啦！',
      v3: "Great meeting you! Let's definitely stay in touch.", v3_zh: '认识你真开心！回头一定要保持联系。',
      grammar: "初次见面说 Nice to meet you；告别或第二次见别再说 meet，改用 Nice seeing you / Great meeting you。",
      related: [{ text: "Pleasure to meet you.", zh: '幸会。(较正式)' }, { text: "Good to see you again!", zh: '很高兴再见到你！' }],
      mistake: "和老朋友重逢千万别说 'Nice to meet you'（那是初次见面），要说 'Good to see you again!'。"
    },
    {
      sc: 0, lv: 'A1', reg: '礼貌',
      pt_br: "Excuse me, do you have a quick second?", zh: '不好意思打扰一下，有空聊一秒钟吗？', ipa_hint: "/ɪkˈskjuːz mi/ · quick second 听起来很礼貌不生硬",
      v2: "Sorry to bother you — could I ask a quick question?", v2_zh: '抱歉打扰，能快速请教一个问题吗？',
      v3: "Hey, got a minute? I wanted to run something by you.", v3_zh: '嗨，有空吗？有件事想跟你商量下。',
      grammar: "叫住陌生人或同事先说 Excuse me，配 a quick second / a minute 显得特别体贴。",
      related: [{ text: "Sorry to interrupt.", zh: '抱歉打断一下。' }, { text: "Is now a good time?", zh: '现在方便吗？' }],
      mistake: "向陌生人问路别用 'Sorry' 开头（Sorry 是犯错道歉），用 'Excuse me' 最自然。"
    },
    {
      sc: 0, lv: 'A1', reg: '日常',
      pt_br: "No worries at all, take your time.", zh: '完全没事，你慢慢来。', ipa_hint: "/noʊ ˈwɜːriz æt ɔːl/ · worries at all 连读",
      v2: "Don't worry about it — no rush at all!", v2_zh: '别放在心上，一点都不着急！',
      v3: "It's totally fine, really! Whenever you're ready.", v3_zh: '真的完全没关系，你准备好了随时叫我。',
      grammar: "No worries 是英语国家超高频暖心回应，比干巴巴的 That's okay 更有亲和力。",
      related: [{ text: "All good!", zh: '没事儿/都好！' }, { text: "Take all the time you need.", zh: '不用赶，慢慢来。' }],
      mistake: "别人说不好意思时，别直译中文说 'Never mind'（英文里 Never mind 往往带点‘算了不跟你说了’的意味），用 'No worries' 或 'No problem'。"
    },

    // === A1 阶段：自我介绍 (Day 2) ===
    {
      sc: 1, lv: 'A1', reg: '日常',
      pt_br: "I'm originally from China, living here now.", zh: '我老家在中国，现在住在这边。', ipa_hint: "/əˈrɪdʒənəli/ · originally 重音在第二音节",
      v2: "I moved here about two years ago for work.", v2_zh: '我大约两年前因为工作搬到这里的。',
      v3: "I grew up in Shanghai, and I've been loving it here.", v3_zh: '我在上海长大，特别喜欢这里的生活。',
      grammar: "be originally from 比单纯 I come from 更地道自然，说明老家与现居地对比。",
      related: [{ text: "Whereabouts are you from?", zh: '你具体是从哪儿来的？' }, { text: "I'm based in New York.", zh: '我现在常驻纽约。' }],
      mistake: "少说中式 'I come from...'（听起来像刚下飞机），日常介绍籍贯优先用 'I'm from...'。"
    },
    {
      sc: 1, lv: 'A1', reg: '日常',
      pt_br: "I work in design. What do you do?", zh: '我做设计这行的。你是做什么工作的？', ipa_hint: "/wʌt də ju duː/ · What do you 常弱读成 whaddaya",
      v2: "I work as a product designer at a tech company.", v2_zh: '我在一家科技公司当产品设计师。',
      v3: "I do freelance design, mostly working remotely.", v3_zh: '我做自由职业设计，平时基本远程办公。',
      grammar: "问职业千万别说 'What is your job?'，老外一概问 'What do you do?' 或 'What do you do for a living?'。",
      related: [{ text: "What line of work are you in?", zh: '您是哪一行的？' }, { text: "I'm still in school.", zh: '我还在读书。' }],
      mistake: "直接问 'What's your job?' 听起来像查户口，改问 'What do you do?' 瞬间变自然！"
    },
    {
      sc: 1, lv: 'A1', reg: '日常',
      pt_br: "I'm trying to get better at speaking English.", zh: '我正努力把英语口语练得更流利。', ipa_hint: "/ɡet ˈbetər æt/ · better 中间 tt 闪音",
      v2: "I've been practicing every day for twenty minutes.", v2_zh: '我最近坚持每天练习二十分钟。',
      v3: "Feel free to correct me if I say something weird!", v3_zh: '要是我说得哪里别扭，随时帮我纠正呀！',
      grammar: "get better at + doing 表示‘在某方面越做越好’，比 improve my spoken English 口语化得多。",
      related: [{ text: "I'm still getting the hang of it.", zh: '我还在慢慢摸索门道。' }, { text: "Bear with my English!", zh: '请担待一下我的英语！' }],
      mistake: "注意 at 是介词，后面动词必须加 -ing：get better at speaking（不是 to speak）。"
    },
    {
      sc: 1, lv: 'A1', reg: '日常',
      pt_br: "On weekends, I love grabbing coffee and hiking.", zh: '周末我超爱喝杯咖啡、去爬山徒步。', ipa_hint: "/ˈɡræbɪŋ ˈkɔːfi/ · grab coffee = 轻松去买杯咖啡",
      v2: "In my free time, I'm really into cooking and movies.", v2_zh: '业余时间我特别迷做饭和看电影。',
      v3: "Nothing beats a slow Sunday morning with good music.", v3_zh: '没有什么比放着好音乐的悠闲周日早晨更爽的了。',
      grammar: "口语说‘买杯咖啡/吃口饭’几乎不用 drink/eat，都说 grab a coffee / grab a bite。",
      related: [{ text: "I'm a big fan of...", zh: '我超级喜欢……' }, { text: "What do you do for fun?", zh: '你平时有什么爱好？' }],
      mistake: "说爱好少用刻板的 'My hobby is...'，改用 'I love -ing' 或 'I'm really into...'。"
    },
    {
      sc: 1, lv: 'A1', reg: '口语',
      pt_br: "Let's swap numbers so we can stay in touch!", zh: '咱们留个电话吧，方便保持联系！', ipa_hint: "/swɑːp ˈnʌmbərz/ · swap = 互相交换",
      v2: "Are you on Instagram or WhatsApp? Let's connect!", v2_zh: '你用 IG 或 WhatsApp 吗？咱们加一下吧！',
      v3: "Here's my number — shoot me a text anytime!", v3_zh: '这是我号码，随时发消息找我！',
      grammar: "swap numbers / shoot me a text 是最真实的欧美社交加联系方式说法。",
      related: [{ text: "Keep in touch!", zh: '保持联系！' }, { text: "Text me when you're free.", zh: '有空发我微信/短信。' }],
      mistake: "别直译中文说 'Give me your phone'（像抢手机），要说 'Can I get your number?' 或 'Let's swap numbers'。"
    },

    // === A1 阶段：咖啡与点餐 (Day 3-4) ===
    {
      sc: 2, lv: 'A1', reg: '日常',
      pt_br: "Can I get a medium iced latte, please?", zh: '麻烦给我来一杯中杯冰拿铁。', ipa_hint: "/kæn aɪ ɡet ə ˈmiːdiəm aɪst ˈlɑːteɪ/",
      v2: "Could I get a medium iced latte with oat milk?", v2_zh: '能给我一杯中杯燕麦奶冰拿铁吗？',
      v3: "Hey, can I grab a medium iced oat latte, light ice?", v3_zh: '嗨，麻烦来杯中杯少冰燕麦拿铁。',
      grammar: "北美点单之王句型：Can I get... / Could I have...，自然亲切，不生硬。",
      related: [{ text: "I'll have the iced Americano.", zh: '我要冰美式。' }, { text: "Make it decaf, please.", zh: '麻烦做成低因的。' }],
      mistake: "点单千万别说 'I want a coffee'（太像发号施令），用 'Can I get...' 或 'I'll have...'。"
    },
    {
      sc: 2, lv: 'A1', reg: '日常',
      pt_br: "To go, please — and light on the ice.", zh: '打包带走，麻烦少放点冰。', ipa_hint: "/laɪt ɑːn ði aɪs/ · light on = 少放一点",
      v2: "For here, please. Do you guys have Wi-Fi?", v2_zh: '在这儿喝，谢谢。请问店里有 Wi-Fi 吗？',
      v3: "To go please, and could you leave room for milk?", v3_zh: '打包带走，麻烦留点空间加牛奶。',
      grammar: "light on the ice（少冰）、no ice（去冰）、half sweet（半糖）是点饮品必背定制词。",
      related: [{ text: "For here or to go?", zh: '堂食还是打包？' }, { text: "Half sweet, please.", zh: '麻烦半糖。' }],
      mistake: "少冰别直译成 'little ice' 或 'small ice'，地道说法是 'light ice' 或 'less ice'。"
    },
    {
      sc: 3, lv: 'A1', reg: '礼貌',
      pt_br: "Everything looks amazing — what do you recommend?", zh: '看着都超好吃，您有什么招牌推荐？', ipa_hint: "/ˌrekəˈmend/ · recommend 重音在最后",
      v2: "It's my first time here. What's your most popular dish?", v2_zh: '我第一次来，店里最火的是哪道菜？',
      v3: "I'm torn between the pasta and the roast chicken.", v3_zh: '我在意面和烤鸡之间好纠结啊。',
      grammar: "不知道点什么时，先夸一句 Everything looks amazing 再问 recommend，店员会超热情。",
      related: [{ text: "What's good here?", zh: '这儿啥好吃？' }, { text: "I'll go with your pick!", zh: '那我就听你的点这道！' }],
      mistake: "recommend 后面不接人作直接宾语（别说 recommend me a dish），直接说 'What do you recommend?'。"
    },
    {
      sc: 3, lv: 'A1', reg: '礼貌',
      pt_br: "Could I get this without onions, please?", zh: '请问这道菜可以不加洋葱吗？', ipa_hint: "/wɪˈðaʊt ˈʌnjənz/ · without 咬舌浊音 ð",
      v2: "I'm allergic to peanuts — does this dish have any?", v2_zh: '我对花生过敏，这道菜里含花生吗？',
      v3: "Could you put the dressing on the side?", v3_zh: '麻烦把沙拉酱单独放旁边好吗？',
      grammar: "without + 食材（去掉某食材）、on the side（酱料另放）是餐厅点菜超实用短语。",
      related: [{ text: "Hold the onions, please.", zh: '别放洋葱，谢谢。(美式口语)' }, { text: "No spicy, please.", zh: '麻烦不要辣。' }],
      mistake: "不要某配料别生硬说 'I don't eat onion'，客气点说 'Could I get it without onions?'。"
    },
    {
      sc: 3, lv: 'A1', reg: '礼貌',
      pt_br: "Could we get the check when you have a chance?", zh: '您方便的时候能帮我们买单吗？', ipa_hint: "/tʃek/ · 美式说 check，英式常说 bill",
      v2: "Can we split the bill between two cards?", v2_zh: '我们能分两张卡结账吗？',
      v3: "Everything was delicious! Could I also grab a takeout box?", v3_zh: '每道菜都太赞了！能顺便拿个打包盒吗？',
      grammar: "加上 when you have a chance（您有空时）能避免催促感，极受服务员欢迎。",
      related: [{ text: "We're ready to pay.", zh: '我们准备结账啦。' }, { text: "Keep the change!", zh: '不用找零啦！' }],
      mistake: "千万别挥手大喊 'Waiter! Pay money!'，眼神示意并微笑说 'Excuse me, could we get the check?'。"
    },

    // === A2 阶段：问路、地铁、机场、酒店、购物 (Day 5-8) ===
    {
      sc: 9, lv: 'A2', reg: '礼貌',
      pt_br: "Excuse me, how do I get to the nearest subway?", zh: '打扰一下，最近的地铁站怎么走？', ipa_hint: "/ˈnɪrɪst ˈsʌbweɪ/",
      v2: "Hey, am I heading the right way for Central Park?", v2_zh: '请问我去中央公园是往这个方向走吗？',
      v3: "Is it walkable from here, or should I grab a cab?", v3_zh: '从这儿走过去方便吗，还是打车更好？',
      grammar: "问路万能公式：How do I get to + 地点？比 Where is 更能直接得到路线指引。",
      related: [{ text: "Just go straight for two blocks.", zh: '直走两个街区就到。' }, { text: "You can't miss it.", zh: '就在眼前，绝不会错过。' }],
      mistake: "千万别按中文说 'How to go to...'（缺主语和助动词），一定要说 'How do I get to...'！"
    },
    {
      sc: 10, lv: 'A2', reg: '日常',
      pt_br: "Does this train stop at Downtown?", zh: '这趟列车在市中心停靠吗？', ipa_hint: "/dʌz ðɪs treɪn stɑːp/",
      v2: "Which line should I take to get to the airport?", v2_zh: '去机场我应该坐哪条线？',
      v3: "Where do I transfer to the green line?", v3_zh: '请问我在哪一站换乘绿线？',
      grammar: "坐地铁/公交确认方向：Does this train stop at... / Is this going uptown or downtown?",
      related: [{ text: "How many stops is it?", zh: '还有几站？' }, { text: "Next stop is mine.", zh: '下一站我下车。' }],
      mistake: "downtown 本身是副词，说‘去市中心’直接说 go downtown，不要加 to！"
    },
    {
      sc: 11, lv: 'A2', reg: '礼貌',
      pt_br: "Where is the boarding gate for flight 302?", zh: '请问 302 航班的登机口在哪里？', ipa_hint: "/ˈbɔːrdɪŋ ɡeɪt/",
      v2: "Do I have to take my laptop out at security?", v2_zh: '过安检时需要把笔记本电脑拿出来吗？',
      v3: "My flight got delayed — is there an earlier one?", v3_zh: '我的航班延误了，请问有更早一班吗？',
      grammar: "boarding gate（登机口）、checked bag（托运行李）、carry-on（手提行李）是机场三宝。",
      related: [{ text: "Window or aisle seat?", zh: '靠窗还是靠过道？' }, { text: "Baggage claim is downstairs.", zh: '行李提取在楼下。' }],
      mistake: "aisle（过道）里的 s 不发音，读 /aɪl/，别读成“艾斯尔”！"
    },
    {
      sc: 12, lv: 'A2', reg: '礼貌',
      pt_br: "Hi, I have a reservation under the name Lin.", zh: '你好，我订了房间，登记姓氏是林。', ipa_hint: "/ˌrezərˈveɪʃən/",
      v2: "Is breakfast included, and what time is check-out?", v2_zh: '房费含早餐吗？请问几点退房？',
      v3: "Could we possibly get a late check-out at two?", v3_zh: '方便申请延迟到下午两点退房吗？',
      grammar: "under the name + 姓名 是酒店、餐厅报预订名的绝对标准说法。",
      related: [{ text: "Here's my passport.", zh: '这是我的护照。' }, { text: "Could you store our bags?", zh: '能帮我们寄存行李吗？' }],
      mistake: "别说 'I booked a room my name is...'，用 'under the name...' 一秒听起来像常旅客！"
    },
    {
      sc: 6, lv: 'A2', reg: '日常',
      pt_br: "Do you have this in a medium?", zh: '请问这件有中码吗？', ipa_hint: "/ɪn ə ˈmiːdiəm/",
      v2: "I'm just browsing for now, thanks!", v2_zh: '我先随便看看，谢谢！',
      v3: "What's your return policy if it doesn't fit?", v3_zh: '要是不合身，退换货政策是怎样的？',
      grammar: "进店问尺码直接说 in a small / medium / large，不需要每次都加 size。",
      related: [{ text: "Can I try this on?", zh: '我能试穿一下吗？' }, { text: "Can I tap to pay?", zh: '可以感应刷卡吗？' }],
      mistake: "店员问 'Can I help you?' 时别慌张说 'No!'，微笑回 'Just browsing, thanks!' 最礼貌。"
    },

    // === B1 阶段：生活、健康、银行、职场、情绪 (Day 9-12) ===
    {
      sc: 14, lv: 'B1', reg: '日常',
      pt_br: "The kitchen sink is leaking — could someone take a look?", zh: '厨房水槽漏水了，能派人来看看吗？', ipa_hint: "/ˈliːkɪŋ/ · take a look = 检查看看",
      v2: "Our Wi-Fi keeps dropping since this morning.", v2_zh: '咱们这儿的 Wi-Fi 从今早开始一直断网。',
      v3: "What time window can the technician come by tomorrow?", v3_zh: '明天维修师傅大概几点到几点能过来？',
      grammar: "take a look / come by / time window 是海外租房报修最高频词组。",
      related: [{ text: "It won't turn on.", zh: '它打不开了。' }, { text: "Is it covered by the landlord?", zh: '这笔费用房东包吗？' }],
      mistake: "东西坏了别总说 'It is broken'，具体说 'is leaking（漏水）' / 'won't turn on（开不了机）' 沟通效率翻倍。"
    },
    {
      sc: 16, lv: 'B1', reg: '日常',
      pt_br: "I've had a sore throat and a mild fever since yesterday.", zh: '我从昨天开始嗓子疼，还有点低烧。', ipa_hint: "/sɔːr θroʊt/ · since yesterday 配合现在完成时",
      v2: "Do you have anything over the counter for a cough?", v2_zh: '请问有什么非处方止咳药吗？',
      v3: "Should I take this before or after meals?", v3_zh: '这个药应该饭前吃还是饭后吃？',
      grammar: "从过去持续到现在的不适，用 have had ... since ...；over the counter = 非处方药(OTC)。",
      related: [{ text: "I'm feeling under the weather.", zh: '我今天有点不太舒服。' }, { text: "Take two tablets a day.", zh: '一天吃两片。' }],
      mistake: "吃药千万别说 'eat medicine'！地道英语一律用 'take medicine'。"
    },
    {
      sc: 20, lv: 'B1', reg: '商务',
      pt_br: "Let's quickly align on the next steps.", zh: '咱们快速对齐一下接下来的步骤。', ipa_hint: "/əˈlaɪn/ · g 不发音",
      v2: "Sorry, you're cutting out a bit — could you repeat that?", v2_zh: '抱歉，你那边声音有点断，能再说一遍吗？',
      v3: "I'll send a quick recap email right after this call.", v3_zh: '挂完电话我马上发一份简短的会议纪要。',
      grammar: "align on / cutting out / recap email 是硅谷和跨国远程会议天天都在说的真职场英语。",
      related: [{ text: "Let's circle back tomorrow.", zh: '咱们明天再跟进。' }, { text: "Keep me in the loop.", zh: '有进展随时带上我。' }],
      mistake: "开会听不清别说 'Your voice is bad'，礼貌说 'You're breaking up / cutting out a bit'。"
    },
    {
      sc: 22, lv: 'B1', reg: '口语',
      pt_br: "Count me in for dinner this Friday!", zh: '这周五晚饭算我一个！', ipa_hint: "/kaʊnt mi ɪn/",
      v2: "Sounds like a plan! Where should we meet up?", v2_zh: '就这么定了！咱们在哪儿碰头？',
      v3: "Let's play it by ear depending on the weather.", v3_zh: '咱们到时候看天气随机应变吧。',
      grammar: "Count me in!（算我一个）、Sounds like a plan!（听着超棒就这么定）充满活力。",
      related: [{ text: "I'll have to take a rain check.", zh: '这次去不了，下次补上！' }, { text: "Looking forward to it!", zh: '超期待的！' }],
      mistake: "委婉推掉邀约想改天再聚，用 'Can I take a rain check?'，老外一听就懂你的善意！"
    },
    {
      sc: 36, lv: 'B2', reg: '礼貌',
      pt_br: "Hi, I noticed I was charged twice on my statement.", zh: '您好，我发现账单上被重复扣了两次款。', ipa_hint: "/tʃɑːrdʒd twaɪs/",
      v2: "Could you help me process a refund for this order?", v2_zh: '能帮我给这笔订单办理退款吗？',
      v3: "Could I get a reference number for this case, please?", v3_zh: '麻烦给我一个这次处理的工单编号好吗？',
      grammar: "维权冷静又有力：I noticed...（客观指出问题）+ reference number（留证据编号）。",
      related: [{ text: "That wasn't what I ordered.", zh: '这跟我点的不一样。' }, { text: "When will the refund hit my card?", zh: '退款大概多久到账？' }],
      mistake: "别情绪化说 'You stole my money!'，冷静用被动语态 'I was charged twice' 客服处理得最快！"
    }
  ],

  'pt-PT': [
    {
      sc: 0, lv: 'A1', reg: '口语',
      pt_br: 'Olá, como estás? Tudo bem contigo?', zh: '嗨，你好吗？一切都好吗？', ipa_hint: '欧葡常用 tu 变位 estás；s 在词尾读 /sh/',
      v2: 'Bom dia! Como correu a tua semana?', v2_zh: '早上好！你这周过得顺利吗？',
      v3: 'Há quanto tempo! O que tens feito ultimamente?', v3_zh: '好久不见啦！你最近都在忙什么呢？',
      grammar: '葡萄牙本土日常朋友间几乎一律用 tu（estás / contigo），与巴西常用 você 明显不同。',
      related: [{ text: 'Está tudo ótimo por aqui!', zh: '我这边一切超好！' }, { text: 'Até logo!', zh: '回头见！' }],
      mistake: '在里斯本别把 contigo 说成 com tu（错误）；正确合并形是 contigo（和你）。'
    },
    {
      sc: 2, lv: 'A1', reg: '日常',
      pt_br: 'Faz favor, uma bica e um pastel de nata.', zh: '劳驾，一杯浓缩咖啡和一个蛋挞。', ipa_hint: 'bica = 里斯本浓缩；pastel de nata 葡萄牙国宝蛋挞',
      v2: 'Queria um galão bem quentinho, se faz favor.', v2_zh: '劳驾，我想要一杯热乎乎的大杯奶咖。',
      v3: 'Pode trazer-me um sumo de laranja natural e uma torrada?', v3_zh: '能给我来杯鲜榨橙汁和一份烤吐司吗？',
      grammar: '葡萄牙点单最常用 Faz favor（劳驾）或 Queria（未完成过去时表礼貌“想要”）。',
      related: [{ text: 'Um abatanado, por favor.', zh: '一杯美式咖啡。' }, { text: 'A conta, se faz favor.', zh: '麻烦结账。' }],
      mistake: '在葡萄牙点橙汁要说 sumo（不是巴葡 suco）；点浓缩在里斯本叫 bica，在波尔图叫 cimbalino！'
    },
    {
      sc: 6, lv: 'A1', reg: '日常',
      pt_br: 'Quero fatura com número de contribuinte, por favor.', zh: '发票请帮我填上税号（NIF），谢谢。', ipa_hint: 'contribuinte = 税号 NIF，葡萄牙结账必问',
      v2: 'Posso pagar com Multibanco ou MB Way?', v2_zh: '我可以用银行卡（Multibanco）或 MB Way 付款吗？',
      v3: 'Desculpe, tem este casaco num tamanho acima?', v3_zh: '请问这件外套有大一号的尺码吗？',
      grammar: '在葡萄牙超市餐厅买单，店员十有八九会问 "Quer contribuinte?"，学会这句立刻变本地人！',
      related: [{ text: 'Não precisa de contribuinte.', zh: '不用填税号。' }, { text: 'Aceitam cartão?', zh: '收银行卡吗？' }],
      mistake: '葡萄牙本土移动支付叫 MB Way（不是巴西的 Pix），刷卡网络叫 Multibanco。'
    },
    {
      sc: 9, lv: 'A2', reg: '礼貌',
      pt_br: 'Desculpe, onde fica a paragem de autocarro?', zh: '请问公交车站在哪里？', ipa_hint: 'paragem（车站）· autocarro（公交）',
      v2: 'Este comboio vai direto para o Porto?', v2_zh: '这趟火车是直达波尔图的吗？',
      v3: 'Sabe dizer-me se a estação de metro fica longe a pé?', v3_zh: '您知道地铁站走路过去远不远吗？',
      grammar: '葡萄牙交通核心词与巴葡完全不同：autocarro(公交)、comboio(火车)、paragem(站点)、bilhete(车票)。',
      related: [{ text: 'Siga sempre em frente.', zh: '一直往前走。' }, { text: 'Vire à direita no semáforo.', zh: '红绿灯右转。' }],
      mistake: '别在里斯本说 ônibus 或 trem（当地人听得懂但不是欧葡说法），用 autocarro 和 comboio！'
    },
    {
      sc: 13, lv: 'A2', reg: '日常',
      pt_br: 'Estou a aprender português de Portugal.', zh: '我正在学习欧洲葡萄牙语。', ipa_hint: 'estar a + 动词原形（欧葡核心进行时）',
      v2: 'Estou à procura de um apartamento para arrendar.', v2_zh: '我正在找一套出租的公寓。',
      v3: 'As despesas de água e luz estão incluídas na renda?', v3_zh: '水电费包含在房租里吗？',
      grammar: '欧葡表达“正在做某事”铁律：estar a + 动词原形（estou a aprender），而非巴葡的 -ndo。',
      related: [{ text: 'Estou a trabalhar de casa.', zh: '我在家办公。' }, { text: 'Já estou a chegar!', zh: '我马上就到了！' }],
      mistake: '在欧葡里租房叫 arrendar，房租叫 renda；正在进行时别漏掉介词 a（不是 estou aprender）。'
    },
    {
      sc: 19, lv: 'B1', reg: '日常',
      pt_br: 'Estou? Boa tarde, pode falar um pouco mais devagar?', zh: '喂？下午好，能稍微说慢一点吗？', ipa_hint: '葡萄牙接电话习惯说 Estou?（我在听）',
      v2: 'Perdi o meu telemóvel — pode ligar-me agora?', v2_zh: '我手机找不到了，能现在帮我打一下吗？',
      v3: 'Vou enviar-lhe o ficheiro por e-mail ainda hoje.', v3_zh: '我今天内把文件通过邮件发给您。',
      grammar: '葡萄牙接电话第一声常说 Estou?（巴葡说 Alô?）；肯定句代词常后置加连字符（enviar-lhe / ligar-me）。',
      related: [{ text: 'Diga-me, por favor.', zh: '您请讲。' }, { text: 'Ligo-lhe mais tarde.', zh: '我晚点回您电话。' }],
      mistake: '欧葡手机叫 telemóvel（不是 celular），文件叫 ficheiro（不是 arquivo），屏幕叫 ecrã。'
    }
  ],

  'es-ES': [
    {
      sc: 0, lv: 'A1', reg: '口语',
      pt_br: '¡Hola! ¿Qué tal? ¿Cómo va todo?', zh: '嗨！怎么样？一切都顺利吗？', ipa_hint: 'O-la ke TAL · 西语感叹号与问号首尾成对',
      v2: '¡Buenas! ¿Qué tal llevas la semana?', v2_zh: '你好呀！这周过得怎么样？',
      v3: '¡Cuánto tiempo sin vernos! ¿Qué es de tu vida?', v3_zh: '好久不见啦！最近生活怎么样？',
      grammar: '¿Qué tal? 是西语世界最自然通用的问候，不分早晚、百搭所有场合。',
      related: [{ text: 'Todo muy bien, ¿y tú?', zh: '一切都挺好，你呢？' }, { text: '¡Genial, gracias!', zh: '超棒，谢谢！' }],
      mistake: '西语问句开头必须有倒问号 ¿，结尾有 ?；日常别总死背 ¿Cómo está usted?，平辈直接用 ¿Qué tal?'
    },
    {
      sc: 2, lv: 'A1', reg: '日常',
      pt_br: 'Hola, ¿me pones un café con leche, por favor?', zh: '你好，麻烦给我来一杯拿铁咖啡。', ipa_hint: 'me PO-nes · 西班牙点单神动词 poner',
      v2: '¿Tenéis leche de avena? Y un cruasán para llevar.', v2_zh: '请问有燕麦奶吗？再来一个可颂打包。',
      v3: 'Perdone, ¿nos trae la cuenta cuando pueda?', v3_zh: '不好意思，您方便时能帮我们拿一下账单吗？',
      grammar: '西班牙酒吧/咖啡馆点单最地道不是 Quiero，而是 ¿Me pones...?（给我倒/来一份……）。',
      related: [{ text: 'Para tomar aquí.', zh: '堂食。' }, { text: 'Para llevar, gracias.', zh: '打包带走，谢谢。' }],
      mistake: "千万别直译中文说 'Quiero un café' 给陌生服务员（语气偏硬），用 '¿Me pones...?' 或 'Quisiera...'。"
    },
    {
      sc: 9, lv: 'A2', reg: '礼貌',
      pt_br: 'Perdone, ¿dónde está la estación de metro más cercana?', zh: '请问最近的地铁站在哪里？', ipa_hint: 'per-DO-ne DON-de es-TA · 地点永远用 estar',
      v2: 'Disculpa, ¿voy bien hacia la Plaza Mayor?', v2_zh: '打扰一下，我去马约尔广场是往这边走吗？',
      v3: '¿Está muy lejos a pie o mejor cojo el autobús?', v3_zh: '走路过去远吗，还是坐公交比较好？',
      grammar: '询问任何建筑、城市、地点的位置，一律用动词 estar（绝不用 ser）！',
      related: [{ text: 'Todo recto y a la derecha.', zh: '直走然后右转。' }, { text: 'A cinco minutos andando.', zh: '走路五分钟。' }],
      mistake: "初学西语头号大坑：问位置错用 '¿Dónde es el metro?'！记住：位置永远用 está（¿Dónde está?）。"
    },
    {
      sc: 6, lv: 'A2', reg: '日常',
      pt_br: '¿Tienes esta chaqueta en una talla más grande?', zh: '这件外套有大一号的尺码吗？', ipa_hint: 'TA-ya · ll 读作 y 音',
      v2: 'Solo estoy mirando, ¡muchas gracias!', v2_zh: '我先随便看看，非常感谢！',
      v3: '¿Se puede pagar con tarjeta sin contacto?', v3_zh: '请问可以感应刷卡付款吗？',
      grammar: 'Solo estoy mirando（我只是逛逛）+ ¿Se puede...?（可以……吗？）逛街无敌组合。',
      related: [{ text: '¿Dónde están los probadores?', zh: '试衣间在哪儿？' }, { text: 'Me la llevo.', zh: '我买了/我要这件。' }],
      mistake: 'talla（衣服鞋帽尺码）与 tamaño（物体大小）别混用，买衣服问尺码用 talla！'
    },
    {
      sc: 22, lv: 'B1', reg: '口语',
      pt_br: '¡Vale! ¿Quedamos el viernes para cenar?', zh: '好嘞！咱们周五约晚饭怎么样？', ipa_hint: 'BA-le ke-DA-mos · quedar = 约见面',
      v2: 'Me apunto sin dudarlo, ¡qué planazo!', v2_zh: '必须算我一个，这安排太赞了！',
      v3: 'Te mando un mensaje cuando salga de casa.', v3_zh: '我一出门就给你发消息。',
      grammar: 'vale（好的）和 quedar（约见面）是西班牙人每天说几十遍的灵魂口语词！',
      related: [{ text: '¡Suena genial!', zh: '听起来超棒！' }, { text: 'Nos vemos a las ocho.', zh: '咱们八点见。' }],
      mistake: "约朋友见面别说 'encontrar amigos'（那是偶遇或寻找），专门约见要用动词 quedar！"
    },
    {
      sc: 20, lv: 'B1', reg: '商务',
      pt_br: '¿Podemos repasar los próximos pasos hoy?', zh: '我们今天能过一下接下来的步骤吗？', ipa_hint: 're-pa-SAR · 重音在词尾 ar',
      v2: 'Perdona, se corta un poco la conexión.', v2_zh: '不好意思，信号有点卡顿。',
      v3: 'Te envío el resumen por correo antes de las seis.', v3_zh: '我六点前把会议总结发你邮箱。',
      grammar: 'repasar（梳理/过一遍）、se corta（断线/卡顿）是西语职场电话会议高频表达。',
      related: [{ text: '¿Se ve mi pantalla?', zh: '能看到我的屏幕吗？' }, { text: 'Cuenta conmigo.', zh: '交给我/算我一份。' }],
      mistake: '‘在六点前’要用 antes de las seis，别漏掉定冠词 las！'
    }
  ],

  'fr-FR': [
    {
      sc: 0, lv: 'A1', reg: '礼貌',
      pt_br: 'Bonjour ! Comment allez-vous aujourd’hui ?', zh: '您好！今天过得怎么样？', ipa_hint: 'bon-ZHOOR ko-man ta-le VOO · 注意联诵',
      v2: 'Salut ! Ça va bien ? Quoi de neuf ?', v2_zh: '嗨！最近好吗？有什么新鲜事？',
      v3: 'Bonsoir ! Ravi de vous revoir après tout ce temps.', v3_zh: '晚上好！隔了这么久再见到您真开心。',
      grammar: '在法国进任何商店、问任何问题，第一句话必须是 Bonjour!（晚上改 Bonsoir!），否则会显得不礼貌。',
      related: [{ text: 'Très bien, merci, et vous ?', zh: '很好谢谢，您呢？' }, { text: 'Bonne journée !', zh: '祝您今天愉快！' }],
      mistake: '法国礼仪大忌：不打招呼直接问问题！先微笑说一句 Bonjour，态度立刻温柔十倍。'
    },
    {
      sc: 2, lv: 'A1', reg: '礼貌',
      pt_br: 'Bonjour, je voudrais un café crème et un croissant, s’il vous plaît.', zh: '您好，请给我一杯奶咖和一个牛角包。', ipa_hint: 'zhə voo-DRE un ka-FE KREM · 条件式最礼貌',
      v2: 'Je vais prendre un allongé à emporter, s’il vous plaît.', v2_zh: '麻烦来一杯美式咖啡打包带走。',
      v3: 'L’addition, s’il vous plaît ! On peut payer sans contact ?', v3_zh: '麻烦结账！请问可以感应刷卡吗？',
      grammar: 'Je voudrais...（我想要）或 Je vais prendre...（我点一份）是法国餐厅咖啡馆绝对标准点单句。',
      related: [{ text: 'Sur place ou à emporter ?', zh: '堂食还是打包？' }, { text: 'Une carafe d’eau, s’il vous plaît.', zh: '麻烦来一壶免费直饮水。' }],
      mistake: "千万别说 'Je veux un café'（太像霸道命令），必须用条件式 'Je voudrais'！"
    },
    {
      sc: 9, lv: 'A2', reg: '礼貌',
      pt_br: 'Excusez-moi, où est la station de métro la plus proche ?', zh: '打扰一下，请问最近的地铁站在哪儿？', ipa_hint: 'eks-ky-ze MWA oo e la sta-SYON',
      v2: 'Est-ce que ce bus va vers le centre-ville ?', v2_zh: '请问这趟公交车是开往市中心的吗？',
      v3: 'C’est loin à pied ou il vaut mieux prendre le métro ?', v3_zh: '走路远吗，还是坐地铁比较好？',
      grammar: '法语向陌生人问路记得用尊称 Excusez-moi（而不是平辈的 Excuse-moi）。',
      related: [{ text: 'Allez tout droit.', zh: '一直直走。' }, { text: 'Tournez à gauche au feu.', zh: '红绿灯左转。' }],
      mistake: '问路漏掉定冠词 la（la station）或错把 à + le 拆成 à le（必须缩合为 au）是初学者最常踩的坑。'
    },
    {
      sc: 6, lv: 'A2', reg: '礼貌',
      pt_br: 'Vous auriez cette veste dans la taille au-dessus ?', zh: '请问这件外套有大一号的尺码吗？', ipa_hint: 'voo zo-RYE · 条件式 auriez 极其优雅礼貌',
      v2: 'Je regarde juste, merci beaucoup !', v2_zh: '我先随便看看，非常感谢！',
      v3: 'Est-ce que je peux l’essayer en cabine ?', v3_zh: '我可以在试衣间试穿一下吗？',
      grammar: 'Je regarde juste（我就看看）是法国逛街必背防尴尬神句。',
      related: [{ text: 'C’est combien ?', zh: '这个多少钱？' }, { text: 'Je la prends !', zh: '我买了！' }],
      mistake: '买单/离开商店一定要说 Merci, au revoir, bonne journée!（法式礼貌三连）。'
    },
    {
      sc: 22, lv: 'B1', reg: '口语',
      pt_br: 'On se retrouve au café vers dix-huit heures ?', zh: '咱们傍晚六点左右在咖啡馆碰面好吗？', ipa_hint: 'on sə rə-TROOV · 口语中 on 替代 nous 表“我们”',
      v2: 'Ça te dit d’aller dîner ensemble vendredi ?', v2_zh: '周五一起去吃晚饭你有兴趣吗？',
      v3: 'Avec grand plaisir ! Je t’envoie un message en arrivant.', v3_zh: '太乐意啦！我到了给你发消息。',
      grammar: '法语真实口语中 90% 用 on（配第三人称单数动词）代替书面语 nous；Ça te dit de... = 你想不想……',
      related: [{ text: 'C’est noté !', zh: '记下啦！' }, { text: 'À tout à l’heure !', zh: '待会儿见！' }],
      mistake: '别把 18:00 说成 six heures du matin（早上六点），法国日常普遍用 24 小时制（dix-huit heures）。'
    }
  ],

  'it-IT': [
    {
      sc: 0, lv: 'A1', reg: '口语',
      pt_br: 'Ciao! Come stai? Tutto bene?', zh: '嗨！你好吗？一切都好吗？', ipa_hint: 'CHAO KO-me STAI · 每个元音清晰饱满',
      v2: 'Buongiorno! Come va oggi?', v2_zh: '早上好！今天过得怎么样？',
      v3: 'Che piacere rivederti! Come te la passi?', v3_zh: '再见到你太开心了！最近过得如何？',
      grammar: '熟人之间用 Ciao（你好/再见通用），对长辈、店员或初次见面礼貌用 Buongiorno（早/白天）或 Buonasera（傍晚）。',
      related: [{ text: 'Benissimo, grazie! E tu?', zh: '超好谢谢！你呢？' }, { text: 'A presto!', zh: '回头见！' }],
      mistake: '千万别对陌生店员或教授随便喊 Ciao，改说 Buongiorno 瞬间显得很有教养！'
    },
    {
      sc: 2, lv: 'A1', reg: '礼貌',
      pt_br: 'Buongiorno, vorrei un caffè e un cornetto, per favore.', zh: '早上好，我想要一杯浓缩咖啡和一个牛角包。', ipa_hint: 'vor-REI un kaf-FE · 双辅音 ff 停顿一下',
      v2: 'Un cappuccino da portare via, grazie!', v2_zh: '一杯卡布奇诺打包带走，谢谢！',
      v3: 'Mi scusi, possiamo avere il conto quando ha un attimo?', v3_zh: '不好意思，您有空时能帮我们结账吗？',
      grammar: '在意大利点 un caffè 默认就是意式浓缩 espresso；点奶咖早餐喝 cappuccino！',
      related: [{ text: 'Quanto viene?', zh: '一共多少钱？' }, { text: 'Posso pagare con la carta?', zh: '可以刷卡吗？' }],
      mistake: '意大利文化冷知识：午饭后一般不点 cappuccino（当地人觉得奶太重），下午点 caffè 或 macchiato 更地道！'
    },
    {
      sc: 9, lv: 'A2', reg: '礼貌',
      pt_br: 'Mi scusi, dov’è la fermata della metro più vicina?', zh: '打扰一下，最近的地铁站在哪儿？', ipa_hint: 'mi SKOO-zi do-VE · dov’è = dove + è',
      v2: 'Questo autobus passa per il centro storico?', v2_zh: '这趟公交车经过老城中心吗？',
      v3: 'Ci vuole molto a piedi o conviene prendere il tram?', v3_zh: '走路要很久吗，还是坐电车更方便？',
      grammar: 'Mi scusi（尊称打扰一下）+ dov’è（在哪里）是意大利自由行最救命的一句话。',
      related: [{ text: 'Sempre dritto, poi a destra.', zh: '一直直走，然后右转。' }, { text: 'Grazie mille!', zh: '万分感谢！' }],
      mistake: '注意 dove è 口语和书面都必缩合成 dov’è；c 在 i/e 前读“奇”音（vicina 读 vi-CHI-na）。'
    },
    {
      sc: 6, lv: 'A2', reg: '日常',
      pt_br: 'Posso provare questa giacca in una taglia più grande?', zh: '我能试穿一下这件外套大一码的吗？', ipa_hint: 'TA-lya · gl 读轻柔的 ly 音',
      v2: 'Sto solo dando un’occhiata, grazie!', v2_zh: '我先随便看一看，谢谢！',
      v3: 'Fanno lo sconto se prendo anche questo?', v3_zh: '如果顺便把这件也买了有折扣吗？',
      grammar: 'dare un’occhiata（瞄一眼/随便看看）是超地道意语口语！',
      related: [{ text: 'Mi sta benissimo!', zh: '我穿超合身！' }, { text: 'La prendo.', zh: '我要这件。' }],
      mistake: '买东西问尺码用 taglia（不是 misura）；giacca 里的 ch/c 发音别搞混，ca 读 ka，ci 读 chi。'
    },
    {
      sc: 22, lv: 'B1', reg: '口语',
      pt_br: 'Ci vediamo stasera per un aperitivo?', zh: '今晚咱们约个餐前小酒聚一下吗？', ipa_hint: 'chi ve-DYA-mo sta-SE-ra',
      v2: 'Volentieri! A che ora ti va bene?', v2_zh: '非常乐意！你几点方便？',
      v3: 'Ti scrivo su WhatsApp appena arrivo in piazza.', v3_zh: '我一到广场就在 WhatsApp 上发你。',
      grammar: 'aperitivo（傍晚小酒配小食）是意大利社交灵魂！Ci vediamo = 我们见面吧。',
      related: [{ text: 'Perfetto, a dopo!', zh: '完美，一会儿见！' }, { text: 'Non vedo l’ora!', zh: '我等不及啦/超期待！' }],
      mistake: "‘不见不散/回头见’别说 'Vediamo'（我们看），一定要带反身代词 ci → 'Ci vediamo!'。"
    }
  ],

  'de-DE': [
    {
      sc: 0, lv: 'A1', reg: '日常',
      pt_br: 'Hallo! Wie geht es dir heute?', zh: '你好！你今天怎么样？', ipa_hint: 'HA-lo vee GAYT es deer · 平辈熟人用 dir',
      v2: 'Guten Tag! Wie geht es Ihnen?', v2_zh: '您好！请问您近来可好？（正式礼貌）',
      v3: 'Lange nicht gesehen! Was gibt’s Neues?', v3_zh: '好久不见！最近有什么新鲜事吗？',
      grammar: '德语严格区分平辈 du/dir 与尊称 Sie/Ihnen；口语 Wie geht’s? 缩合最自然。',
      related: [{ text: 'Mir geht’s super, danke!', zh: '我好极了，谢谢！' }, { text: 'Bis bald!', zh: '回头见！' }],
      mistake: "回答“我很好”千万别说 'Ich bin gut'（那听起来像“我是好人/我很厉害”），必须用第三格 'Mir geht es gut'！"
    },
    {
      sc: 2, lv: 'A1', reg: '礼貌',
      pt_br: 'Ich hätte gern einen Kaffee mit Hafermilch, bitte.', zh: '我想要一杯燕麦奶咖啡，谢谢。', ipa_hint: 'ikh HE-te gern AI-nen KA-fe · 虚拟式 hätte gern 最礼貌',
      v2: 'Zum Hiertrinken oder zum Mitnehmen? — Zum Mitnehmen, bitte.', v2_zh: '堂食还是带走？—— 麻烦打包带走。',
      v3: 'Entschuldigung, wir möchten gern zahlen — geht es mit Karte?', v3_zh: '不好意思我们想结账，请问可以刷卡吗？',
      grammar: 'Ich hätte gern...（礼貌“想要”）+ 第四格阳性冠词 einen（der Kaffee → einen Kaffee）。',
      related: [{ text: 'Stimmt so!', zh: '不用找零啦！(给小费)' }, { text: 'Noch ein Wasser, bitte.', zh: '麻烦再来杯水。' }],
      mistake: '在德国餐厅千万别忘了动词后宾语变第四格：der Kaffee 作宾语要变 einen Kaffee（不是 ein Kaffee）！'
    },
    {
      sc: 9, lv: 'A2', reg: '礼貌',
      pt_br: 'Entschuldigung, wie komme ich zur nächsten U-Bahn?', zh: '打扰一下，请问最近的地铁站怎么走？', ipa_hint: 'ent-SHOOL-di-gung · zur = zu + der',
      v2: 'Fährt dieser Bus direkt zum Hauptbahnhof?', v2_zh: '这趟公交车直达中央火车站吗？',
      v3: 'Muss ich hier umsteigen oder noch zwei Stationen fahren?', v3_zh: '我得在这儿换乘，还是再坐两站？',
      grammar: '问路黄金句型：Wie komme ich zu...；情态动词 muss 放第 2 位，动词原形 umsteigen 放句尾！',
      related: [{ text: 'Immer geradeaus.', zh: '一直直走。' }, { text: 'Dann rechts abbiegen.', zh: '然后右转。' }],
      mistake: '德语铁律：有情态动词（muss/kann/möchte）时，实义动词原形必须踢到句子最后面！'
    },
    {
      sc: 6, lv: 'A2', reg: '日常',
      pt_br: 'Haben Sie diese Jacke eine Nummer größer?', zh: '请问这件外套有大一号的吗？', ipa_hint: 'HA-ben zee DEE-ze YA-ke · 敬称 Sie 永远大写',
      v2: 'Ich schaue mich nur kurz um, danke!', v2_zh: '我先随便逛一下，谢谢！',
      v3: 'Kann ich das auch umtauschen, falls es nicht passt?', v3_zh: '如果不合身的话可以退换吗？',
      grammar: 'sich umschauen（四处看看）是德国进店婉拒导购尾随的最地道说法。',
      related: [{ text: 'Wo sind die Umkleiden?', zh: '试衣间在哪？' }, { text: 'Ich nehme es.', zh: '我买了。' }],
      mistake: '所有德语名词首字母必须大写（Jacke, Nummer, Kaffee），否则会被视作拼写错误！'
    },
    {
      sc: 20, lv: 'B1', reg: '商务',
      pt_br: 'Heute lerne ich zwanzig Minuten Deutsch.', zh: '今天我学二十分钟德语。', ipa_hint: 'HOY-te LER-ne ikh · V2 动词第二位铁律',
      v2: 'Können wir das Meeting um dreißig Minuten verschieben?', v2_zh: '我们能把会议推迟三十分钟吗？',
      v3: 'Ich schicke Ihnen die Zusammenfassung noch heute Nachmittag.', v3_zh: '我今天下午就把会议纪要发给您。',
      grammar: '时间状语 Heute 放句首占据第 1 位，变位动词 lerne 必须紧贴排在第 2 位，主语 ich 退到第 3 位！',
      related: [{ text: 'Passt mir gut!', zh: '这个时间我很合适！' }, { text: 'Alles klar, vielen Dank.', zh: '明白，非常感谢。' }],
      mistake: "中国人学德语最常犯错：写成 'Heute ich lerne...'（把英文语序照搬过来），必须倒装成 'Heute lerne ich...'！"
    }
  ]
};
