/**
 * 多邻国风格「打电话语音对话」实战剧本库（纯巴葡 pt-BR · 12 大高频真实场景）
 * 每个场景包含 4 轮一来一回自然对话 + 多选项开口引导 + 实时麦克风评测提示！
 */

import { EXTRA_VOICE_CALLS } from './voice-calls-extra.js';

const BASE_VOICE_CALLS = [
  {
    id: 'call_cafe',
    title: '咖啡馆早间点单',
    partner: '卡洛斯（咖啡师）',
    mascot: 'bobo',
    color: '#58CC02',
    deep: '#58A700',
    icon: '☕',
    level: 'T1',
    duration: '约 1 分钟',
    sceneTag: '圣保罗街角',
    turns: [
      {
        partner_pt: 'Oi! Bom dia! Bem-vindo! O que você vai querer hoje?',
        partner_zh: '嗨！早上好！欢迎光临！今天想喝点什么？',
        replies: [
          { pt: 'Bom dia! Você pode me ver um café com leite, por favor?', zh: '早上好！请给我来杯拿铁好吗？', hint: '最地道的点单开场 me ver...' },
          { pt: 'Oi, quero um cafezinho bem quente e um pão de queijo.', zh: '嗨，我要一小杯热浓缩和一份芝士面包。', hint: '经典巴西早餐搭档！' }
        ]
      },
      {
        partner_pt: 'Ótima escolha! Vai querer com açúcar ou sem açúcar?',
        partner_zh: '好选择！要加糖还是不加糖呢？',
        replies: [
          { pt: 'Sem açúcar, por favor.', zh: '不加糖，谢谢。', hint: '巴西咖啡默认甜，提前说最稳。' },
          { pt: 'Só um pouquinho de açúcar, obrigado.', zh: '稍微加一点点糖就好，谢谢。', hint: '柔和地表达分量。' }
        ]
      },
      {
        partner_pt: 'Perfeito! Vai tomar aqui mesmo ou é para viagem?',
        partner_zh: '没问题！在店里喝还是打包带走？',
        replies: [
          { pt: 'É para viagem, estou com um pouco de pressa.', zh: '打包带走，我有点赶时间。', hint: '赶早班实用表达。' },
          { pt: 'Vou tomar aqui perto da janela.', zh: '我就在靠窗的位置喝。', hint: '放松享受咖啡时光！' }
        ]
      },
      {
        partner_pt: 'Ficou quinze reais! Aceita Pix ou cartão?',
        partner_zh: '一共 15 雷亚尔！用 Pix 还是刷卡？',
        replies: [
          { pt: 'Vou pagar no Pix! Já te mostro o comprovante.', zh: '我用 Pix 付！马上给你看凭证。', hint: '巴西国民支付秒搞定。' },
          { pt: 'Pode ser no crédito por aproximação.', zh: '刷信用卡感应支付就行。', hint: 'NFC 挥卡很方便。' }
        ]
      }
    ]
  },
  {
    id: 'call_uber',
    title: '打电话协调网约车',
    partner: '拉斐尔（司机）',
    mascot: 'sami',
    color: '#1CB0F6',
    deep: '#1899D6',
    icon: '🚕',
    level: 'T1',
    duration: '约 1 分钟',
    sceneTag: '机场出发',
    turns: [
      {
        partner_pt: 'Alô! Tudo bem? Sou o motorista do Uber. Onde você está?',
        partner_zh: '喂！你好！我是网约车司机，你现在在哪个位置？',
        replies: [
          { pt: 'Oi! Estou bem na frente da entrada principal.', zh: '嗨！我就在正门入口前面。', hint: '巴西接电话常喊 Alô!' },
          { pt: 'Estou na esquina perto da farmácia.', zh: '我在药店旁边的拐角处。', hint: '报地标最容易找到彼此。' }
        ]
      },
      {
        partner_pt: 'Ah, achei! Chego aí em dois minutinhos. Tem mala grande?',
        partner_zh: '啊，找到了！我两分钟到。你有大行李箱吗？',
        replies: [
          { pt: 'Tenho sim, pode abrir o porta-malas quando chegar?', zh: '有的，到了能开一下后备厢吗？', hint: '礼貌提前提醒司机。' },
          { pt: 'Não, só uma mochila pequena.', zh: '没有，就一个小双肩包。', hint: '轻松回复。' }
        ]
      },
      {
        partner_pt: 'Beleza! Estou indo para o aeroporto pelo caminho mais rápido, tá?',
        partner_zh: '好嘞！我走最快的路线去机场，行吧？',
        replies: [
          { pt: 'Perfeito, estou com bastante pressa!', zh: '太好了，我挺赶时间的！', hint: '确认路线表达感谢。' },
          { pt: 'Pode ir tranquilo, obrigado pela força.', zh: '慢慢开就行，谢谢你啦。', hint: '巴西最暖心的肯定语。' }
        ]
      },
      {
        partner_pt: 'Cheguei! Estou num carro prata com a placa final sete.',
        partner_zh: '我到了！银色车，尾号 7。',
        replies: [
          { pt: 'Tô vendo você, já estou entrando!', zh: '看到你了，我现在就上车！', hint: 'tô vendo = 我正看见呢。' },
          { pt: 'Valeu! Já vou descer agora.', zh: '谢啦！我这就过去。', hint: '自然收尾。' }
        ]
      }
    ]
  },
  {
    id: 'call_ifood',
    title: '接听外卖小哥电话',
    partner: '蒂亚戈（骑手）',
    mascot: 'mia',
    color: '#FF9600',
    deep: '#E07B00',
    icon: '🛵',
    level: 'T2',
    duration: '约 1 分钟',
    sceneTag: '居家外卖',
    turns: [
      {
        partner_pt: 'Alô! Boa noite! Cheguei com o seu pedido do iFood aqui na portaria.',
        partner_zh: '喂！晚上好！你的 iFood 外卖送到门卫这儿了。',
        replies: [
          { pt: 'Boa noite! Já estou descendo agora mesmo.', zh: '晚上好！我现在立刻下楼。', hint: '最常用的回应。' },
          { pt: 'Pode deixar na portaria, por favor?', zh: '麻烦放门卫处可以吗？', hint: '没空下楼时的经典要求。' }
        ]
      },
      {
        partner_pt: 'Só confirma o código de entrega: são os quatro últimos dígitos do celular.',
        partner_zh: '确认一下收货码：是你手机号最后四位数字。',
        replies: [
          { pt: 'Claro, é dois, cinco, oito, zero!', zh: '当然，是 2、5、8、0！', hint: '练一遍巴西数字口语。' },
          { pt: 'Já mandei os números lá no chat do aplicativo.', zh: '我已经把数字发在 App 聊天里了。', hint: '稳妥清晰的表达。' }
        ]
      },
      {
        partner_pt: 'Show! Conferi aqui, está certinho. Bom apetite!',
        partner_zh: '赞！核对无误。祝你用餐愉快！',
        replies: [
          { pt: 'Muito obrigado! Boa noite e bom trabalho!', zh: '非常感谢！晚安，工作顺利！', hint: '巴西人很喜欢听 bom trabalho!' },
          { pt: 'Valeu demais, cuidado na chuva!', zh: '太谢啦，下雨天路上小心！', hint: '超有温度的告别。' }
        ]
      }
    ]
  },
  {
    id: 'call_rent',
    title: '打电话咨询租房看房',
    partner: '玛丽安娜（中介）',
    mascot: 'leo',
    color: '#CE82FF',
    deep: '#A568CC',
    icon: '🏠',
    level: 'T2',
    duration: '约 1.5 分钟',
    sceneTag: '圣保罗租房',
    turns: [
      {
        partner_pt: 'Olá, bom dia! Você ligou sobre o apartamento perto do metrô?',
        partner_zh: '你好，早上好！你是打电话问地铁旁那套公寓的吗？',
        replies: [
          { pt: 'Isso mesmo! Ele ainda está disponível?', zh: '对的对的！那套房子还在出租吗？', hint: 'isso mesmo = 正是如此。' },
          { pt: 'Sim! Queria saber o valor com condomínio.', zh: '是的！我想问下包含物业费的总价。', hint: '直击重点。' }
        ]
      },
      {
        partner_pt: 'Está sim! O aluguel é três mil com condomínio incluído e já vem mobiliado.',
        partner_zh: '还在！房租 3000 雷亚尔含物业，而且带家具。',
        replies: [
          { pt: 'Ótimo! Vocês aceitam caução em vez de fiador?', zh: '太好了！能用押金替代担保人吗？', hint: '外国人租房灵魂问题。' },
          { pt: 'Que legal! E pega sol de manhã?', zh: '不错呀！早上采光好吗？', hint: '内行看房必问。' }
        ]
      },
      {
        partner_pt: 'Aceitamos sim! Podemos agendar uma visita para sábado às dez?',
        partner_zh: '可以的！咱们约周六上午十点看房怎么样？',
        replies: [
          { pt: 'Fechou! Pode me mandar o endereço no Zap?', zh: '说定了！能把地址发我 WhatsApp 吗？', hint: '自然推进下一步。' },
          { pt: 'Prefiro às onze, se puder.', zh: '方便的话十一点更好。', hint: '礼貌调整时间。' }
        ]
      }
    ]
  },
  {
    id: 'call_doctor',
    title: '预约牙医诊所时间',
    partner: '朱莉娅（前台）',
    mascot: 'leo',
    color: '#FF4B4B',
    deep: '#EA2B2B',
    icon: '🩺',
    level: 'T2',
    duration: '约 1.5 分钟',
    sceneTag: '医疗预约',
    turns: [
      {
        partner_pt: 'Clínica Vida, boa tarde! Como posso ajudar você hoje?',
        partner_zh: '生命诊所，下午好！今天有什么可以帮您？',
        replies: [
          { pt: 'Boa tarde! Gostaria de marcar uma consulta com o dentista.', zh: '下午好！我想预约看牙医。', hint: 'gostaria de 非常礼貌。' },
          { pt: 'Oi, preciso remarcar minha consulta para sexta.', zh: '嗨，我需要把预约改到周五。', hint: '改期高频句。' }
        ]
      },
      {
        partner_pt: 'Claro! Temos horário disponível quinta às quinze horas. Fica bom?',
        partner_zh: '当然！周四下午三点有空档，可以吗？',
        replies: [
          { pt: 'Fica ótimo! Vocês aceitam o meu plano de saúde?', zh: '太好了！你们收我的医疗保险吗？', hint: '顺便确认医保。' },
          { pt: 'Perfeito! Preciso levar algum documento?', zh: '没问题！需要带什么证件吗？', hint: '提前确认不白跑。' }
        ]
      },
      {
        partner_pt: 'Sim, só trazer um documento com foto e a carteirinha do plano!',
        partner_zh: '带个带照片的证件和医保卡就行！',
        replies: [
          { pt: 'Combinado! Obrigado pela atenção.', zh: '说好了！谢谢你的耐心服务。', hint: '优雅收尾。' },
          { pt: 'Pode confirmar o horário pelo WhatsApp também?', zh: '也能在 WhatsApp 上帮我确认下时间吗？', hint: '巴西诊所标配习惯。' }
        ]
      }
    ]
  },
  {
    id: 'call_friend',
    title: '巴西朋友约周末烤肉',
    partner: '佩德罗（好友）',
    mascot: 'sami',
    color: '#F59E0B',
    deep: '#D97706',
    icon: '🥩',
    level: 'T2',
    duration: '约 1 分钟',
    sceneTag: '周末聚会',
    turns: [
      {
        partner_pt: 'E aí, beleza? Faz tempo que a gente não se vê! Bora um churrasco sábado?',
        partner_zh: '嘿，近况咋样？好久没见啦！周六一起烤肉走起不？',
        replies: [
          { pt: 'Bora demais! Que horas vai começar?', zh: '必须走起！几点开始呀？', hint: '超热情的巴西回应！' },
          { pt: 'Nossa, que saudade! Quero muito ir!', zh: '天呐好想大家！我超级想去！', hint: '用 saudade 一秒拉满亲切感。' }
        ]
      },
      {
        partner_pt: 'A partir do meio-dia! Vai ter música boa e cerveja trincando.',
        partner_zh: '中午 12 点就开始！有好听的音乐和冰透了的啤酒。',
        replies: [
          { pt: 'Quer que eu leve alguma coisa? Um suco ou pão de alho?', zh: '要我带点什么吗？果汁还是蒜香面包？', hint: '去巴西人家里做客必问！' },
          { pt: 'Posso convidar um amigo meu também?', zh: '我也能叫上一个朋友一起来吗？', hint: '巴西人最爱热闹。' }
        ]
      },
      {
        partner_pt: 'Fica à vontade! Traz só a sua energia boa e chega com fome!',
        partner_zh: '别客气！带上好心情空着肚子来就行！',
        replies: [
          { pt: 'Fechou! Sábado eu chego lá!', zh: '说定了！周六准时到！', hint: '开心敲定聚会。' },
          { pt: 'Me manda a localização no Zap, até sábado!', zh: '把定位发我 WhatsApp 哈，周六见！', hint: '地道收尾。' }
        ]
      }
    ]
  },
  {
    id: 'call_work',
    title: '职场 5 分钟站会同步',
    partner: '布鲁娜（产品经理）',
    mascot: 'bobo',
    color: '#2B70C9',
    deep: '#1E5296',
    icon: '💼',
    level: 'T3',
    duration: '约 1.5 分钟',
    sceneTag: '线上 Daily',
    turns: [
      {
        partner_pt: 'Oi! Consegue me ouvir e ver bem? Podemos começar a call?',
        partner_zh: '嗨！能听清和看到我吗？我们可以开始通话了吗？',
        replies: [
          { pt: 'Sim, tudo ótimo! Vou compartilhar minha tela agora.', zh: '可以，一切清晰！我现在共享屏幕。', hint: '远程会议标准开场。' },
          { pt: 'Desculpa, meu microfone estava no mudo! Tudo certo agora.', zh: '抱歉刚才静音了！现在没问题。', hint: '超真实的线上小插曲。' }
        ]
      },
      {
        partner_pt: 'Show! Como está o andamento da entrega para sexta-feira?',
        partner_zh: '太好了！周五要交付的进度目前怎么样了？',
        replies: [
          { pt: 'Está andando bem! Vamos entregar antes do prazo.', zh: '进展顺利！咱们能提前完成交付。', hint: '给团队吃定心丸。' },
          { pt: 'Tivemos um pequeno bloqueio, mas já estou resolvendo.', zh: '遇到一个小卡点，不过我正在解决了。', hint: '透明汇报风险。' }
        ]
      },
      {
        partner_pt: 'Excelente! Ficou alguma dúvida sobre os próximos passos?',
        partner_zh: '非常棒！关于接下来的步骤还有疑问吗？',
        replies: [
          { pt: 'Nenhuma dúvida! Te mando o resumo por e-mail.', zh: '没问题！我把纪要邮件发你。', hint: '专业闭环。' },
          { pt: 'Tudo alinhado! Obrigado pelo retorno rápido.', zh: '全部对齐！谢谢你这么快反馈。', hint: '地道巴西职场结语。' }
        ]
      }
    ]
  },
  {
    id: 'call_hotel',
    title: '酒店前台报修空调',
    partner: '安东尼奥（前台）',
    mascot: 'mia',
    color: '#00CD9C',
    deep: '#00A37B',
    icon: '🏨',
    level: 'T1',
    duration: '约 1 分钟',
    sceneTag: '酒店客房',
    turns: [
      {
        partner_pt: 'Recepção, boa noite! Em que posso ajudar?',
        partner_zh: '这里是前台，晚上好！请问有什么需要帮忙？',
        replies: [
          { pt: 'Boa noite! O ar-condicionado do meu quarto não está gelando.', zh: '晚上好！我房间的空调不制冷了。', hint: 'gelando 表达制冷超地道。' },
          { pt: 'Oi, não está saindo água quente no chuveiro.', zh: '嗨，浴室花洒不出热水了。', hint: '酒店常见报修。' }
        ]
      },
      {
        partner_pt: 'Sinto muito por isso! Qual é o número do seu quarto?',
        partner_zh: '非常抱歉给您带来不便！请问您房号是多少？',
        replies: [
          { pt: 'É o quarto cinco zero dois.', zh: '是 502 号房间。', hint: '逐位报房号清晰不易错。' },
          { pt: 'Estou no quarto oito zero quatro, pode mandar alguém olhar?', zh: '我在 804，能派人来看看吗？', hint: '礼貌推进解决。' }
        ]
      },
      {
        partner_pt: 'Já vou chamar a manutenção agora mesmo. Precisa de mais alguma coisa?',
        partner_zh: '我现在就叫维修人员上去。还需要别的什么吗？',
        replies: [
          { pt: 'Se puder mandar mais duas toalhas, agradeço muito!', zh: '如果能顺便多送两条毛巾，太感谢了！', hint: '一举两得。' },
          { pt: 'Só isso mesmo, muito obrigado!', zh: '就这些，非常感谢！', hint: '礼貌结束。' }
        ]
      }
    ]
  },
  {
    id: 'call_pharmacy',
    title: '药店咨询买药',
    partner: '费尔南达（药师）',
    mascot: 'leo',
    color: '#FF4B4B',
    deep: '#EA2B2B',
    icon: '💊',
    level: 'T1',
    duration: '约 1 分钟',
    sceneTag: '街区药店',
    turns: [
      {
        partner_pt: 'Olá! Está procurando algum remédio em especial?',
        partner_zh: '你好！是在找什么特定的药吗？',
        replies: [
          { pt: 'Preciso de um remédio para gripe e dor de cabeça.', zh: '我需要感冒药和止头痛的药。', hint: '清晰描述症状。' },
          { pt: 'Estou com a garganta um pouco inflamada.', zh: '我嗓子有点发炎。', hint: '常见不适。' }
        ]
      },
      {
        partner_pt: 'Entendi. Você tem alguma alergia a medicamentos?',
        partner_zh: '明白了。你对什么药物过敏吗？',
        replies: [
          { pt: 'Sou alérgico a penicilina.', zh: '我对青霉素过敏。', hint: '关键安全声明！' },
          { pt: 'Não tenho nenhuma alergia, mas prefiro opção genérica.', zh: '不过敏，但我更想要性价比高的仿制药。', hint: '巴西药店 genérico 便宜一半！' }
        ]
      },
      {
        partner_pt: 'Perfeito! Tome de oito em oito horas depois de comer. Melhoras!',
        partner_zh: '好！饭后每 8 小时吃一次。早日康复！',
        replies: [
          { pt: 'Muito obrigado pela ajuda! Esse dá sono?', zh: '谢谢帮忙！这个药吃了会犯困吗？', hint: '超级实用的追问！' },
          { pt: 'Obrigado, já estou me sentindo melhor!', zh: '谢谢，感觉好多了！', hint: '礼貌收尾。' }
        ]
      }
    ]
  },
  {
    id: 'call_bank',
    title: '银行客服咨询 Pix 限额',
    partner: '马特乌斯（客服）',
    mascot: 'bobo',
    color: '#1CB0F6',
    deep: '#1899D6',
    icon: '🏦',
    level: 'T3',
    duration: '约 1.5 分钟',
    sceneTag: '数字银行',
    turns: [
      {
        partner_pt: 'Central de atendimento, boa tarde! Qual é a sua dúvida hoje?',
        partner_zh: '客服中心，下午好！今天有什么疑问？',
        replies: [
          { pt: 'Quero saber qual é o limite diário do meu Pix.', zh: '我想查询一下我 Pix 的每日转账限额。', hint: '精准提问。' },
          { pt: 'Meu aplicativo do banco travou e não consigo entrar.', zh: '我的银行 App 卡死了登录不上去。', hint: '常见问题。' }
        ]
      },
      {
        partner_pt: 'Certo! Você consegue consultar e ajustar direto nas configurações do app.',
        partner_zh: '好的！你可以直接在 App 设置里查询和调整限额。',
        replies: [
          { pt: 'Entendi! Tem alguma taxa para transferir pelo Pix?', zh: '明白了！用 Pix 转账收手续费吗？', hint: '个人通常免费。' },
          { pt: 'E quanto tempo leva para aprovar o novo limite?', zh: '新限额大概要多久审核通过？', hint: '追问时效。' }
        ]
      },
      {
        partner_pt: 'Para pessoa física é grátis! E pode levar até vinte e quatro horas por segurança.',
        partner_zh: '个人用户免费！出于安全考虑，新限额最长 24 小时生效。',
        replies: [
          { pt: 'Agora ficou super claro, obrigado pelo atendimento!', zh: '现在清楚多了，感谢你的服务！', hint: '得体结束通话。' },
          { pt: 'Vou ajustar lá agora, valeu!', zh: '我现在就去调整，谢啦！', hint: '轻松告别。' }
        ]
      }
    ]
  },
  {
    id: 'call_market',
    title: '露天集市买水果砍价',
    partner: '阿松大哥（摊主）',
    mascot: 'sami',
    color: '#58CC02',
    deep: '#58A700',
    icon: '🥭',
    level: 'T1',
    duration: '约 1 分钟',
    sceneTag: '周末 Feira',
    turns: [
      {
        partner_pt: 'Chega mais, amigo! Hoje a manga e o abacate estão docinhos!',
        partner_zh: '过来瞧瞧啊朋友！今天的芒果和牛油果可甜了！',
        replies: [
          { pt: 'Que legal! Quanto está o quilo da manga?', zh: '太棒啦！芒果多少钱一公斤？', hint: '热情回应摊主！' },
          { pt: 'Esse abacate está maduro para comer hoje?', zh: '这个牛油果今天熟了能吃吗？', hint: '买果必备句。' }
        ]
      },
      {
        partner_pt: 'Está dez reais o quilo! Se levar dois, faço um precinho!',
        partner_zh: '10 雷亚尔一公斤！拿两公斤的话给你算便宜点！',
        replies: [
          { pt: 'Fechou! Me vê dois quilos, então!', zh: '成交！那就给我称两公斤吧！', hint: 'fechou 是最爽快的巴西成交词。' },
          { pt: 'Aceita Pix? Quero levar mais umas bananas.', zh: '收 Pix 吗？我还想再拿点香蕉。', hint: '顺畅加购。' }
        ]
      },
      {
        partner_pt: 'Aceito sim! E ainda te mando um limão de brinde!',
        partner_zh: '收的！再送你一颗柠檬当赠品！',
        replies: [
          { pt: 'Nossa, valeu demais! Você é ótimo!', zh: '哇塞太谢啦！你人真好！', hint: '体验满满巴西市井人情味。' },
          { pt: 'Semana que vem eu volto aqui!', zh: '下周我还来光顾！', hint: '熟客养成！' }
        ]
      }
    ]
  },
  {
    id: 'call_restaurant',
    title: '餐厅订位与推荐菜',
    partner: '加布里埃尔（领位）',
    mascot: 'mia',
    color: '#CE82FF',
    deep: '#A568CC',
    icon: '🍽️',
    level: 'T1',
    duration: '约 1 分钟',
    sceneTag: '晚餐预订',
    turns: [
      {
        partner_pt: 'Restaurante Paulista, boa tarde! Gostaria de fazer uma reserva?',
        partner_zh: '保利斯塔餐厅，下午好！请问您想订位吗？',
        replies: [
          { pt: 'Sim! Uma mesa para dois hoje às oito da noite.', zh: '是的！今晚八点两人桌。', hint: '清晰交代人数和时间。' },
          { pt: 'Oi, queria confirmar minha reserva no nome de Lin.', zh: '嗨，我想确认下我用 Lin 订的座位。', hint: '复核预订。' }
        ]
      },
      {
        partner_pt: 'Perfeito! Prefere área interna ou na varanda?',
        partner_zh: '好的！您更喜欢室内还是露台？',
        replies: [
          { pt: 'Na varanda se não estiver chovendo!', zh: '如果不下雨的话坐露台吧！', hint: '灵活自然。' },
          { pt: 'Interna com ar-condicionado, por favor.', zh: '坐室内有空调的地方，谢谢。', hint: '清爽舒适。' }
        ]
      },
      {
        partner_pt: 'Combinado! Nossa picanha ao ponto está incrível hoje!',
        partner_zh: '说定了！今天我们的五分熟牛排绝了！',
        replies: [
          { pt: 'Que delícia! Já vou chegar com muita fome!', zh: '太诱人了！我会饿着肚子准时到！', hint: '幽默又地道！' },
          { pt: 'Obrigado, até logo!', zh: '谢谢，待会见！', hint: '简短礼貌。' }
        ]
      }
    ]
  }
];

const YEAR_MAP = {
  call_cafe: 1, call_uber: 1, call_hotel: 1, call_pharmacy: 1, call_market: 1, call_restaurant: 1,
  call_ifood: 2, call_rent: 2, call_doctor: 2, call_friend: 2, call_work: 2, call_bank: 2
};

export const VOICE_CALLS = [
  ...BASE_VOICE_CALLS.map(c => ({ ...c, year: c.year || YEAR_MAP[c.id] || 1 })),
  ...EXTRA_VOICE_CALLS
];
