/**
 * Arara V13.0 — 全 11 门语言语法街机同步引擎
 * 让所有 20 款语法街机 + 5 款经典小游戏在全部 11 门语言下原生运行、地道发音、绝不硬编码巴葡！
 */
import {
  MAZE_PUZZLES, PIC_QUIZ_ITEMS, PRICE_DRILLS, CATEGORY_BUBBLES,
  PARTICLE_BUBBLES, GENDER_BASKETS, TIMELINE_ITEMS, CONTRACTION_PUZZLES,
  BALANCE_SCALES, SPOT_ERROR_ITEMS, HEX_VERBS, VERB_MATRIX_3X3,
  FALSE_FRIENDS, CONJ_LAB_QUIZ, GRAMMAR_FLIP_CARDS, BOSS_QUESTIONS
} from './grammar-arcade-data.js';

const EXTRA_MAZE = {
  'en-US': [
    { tag: '过去时 · Past Simple', start: 'Yesterday I', goalHint: '昨天我去了', fullPhrase: 'Yesterday I went to the cafe.', verb: 'go (去)', ans: 'went', opts: [{ v: 'went', s: 'go 的不规则过去时' }, { v: 'goed', s: '× 错误拼写' }, { v: 'gone', s: '过去分词不能单用' }], decoys: ['goed', 'gone', 'going'], tip: 'go 的过去时是不规则的 went：Yesterday I went!' },
    { tag: '第三人称单数 · Present', start: 'She always', goalHint: '她总是喝咖啡', fullPhrase: 'She always drinks coffee.', verb: 'drink (喝)', ans: 'drinks', opts: [{ v: 'drinks', s: '三单加 -s' }, { v: 'drink', s: '原形缺 -s' }, { v: 'drank', s: '过去时与 always 不符' }], decoys: ['drink', 'drank', 'drinking'], tip: '主语 She 配一般现在时动词加 -s：She drinks!' },
    { tag: '礼貌请求 · Could', start: 'Could you', goalHint: '你能帮我吗', fullPhrase: 'Could you help me, please?', verb: 'help (帮助)', ans: 'help me', opts: [{ v: 'help me', s: '情态动词后接原形' }, { v: 'helps me', s: '情态动词后不加 s' }, { v: 'to help me', s: '不用加 to' }], decoys: ['helps me', 'to help me', 'helped me'], tip: 'Could / Can 后面直接接动词原形：Could you help me?' },
    { tag: '介词搭配 · Interested', start: 'I am interested', goalHint: '我对音乐感兴趣', fullPhrase: 'I am interested in music.', verb: 'be interested', ans: 'in music', opts: [{ v: 'in music', s: 'be interested in' }, { v: 'on music', s: '介词错误' }, { v: 'at music', s: '介词错误' }], decoys: ['on music', 'at music', 'for music'], tip: '固定搭配 be interested in（对……感兴趣）！' }
  ],
  'pt-PT': [
    { tag: '正在进行 · 欧葡特色', start: 'Estou', goalHint: '我正在喝咖啡', fullPhrase: 'Estou a beber um café.', verb: 'beber (喝)', ans: 'a beber', opts: [{ v: 'a beber', s: '欧葡标准 estar a + 原形' }, { v: 'bebo', s: '一般现在时' }, { v: 'bebi', s: '过去时' }], decoys: ['bebo', 'bebi', 'beba'], tip: '欧洲葡语表示“正在做”必用 estar a + 动词原形：Estou a beber!' },
    { tag: '否定前置 · Próclise', start: 'Não', goalHint: '别告诉我', fullPhrase: 'Não me digas isso.', verb: 'dizer (说)', ans: 'me digas', opts: [{ v: 'me digas', s: '否定句代词前置' }, { v: 'digas-me', s: '否定句禁止后置' }, { v: 'dizes-me', s: '陈述式非祈使' }], decoys: ['digas-me', 'dizes-me', 'digo'], tip: '欧葡日常虽然爱后置，但遇到 Não 依然必须前置：Não me digas!' },
    { tag: '交通词汇 · 欧葡地道', start: 'Vou apanhar', goalHint: '我要搭公交车', fullPhrase: 'Vou apanhar o autocarro.', verb: 'apanhar (搭车)', ans: 'o autocarro', opts: [{ v: 'o autocarro', s: '欧葡“公交车”' }, { v: 'a autocarro', s: '冠词阴阳性错' }, { v: 'o telemóvel', s: '这是手机' }], decoys: ['a autocarro', 'o telemóvel', 'o pequeno'], tip: '里斯本说搭公交车叫 apanhar o autocarro！' }
  ],
  'es-ES': [
    { tag: '不规则动词 · ir (去)', start: 'Nosotros', goalHint: '我们去海滩', fullPhrase: 'Nosotros vamos a la playa.', verb: 'ir (去)', ans: 'vamos', opts: [{ v: 'vamos', s: 'ir 现在时 Nosotros' }, { v: 'voy', s: '第一人称单数 Yo' }, { v: 'van', s: '第三人称复数 Ellos' }], decoys: ['voy', 'van', 'vas'], tip: '西语 ir 的复数第一人称是 Nosotros vamos！' },
    { tag: '喜欢表达 · gustar', start: 'A mí', goalHint: '我喜欢咖啡', fullPhrase: 'A mí me gusta el café.', verb: 'gustar (喜欢)', ans: 'me gusta', opts: [{ v: 'me gusta', s: '单数名词用 gusta' }, { v: 'me gustan', s: '复数才用 gustan' }, { v: 'yo gusto', s: '语序结构错' }], decoys: ['me gustan', 'yo gusto', 'te gusta'], tip: 'el café 是单数，所以用 A mí me gusta！' },
    { tag: '简单过去时 · comprar', start: 'Ayer yo', goalHint: '昨天我买了书', fullPhrase: 'Ayer yo compré un libro.', verb: 'comprar (买)', ans: 'compré', opts: [{ v: 'compré', s: '过去完成时 Yo' }, { v: 'compro', s: '现在时 Yo' }, { v: 'compró', s: '第三人称过去时' }], decoys: ['compro', 'compró', 'compramos'], tip: 'ayer（昨天）配第一人称单数，-ar 动词变 -é → compré！' }
  ],
  'fr-FR': [
    { tag: '不规则动词 · aller (去)', start: 'Nous', goalHint: '我们去巴黎', fullPhrase: 'Nous allons à Paris.', verb: 'aller (去)', ans: 'allons', opts: [{ v: 'allons', s: 'aller 现在时 Nous' }, { v: 'vais', s: '第一人称 Je' }, { v: 'vont', s: '第三人称复数 Ils' }], decoys: ['vais', 'vont', 'allez'], tip: 'Nous 配 aller 规则变位为 allons：Nous allons！' },
    { tag: '礼貌点单 · vouloir', start: 'Je', goalHint: '我想要一杯咖啡', fullPhrase: 'Je voudrais un café.', verb: 'vouloir (想要)', ans: 'voudrais', opts: [{ v: 'voudrais', s: '条件式最礼貌' }, { v: 'voulons', s: '复数 Nous' }, { v: 'veut', s: '第三人称 Il' }], decoys: ['voulons', 'veut', 'voulez'], tip: '在法国点单万能礼貌句：Je voudrais...！' },
    { tag: '缩合冠词 · à + le', start: 'Je vais', goalHint: '我去咖啡馆', fullPhrase: 'Je vais au café.', verb: 'à + le 缩合', ans: 'au café', opts: [{ v: 'au café', s: 'à + le 必缩合为 au' }, { v: 'à le café', s: '× 禁止拆开写' }, { v: 'à la café', s: 'café 是阳性' }], decoys: ['à le café', 'à la café', 'aux café'], tip: '法语 à + le 永远缩合成 au：Je vais au café！' }
  ],
  'it-IT': [
    { tag: '不规则动词 · andare (去)', start: 'Io', goalHint: '我去市中心', fullPhrase: 'Io vado in centro.', verb: 'andare (去)', ans: 'vado', opts: [{ v: 'vado', s: 'andare 现在时 Io' }, { v: 'vai', s: '第二人称 Tu' }, { v: 'andiamo', s: '复数 Noi' }], decoys: ['vai', 'andiamo', 'vanno'], tip: '意语 andare 第一人称是 Io vado！' },
    { tag: '礼貌点餐 · volere', start: 'Io', goalHint: '我想要一杯浓缩', fullPhrase: 'Vorrei un caffè, per favore.', verb: 'volere (想要)', ans: 'vorrei', opts: [{ v: 'vorrei', s: '礼貌条件式' }, { v: 'voglio', s: '过于生硬' }, { v: 'vuole', s: '第三人称' }], decoys: ['voglio', 'vuole', 'vogliamo'], tip: '在意大利餐厅点单用 Vorrei... 超有礼貌！' }
  ],
  'de-DE': [
    { tag: '动词第二位 · V2 语序', start: 'Heute', goalHint: '今天我学德语', fullPhrase: 'Heute lerne ich Deutsch.', verb: 'lernen (学习)', ans: 'lerne ich', opts: [{ v: 'lerne ich', s: '动词严格居第二位' }, { v: 'ich lerne', s: '时间状语开头须倒装' }, { v: 'lernst ich', s: '人称词尾错' }], decoys: ['ich lerne', 'lernst ich', 'lernen ich'], tip: '德语铁律：时间词 Heute 放句首，动词 lerne 必须紧跟排第 2 位！' },
    { tag: '礼貌点单 · möchten', start: 'Ich', goalHint: '我想要一杯咖啡', fullPhrase: 'Ich möchte einen Kaffee.', verb: 'möchten (想要)', ans: 'möchte', opts: [{ v: 'möchte', s: 'Ich möchte' }, { v: 'möchtest', s: '第二人称 Du' }, { v: 'möchten', s: '复数 Wir' }], decoys: ['möchtest', 'möchten', 'magst'], tip: '德语点单黄金句型：Ich möchte...！' }
  ],
  'ja-JP': [
    { tag: '宾语助词 · を', start: 'コーヒー', goalHint: '请给我咖啡', fullPhrase: 'コーヒーをください。', verb: '助词选择', ans: 'をください', opts: [{ v: 'をください', s: '宾语助词 を + 请给我' }, { v: 'にください', s: 'に 表示时间/方向' }, { v: 'でください', s: 'で 表示地点/工具' }], decoys: ['にください', 'でください', 'がください'], tip: '点单“请给我某物”用 宾语 + をください！' },
    { tag: '地点动作 · で', start: 'カフェ', goalHint: '在咖啡馆学习', fullPhrase: 'カフェで勉強します。', verb: '动作发生地', ans: 'で勉強します', opts: [{ v: 'で勉強します', s: '动作发生地用 で' }, { v: 'を勉強します', s: 'カフェ 不是学习内容' }, { v: 'へ勉強します', s: 'へ 表示移动方向' }], decoys: ['を勉強します', 'へ勉強します', 'の勉強します'], tip: '在某地点进行动作，地点后接助词 で！' },
    { tag: '礼貌过去 · ました', start: '昨日、東京へ', goalHint: '昨天去了东京', fullPhrase: '昨日、東京へ行きました。', verb: '行く (去)', ans: '行きました', opts: [{ v: '行きました', s: '礼貌过去时' }, { v: '行きます', s: '现在/将来时' }, { v: '行きません', s: '现在否定' }], decoys: ['行きます', '行きません', '行って'], tip: '昨日（昨天）搭配过去敬体 -ました → 行きました！' }
  ],
  'ko-KR': [
    { tag: '宾语助词 · 를/을', start: '커피', goalHint: '请给我咖啡', fullPhrase: '커피를 주세요.', verb: '无收音宾语', ans: '를 주세요', opts: [{ v: '를 주세요', s: '피 无收音用 를' }, { v: '을 주세요', s: '有收音才用 을' }, { v: '에서 주세요', s: '地点助词错' }], decoys: ['을 주세요', '에서 주세요', '은 주세요'], tip: '커피 结尾无收音，接宾语助词 를 → 커피를 주세요！' },
    { tag: '过去时 · 았/었어요', start: '어제 집에', goalHint: '昨天去了家', fullPhrase: '어제 집에 갔어요.', verb: '가다 (去)', ans: '갔어요', opts: [{ v: '갔어요', s: '가다 过去敬语' }, { v: '가요', s: '现在时' }, { v: '갈 거예요', s: '将来时' }], decoys: ['가요', '갈 거예요', '가세요'], tip: '어제（昨天）对应过去时 갔어요！' }
  ],
  'th-TH': [
    { tag: '礼貌点单 · ขอ', start: 'ขอกาแฟเย็น', goalHint: '请来一杯冰咖啡', fullPhrase: 'ขอกาแฟเย็นหนึ่งแก้วครับ', verb: '点单量词', ans: 'หนึ่งแก้วครับ', opts: [{ v: 'หนึ่งแก้วครับ', s: '一杯(礼貌)' }, { v: 'ไม่เอาครับ', s: '不要' }, { v: 'ที่ไหนครับ', s: '在哪里' }], decoys: ['ไม่เอาครับ', 'ที่ไหนครับ', 'เท่าไหร่ครับ'], tip: 'หนึ่งแก้ว = 一杯，句尾加 ครับ/ค่ะ 礼貌倍增！' },
    { tag: '礼貌问价 · เท่าไหร่', start: 'อันนี้ราคา', goalHint: '这个多少钱', fullPhrase: 'อันนี้ราคาเท่าไหร่ครับ', verb: '询价表达', ans: 'เท่าไหร่ครับ', opts: [{ v: 'เท่าไหร่ครับ', s: '多少钱' }, { v: 'อร่อยมากครับ', s: '很好吃' }, { v: 'ขอบคุณครับ', s: '谢谢' }], decoys: ['อร่อยมากครับ', 'ขอบคุณครับ', 'สวัสดีครับ'], tip: 'ถามราคา 问价必用 เท่าไหร่（多少钱）！' }
  ],
  'ms-MY': [
    { tag: '礼貌点单 · Nak', start: 'Saya mahu', goalHint: '我要一杯咖啡', fullPhrase: 'Saya mahu satu kopi, terima kasih.', verb: 'mahu (想要)', ans: 'satu kopi', opts: [{ v: 'satu kopi', s: '一杯咖啡' }, { v: 'di mana', s: '在哪里' }, { v: 'berapa', s: '多少钱' }], decoys: ['di mana', 'berapa', 'terima'], tip: '马来语语序和中文超像：Saya mahu satu kopi！' },
    { tag: '问路表达 · Di mana', start: 'Tumpang tanya,', goalHint: '请问地铁站在哪', fullPhrase: 'Tumpang tanya, di mana stesen tren?', verb: '问地点', ans: 'di mana stesen', opts: [{ v: 'di mana stesen', s: '车站在哪里' }, { v: 'berapa harga', s: '多少钱' }, { v: 'selamat pagi', s: '早上好' }], decoys: ['berapa harga', 'selamat pagi', 'saya makan'], tip: 'Tumpang tanya（劳驾问一下）+ di mana（在哪里）超地道！' }
  ]
};

