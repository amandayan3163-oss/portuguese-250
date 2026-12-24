/**
 * Arara V8.0 语法实验室 & 街机互动数据中心（覆盖 91 页参考设计精华）
 * 严格遵循语种纯洁性：pt-BR 旗舰口语题不含 lho/mo/to 或 fez-me 等欧葡书面形式；
 * 欧葡特征形式均显式归入 pt-PT 专属集合。
 */

export const TEN_STAGE_THEMES = [
  { stage: 1, name: '日常对话与破冰', cta: '开始测验', icon: '🛍️', xp: 15, bg: '#EDF8EE', bd: '#CBE8CD', ink: '#256430', accent: '#78CE6C', deep: '#59AF4E' },
  { stage: 2, name: '美食文化与点餐', cta: '开始点单', icon: '🍽️', xp: 18, bg: '#FFF4E6', bd: '#F7DEC1', ink: '#8C4F16', accent: '#F5B567', deep: '#D89646' },
  { stage: 3, name: '城市出行与交通', cta: '去乘车', icon: '🚇', xp: 20, bg: '#EBF6FD', bd: '#C6E4F7', ink: '#1B5E86', accent: '#6AC3F0', deep: '#49A3D4' },
  { stage: 4, name: '酒店入住与度假', cta: '去冲浪', icon: '🏖️', xp: 22, bg: '#EAF8F5', bd: '#C0E7DF', ink: '#1B665A', accent: '#72D1BE', deep: '#4DB19D' },
  { stage: 5, name: '商场购物与集市', cta: '去购物', icon: '🛒', xp: 25, bg: '#F4EFFD', bd: '#DDD0F6', ink: '#5C3A92', accent: '#C2A5F2', deep: '#9F80D6' },
  { stage: 6, name: '社交娱乐与音乐', cta: '去跳舞', icon: '🎸', xp: 28, bg: '#F8EFFD', bd: '#E5CEF8', ink: '#6A2E91', accent: '#CE93F5', deep: '#AE71D6' },
  { stage: 7, name: '工作职场与商务', cta: '入职场', icon: '💼', xp: 30, bg: '#EBF2FC', bd: '#C4D7F5', ink: '#1E4687', accent: '#7DA4E6', deep: '#5B84CA' },
  { stage: 8, name: '医疗健康与急救', cta: '看医生', icon: '🏥', xp: 32, bg: '#E8F8F3', bd: '#BCE6D8', ink: '#14624E', accent: '#62C7A8', deep: '#40A889' },
  { stage: 9, name: '租房定居与银行', cta: '看房子', icon: '🔑', xp: 35, bg: '#EFF8E8', bd: '#CCE6B8', ink: '#32631F', accent: '#88C964', deep: '#68A946' },
  { stage: 10, name: '文化深度与毕业', cta: '毕业测试', icon: '🎓', xp: 40, bg: '#FFF7E3', bd: '#F5DFAA', ink: '#7A5408', accent: '#F2C14E', deep: '#D5A22E' }
];

export const SCENE_STRIPE_COLORS = {
  greet: '#78CE6C', intro: '#78CE6C', cafe: '#C2A5F2', dining: '#F5B567',
  delivery: '#F5B567', market: '#78CE6C', shop: '#C2A5F2', time: '#6AC3F0',
  weather: '#6AC3F0', dir: '#6AC3F0', transit: '#6AC3F0', airport: '#6AC3F0',
  hotel: '#72D1BE', home: '#88C964', repair: '#F5B567', bank: '#88C964',
  health: '#62C7A8', appt: '#7DA4E6', family: '#F0A4C8', phone: '#7DA4E6',
  work: '#7DA4E6', emo: '#F0A4C8', social: '#C2A5F2', hobby: '#C2A5F2',
  gym: '#72D1BE', pet: '#F5B567', beauty: '#F0A4C8', laundry: '#6AC3F0',
  moving: '#88C964', car: '#6AC3F0', beach: '#72D1BE', cook: '#F5B567',
  tech: '#7DA4E6', school: '#F2C14E', kids: '#F0A4C8', emerg: '#F29A9A',
  comp: '#F29A9A', party: '#F0A4C8', photo: '#C2A5F2', culture: '#F2C14E'
};

