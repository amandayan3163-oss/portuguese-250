/**
 * Arara 多语言统一课程包：🇵🇹 欧洲葡语 (pt-PT)
 * 包含：4 大主题单元（40 句里斯本/波尔图高频精学）+ 24 词典（含巴葡对比/用法）+ 4 套多轮语音通话剧本
 * 独立进度存储于 IndexedDB inventory，绝不污染巴西葡语核心库！
 */
import { PTPT_VOCAB_PAIRS, PTPT_GRAMMAR_TIPS } from '../languages/pt-europe-pack.js';

export { PTPT_VOCAB_PAIRS, PTPT_GRAMMAR_TIPS };

export const PTPT_COURSE_META = {
  id: 'pt-PT',
  shortLabel: '欧葡',
  label: '欧洲葡语',
  ttsLang: 'pt-PT',
  badge: 'PT-PT · 葡萄牙日常',
  mascot: 'leo',
  pastel: { bg: '#FDF4F4', bd: '#F2D0D0', ink: '#7C2B2B', node: '#E5989B', deep: '#C9777B' },
  desc: '覆盖里斯本咖啡点单、公交火车出行、超市 NIF 发票、租房与职场表达，完整对比巴葡×欧葡差异，全板块支持 pt-PT 原声跟读！'
};