const EXTRA_PIC_QUIZ = {
  'en-US': [
    { targetZh: '面包', ans: 'bread', mnemonic: '发音接近 /bred/，早餐常配咖啡！', opts: [{ w: 'bread', icon: '🍞' }, { w: 'coffee', icon: '☕' }, { w: 'water', icon: '💧' }, { w: 'milk', icon: '🥛' }] },
    { targetZh: '汽车', ans: 'car', mnemonic: '简短干脆 /kɑːr/，打车 rent a car！', opts: [{ w: 'car', icon: '🚗' }, { w: 'bus', icon: '🚌' }, { w: 'key', icon: '🔑' }, { w: 'book', icon: '📘' }] }
  ],
  'es-ES': [
    { targetZh: '面包', ans: 'el pan', mnemonic: '西语面包是阳性 el pan！', opts: [{ w: 'el pan', icon: '🍞' }, { w: 'el café', icon: '☕' }, { w: 'el agua', icon: '💧' }, { w: 'la leche', icon: '🥛' }] },
    { targetZh: '汽车', ans: 'el coche', mnemonic: '西班牙常用 el coche 表示小汽车！', opts: [{ w: 'el coche', icon: '🚗' }, { w: 'el libro', icon: '📘' }, { w: 'la mesa', icon: '🪑' }, { w: 'la casa', icon: '🏠' }] }
  ],
  'fr-FR': [
    { targetZh: '面包', ans: 'le pain', mnemonic: '鼻元音 /pɛ̃/，法国长棍面包！', opts: [{ w: 'le pain', icon: '🍞' }, { w: 'le café', icon: '☕' }, { w: 'l’eau', icon: '💧' }, { w: 'le lait', icon: '🥛' }] },
    { targetZh: '房子', ans: 'la maison', mnemonic: '法语阴性 la maison（家/房子）！', opts: [{ w: 'la maison', icon: '🏠' }, { w: 'le livre', icon: '📘' }, { w: 'la clé', icon: '🔑' }, { w: 'le bus', icon: '🚌' }] }
  ],
  'it-IT': [
    { targetZh: '面包', ans: 'il pane', mnemonic: '意语每个元音都发得清脆饱满：PA-ne！', opts: [{ w: 'il pane', icon: '🍞' }, { w: 'il caffè', icon: '☕' }, { w: 'l’acqua', icon: '💧' }, { w: 'il latte', icon: '🥛' }] }
  ],
  'de-DE': [
    { targetZh: '面包', ans: 'das Brot', mnemonic: '德语名词首字母永远大写：das Brot！', opts: [{ w: 'das Brot', icon: '🍞' }, { w: 'der Kaffee', icon: '☕' }, { w: 'das Wasser', icon: '💧' }, { w: 'die Milch', icon: '🥛' }] }
  ],
  'ja-JP': [
    { targetZh: '面包', ans: 'パン', mnemonic: '源自葡语 pão！日语片假名读 pan！', opts: [{ w: 'パン', icon: '🍞' }, { w: 'コーヒー', icon: '☕' }, { w: '水', icon: '💧' }, { w: '牛乳', icon: '🥛' }] },
    { targetZh: '书本', ans: '本', mnemonic: '读作 ほん (hon)，书店是本屋！', opts: [{ w: '本', icon: '📘' }, { w: '車', icon: '🚗' }, { w: '家', icon: '🏠' }, { w: 'お茶', icon: '🍵' }] }
  ],
  'ko-KR': [
    { targetZh: '面包', ans: '빵', mnemonic: '也源自葡语 pão！韩语读 ppang！', opts: [{ w: '빵', icon: '🍞' }, { w: '커피', icon: '☕' }, { w: '물', icon: '💧' }, { w: '우유', icon: '🥛' }] }
  ],
  'th-TH': [
    { targetZh: '咖啡', ans: 'กาแฟ', mnemonic: '读作 kaa-fae，冰咖啡是 กาแฟเย็น！', opts: [{ w: 'กาแฟ', icon: '☕' }, { w: 'น้ำ', icon: '💧' }, { w: 'นม', icon: '🥛' }, { w: 'ขนมปัง', icon: '🍞' }] }
  ],
  'ms-MY': [
    { targetZh: '面包', ans: 'roti', mnemonic: '马来西亚国民早餐 roti canai！', opts: [{ w: 'roti', icon: '🍞' }, { w: 'kopi', icon: '☕' }, { w: 'air', icon: '💧' }, { w: 'susu', icon: '🥛' }] }
  ]
};