export const PRON_GUIDES = {
  'pt-BR': [
    { badge: '~ão / ~ã', color: '#FF9600', title: '鼻元音核心技巧', desc: '气流大部分走鼻腔，嘴唇微收，类似中文“昂”后半段自然共振。', words: [{ w: 'pão', ipa: '[pẽw]', zh: '面包' }, { w: 'não', ipa: '[nẽw]', zh: '不' }, { w: 'manhã', ipa: '[mɐˈɲẽ]', zh: '早晨' }] },
    { badge: 'd / t + i', color: '#1CB0F6', title: 'd/t 在 i（或弱读 e）前腭化', desc: '巴西大部分地区读成类似英语 “j / ch” 的软音，非常温柔地道！', words: [{ w: 'pode', ipa: '[ˈpɔdʒi]', zh: '可以' }, { w: 'bom dia', ipa: '[bõ ˈdʒiɐ]', zh: '早上好' }, { w: 'noite', ipa: '[ˈnojtʃi]', zh: '晚上' }] },
    { badge: '词尾弱化', color: '#A568CC', title: '词尾无重音 o→/u/, e→/i/', desc: '重音通常在倒数第二音节，词尾轻滑过不要死读饱满元音。', words: [{ w: 'como', ipa: '[ˈkõmu]', zh: '如何' }, { w: 'custa', ipa: '[ˈkuʃtɐ]', zh: '花费' }, { w: 'leite', ipa: '[ˈlejtʃi]', zh: '牛奶' }] },
    { badge: '词尾 l → w', color: '#58CC02', title: '巴西口语词尾 l 元音化', desc: '在音节末尾的 l 读成轻巧的 /w/（“乌”），舌尖不用顶上颚。', words: [{ w: 'Brasil', ipa: '[bɾaˈziw]', zh: '巴西' }, { w: 'legal', ipa: '[leˈgaw]', zh: '真棒' }, { w: 'hotel', ipa: '[oˈtɛw]', zh: '酒店' }] }
  ],
  'pt-PT': [
    { badge: '元音吞弱', color: '#D64F3E', title: '里斯本闭音与弱化节奏', desc: '欧葡大量弱化非重读元音，语速紧凑，听起来像轻快辅音串。', words: [{ w: 'obrigado', ipa: '[ɔβɾiˈɣaðu]', zh: '谢谢' }, { w: 'pequeno', ipa: '[pɨˈkenu]', zh: '小' }, { w: 'telefone', ipa: '[tɨlɨˈfɔnɨ]', zh: '电话' }] },
    { badge: 's → /ʃ/', color: '#1CB0F6', title: '词尾与辅音前 s 读 “sh”', desc: '欧葡里几乎所有音节尾 s/z 都读成类似中文“西/狮”的卷舌擦音。', words: [{ w: 'Lisboa', ipa: '[liʒˈβoɐ]', zh: '里斯本' }, { w: 'como estás', ipa: '[ˈkomu ʃˈtaʃ]', zh: '你好吗' }, { w: 'autocarro', ipa: '[awtɔˈkaʁu]', zh: '公交车' }] }
  ],
  'en-US': [
    { badge: '连读 Flap T', color: '#1CB0F6', title: '美音闪音 T 规律', desc: '两元音间的 t 轻弹成柔和的“d/r”，更自然流利。', words: [{ w: 'water', ipa: '/ˈwɔːɾər/', zh: '水' }, { w: 'better', ipa: '/ˈbeɾər/', zh: '更好' }, { w: 'check it out', ipa: '/tʃek ɪɾ aʊt/', zh: '看看' }] },
    { badge: '弱读 Schwa', color: '#FF9600', title: '功能词弱读 /ə/', desc: 'to/for/a/of 在快语中轻读，重音放在实词上。', words: [{ w: 'cup of coffee', ipa: '/kʌp əv ˈkɔfi/', zh: '一杯咖啡' }, { w: 'want to', ipa: '/ˈwɑnə/', zh: '想要' }] }
  ],
  'es-ES': [
    { badge: 'rr / j', color: '#FF9600', title: '弹舌音与小舌擦音', desc: '词首或双写 rr 震动舌尖；j/g(+e,i) 读清爽的“赫”音。', words: [{ w: 'gracias', ipa: '[ˈɡɾaθjas]', zh: '谢谢' }, { w: 'perro', ipa: '[ˈpero]', zh: '小狗' }, { w: 'jugo', ipa: '[ˈxuɣo]', zh: '果汁' }] }
  ],
  'fr-FR': [
    { badge: '鼻化 + 联诵', color: '#5C6BC0', title: '法语三大鼻音与词尾默音', desc: '多数辅音结尾不发音，但遇到元音开头的下个词会滑顺联诵。', words: [{ w: 'bonjour', ipa: '[bɔ̃ʒuʁ]', zh: '你好' }, { w: 'merci', ipa: '[mɛʁsi]', zh: '谢谢' }, { w: 'croissant', ipa: '[kʁwasɑ̃]', zh: '牛角包' }] }
  ],
  'it-IT': [
    { badge: '双辅音长停', color: '#1D8348', title: '双写辅音必须停顿半拍', desc: '意语元音清脆饱满，双辅音（ll/tt/cc）决定了词义。', words: [{ w: 'caffè', ipa: '[kafˈfɛ]', zh: '咖啡' }, { w: 'grazie', ipa: '[ˈɡrattsje]', zh: '谢谢' }] }
  ],
  'de-DE': [
    { badge: 'ch / sp / st', color: '#C68A00', title: '德语词首与重音规律', desc: '名词首字母永远大写；词首 sp/st 读作“施”。', words: [{ w: 'Danke', ipa: '[ˈdaŋkə]', zh: '谢谢' }, { w: 'Straße', ipa: '[ˈʃtʁaːsə]', zh: '街道' }] }
  ],
  'ja-JP': [
    { badge: '长音 / 促音', color: '#D65A76', title: '假名等拍节奏感', desc: '长音拉满 2 拍，っ 停顿 1 拍再爆破，是听起来像日本人的秘诀。', words: [{ w: 'コーヒー', ipa: 'kō-hī', zh: '咖啡' }, { w: 'ありがとう', ipa: 'a-ri-ga-tō', zh: '谢谢' }, { w: 'ちょっと', ipa: 'chot-to', zh: '稍微' }] }
  ],
  'ko-KR': [
    { badge: '收音连音', color: '#3F5FA8', title: '韩语 받침 连读规律', desc: '前字有收音遇到后字 ㅇ 开头，直接滑到后字当声母读。', words: [{ w: '감사합니다', ipa: 'kam-sa-ham-ni-da', zh: '谢谢' }, { w: '먹어요', ipa: 'meo-geo-yo', zh: '吃' }] }
  ],
  'th-TH': [
    { badge: '礼貌尾词', color: '#6E4FA3', title: '5 个声调 + ค่ะ/ครับ', desc: '男声句尾加 ครับ (khráp)，女声加 ค่ะ (khâ)，立刻倍感礼貌。', words: [{ w: 'สวัสดีครับ', ipa: 'sà-wàt-dii khráp', zh: '你好(男)' }, { w: 'ขอบคุณค่ะ', ipa: 'khòop-khun khâ', zh: '谢谢(女)' }] }
  ],
  'ms-MY': [
    { badge: '自然平缓', color: '#1B7B69', title: '几乎所见即所得的拼读', desc: '马来语无声调、无变位，按音节轻快平读即可清晰沟通。', words: [{ w: 'terima kasih', ipa: 'te-ri-ma ka-sih', zh: '谢谢' }, { w: 'kopi', ipa: 'ko-pi', zh: '咖啡' }] }
  ]
};