export const PTPT_SENTENCES = [
  // Unit 1: 问候与礼貌 (10)
  { id: 'ep_001', tier: 'U1', scene: '问候礼貌', register: '口语', pt_br: 'Olá, como estás? Tudo bem contigo?', zh: '嗨，你好吗？一切都好吗？', ipa_hint: '欧葡高频 tu 形式' },
  { id: 'ep_002', tier: 'U1', scene: '问候礼貌', register: '礼貌', pt_br: 'Bom dia! Com licença, posso entrar?', zh: '早上好！打扰了，我可以进来吗？', ipa_hint: 'com licença 办公室/电梯常用' },
  { id: 'ep_003', tier: 'U1', scene: '问候礼貌', register: '礼貌', pt_br: 'Se faz favor, pode repetir mais devagar?', zh: '劳驾，您能再慢一点说一遍吗？', ipa_hint: 'se faz favor = por favor' },
  { id: 'ep_004', tier: 'U1', scene: '问候礼貌', register: '日常', pt_br: 'Muito obrigado pela simpatia!', zh: '非常感谢您的热情！', ipa_hint: 'simpatia = 友善热情' },
  { id: 'ep_005', tier: 'U1', scene: '问候礼貌', register: '口语', pt_br: 'Está tudo ótimo por aqui, e contigo?', zh: '我这边一切都超好，你呢？', ipa_hint: 'e contigo?（与巴葡 e com você?）' },
  { id: 'ep_006', tier: 'U1', scene: '问候礼貌', register: '日常', pt_br: 'Desculpe o atraso, apanhei trânsito.', zh: '抱歉迟到了，路上堵车了。', ipa_hint: 'apanhei（欧）= peguei（巴）' },
  { id: 'ep_007', tier: 'U1', scene: '问候礼貌', register: '日常', pt_br: 'Estou a aprender português de Portugal.', zh: '我正在学葡萄牙本土葡语。', ipa_hint: '典型进行时 estar a + 原形' },
  { id: 'ep_008', tier: 'U1', scene: '问候礼貌', register: '日常', pt_br: 'Ainda bem que correu tudo bem!', zh: '幸好一切都进行得顺顺利利！', ipa_hint: 'correu tudo bem = 一切顺利' },
  { id: 'ep_009', tier: 'U1', scene: '问候礼貌', register: '礼貌', pt_br: 'Tenha um ótimo fim de semana!', zh: '祝您周末愉快！', ipa_hint: 'fim de semana 重音柔和' },
  { id: 'ep_010', tier: 'U1', scene: '问候礼貌', register: '日常', pt_br: 'Até à próxima, vemos-nos em breve!', zh: '下次见，我们很快再碰面！', ipa_hint: '欧葡带重音符 até à próxima' },

  // Unit 2: 咖啡餐饮 (10)
  { id: 'ep_011', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Faz favor, uma bica e um pastel de nata.', zh: '劳驾，一杯浓缩咖啡和一个蛋挞。', ipa_hint: 'bica = 里斯本浓缩咖啡' },
  { id: 'ep_012', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Queria um galão bem quentinho.', zh: '我想要一杯热乎乎的大杯奶咖。', ipa_hint: 'galão = 玻璃杯奶咖' },
  { id: 'ep_013', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Tem sumo de laranja natural?', zh: '请问有鲜榨橙汁吗？', ipa_hint: 'sumo（欧）= suco（巴）' },
  { id: 'ep_014', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'O pequeno-almoço é servido até às dez?', zh: '早餐供应到十点吗？', ipa_hint: 'pequeno-almoço（欧）= 早餐' },
  { id: 'ep_015', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Queria uma sandes mista na torradeira.', zh: '我想要一份烤火腿奶酪三明治。', ipa_hint: 'sandes（欧）= sanduíche（巴）' },
  { id: 'ep_016', tier: 'U2', scene: '咖啡餐饮', register: '礼貌', pt_br: 'A conta, se faz favor. Aceitam multibanco?', zh: '麻烦结账，请问支持刷卡吗？', ipa_hint: 'multibanco = 葡萄牙银行卡网络' },
  { id: 'ep_017', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Posso pagar por MB Way?', zh: '我可以用 MB Way 付款吗？', ipa_hint: '葡萄牙国民级即时转账' },
  { id: 'ep_018', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Quer número de contribuinte na fatura?', zh: '发票上需要填写您的税号（NIF）吗？', ipa_hint: '超市与餐厅店员必问！' },
  { id: 'ep_019', tier: 'U2', scene: '咖啡餐饮', register: '日常', pt_br: 'Onde fica a casa de banho, por favor?', zh: '请问洗手间在哪里？', ipa_hint: 'casa de banho（欧）= banheiro（巴）' },
  { id: 'ep_020', tier: 'U2', scene: '咖啡餐饮', register: '口语', pt_br: 'Estava tudo delicioso, parabéns!', zh: '每道菜都超好吃，赞！', ipa_hint: '餐后热情赞美' },

  // Unit 3: 出行与租房 (10)
  { id: 'ep_021', tier: 'U3', scene: '出行租房', register: '礼貌', pt_br: 'Desculpe, onde fica a paragem de autocarro?', zh: '请问公交车站在哪里？', ipa_hint: 'paragem（欧）= 车站；autocarro = 公交' },
  { id: 'ep_022', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Vamos apanhar o comboio para o Porto.', zh: '咱们坐火车去波尔图吧。', ipa_hint: 'comboio（欧）= trem（巴）' },
  { id: 'ep_023', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Este metropolitano vai para o aeroporto?', zh: '这趟地铁去机场吗？', ipa_hint: 'metropolitano（欧）= metrô（巴）' },
  { id: 'ep_024', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Siga sempre em frente e vire à direita.', zh: '一直往前走，然后右转。', ipa_hint: '指路高频命令式' },
  { id: 'ep_025', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Quanto custa o bilhete de ida e volta?', zh: '往返票多少钱？', ipa_hint: 'bilhete（欧）= passagem（巴）' },
  { id: 'ep_026', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Ainda tem esse apartamento para arrendar?', zh: '这套公寓现在还可以出租吗？', ipa_hint: 'arrendar（欧）= 租房专用词' },
  { id: 'ep_027', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'As despesas de água e luz estão incluídas?', zh: '水电费包含在房租里吗？', ipa_hint: 'despesas = 开销/水电费' },
  { id: 'ep_028', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Fica muito perto da estação e do talho.', zh: '离车站和肉铺都非常近。', ipa_hint: 'talho（欧）= açougue（巴）' },
  { id: 'ep_029', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Posso visitar a casa esta quinta-feira?', zh: '我这周四可以来看房吗？', ipa_hint: 'quinta-feira = 周四' },
  { id: 'ep_030', tier: 'U3', scene: '出行租房', register: '日常', pt_br: 'Preciso de recibo de renda mensal.', zh: '我需要每月的房租收据。', ipa_hint: 'renda（欧）= aluguel（巴）' },

  // Unit 4: 生活与职场 (10)
  { id: 'ep_031', tier: 'U4', scene: '生活职场', register: '商务', pt_br: 'Vou enviar-lhe o ficheiro ainda hoje.', zh: '我今天内把文件发给您。', ipa_hint: '代词后置 enviar-lhe + ficheiro' },
  { id: 'ep_032', tier: 'U4', scene: '生活职场', register: '商务', pt_br: 'Estou a trabalhar a partir de casa.', zh: '我在居家远程办公。', ipa_hint: 'a partir de casa = 居家办公' },
  { id: 'ep_033', tier: 'U4', scene: '生活职场', register: '日常', pt_br: 'Perdi o meu telemóvel, pode ligar para mim?', zh: '我手机找不到了，能帮我打一下吗？', ipa_hint: 'telemóvel（欧）= celular（巴）' },
  { id: 'ep_034', tier: 'U4', scene: '生活职场', register: '日常', pt_br: 'O ecrã do portátil está bloqueado.', zh: '笔记本电脑屏幕锁住了。', ipa_hint: 'ecrã = 屏幕；portátil = 笔记本' },
  { id: 'ep_035', tier: 'U4', scene: '生活职场', register: '商务', pt_br: 'Podemos agendar uma chamada para amanhã?', zh: '我们可以约明天打个电话吗？', ipa_hint: 'agendar uma chamada' },
  { id: 'ep_036', tier: 'U4', scene: '生活职场', register: '日常', pt_br: 'A minha família está a adorar viver em Lisboa.', zh: '我家人超喜欢住在里斯本。', ipa_hint: 'está a adorar = 正在超级喜欢' },
  { id: 'ep_037', tier: 'U4', scene: '生活职场', register: '日常', pt_br: 'Hoje o comboio atrasou dez minutos.', zh: '今天火车晚点了十分钟。', ipa_hint: 'comboio 火车' },
  { id: 'ep_038', tier: 'U4', scene: '生活职场', register: '商务', pt_br: 'Pode confirmar o valor do ordenado líquido?', zh: '能确认一下税后工资数额吗？', ipa_hint: 'ordenado（欧）= salário（巴）' },
  { id: 'ep_039', tier: 'U4', scene: '生活职场', register: '日常', pt_br: 'Vou ao supermercado comprar fruta fresca.', zh: '我去超市买点新鲜水果。', ipa_hint: '日常采买高频' },
  { id: 'ep_040', tier: 'U4', scene: '生活职场', register: '口语', pt_br: 'É uma ótima ideia, vamos a isso!', zh: '好主意，咱们开干吧！', ipa_hint: 'vamos a isso = 说干就干！' }
];

export const PTPT_DICT = PTPT_VOCAB_PAIRS.map(p => ({
  id: `epd_${p.id}`,
  word: p.ptpt,
  pos: 'pt-PT',
  zh: `${p.zh}（巴葡：${p.ptbr}）`,
  ipa_hint: '葡萄牙标准发音',
  usage: `${p.tip} 对应巴西葡语用词为「${p.ptbr}」。`,
  collocations: [`欧：${p.ptpt}`, `巴：${p.ptbr}`],
  example_pt: (PTPT_SENTENCES.find(s => s.pt_br.toLowerCase().includes(p.ptpt.toLowerCase().split(' ')[0])) || PTPT_SENTENCES[0]).pt_br,
  example_zh: (PTPT_SENTENCES.find(s => s.pt_br.toLowerCase().includes(p.ptpt.toLowerCase().split(' ')[0])) || PTPT_SENTENCES[0]).zh
}));

export const PTPT_CALLS = [
  {
    id: 'epcall_01', year: 1, level: 'A1', duration: '约 1 分钟', icon: '☕', mascot: 'leo',
    color: '#E5989B', deep: '#C9777B', sceneTag: '里斯本咖啡', title: '点 bica 与蛋挞', partner: 'Inês (Empregada)',
    turns: [
      { partner_pt: 'Bom dia! O que deseja tomar hoje?', partner_zh: '早上好！今天想喝点什么？',
        replies: [
          { pt: 'Faz favor, uma bica e um pastel de nata.', zh: '劳驾，一杯浓缩咖啡和一个蛋挞。', hint: '里斯本经典组合' },
          { pt: 'Queria um galão e uma sandes mista.', zh: '想要一杯大杯奶咖和火腿奶酪三明治。', hint: 'galão 奶咖' }
        ]
      },
      { partner_pt: 'Com certeza! Quer número de contribuinte na fatura?', partner_zh: '好嘞！发票要填税号（NIF）吗？',
        replies: [
          { pt: 'Sim, por favor, pode pagar com multibanco?', zh: '要的，谢谢！可以刷卡吗？', hint: 'multibanco 刷卡' },
          { pt: 'Não precisa, obrigado. Posso pagar por MB Way?', zh: '不用填了谢谢，能用 MB Way 吗？', hint: 'MB Way 支付' }
        ]
      }
    ]
  },
  {
    id: 'epcall_02', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🚌', mascot: 'sami',
    color: '#6AC3F0', deep: '#49A3D4', sceneTag: '问路出行', title: '问公交 autocarro 与火车站', partner: 'Miguel (Local)',
    turns: [
      { partner_pt: 'Olá! Em que posso ajudar?', partner_zh: '你好！有什么可以帮你的吗？',
        replies: [
          { pt: 'Desculpe, onde fica a paragem de autocarro para o Rossio?', zh: '请问去罗西欧广场的公交站在哪儿？', hint: 'paragem = 车站' },
          { pt: 'Sabe onde posso apanhar o comboio para o Porto?', zh: '请问在哪儿坐去波尔图的火车？', hint: 'comboio = 火车' }
        ]
      },
      { partner_pt: 'Siga sempre em frente e vire à direita na próxima rua.', partner_zh: '一直往前走，下个路口右转就到了。',
        replies: [
          { pt: 'Muito obrigado pela ajuda! Até à próxima!', zh: '非常感谢帮忙！下次见！', hint: '地道礼貌' },
          { pt: 'Perfeito, fica muito longe a pé?', zh: '太好了，走路远不远？', hint: '确认距离' }
        ]
      }
    ]
  },
  {
    id: 'epcall_03', year: 2, level: 'B1', duration: '约 1.5 分钟', icon: '🏠', mascot: 'mia',
    color: '#C2A5F2', deep: '#9F80D6', sceneTag: '租房看房', title: '里斯本租房 arrendamento', partner: 'Sofia (Senhoria)',
    turns: [
      { partner_pt: 'Estou, bom dia! Fala a Sofia.', partner_zh: '喂，早上好！我是索菲亚。',
        replies: [
          { pt: 'Bom dia! Vi o anúncio, ainda tem o apartamento para arrendar?', zh: '早！我看到广告，这套房还能租吗？', hint: 'arrendar 租房' },
          { pt: 'Olá, queria agendar uma visita esta semana.', zh: '你好，我想约这周来看一下房。', hint: '预约看房' }
        ]
      },
      { partner_pt: 'Sim, ainda está disponível! Quer visitar quinta-feira?', partner_zh: '对，还在出租！周四方便来看吗？',
        replies: [
          { pt: 'Sim, ótimo! As despesas estão incluídas na renda?', zh: '太好了！水电费含在房租里吗？', hint: 'despesas / renda' },
          { pt: 'Perfeito! Pode enviar-me a morada por mensagem?', zh: '完美！能把地址发短信给我吗？', hint: 'morada = 地址' }
        ]
      }
    ]
  }
];