const EXTRA_PRICE = {
  'pt-PT': [{ spoken: 'São quinze euros, por favor.', zh: '一共 15 欧元。', tip: '葡萄牙使用欧元 (euros)，quinze = 15。', ans: '15 €', opts: [{ v: '15 €', s: 'Quinze euros' }, { v: '50 €', s: 'Cinquenta euros' }, { v: '5 €', s: 'Cinco euros' }, { v: '25 €', s: 'Vinte e cinco' }] }],
  'fr-FR': [{ spoken: 'Ça fait vingt euros.', zh: '一共 20 欧元。', tip: 'vingt = 20，t 在词尾不发音！', ans: '20 €', opts: [{ v: '20 €', s: 'Vingt euros' }, { v: '12 €', s: 'Douze euros' }, { v: '30 €', s: 'Trente euros' }, { v: '50 €', s: 'Cinquante euros' }] }],
  'it-IT': [{ spoken: 'Sono venti euro.', zh: '一共 20 欧元。', tip: 'venti = 20，euro 单复数同形！', ans: '20 €', opts: [{ v: '20 €', s: 'Venti euro' }, { v: '12 €', s: 'Dodici euro' }, { v: '50 €', s: 'Cinquanta euro' }, { v: '15 €', s: 'Quindici euro' }] }],
  'de-DE': [{ spoken: 'Das macht zwanzig Euro.', zh: '一共 20 欧元。', tip: 'zwanzig = 20，结账常听 Das macht...！', ans: '20 €', opts: [{ v: '20 €', s: 'Zwanzig Euro' }, { v: '12 €', s: 'Zwölf Euro' }, { v: '30 €', s: 'Dreißig Euro' }, { v: '50 €', s: 'Fünfzig Euro' }] }],
  'ko-KR': [{ spoken: '오천 원입니다.', zh: '5,000 韩元。', tip: '오 = 5，천 = 千，오천 원 = 5,000 韩元。', ans: '₩5,000', opts: [{ v: '₩5,000', s: '오천 원' }, { v: '₩500', s: '오백 원' }, { v: '₩1,000', s: '천 원' }, { v: '₩15,000', s: '만 오천 원' }] }],
  'ms-MY': [{ spoken: 'Semuanya dua puluh ringgit.', zh: '一共 20 令吉。', tip: 'dua puluh = 20，ringgit = 马来西亚令吉 (RM)。', ans: 'RM 20', opts: [{ v: 'RM 20', s: 'Dua puluh ringgit' }, { v: 'RM 12', s: 'Dua belas ringgit' }, { v: 'RM 50', s: 'Lima puluh ringgit' }, { v: 'RM 25', s: 'Dua puluh lima' }] }]
};