export const GENDER_BASKETS = {
  'pt-BR': {
    tip: '通常以 -o 结尾多为阳性 (o)，以 -a 结尾多为阴性 (a)，注意少量例外（o café / a água）！',
    bins: [{ id: 'm', label: '阳性 (Masculino)', badge: 'o', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '阴性 (Feminino)', badge: 'a', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'carro', zh: '汽车', icon: '🚗', bin: 'm' }, { w: 'livro', zh: '书', icon: '📘', bin: 'm' },
      { w: 'café', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'banco', zh: '银行', icon: '🏦', bin: 'm' },
      { w: 'casa', zh: '房子', icon: '🏠', bin: 'f' }, { w: 'água', zh: '水', icon: '💧', bin: 'f' },
      { w: 'conta', zh: '账单', icon: '🧾', bin: 'f' }, { w: 'praia', zh: '海滩', icon: '🏖️', bin: 'f' },
      { w: 'chave', zh: '钥匙', icon: '🔑', bin: 'f' }, { w: 'amigo', zh: '男性朋友', icon: '🧑', bin: 'm' }
    ]
  },
  'es-ES': {
    tip: '西语通常 -o 用 el（阳性），-a 用 la（阴性）。',
    bins: [{ id: 'm', label: '阳性 (el)', badge: 'el', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '阴性 (la)', badge: 'la', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'libro', zh: '书', icon: '📘', bin: 'm' }, { w: 'café', zh: '咖啡', icon: '☕', bin: 'm' },
      { w: 'casa', zh: '房子', icon: '🏠', bin: 'f' }, { w: 'mesa', zh: '桌子', icon: '🪑', bin: 'f' },
      { w: 'coche', zh: '汽车', icon: '🚗', bin: 'm' }, { w: 'playa', zh: '海滩', icon: '🏖️', bin: 'f' }
    ]
  },
  'fr-FR': {
    tip: '法语名词记住连同冠词一起背：le（阳性）与 la（阴性）。',
    bins: [{ id: 'm', label: '阳性 (le)', badge: 'le', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '阴性 (la)', badge: 'la', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'café', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'livre', zh: '书', icon: '📘', bin: 'm' },
      { w: 'maison', zh: '房子', icon: '🏠', bin: 'f' }, { w: 'gare', zh: '火车站', icon: '🚉', bin: 'f' },
      { w: 'métro', zh: '地铁', icon: '🚇', bin: 'm' }, { w: 'plage', zh: '海滩', icon: '🏖️', bin: 'f' }
    ]
  },
  'it-IT': {
    tip: '意语通常 -o 配 il（阳性），-a 配 la（阴性）。',
    bins: [{ id: 'm', label: '阳性 (il)', badge: 'il', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '阴性 (la)', badge: 'la', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'caffè', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'libro', zh: '书', icon: '📘', bin: 'm' },
      { w: 'casa', zh: '房子', icon: '🏠', bin: 'f' }, { w: 'strada', zh: '街道', icon: '🛣️', bin: 'f' },
      { w: 'treno', zh: '火车', icon: '🚆', bin: 'm' }, { w: 'stazione', zh: '车站', icon: '🚉', bin: 'f' }
    ]
  },
  'de-DE': {
    tip: '德语先区分常用阳性 der 与阴性 die，养成“带冠词记忆”习惯。',
    bins: [{ id: 'm', label: '阳性 (der)', badge: 'der', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '阴性 (die)', badge: 'die', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'Kaffee', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'Bahnhof', zh: '火车站', icon: '🚉', bin: 'm' },
      { w: 'Straße', zh: '街道', icon: '🛣️', bin: 'f' }, { w: 'Karte', zh: '卡/票', icon: '🎫', bin: 'f' },
      { w: 'Tisch', zh: '桌子', icon: '🪑', bin: 'm' }, { w: 'Milch', zh: '牛奶', icon: '🥛', bin: 'f' }
    ]
  }
};

export const CATEGORY_BUBBLES = {
  'pt-BR': [
    { cat: '饮品', sub: 'Bebidas', targets: ['água', 'café', 'suco', 'leite', 'chá'], decoys: ['pão', 'mesa', 'livro'], icons: { água: '💧', café: '☕', suco: '🧃', leite: '🥛', chá: '🍵', pão: '🍞', mesa: '🪑', livro: '📘' } },
    { cat: '交通', sub: 'Transporte', targets: ['ônibus', 'metrô', 'carro', 'táxi', 'avião'], decoys: ['casa', 'pizza', 'sol'], icons: { ônibus: '🚌', metrô: '🚇', carro: '🚗', táxi: '🚕', avião: '✈️', casa: '🏠', pizza: '🍕', sol: '☀️' } }
  ],
  'ja-JP': [
    { cat: '饮品', sub: '飲み物', targets: ['水', 'コーヒー', 'お茶', '牛乳', 'ジュース'], decoys: ['パン', '駅', '本'], icons: { 水: '💧', コーヒー: '☕', お茶: '🍵', 牛乳: '🥛', ジュース: '🧃', パン: '🍞', 駅: '🚉', 本: '📘' } }
  ],
  'th-TH': [
    { cat: '饮品', sub: 'เครื่องดื่ม', targets: ['น้ำ', 'กาแฟ', 'ชา', 'นม', 'น้ำส้ม'], decoys: ['ขนมปัง', 'บ้าน', 'รถ'], icons: { น้ำ: '💧', กาแฟ: '☕', ชา: '🍵', นม: '🥛', น้ำส้ม: '🧃', ขนมปัง: '🍞', บ้าน: '🏠', รถ: '🚗' } }
  ],
  'ko-KR': [
    { cat: '饮品', sub: '음료', targets: ['물', '커피', '차', '우유', '주스'], decoys: ['빵', '집', '책'], icons: { 물: '💧', 커피: '☕', 차: '🍵', 우유: '🥛', 주스: '🧃', 빵: '🍞', 집: '🏠', 책: '📘' } }
  ],
  'en-US': [
    { cat: '饮品', sub: 'Drinks', targets: ['water', 'coffee', 'tea', 'milk', 'juice'], decoys: ['bread', 'train', 'key'], icons: { water: '💧', coffee: '☕', tea: '🍵', milk: '🥛', juice: '🧃', bread: '🍞', train: '🚆', key: '🔑' } }
  ],
  'es-ES': [
    { cat: '饮品', sub: 'Bebidas', targets: ['agua', 'café', 'té', 'leche', 'zumo'], decoys: ['pan', 'mesa', 'libro'], icons: { agua: '💧', café: '☕', té: '🍵', leche: '🥛', zumo: '🧃', pan: '🍞', mesa: '🪑', libro: '📘' } }
  ],
  'fr-FR': [
    { cat: '饮品', sub: 'Boissons', targets: ['eau', 'café', 'thé', 'lait', 'jus'], decoys: ['pain', 'clé', 'livre'], icons: { eau: '💧', café: '☕', thé: '🍵', lait: '🥛', jus: '🧃', pain: '🍞', clé: '🔑', livre: '📘' } }
  ],
  'it-IT': [
    { cat: '饮品', sub: 'Bevande', targets: ['acqua', 'caffè', 'tè', 'latte', 'succo'], decoys: ['pane', 'libro', 'treno'], icons: { acqua: '💧', caffè: '☕', tè: '🍵', latte: '🥛', succo: '🧃', pane: '🍞', libro: '📘', treno: '🚆' } }
  ],
  'de-DE': [
    { cat: '饮品', sub: 'Getränke', targets: ['Wasser', 'Kaffee', 'Tee', 'Milch', 'Saft'], decoys: ['Brot', 'Buch', 'Auto'], icons: { Wasser: '💧', Kaffee: '☕', Tee: '🍵', Milch: '🥛', Saft: '🧃', Brot: '🍞', Buch: '📘', Auto: '🚗' } }
  ],
  'ms-MY': [
    { cat: '饮品', sub: 'Minuman', targets: ['air', 'kopi', 'teh', 'susu', 'jus'], decoys: ['roti', 'buku', 'kereta'], icons: { air: '💧', kopi: '☕', teh: '🍵', susu: '🥛', jus: '🧃', roti: '🍞', buku: '📘', kereta: '🚗' } }
  ]
};

