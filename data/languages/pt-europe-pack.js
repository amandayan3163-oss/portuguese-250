/**
 * 隔离拓展语言包 2：欧洲葡语 (pt-PT · 葡萄牙里斯本/波尔图日常)
 * - 独立于核心纯巴葡 pt-BR 课程，使用独立进度 key `lang_pack_progress.ptpt`
 * - 调用原生 pt-PT 语音合成，附「巴葡 vs 欧葡」高频词汇对照与发音差异
 */

export const PTPT_META = {
  id: 'ptpt',
  label: '欧洲葡语',
  lang: 'pt-PT',
  badge: 'PT-PT · 葡萄牙日常',
  desc: '专注葡萄牙里斯本/波尔图实用表达、巴葡×欧葡词汇对照与弱化元音听辨，点喇叭听 pt-PT 音色。'
};

export const PTPT_VOCAB_PAIRS = [
  { id: 'ep_01', ptpt: 'autocarro', ptbr: 'ônibus', zh: '公交车', tip: '葡萄牙街上路牌写 autocarro。' },
  { id: 'ep_02', ptpt: 'comboio', ptbr: 'trem', zh: '火车/城际列车', tip: '葡萄牙 CP 铁路统称 comboio。' },
  { id: 'ep_03', ptpt: 'metropolitano', ptbr: 'metrô', zh: '地铁', tip: '里斯本口语也简称 metro（重音在 e）。' },
  { id: 'ep_04', ptpt: 'telemóvel', ptbr: 'celular', zh: '手机', tip: '注意重音在 ó。' },
  { id: 'ep_05', ptpt: 'pequeno-almoço', ptbr: 'café da manhã', zh: '早餐', tip: '字面“小午饭”。' },
  { id: 'ep_06', ptpt: 'casa de banho', ptbr: 'banheiro', zh: '洗手间', tip: '问路必背：Onde fica a casa de banho?' },
  { id: 'ep_07', ptpt: 'sumo', ptbr: 'suco', zh: '果汁', tip: 'sumo de laranja = 橙汁。' },
  { id: 'ep_08', ptpt: 'bica', ptbr: 'cafezinho', zh: '意式浓缩咖啡', tip: '里斯本叫 uma bica；波尔图叫 um cimbalino。' },
  { id: 'ep_09', ptpt: 'sandes', ptbr: 'sanduíche', zh: '三明治', tip: '单复数同形：uma sandes。' },
  { id: 'ep_10', ptpt: 'talho', ptbr: 'açougue', zh: '肉铺', tip: '葡萄牙超市/街边肉铺标牌。' },
  { id: 'ep_11', ptpt: 'multibanco', ptbr: 'caixa eletrônico / Pix', zh: 'ATM / 刷卡', tip: 'MB Way 是葡萄牙即时转账神器。' },
  { id: 'ep_12', ptpt: 'fatura', ptbr: 'nota fiscal', zh: '发票', tip: '结账常问：Quer contribuinte na fatura?' },
  { id: 'ep_13', ptpt: 'rendimento / ordenado', ptbr: 'salário', zh: '工资', tip: '葡萄牙日常多用 ordenado。' },
  { id: 'ep_14', ptpt: 'arrendar', ptbr: 'alugar (imóvel)', zh: '租房', tip: '租房写 arrendamento，租车用 alugar。' },
  { id: 'ep_15', ptpt: 'ficheiro', ptbr: 'arquivo', zh: '电脑文件', tip: '葡萄牙办公与系统界面高频。' },
  { id: 'ep_16', ptpt: 'ecrã', ptbr: 'tela', zh: '屏幕', tip: '葡萄牙手机与电脑屏幕。' }
];

export const PTPT_GRAMMAR_TIPS = [
  { title: '1. 进行时：estou a fazer（欧洲）vs estou fazendo（巴西）', desc: '葡萄牙几乎不用 -ndo 动名词进行时，而是用 estar a + 动词原形，例如 Estou a estudar（我正在学）。' },
  { title: '2. 元音弱化与“吃音”', desc: '欧洲葡语非重读元音 e/o 弱化非常明显，语速听起来偏紧凑，比如 telefone 听着像 "tl-FON"。' },
  { title: '3. 词尾与 s 的卷舌 /sh/', desc: '词尾的 s 常发成清晰的 “sh” 音（与里约口音接近），例如 dois [doysh]、obrigado [obri-GA-du]。' },
  { title: '4. 第二人称 tu 高频使用', desc: '朋友与年轻人之间常用 tu：Como estás?（你好吗？）、Queres um café?（要不要咖啡？）。' }
];