const EXTRA_BASKETS = {
  'en-US': {
    tip: '元音发音开头用 an（如 an apple / an hour），辅音发音开头用 a！',
    bins: [{ id: 'm', label: '辅音开头 (a)', badge: 'a', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '元音开头 (an)', badge: 'an', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'coffee', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'apple', zh: '苹果', icon: '🍎', bin: 'f' },
      { w: 'car', zh: '汽车', icon: '🚗', bin: 'm' }, { w: 'umbrella', zh: '雨伞', icon: '☂️', bin: 'f' },
      { w: 'book', zh: '书', icon: '📘', bin: 'm' }, { w: 'orange', zh: '橙子', icon: '🍊', bin: 'f' }
    ]
  },
  'ja-JP': {
    tip: '区分日语饮品词与出行/日常名词，边投放边听发音！',
    bins: [{ id: 'm', label: '饮品美食', badge: '食', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '出行日用', badge: '行', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'コーヒー', zh: '咖啡', icon: '☕', bin: 'm' }, { w: '駅', zh: '车站', icon: '🚌', bin: 'f' },
      { w: 'パン', zh: '面包', icon: '🍞', bin: 'm' }, { w: '本', zh: '书', icon: '📘', bin: 'f' },
      { w: '水', zh: '水', icon: '💧', bin: 'm' }, { w: '車', zh: '汽车', icon: '🚗', bin: 'f' }
    ]
  },
  'ko-KR': {
    tip: '区分韩语结尾“有收音(받침→을/은)”与“无收音(→를/는)”！',
    bins: [{ id: 'm', label: '无收音 (를/는)', badge: '를', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '有收音 (을/은)', badge: '을', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: '커피', zh: '咖啡', icon: '☕', bin: 'm' }, { w: '물', zh: '水', icon: '💧', bin: 'f' },
      { w: '우유', zh: '牛奶', icon: '🥛', bin: 'm' }, { w: '빵', zh: '面包', icon: '🍞', bin: 'f' },
      { w: '차', zh: '茶/车', icon: '🍵', bin: 'm' }, { w: '책', zh: '书', icon: '📘', bin: 'f' }
    ]
  },
  'th-TH': {
    tip: '快速将泰语高频词归入「饮品」与「日常出行」两个篮子！',
    bins: [{ id: 'm', label: '饮品美食', badge: '食', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '生活出行', badge: '行', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'กาแฟ', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'บ้าน', zh: '房子', icon: '🏠', bin: 'f' },
      { w: 'น้ำ', zh: '水', icon: '💧', bin: 'm' }, { w: 'รถ', zh: '汽车', icon: '🚗', bin: 'f' },
      { w: 'นม', zh: '牛奶', icon: '🥛', bin: 'm' }, { w: 'ขนมปัง', zh: '面包', icon: '🍞', bin: 'm' }
    ]
  },
  'ms-MY': {
    tip: '将马来语高频生活词分入「饮食」与「日常物品」篮子！',
    bins: [{ id: 'm', label: '饮食饮品', badge: '食', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '出行物品', badge: '物', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'kopi', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'kereta', zh: '汽车', icon: '🚗', bin: 'f' },
      { w: 'air', zh: '水', icon: '💧', bin: 'm' }, { w: 'buku', zh: '书', icon: '📘', bin: 'f' },
      { w: 'roti', zh: '面包', icon: '🍞', bin: 'm' }, { w: 'rumah', zh: '房子', icon: '🏠', bin: 'f' }
    ]
  }
};