export const PARTICLE_BUBBLES = {
  'pt-BR': { title: '点击正确的间接宾语代词泡泡', sent: 'Eu [ ? ] dou um livro.', zh: '我（给 他/她）送一本书。', ans: 'lhe', tip: '给第三人称单数（他/她），间接宾语代词用 lhe！', bubbles: [{ w: 'lhe', zh: '给他/她', c: '#1CB0F6' }, { w: 'nos', zh: '给我们', c: '#A568CC' }, { w: 'me', zh: '给我', c: '#FFC800' }, { w: 'te', zh: '给你', c: '#FF9600' }, { w: 'lhes', zh: '给他们', c: '#58CC02' }, { w: 'o', zh: '直接宾语', c: '#94A3B8' }, { w: 'a', zh: '直接宾语', c: '#94A3B8' }] },
  'ja-JP': { title: '点击正确的日语助词泡泡', sent: 'コーヒー [ ? ] ください。', zh: '请给我咖啡。（宾语助词）', ans: 'を', tip: '动作对象/宾语用 を (o) 连接！', bubbles: [{ w: 'を', zh: '宾语', c: '#1CB0F6' }, { w: 'は', zh: '主题', c: '#A568CC' }, { w: 'が', zh: '主语', c: '#FFC800' }, { w: 'に', zh: '时间/方向', c: '#FF9600' }, { w: 'で', zh: '地点/方式', c: '#58CC02' }, { w: 'の', zh: '的', c: '#94A3B8' }] },
  'ko-KR': { title: '点击正确的韩语助词泡泡', sent: '커피 [ ? ] 주세요.', zh: '请给我咖啡。（宾语助词）', ans: '를', tip: '前面词无收音时，宾语助词用 를！', bubbles: [{ w: '를', zh: '宾语(无收音)', c: '#1CB0F6' }, { w: '을', zh: '宾语(有收音)', c: '#A568CC' }, { w: '은', zh: '主题', c: '#FFC800' }, { w: '는', zh: '主题', c: '#FF9600' }, { w: '에', zh: '地点', c: '#58CC02' }] }
};

export const FALSE_FRIENDS = [
  { word: 'Puxar', claim: '推 (Push)', isTrue: false, icon: '🚪', hint: '在巴西门上超常见！Puxar 其实是「拉 (Pull)」，Empurrar 才是「推」！', lang: 'pt-BR' },
  { word: 'Empurrar', claim: '推 (Push)', isTrue: true, icon: '🚪', hint: '答对！Empurrar 才是往里「推」。', lang: 'pt-BR' },
  { word: 'Parentes', claim: '父母 (Parents)', isTrue: false, icon: '👨‍👩‍👧', hint: '小心假朋友！Parentes 是「亲戚」，父母是 Pais！', lang: 'pt-BR' },
  { word: 'Livraria', claim: '图书馆 (Library)', isTrue: false, icon: '📚', hint: 'Livraria 是「书店」，图书馆是 Biblioteca！', lang: 'pt-BR' },
  { word: 'Pretender', claim: '假装 (Pretend)', isTrue: false, icon: '🤔', hint: 'Pretender 是「打算/意图」，假装是 Fingir！', lang: 'pt-BR' },
  { word: 'Café da manhã', claim: '早餐', isTrue: true, icon: '☕', hint: '地道巴西葡语「早餐」就是 Café da manhã！', lang: 'pt-BR' },
  { word: 'Esquisito', claim: '奇怪的', isTrue: true, icon: '🤨', hint: '没错！Esquisito 不是精致，而是「奇怪的」！', lang: 'pt-BR' },
  { word: 'Borracha', claim: '橡皮擦 / 橡胶', isTrue: true, icon: '✏️', hint: '巴西口语中是橡皮擦，可别跟某类词汇混淆啦。', lang: 'pt-BR' }
];

export const PIC_QUIZ_ITEMS = [
  { targetZh: '面包', icon: '🍞', ans: 'o pão', mnemonic: '听起来像中文“邦”哦！', opts: [{ w: 'o pão', icon: '🍞' }, { w: 'o café', icon: '☕' }, { w: 'a água', icon: '💧' }, { w: 'o leite', icon: '🥛' }] },
  { targetZh: '出租车', icon: '🚕', ans: 'o táxi', mnemonic: '和英文 taxi 一模一样，注意重音在前！', opts: [{ w: 'o táxi', icon: '🚕' }, { w: 'o metrô', icon: '🚇' }, { w: 'o avião', icon: '✈️' }, { w: 'o barco', icon: '⛵' }] },
  { targetZh: '账单', icon: '🧾', ans: 'a conta', mnemonic: '餐厅结账必说：A conta, por favor!', opts: [{ w: 'a conta', icon: '🧾' }, { w: 'a chave', icon: '🔑' }, { w: 'o mapa', icon: '🗺️' }, { w: 'a mesa', icon: '🪑' }] },
  { targetZh: '钥匙', icon: '🔑', ans: 'a chave', mnemonic: 'ch 读作轻柔的“sh”音：SHAH-vee！', opts: [{ w: 'a chave', icon: '🔑' }, { w: 'a porta', icon: '🚪' }, { w: 'o livro', icon: '📘' }, { w: 'o relógio', icon: '⌚' }] }
];