export const PTPT_SENTENCES = [
  { id: 'ept_01', scene: '问候', text: 'Olá, como estás? Tudo bem contigo?', zh: '嗨，你好吗？一切都好吗？', note: '朋友间最地道的欧洲葡语 tu 形式问候。' },
  { id: 'ept_02', scene: '问候', text: 'Bom dia! Com licença, posso entrar?', zh: '早上好！打扰了，我可以进来吗？', note: 'com licença 在葡萄牙办公室/电梯超常用。' },
  { id: 'ept_03', scene: '咖啡', text: 'Faz favor, pode dar-me uma bica e um pastel de nata?', zh: '劳驾，能给我一杯浓缩咖啡和一个蛋挞吗？', note: 'Faz favor = 请/劳驾（欧洲超常见）；bica = 浓缩咖啡。' },
  { id: 'ept_04', scene: '咖啡', text: 'Queria um galão e uma torrada, por favor.', zh: '请问想要一杯奶咖和一份烤吐司。', note: 'galão 是葡萄牙经典大杯奶咖。' },
  { id: 'ept_05', scene: '点餐', text: 'A conta, se faz favor. Aceitam multibanco?', zh: '麻烦结账。请问支持 Multibanco 刷卡吗？', note: 'se faz favor 相当于 por favor。' },
  { id: 'ept_06', scene: '问路', text: 'Desculpe, onde fica a paragem de autocarro?', zh: '请问，公交车站在哪里？', note: 'paragem（欧）= ponto（巴）；autocarro（欧）= ônibus（巴）。' },
  { id: 'ept_07', scene: '问路', text: 'Siga sempre em frente e vire à direita.', zh: '一直往前走，然后右转。', note: '葡萄牙常用命令式 siga / vire。' },
  { id: 'ept_08', scene: '生活', text: 'Estou a aprender português há seis meses.', zh: '我学葡语已经六个月了。', note: '典型欧洲进行时 estar a + 原形。' },
  { id: 'ept_09', scene: '生活', text: 'Posso pagar por MB Way ou cartão?', zh: '我可以用 MB Way 或银行卡支付吗？', note: 'MB Way 是葡萄牙国民级移动支付。' },
  { id: 'ept_10', scene: '生活', text: 'Quer número de contribuinte na fatura?', zh: '发票上需要填写您的税号（NIF）吗？', note: '去葡萄牙超市买东西店员必问句！' },
  { id: 'ept_11', scene: '租房', text: 'Ainda tem esse apartamento para arrendar?', zh: '这套公寓现在还可以出租吗？', note: '葡萄牙租房专用动词 arrendar。' },
  { id: 'ept_12', scene: '职场', text: 'Vou enviar-lhe o ficheiro ainda hoje.', zh: '我今天内把文件发给您。', note: '代词常后置加连字符（enviar-lhe）。' },
  { id: 'ept_13', scene: '职场', text: 'Estou a trabalhar a partir de casa esta semana.', zh: '我这周居家远程办公。', note: 'a partir de casa = 在家办公。' },
  { id: 'ept_14', scene: '社交', text: 'Vamos apanhar o comboio para o Porto amanhã.', zh: '咱们明天坐火车去波尔图吧。', note: 'apanhar（欧）= pegar（巴）。' },
  { id: 'ept_15', scene: '礼貌', text: 'Muito obrigado pela simpatia, até à próxima!', zh: '非常感谢您的热情，下次见！', note: 'até à próxima（欧）带重音符 à。' },
  { id: 'ept_16', scene: '日常', text: 'Perdi o meu telemóvel, pode ligar para mim?', zh: '我手机找不到了，能帮我打一下吗？', note: 'telemóvel（欧）= celular（巴）。' }
];