const EXTRA_HEX = {
  'en-US': [{ title: '不规则动词 be / go 蜂巢配对', tip: '配对主语与正确动词形式：I am, He is, They are, Past went！', pairs: [['I', 'am'], ['He / She', 'is'], ['We / They', 'are'], ['Yesterday go', 'went'], ['Yesterday eat', 'ate']] }],
  'es-ES': [{ title: '不规则动词 ir（去）西语蜂巢', tip: 'Yo voy, Tú vas, Él va, Nosotros vamos, Ellos van！', pairs: [['Yo', 'voy'], ['Tú', 'vas'], ['Él / Ella', 'va'], ['Nosotros', 'vamos'], ['Ellos', 'van']] }],
  'fr-FR': [{ title: '不规则动词 aller（去）法语蜂巢', tip: 'Je vais, Tu vas, Il va, Nous allons, Ils vont！', pairs: [['Je', 'vais'], ['Tu', 'vas'], ['Il / Elle', 'va'], ['Nous', 'allons'], ['Ils / Elles', 'vont']] }],
  'it-IT': [{ title: '不规则动词 andare（去）意语蜂巢', tip: 'Io vado, Tu vai, Lui va, Noi andiamo, Loro vanno！', pairs: [['Io', 'vado'], ['Tu', 'vai'], ['Lui / Lei', 'va'], ['Noi', 'andiamo'], ['Loro', 'vanno']] }],
  'de-DE': [{ title: '核心动词 sein（是）德语蜂巢', tip: 'Ich bin, Du bist, Er ist, Wir sind, Sie sind！', pairs: [['Ich', 'bin'], ['Du', 'bist'], ['Er / Sie', 'ist'], ['Wir', 'sind'], ['Ihr', 'seid']] }],
  'ja-JP': [{ title: '日语动词 辞书形 ↔ ます形 蜂巢', tip: '配对基本形与礼貌ます形！', pairs: [['行く', '行きます'], ['食べる', '食べます'], ['飲む', '飲みます'], ['見る', '見ます'], ['買う', '買います']] }],
  'ko-KR': [{ title: '韩语动词 原形 ↔ 해요体 蜂巢', tip: '配对动词原形与日常敬语 해요 体！', pairs: [['가다', '가요'], ['먹다', '먹어요'], ['마시다', '마셔요'], ['보다', '봐요'], ['사다', '사요']] }],
  'th-TH': [{ title: '泰语高频动词 ↔ 中文义 蜂巢', tip: '点击泰语词汇配对词义，边点边听地道发音！', pairs: [['ไป', '去'], ['กิน', '吃'], ['ดื่ม', '喝'], ['ซื้อ', '买'], ['ขอบคุณ', '谢谢']] }],
  'ms-MY': [{ title: '马来语高频动词 ↔ 中文义 蜂巢', tip: '马来语无变位，记住动词词根即可秒造句！', pairs: [['pergi', '去'], ['makan', '吃'], ['minum', '喝'], ['beli', '买'], ['terima kasih', '谢谢']] }]
};