export const PRICE_DRILLS = {
  'pt-BR': [
    { spoken: 'São vinte reais.', zh: '一共是 20 雷亚尔。', tip: 'reais 是巴西货币 Real 的复数，vinte = 20。', ans: 'R$ 20', opts: [{ v: 'R$ 20', s: 'Vinte reais (20)' }, { v: 'R$ 50', s: 'Cinquenta reais (50)' }, { v: 'R$ 12', s: 'Doze reais (12)' }, { v: 'R$ 25', s: 'Vinte e cinco (25)' }] },
    { spoken: 'Custa trinta e cinco reais.', zh: '价格是 35 雷亚尔。', tip: 'trinta e cinco = 30 + 5 = 35。', ans: 'R$ 35', opts: [{ v: 'R$ 35', s: 'Trinta e cinco (35)' }, { v: 'R$ 15', s: 'Quinze (15)' }, { v: 'R$ 45', s: 'Quarenta e cinco (45)' }, { v: 'R$ 30', s: 'Trinta (30)' }] },
    { spoken: 'Ficou quinze reais com cinquenta.', zh: '一共 15 块 5。', tip: 'com cinquenta 表示 50 分（centavos）。', ans: 'R$ 15,50', opts: [{ v: 'R$ 15,50', s: 'Quinze e cinquenta' }, { v: 'R$ 50,15', s: 'Cinquenta e quinze' }, { v: 'R$ 14,50', s: 'Quatorze e cinquenta' }, { v: 'R$ 25,00', s: 'Vinte e cinco' }] }
  ],
  'en-US': [{ spoken: 'That will be twenty dollars.', zh: '一共 20 美元。', tip: '注意区分 twenty (20) 与 twelve (12)。', ans: '$20', opts: [{ v: '$20', s: 'Twenty dollars' }, { v: '$12', s: 'Twelve dollars' }, { v: '$30', s: 'Thirty dollars' }, { v: '$25', s: 'Twenty-five' }] }],
  'ja-JP': [{ spoken: '五百円です。', zh: '500 日元。', tip: '百 = ひゃく，五百 = ごひゃく。', ans: '¥500', opts: [{ v: '¥500', s: 'ごひゃくえん' }, { v: '¥100', s: 'ひゃくえん' }, { v: '¥50', s: 'ごじゅうえん' }, { v: '¥1500', s: 'せんごひゃく' }] }],
  'es-ES': [{ spoken: 'Son quince euros.', zh: '一共 15 欧元。', tip: 'quince = 15，cincuenta = 50。', ans: '15 €', opts: [{ v: '15 €', s: 'Quince euros' }, { v: '50 €', s: 'Cincuenta euros' }, { v: '5 €', s: 'Cinco euros' }, { v: '25 €', s: 'Veinticinco' }] }],
  'th-TH': [{ spoken: 'สองร้อยบาทครับ', zh: '200 泰铢。', tip: 'ร้อย (rɔ́ɔi) = 百，สอง (sɔ̌ɔng) = 二。', ans: '฿200', opts: [{ v: '฿200', s: 'sɔ̌ɔng rɔ́ɔi' }, { v: '฿20', s: 'yîi sìp' }, { v: '฿100', s: 'nùeng rɔ́ɔi' }, { v: '฿500', s: 'hâa rɔ́ɔi' }] }]
};

export const TIMELINE_ITEMS = [
  { pt: 'Eu comprei um livro ontem.', zh: '昨天我买了一本书。', ans: 'past', hint: '关键词 ontem（昨天）表明过去完成！' },
  { pt: 'Hoje eu estudo português.', zh: '今天我在学葡语。', ans: 'present', hint: '关键词 hoje（今天）搭配现在时 estudo。' },
  { pt: 'Amanhã nós vamos viajar.', zh: '明天我们要去旅行。', ans: 'future', hint: '关键词 amanhã（明天）表示将来计划！' },
  { pt: 'Ontem ela foi ao mercado.', zh: '昨天她去了超市。', ans: 'past', hint: 'foi 是 ir 的过去完成时！' },
  { pt: 'Todo dia tomo um cafezinho.', zh: '我每天都喝一杯小咖啡。', ans: 'present', hint: 'todo dia（每天）表示习惯，用现在时。' },
  { pt: 'Semana que vem falaremos sobre isso.', zh: '下周我们会谈这件事。', ans: 'future', hint: 'falaremos 是将来时第一人称复数。' }
];

export const CONTRACTION_PUZZLES = [
  { scope: 'pt-BR', a: 'em', az: '在', b: 'o', bz: '阳性定冠词', ans: 'no', opts: [{ v: 'no', s: 'em + o (在…里)' }, { v: 'do', s: 'de + o (…的)' }, { v: 'na', s: 'em + a (阴性)' }, { v: 'pelo', s: 'por + o (经过)' }], tip: 'em 遇到阳性单数 o 缩合成 no！' },
  { scope: 'pt-BR', a: 'de', az: '的/从', b: 'a', bz: '阴性定冠词', ans: 'da', opts: [{ v: 'da', s: 'de + a (阴性)' }, { v: 'do', s: 'de + o (阳性)' }, { v: 'na', s: 'em + a (在…里)' }, { v: 'pela', s: 'por + a (经过)' }], tip: 'de + a = da，如 a porta da casa（家门）。' },
  { scope: 'pt-BR', a: 'por', az: '通过/沿', b: 'o', bz: '阳性定冠词', ans: 'pelo', opts: [{ v: 'pelo', s: 'por + o' }, { v: 'pela', s: 'por + a' }, { v: 'ao', s: 'a + o' }, { v: 'no', s: 'em + o' }], tip: 'por + o = pelo，如 pelo centro（穿过市中心）。' },
  { scope: 'pt-PT', a: 'lhe', az: '给他/她', b: 'o', bz: '它(阳性)', ans: 'lho', opts: [{ v: 'lho', s: 'lhe + o (欧葡/书面)' }, { v: 'mo', s: 'me + o' }, { v: 'to', s: 'te + o' }, { v: 'lhos', s: 'lhe + os' }], tip: '注意：lho / mo / to 主要用于欧洲葡语与文学书面体，巴西口语通常不用！' }
];

export const BALANCE_SCALES = [
  { tag: '主谓性数一致', left: 'As meninas', leftSub: '阴性复数女孩们', rightHint: '需要匹配阴性复数词尾', ans: 'bonitas', opts: [{ v: 'bonitas', s: '阴性复数 ✓' }, { v: 'bonito', s: '阳性单数' }, { v: 'bonita', s: '阴性单数' }], tip: 'As meninas 是阴性复数，形容词也要加 -as 保持天平平衡！' },
  { tag: '被动 se 单复数', left: 'casas', leftSub: '复数主语 · 房屋出售', rightHint: '动词形式', ans: 'Vendem-se', opts: [{ v: 'Vendem-se', s: '复数一致 ✓' }, { v: 'Vende-se', s: '单数 (uma casa)' }, { v: 'Vendeu-se', s: '过去时单数' }], tip: '房屋(casas)是复数主语，看板标准写法是 Vendem-se casas！' }
];

export const SPOT_ERROR_ITEMS = [
  { zh: '我非常喜欢咖啡。', tokens: ['Eu', 'gosta', 'muito', 'de', 'café'], badIdx: 1, fix: 'gosto', tip: '主语是 Eu (我) 时，动词 gostar 变位为 gosto！' },
  { zh: '昨天我去了海滩。', tokens: ['Ontem', 'eu', 'vai', 'à', 'praia'], badIdx: 2, fix: 'fui', tip: '关键词 ontem 表示昨天，ir 的第一人称过去完成时是 fui！' },
  { zh: '这间屋子很漂亮。', tokens: ['A', 'casa', 'é', 'muito', 'bonito'], badIdx: 4, fix: 'bonita', tip: 'casa 是阴性名词，形容词需要阴性词尾 bonita！' },
  { zh: '我喜欢听音乐。', tokens: ['Eu', 'gosto', 'em', 'música'], badIdx: 2, fix: 'de', tip: 'gostar 后面永远搭配介词 de（gostar de música）！' }
];

export const MAZE_PUZZLES = [
  { tag: '条件式 · Condicional', subj: 'Nós', subjZh: '(我们)', start: 'Nós (我们)', obj: 'português', objZh: '(葡语)', goalHint: '我们会说葡语', fullPhrase: 'Nós falaríamos português.', verb: 'falar (说)', ans: 'falaríamos', opts: [{ v: 'falaríamos', s: '条件式 Nós (我们会说)' }, { v: 'falaria', s: '条件式 Eu / Ele' }, { v: 'falaríeis', s: 'Vós (古典书面)' }], decoys: ['falava', 'falaram', 'falaria'], tip: '条件式超规律：动词原形 falar 直接加 -íamos → Nós falaríamos português！' },
  { tag: '否定强引力 · Próclise', subj: 'Você não', subjZh: '(你没有)', start: 'Você não (你没)', obj: 'a verdade', objZh: '(真相)', goalHint: '你没告诉我真相', fullPhrase: 'Você não me disse a verdade.', verb: 'dizer (告诉)', ans: 'me disse', opts: [{ v: 'me disse', s: '代词前置 (não 吸引)' }, { v: 'disse-me', s: '否定句禁止后置' }, { v: 'diz-me', s: '时态与位置均错' }], decoys: ['disse-me', 'diz-me', 'disseram'], tip: 'não 是“强引力词”，会把代词 me 拉到动词前面：Você não me disse a verdade！' },
  { tag: '过去完成时 · ir (去)', subj: 'Ontem nós', subjZh: '(昨天我们)', start: 'Ontem nós (昨天我们)', obj: 'à praia', objZh: '(去海滩)', goalHint: '昨天我们去了海滩', fullPhrase: 'Ontem nós fomos à praia.', verb: 'ir (去)', ans: 'fomos', opts: [{ v: 'fomos', s: 'ir 过去时 Nós' }, { v: 'vamos', s: 'ir 现在时 Nós' }, { v: 'foram', s: 'ir 过去时 Eles' }], decoys: ['vamos', 'foram', 'fui'], tip: 'ontem（昨天）配复数主语 nós，ir 的过去完成时是不规则的 fomos！' },
  { tag: '不规则现在时 · fazer', subj: 'Eu', subjZh: '(我)', start: 'Eu (我)', obj: 'o jantar', objZh: '(晚餐)', goalHint: '我做晚餐', fullPhrase: 'Eu faço o jantar.', verb: 'fazer (做)', ans: 'faço', opts: [{ v: 'faço', s: 'fazer 现在时 Eu' }, { v: 'fazo', s: '× 不存在此拼写' }, { v: 'faz', s: '现在时 Ele / Você' }], decoys: ['fazo', 'faz', 'fez'], tip: 'fazer 第一人称发生辅音软化变 ç：Eu faço o jantar（千万别写 fazo）！' },
  { tag: '虚拟现在时 · trazer', subj: 'Talvez eles', subjZh: '(也许他们)', start: 'Talvez eles (也许他们)', obj: 'o bolo', objZh: '(蛋糕)', goalHint: '也许他们会带蛋糕', fullPhrase: 'Talvez eles tragam o bolo.', verb: 'trazer (带来)', ans: 'tragam', opts: [{ v: 'tragam', s: 'trazer 虚拟现在时' }, { v: 'trazem', s: '陈述式现在时' }, { v: 'traz', s: '单数第三人称' }], decoys: ['trazem', 'traz', 'trouxe'], tip: 'Talvez（也许）触发虚拟式，trazer 复数变位为 tragam：Talvez eles tragam o bolo！' },
  { tag: '固定介词搭配 · gostar', subj: 'Eu', subjZh: '(我)', start: 'Eu (我)', obj: 'música', objZh: '(音乐)', goalHint: '我喜欢音乐', fullPhrase: 'Eu gosto de música.', verb: 'gostar de (喜欢)', ans: 'gosto de', opts: [{ v: 'gosto de', s: 'gostar + de (固定搭配)' }, { v: 'gosto em', s: '介词搭配错误' }, { v: 'gosta de', s: '第三人称变位' }], decoys: ['gosto em', 'gosto para', 'gosta de'], tip: '动词 gostar 后面永远接介词 de 再接宾语：Eu gosto de música！' }
];

export const HEX_VERBS = [
  { title: '不规则动词 ir（去）· 现在时蜂巢', tip: 'ir 的变位完全不规则：Eu vou, Ele/Ela vai, Nós vamos, Eles vão！', pairs: [['Eu', 'vou'], ['Tu', 'vais'], ['Ele / Ela', 'vai'], ['Nós', 'vamos'], ['Eles / Elas', 'vão']] },
  { title: '不规则动词 ser（是）· 现在时蜂巢', tip: 'ser 表示本质/国籍/职业：Eu sou, Ele é, Nós somos, Eles são！', pairs: [['Eu', 'sou'], ['Tu', 'és'], ['Ele / Ela', 'é'], ['Nós', 'somos'], ['Eles / Elas', 'são']] }
];