const EXTRA_PARTICLES = {
  'en-US': { title: '点击正确的英语介词泡泡', sent: 'I am looking [ ? ] my keys.', zh: '我正在寻找我的钥匙。', ans: 'for', tip: 'look for = 寻找！', bubbles: [{ w: 'for', zh: '寻找', c: '#1CB0F6' }, { w: 'at', zh: '看', c: '#FF9600' }, { w: 'in', zh: '在…里', c: '#58CC02' }, { w: 'on', zh: '在…上', c: '#14B8A6' }, { w: 'by', zh: '通过', c: '#64748B' }] },
  'es-ES': { title: '点击正确的西语间接宾语泡泡', sent: 'Yo [ ? ] doy un libro.', zh: '我（给 他/她）一本书。', ans: 'le', tip: '西语第三人称间接宾语用 le！', bubbles: [{ w: 'le', zh: '给他/她', c: '#1CB0F6' }, { w: 'me', zh: '给我', c: '#FF9600' }, { w: 'te', zh: '给你', c: '#58CC02' }, { w: 'nos', zh: '给我们', c: '#14B8A6' }, { w: 'lo', zh: '直接宾语', c: '#64748B' }] },
  'fr-FR': { title: '点击正确的法语介词泡泡', sent: 'Je vais [ ? ] Paris demain.', zh: '我明天去巴黎。', ans: 'à', tip: '城市名前一律用介词 à（à Paris）！', bubbles: [{ w: 'à', zh: '去城市', c: '#1CB0F6' }, { w: 'en', zh: '去阴性国', c: '#FF9600' }, { w: 'de', zh: '从/的', c: '#58CC02' }, { w: 'pour', zh: '为了', c: '#14B8A6' }, { w: 'avec', zh: '和', c: '#64748B' }] },
  'it-IT': { title: '点击正确的意语介词泡泡', sent: 'Vado [ ? ] Roma domani.', zh: '我明天去罗马。', ans: 'a', tip: '意语城市前用介词 a（a Roma）！', bubbles: [{ w: 'a', zh: '去城市', c: '#1CB0F6' }, { w: 'in', zh: '去国家', c: '#FF9600' }, { w: 'di', zh: '的', c: '#58CC02' }, { w: 'con', zh: '和', c: '#14B8A6' }, { w: 'per', zh: '为了', c: '#64748B' }] },
  'de-DE': { title: '点击正确的德语介词泡泡', sent: 'Ich fahre [ ? ] Berlin.', zh: '我乘车去柏林。', ans: 'nach', tip: '德语去城市或无冠词国家用 nach！', bubbles: [{ w: 'nach', zh: '去城市', c: '#1CB0F6' }, { w: 'in', zh: '进入', c: '#FF9600' }, { w: 'mit', zh: '乘坐/和', c: '#58CC02' }, { w: 'aus', zh: '来自', c: '#14B8A6' }, { w: 'von', zh: '从', c: '#64748B' }] },
  'th-TH': { title: '点击正确的泰语礼貌尾词泡泡', sent: 'ขอบคุณมาก [ ? ] (女生说)', zh: '非常感谢！（女生礼貌尾词）', ans: 'ค่ะ', tip: '女生陈述/道谢句尾用 ค่ะ (khâ)，男生用 ครับ！', bubbles: [{ w: 'ค่ะ', zh: '女生陈述', c: '#1CB0F6' }, { w: 'ครับ', zh: '男生礼貌', c: '#FF9600' }, { w: 'ไหม', zh: '疑问吗', c: '#58CC02' }, { w: 'ไม่', zh: '否定不', c: '#14B8A6' }] },
  'ms-MY': { title: '点击正确的马来语介词泡泡', sent: 'Saya tinggal [ ? ] Kuala Lumpur.', zh: '我住在吉隆坡。', ans: 'di', tip: '表示“在某地”用介词 di！', bubbles: [{ w: 'di', zh: '在(地点)', c: '#1CB0F6' }, { w: 'ke', zh: '去(方向)', c: '#FF9600' }, { w: 'dari', zh: '来自', c: '#58CC02' }, { w: 'dengan', zh: '和', c: '#14B8A6' }] }
};