export const CONJ_LAB_QUIZ = [
  { tag: '-er 词根 + 词尾拼装', prompt: 'Eles / Elas com [ ? ]', stemHint: 'Eu com-o ✓ · Nós com-emos ✓', ans: '-em', opts: [{ v: '-em', s: 'Eles comem ✓' }, { v: '-es', s: 'Tu comes' }, { v: '-e', s: 'Ele come' }, { v: '-amos', s: '-ar 词尾' }], tip: '规则 -er 动词，Eles/Elas 对应词尾 -em（comem）！' },
  { tag: '词根变异 · ter 过去时', prompt: 'Ontem eu [ ? ] muito trabalho.', stemHint: '⚠️ 词根变为 tiv-', ans: 'tive', opts: [{ v: 'tive', s: 'ter 过去时 Eu ✓' }, { v: 'tenho', s: '现在时 Eu' }, { v: 'teve', s: '过去时 Ele/Ela' }], tip: '不规则词根变异：ter 过去时变成 tiv-，所以 Eu tive！' },
  { tag: '辅音异化 · dizer 现在时', prompt: 'Eu [ ? ] a verdade.', stemHint: '⚠️ 词根 diz- → dig-', ans: 'digo', opts: [{ v: 'digo', s: 'Eu digo ✓' }, { v: 'dizo', s: '× 错误形式', wrongForm: true }, { v: 'diz', s: 'Ele/Ela diz' }], tip: '千万别编 dizo！dizer 第一人称是 Eu digo！' },
  { tag: '将来时公式拼词', prompt: 'Nós → falar + [ ? ]', stemHint: '动词原形 + 专用词尾', ans: '-emos', opts: [{ v: '-emos', s: 'falaremos ✓' }, { v: '-amos', s: '现在/过去词尾' }, { v: '-ão', s: 'Eles 词尾' }, { v: '-ei', s: 'Eu 词尾' }], tip: '将来时最规律：原形 falar + -emos = falaremos！' },
  { tag: '虚拟式 · 元音大反转', prompt: 'Espero que eu [ ? ].', stemHint: '-ar → 🔄 元音反转 → -e-', ans: 'cante', opts: [{ v: 'cante', s: '虚拟现在时 ✓' }, { v: 'canto', s: '陈述式 Eu' }, { v: 'canta', s: '陈述式 Ele/Ela' }], tip: '希望语气触发虚拟式，-ar 动词元音反转为 -e：eu cante！' },
  { tag: '不规则过去分词', prompt: 'abrir → [ ? ]', stemHint: 'fazer → feito · escrever → escrito', ans: 'aberto', opts: [{ v: 'aberto', s: '打开的 ✓' }, { v: 'abrido', s: '× 错误形式', wrongForm: true }, { v: 'abrisse', s: '虚拟过去时' }], tip: '不存在 abrido！abrir 的过去分词是 aberto！' },
  { tag: '1 题 4 得 · 动词介词搭配', prompt: 'Eu gosto [ ? ] música.', stemHint: '固定搭配 Regência Verbal', ans: 'de', opts: [{ v: 'de', s: 'gostar de (喜欢)' }, { v: 'em', s: 'pensar em (想念)' }, { v: 'a', s: 'começar a (开始)' }, { v: 'com', s: 'falar com (交谈)' }], tip: '牢记固定搭配：gostar 后永远接 de！顺便记住 pensar em / começar a / falar com。' },
  { tag: '易混双胞胎 · ver vs vir', prompt: 'Ontem eu [ ? ] a Maria na rua.', stemHint: '👀 ver (看) vs 🚶 vir (来)', ans: 'vi', opts: [{ v: 'vi', s: 'ver 过去时 (我看见)' }, { v: 'vim', s: 'vir 过去时 (我来了)' }, { v: 'vejo', s: 'ver 现在时' }], tip: 'ver(看)→vi，vir(来)→vim，千万别混淆！' },
  { tag: '副动词进行时 · Gerúndio', prompt: 'Eu estou com[ ? ] o almoço.', stemHint: 'Estar + Gerúndio（正在做）', ans: '-endo', opts: [{ v: '-endo', s: 'comer → comendo' }, { v: '-ando', s: '-ar 动词词尾' }, { v: '-indo', s: '-ir 动词词尾' }, { v: '-ado', s: '过去分词词尾' }], tip: '-er 动词进行时加 -endo → comendo（正在吃）。' },
  { tag: '自复动词 · Reflexivo', prompt: 'Nós [ ? ] Maria e João.', stemHint: 'chamar-se（名叫）', ans: 'nos chamamos', opts: [{ v: 'nos chamamos', s: 'nos + chamamos ✓' }, { v: 'se chamam', s: 'Eles / Elas' }, { v: 'me chamo', s: 'Eu' }], tip: '主语 Nós 搭配反身代词 nos 与词尾 -amos：Nos chamamos！' },
  { tag: '虚拟过去式 · -sse 条件句', prompt: 'Se eu [ ? ] tempo, iria.', stemHint: '如果（那时）有时间，我就去', ans: 'tivesse', opts: [{ v: 'tivesse', s: '虚拟过去未完成时 ✓' }, { v: 'tenho', s: '客观现在时' }, { v: 'tiver', s: '将来虚拟式' }], tip: '不真实假设“如果…就…”：ter 词根变 tiv- 加 -sse → tivesse！' },
  { tag: '使役动词 · pt-BR 口语', prompt: 'Ele me fez [ ? ].', stemHint: 'fazer / deixar + 宾语 + 动词原形', ans: 'rir', opts: [{ v: 'rir', s: '动词原形 ✓' }, { v: 'rio', s: '现在时 Eu' }, { v: 'ria', s: '虚拟式' }], tip: '巴葡口语常用 Ele me fez rir（他逗笑了我）；欧葡书面亦见 Ele fez-me rir。' },
  { tag: 'Hoje vs Ontem 时态对比', prompt: 'Hoje ele fala. Ontem ele [ ? ].', stemHint: '注意时间词 ontem（昨天）', ans: 'falou', opts: [{ v: 'falou', s: '过去完成时 ✓' }, { v: 'fala', s: '现在时 (Hoje)' }, { v: 'falava', s: '未完成过去时' }], tip: 'ontem 指昨天一次性完成动作，用 falou！' },
  { tag: '路牌命令式 · Você', prompt: '路牌：[ ? ] por aqui, por favor!', stemHint: '礼貌祈使语气 (Você)', ans: 'Ande', opts: [{ v: 'Ande', s: '礼貌命令式 (Você) ✓' }, { v: 'Anda', s: '亲密朋友 (Tu)' }, { v: 'Andar', s: '动词原形' }], tip: '对陌生人/路牌用 Você 命令式，-ar 动词变 -e → Ande！' }
];

export const VERB_MATRIX_3X3 = {
  title: '过去时词尾配对 · abrir（打开）',
  tip: '配对人称代词与过去完成时（Pretérito Perfeito）词形！',
  pairs: [['Eu', 'abri'], ['Ele / Ela', 'abriu'], ['Nós', 'abrimos'], ['Eles / Elas', 'abriram']]
};

export const GRAMMAR_FLIP_CARDS = [
  {
    frontTitle: '定冠词（Artigo Definido）',
    rows: [['阳性', 'o', 'os (o livro / os livros)'], ['阴性', 'a', 'as (a casa / as casas)']],
    frontTip: '指代特定的人或物，性数必须一致。',
    backTitle: '不定冠词（Artigo Indefinido）',
    backRows: [['阳性', 'um', 'uns (um café / uns amigos)'], ['阴性', 'uma', 'umas (uma casa / umas frutas)']],
    backTip: '表示“一个/一些”泛指事物。'
  },
  {
    frontTitle: '缩合公式（em / de + 冠词）',
    rows: [['em +', 'o → no', 'a → na'], ['de +', 'o → do', 'a → da']],
    frontTip: '巴西日常句里几乎必用缩合，不会说 em o！',
    backTitle: '复数缩合 & por',
    backRows: [['em/de + os', 'nos / dos', 'as → nas / das'], ['por +', 'o → pelo', 'a → pela']],
    backTip: 'por + o 永远缩合成 pelo，por + a 缩合成 pela。'
  },
  {
    frontTitle: '动词现在时规则词尾（-ar / -er / -ir）',
    rows: [['Eu', '-o / -o / -o', 'falo / como / abro'], ['Ele/Você', '-a / -e / -e', 'fala / come / abre']],
    frontTip: '掌握第一和第三人称即可覆盖 80% 巴西日常对话！',
    backTitle: '复数人称（Nós / Eles）',
    backRows: [['Nós', '-amos / -emos / -imos', 'falamos / comemos'], ['Eles/Vocês', '-am / -em / -em', 'falam / comem']],
    backTip: '巴西口语中 também 常用 a gente + 第三人称单数代替 nós。'
  }
];

export const BOSS_QUESTIONS = [
  { zh: '昨天我们去了海滩。', prompt: 'Ontem nós [ ? ] à praia.', ans: 'fomos', opts: [{ v: 'fomos', s: 'ir 过去时 Nós' }, { v: 'vamos', s: '现在时 Nós' }, { v: 'fui', s: '过去时 Eu' }, { v: 'foram', s: '过去时 Eles' }] },
  { zh: '请给我账单！', prompt: '点餐结账：', ans: 'A conta, por favor!', opts: [{ v: 'A conta, por favor!', s: '买单 ✓' }, { v: 'O cardápio, por favor!', s: '菜单' }, { v: 'Onde fica o banheiro?', s: '问洗手间' }, { v: 'Muito obrigado!', s: '谢谢' }] },
  { zh: '昨天他做了一块蛋糕。', prompt: 'Ontem ele [ ? ] um bolo.', ans: 'fez', opts: [{ v: 'fez', s: 'fazer 过去时 Ele' }, { v: 'faz', s: '现在时 Ele' }, { v: 'fizeram', s: '过去时 Eles' }, { v: 'faço', s: '现在时 Eu' }] },
  { zh: '今天一切都好吗？', prompt: '日常破冰问候：', ans: 'Tudo bem hoje?', opts: [{ v: 'Tudo bem hoje?', s: '问好 ✓' }, { v: 'Até amanhã!', s: '明天见' }, { v: 'Quanto custa?', s: '多少钱' }, { v: 'Não entendi.', s: '没听懂' }] },
  { zh: '可以刷卡吗？', prompt: '收银台付款：', ans: 'Posso pagar com cartão?', opts: [{ v: 'Posso pagar com cartão?', s: '刷卡付款 ✓' }, { v: 'Aceita Pix?', s: 'Pix 转账' }, { v: 'Quero cancelar.', s: '我想取消' }, { v: 'Tem troco?', s: '有零钱吗' }] }
];

export const WORD_BREAKDOWN_DICT = {
  'quanto': { pos: '代词/副词', lemma: 'quanto', zh: '多少', note: '询问数量或价格，常配 custar。' },
  'custa': { pos: '动词', lemma: 'custar', zh: '花费/价值', note: '原形 custar，第三人称单数现在时。' },
  'isso': { pos: '代词', lemma: 'isso', zh: '这个', note: '指代手头或对方拿的未指明物体。' },
  'por': { pos: '介词', lemma: 'por', zh: '为了/通过', note: '与 favor 构成礼貌短语 por favor。' },
  'favor': { pos: '名词', lemma: 'favor', zh: '帮忙/恩惠', note: 'por favor = 请/劳驾。' },
  'café': { pos: '名词(阳)', lemma: 'café', zh: '咖啡', note: '阳性词，um café / o café。' },
  'leite': { pos: '名词(阳)', lemma: 'leite', zh: '牛奶', note: '阳性词，词尾 e 弱读为 /i/。' },
  'obrigado': { pos: '感叹/形容', lemma: 'obrigado', zh: '谢谢(男)', note: '女生常用 obrigada。' },
  'obrigada': { pos: '感叹/形容', lemma: 'obrigado', zh: '谢谢(女)', note: '男生常用 obrigado。' },
  'tudo': { pos: '代词', lemma: 'tudo', zh: '一切/全部', note: 'tudo bem = 一切还好吗？' },
  'bem': { pos: '副词', lemma: 'bem', zh: '好', note: '带鼻音 /ẽj/。' },
  'bom': { pos: '形容词', lemma: 'bom', zh: '好的(阳)', note: 'bom dia = 早上好。' },
  'dia': { pos: '名词(阳)', lemma: 'dia', zh: '天/日子', note: '例外阳性词！不是 a dia 而是 o dia。' },
  'você': { pos: '代词', lemma: 'você', zh: '你/您', note: '巴西最通用第二人称，动词按第三人称变位。' },
  'posso': { pos: '动词', lemma: 'poder', zh: '我可以', note: '不规则动词 poder 第一人称现在时。' },
  'pode': { pos: '动词', lemma: 'poder', zh: '可以/能', note: '巴西发音 /ˈpɔdʒi/。' },
  'centro': { pos: '名词(阳)', lemma: 'centro', zh: '市中心', note: '注意鼻元音 en，词尾 o 轻读 /u/。' },
  'conta': { pos: '名词(阴)', lemma: 'conta', zh: '账单/账户', note: 'a conta = 结账单 / 银行账户。' },
  'cartão': { pos: '名词(阳)', lemma: 'cartão', zh: '卡/信用卡', note: '尾音 -ão 为典型鼻元音。' },
  'pagar': { pos: '动词', lemma: 'pagar', zh: '支付', note: '原形动词，常与 posso / quero 连用。' },
  'água': { pos: '名词(阴)', lemma: 'água', zh: '水', note: '阴性词，重音在第一个音节 Á-gua。' },
  'pão': { pos: '名词(阳)', lemma: 'pão', zh: '面包', note: 'o pão，pão de queijo = 芝士面包。' },
  'muito': { pos: '副词', lemma: 'muito', zh: '非常/很多', note: '口语中 ui 略带鼻音。' },
  'gosto': { pos: '动词', lemma: 'gostar', zh: '喜欢', note: '永远搭配介词 de（gosto de café）。' },
  'preciso': { pos: '动词', lemma: 'precisar', zh: '需要', note: '接名词需加 de（preciso de ajuda）。' },
  'ajuda': { pos: '名词(阴)', lemma: 'ajuda', zh: '帮助', note: 'a ajuda，感谢帮助：obrigado pela ajuda。' },
  'onde': { pos: '疑问词', lemma: 'onde', zh: '哪里', note: 'Onde fica...? = ……在哪里？' },
  'fica': { pos: '动词', lemma: 'ficar', zh: '位于/留', note: '问地点位置首选动词 ficar。' }
};