export function getMazePuzzlesForLang(lang) {
  return EXTRA_MAZE[lang] || MAZE_PUZZLES;
}

export function getPicQuizForLang(lang) {
  return EXTRA_PIC_QUIZ[lang] || PIC_QUIZ_ITEMS;
}

export function getPriceDrillsForLang(lang) {
  return PRICE_DRILLS[lang] || EXTRA_PRICE[lang] || PRICE_DRILLS['pt-BR'];
}

export function getCategoryBubblesForLang(lang) {
  if (lang === 'pt-PT') {
    return [{ cat: '饮品', sub: 'Bebidas (PT)', targets: ['água', 'café', 'sumo', 'leite', 'chá'], decoys: ['pão', 'mesa', 'livro'], icons: { água: '💧', café: '☕', sumo: '🧃', leite: '🥛', chá: '🍵', pão: '🍞', mesa: '🪑', livro: '📘' } }];
  }
  return CATEGORY_BUBBLES[lang] || CATEGORY_BUBBLES['pt-BR'];
}

export function getParticleBubbleForLang(lang) {
  return PARTICLE_BUBBLES[lang] || EXTRA_PARTICLES[lang] || PARTICLE_BUBBLES['pt-BR'];
}

export function getGenderBasketForLang(lang) {
  if (lang === 'pt-PT') return GENDER_BASKETS['pt-BR'];
  return GENDER_BASKETS[lang] || EXTRA_BASKETS[lang] || GENDER_BASKETS['pt-BR'];
}

export function getHexVerbsForLang(lang) {
  return EXTRA_HEX[lang] || HEX_VERBS;
}

export function getVerbMatrixForLang(lang) {
  if (EXTRA_HEX[lang]?.[0]) {
    const h = EXTRA_HEX[lang][0];
    return { title: h.title, tip: h.tip, pairs: h.pairs.slice(0, 4) };
  }
  return VERB_MATRIX_3X3;
}

export function getBossQuestionsForLang(lang, course) {
  if (lang === 'pt-BR') return BOSS_QUESTIONS;
  const sents = (course?.sentences || []).filter(s => s.pt_br && s.zh).slice(0, 20);
  if (sents.length < 4) return BOSS_QUESTIONS;
  return sents.slice(0, 5).map((s, idx) => {
    const distractors = sents.filter(x => x.id !== s.id).slice(idx, idx + 3);
    const opts = [
      { v: s.pt_br, s: '最地道表达 ✓' },
      ...distractors.map(d => ({ v: d.pt_br, s: d.zh.slice(0, 12) }))
    ].sort(() => Math.random() - 0.5);
    return {
      zh: s.zh,
      prompt: `用${course.shortLabel}快速说出这句：`,
      ans: s.pt_br,
      opts
    };
  });
}

export function getTimelineForLang(lang) {
  if (lang === 'pt-BR' || lang === 'pt-PT') return TIMELINE_ITEMS;
  if (lang === 'en-US') {
    return [
      { pt: 'I bought a book yesterday.', zh: '昨天我买了一本书。', ans: 'past', hint: 'yesterday（昨天）+ bought 表示过去！' },
      { pt: 'Today I study English.', zh: '今天我在学英语。', ans: 'present', hint: 'today（今天）+ study 表示现在！' },
      { pt: 'Tomorrow we will travel.', zh: '明天我们要去旅行。', ans: 'future', hint: 'tomorrow + will 表示将来！' }
    ];
  }
  if (lang === 'ja-JP') {
    return [
      { pt: '昨日、本を買いました。', zh: '昨天我买了一本书。', ans: 'past', hint: '昨日 + ました 表示过去完成！' },
      { pt: '毎日コーヒーを飲みます。', zh: '我每天都喝咖啡。', ans: 'present', hint: '毎日 + ます 表示现在习惯！' },
      { pt: '明日、東京へ行きます。', zh: '明天我要去东京。', ans: 'future', hint: '明日（明天）表示将来计划！' }
    ];
  }
  if (lang === 'es-ES') {
    return [
      { pt: 'Ayer compré un libro.', zh: '昨天我买了一本书。', ans: 'past', hint: 'ayer（昨天）+ compré 为过去完成时！' },
      { pt: 'Hoy estudio español.', zh: '今天我学西班牙语。', ans: 'present', hint: 'hoy（今天）+ estudio 为现在时！' },
      { pt: 'Mañana vamos a viajar.', zh: '明天我们要去旅行。', ans: 'future', hint: 'mañana（明天）表示将来！' }
    ];
  }
  if (lang === 'fr-FR') {
    return [
      { pt: 'Hier, j’ai acheté un livre.', zh: '昨天我买了一本书。', ans: 'past', hint: 'hier + passé composé 表示过去！' },
      { pt: 'Aujourd’hui, j’étudie le français.', zh: '今天我学法语。', ans: 'present', hint: 'aujourd’hui 表示现在！' },
      { pt: 'Demain, nous allons voyager.', zh: '明天我们要去旅行。', ans: 'future', hint: 'demain + aller 表示将来！' }
    ];
  }
  if (lang === 'ko-KR') {
    return [
      { pt: '어제 책을 샀어요.', zh: '昨天买了书。', ans: 'past', hint: '어제 + 았/었어요 表示过去！' },
      { pt: '오늘 한국어를 공부해요.', zh: '今天在学韩语。', ans: 'present', hint: '오늘 表示现在！' },
      { pt: '내일 여행할 거예요.', zh: '明天要去旅行。', ans: 'future', hint: '내일 + ㄹ 거예요 表示将来！' }
    ];
  }
  return TIMELINE_ITEMS;
}

export {
  CONTRACTION_PUZZLES, BALANCE_SCALES, SPOT_ERROR_ITEMS,
  FALSE_FRIENDS, CONJ_LAB_QUIZ, GRAMMAR_FLIP_CARDS
};
