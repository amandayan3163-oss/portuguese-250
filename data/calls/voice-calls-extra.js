/**
 * 语音通话剧本扩展库（纯巴葡 pt-BR · 24 套全新场景：补齐总计 36 套！）
 * 按三年计划分布：Y1 生存 6 套 + Y2 生活与职场 8 套 + Y3 深度社交与文化 10 套
 */

export const EXTRA_VOICE_CALLS = [
  // === Y1 生存补齐 (6 套，与原有 6 套 T1/T2 基础组成 Y1=12 套) ===
  {
    id: 'call_airport_luggage', year: 1, title: '机场行李延误申报', partner: '维托尔（地勤）', mascot: 'bobo', color: '#1CB0F6', deep: '#1899D6', icon: '🧳', level: 'T1', duration: '约 1 分钟', sceneTag: '机场大厅',
    turns: [
      { partner_pt: 'Boa tarde! Posso ajudar? Qual é o problema com a sua bagagem?', partner_zh: '下午好！请问有什么可以帮忙？您的行李怎么了？', replies: [
        { pt: 'Minha mala não apareceu na esteira do voo.', zh: '我的行李箱没出现在航班转盘上。', hint: '机场丢失行李第一句。' },
        { pt: 'Acho que minha bagagem atrasou na conexão.', zh: '我觉得我的行李在中转时延误了。', hint: 'conexão = 转机。' }
      ]},
      { partner_pt: 'Sinto muito! Pode me mostrar a etiqueta da mala e o passaporte?', partner_zh: '真抱歉！能出示一下行李条和护照吗？', replies: [
        { pt: 'Claro, aqui está o comprovante e meu passaporte.', zh: '当然，这是行李凭条和我的护照。', hint: '随身保管好行李贴纸。' },
        { pt: 'Está tudo aqui no celular também.', zh: '手机里也存了一份。', hint: '电子备份很稳。' }
      ]},
      { partner_pt: 'Encontramos no sistema! Entregamos no seu hotel amanhã cedo.', partner_zh: '系统里找到了！明天一早送到您的酒店。', replies: [
        { pt: 'Que alívio! Muito obrigado pela rapidez.', zh: '太安心了！非常感谢你的效率。', hint: '礼貌道谢。' },
        { pt: 'Pode me confirmar o endereço de entrega no Zap?', zh: '能在 WhatsApp 上确认下配送地址吗？', hint: '留好联络方式。' }
      ]}
    ]
  },
  {
    id: 'call_sim', year: 1, title: '办理巴西手机卡与流量', partner: '卡米拉（店员）', mascot: 'sami', color: '#58CC02', deep: '#58A700', icon: '📱', level: 'T1', duration: '约 1 分钟', sceneTag: '营业厅',
    turns: [
      { partner_pt: 'Oi! Bem-vindo! Você quer um chip pré-pago ou plano mensal?', partner_zh: '嗨欢迎！你想办预付费卡还是月租套餐？', replies: [
        { pt: 'Quero um chip pré-pago com bastante internet.', zh: '我想办一张流量多一点的预付费卡。', hint: '游客短期最方便。' },
        { pt: 'Qual plano compensa mais para quem usa muito mapa?', zh: '经常用导航的话哪个套餐更划算？', hint: 'compensa mais = 更值。' }
      ]},
      { partner_pt: 'Esse aqui tem vinte gigas e WhatsApp ilimitado por trinta reais!', partner_zh: '这款 30 雷亚尔含 20G 流量和无限 WhatsApp！', replies: [
        { pt: 'Perfeito, vou levar esse! Aceita passaporte para ativar?', zh: '太合适了就办这个！激活能用护照吗？', hint: '外国游客常用护照登记。' },
        { pt: 'Ótimo preço! Pode ativar agora mesmo?', zh: '价格真好！能现在就帮我激活吗？', hint: '当场测试信号。' }
      ]},
      { partner_pt: 'Prontinho! Já está funcionando. Precisa testar alguma ligação?', partner_zh: '搞定！已经能用了。需要测一下通话吗？', replies: [
        { pt: 'Já entrou sinal 5G! Valeu demais!', zh: '已经显示 5G 信号啦！太谢了！', hint: '开心收尾。' },
        { pt: 'Tudo certo agora, muito obrigado!', zh: '一切搞定，非常感谢！', hint: '自然礼貌。' }
      ]}
    ]
  },
  {
    id: 'call_barber', year: 1, title: '理发店沟通发型长度', partner: '迪奥戈（理发师）', mascot: 'sami', color: '#FF9600', deep: '#E07B00', icon: '✂️', level: 'T1', duration: '约 1 分钟', sceneTag: '街角发廊',
    turns: [
      { partner_pt: 'Fala, amigo! Como você quer cortar hoje?', partner_zh: '嗨朋友！今天想怎么剪？', replies: [
        { pt: 'Só dar uma aparada nas pontas, sem tirar muito.', zh: '只要稍微修修发尾，别剪太短。', hint: '理发保命神句！' },
        { pt: 'Mais curto nas laterais e um pouco mais cheio em cima.', zh: '两边剪短点，顶上留厚一点。', hint: '男生经典描述。' }
      ]},
      { partner_pt: 'Beleza! Quer lavar antes ou já vamos direto?', partner_zh: '好嘞！先洗头还是直接开剪？', replies: [
        { pt: 'Pode lavar rapidinho, por favor.', zh: '麻烦先快速洗一下，谢谢。', hint: '舒服享受。' },
        { pt: 'Pode ir direto mesmo, estou com pressa.', zh: '直接剪就行，我有点赶时间。', hint: '高效沟通。' }
      ]},
      { partner_pt: 'Olha no espelho: ficou do jeito que você imaginava?', partner_zh: '照照镜子：是你想要的效果吗？', replies: [
        { pt: 'Ficou ótimo! Adorei o resultado!', zh: '太棒了！超满意这个效果！', hint: '热情点赞。' },
        { pt: 'Dá para acertar só um pouquinho aqui na frente?', zh: '前面这里能再稍微修齐一点点吗？', hint: '礼貌提微调。' }
      ]}
    ]
  },
  {
    id: 'call_post', year: 1, title: '邮局寄国际包裹', partner: '罗德里戈（柜员）', mascot: 'mia', color: '#FFC800', deep: '#E0A800', icon: '📦', level: 'T1', duration: '约 1 分钟', sceneTag: 'Correios 邮局',
    turns: [
      { partner_pt: 'Boa tarde! Vai enviar carta ou encomenda hoje?', partner_zh: '下午好！今天要寄信还是寄包裹？', replies: [
        { pt: 'Quero enviar esta caixa pequena para a China.', zh: '我想把这个小箱子寄到中国。', hint: '清晰告知目的地。' },
        { pt: 'Preciso saber quanto fica o frete expresso.', zh: '我想问下特快运费大概多少钱。', hint: '先询价再决定。' }
      ]},
      { partner_pt: 'Vou pesar aqui… deu um quilo. Quer adicionar seguro?', partner_zh: '我称一下……1 公斤。需要加保价吗？', replies: [
        { pt: 'Sim, prefiro ir com seguro por precaução.', zh: '要的，保险起见加上保价吧。', hint: '贵重物品推荐。' },
        { pt: 'Não precisa, pode enviar no modo econômico mesmo.', zh: '不用了，发普通经济渠道就行。', hint: '省钱实用。' }
      ]},
      { partner_pt: 'Aqui está o código de rastreio para acompanhar online!', partner_zh: '这是物流追踪单号，可以网上查询进度！', replies: [
        { pt: 'Muito obrigado! Tenha um ótimo dia.', zh: '非常感谢！祝你今天愉快。', hint: '礼貌告别。' },
        { pt: 'Perfeito, vou salvar a foto do comprovante.', zh: '太好了，我拍张凭证留存。', hint: '好习惯。' }
      ]}
    ]
  },
  {
    id: 'call_gym', year: 1, title: '健身房咨询办卡', partner: '蕾拉（顾问）', mascot: 'bobo', color: '#00CD9C', deep: '#00A37B', icon: '💪', level: 'T1', duration: '约 1 分钟', sceneTag: '社区健身房',
    turns: [
      { partner_pt: 'Oi! Quer conhecer a nossa academia ou fazer aula teste?', partner_zh: '嗨！想参观我们健身房还是体验一节试课？', replies: [
        { pt: 'Quero saber os valores e o horário de funcionamento.', zh: '我想了解一下价格和营业时间。', hint: '办卡必问。' },
        { pt: 'Tem aula experimental grátis hoje?', zh: '今天有免费体验课吗？', hint: '先体验再报名。' }
      ]},
      { partner_pt: 'Abrimos das seis às vinte e duas! E temos plano sem fidelidade.', partner_zh: '我们早六点到晚十点营业！还有无绑定合约的月卡。', replies: [
        { pt: 'Que legal! Sem fidelidade fica bem tranquilo para mim.', zh: '太棒了！没有合约绑定对我很方便。', hint: 'fidelidade = 绑定合约期。' },
        { pt: 'Ótimo horário! Vou começar na segunda-feira.', zh: '时间真不错！我周一就来开始练。', hint: '立下 flag！' }
      ]},
      { partner_pt: 'Combinado! Traz tênis confortável e uma garrafinha de água.', partner_zh: '说定了！记得带双舒服的运动鞋和水壶。', replies: [
        { pt: 'Pode deixar! Até segunda!', zh: '放心！周一见！', hint: '爽快收尾。' },
        { pt: 'Valeu pela atenção!', zh: '谢谢你的耐心介绍！', hint: '亲切致谢。' }
      ]}
    ]
  },
  {
    id: 'call_train', year: 1, title: '车站询问换乘站台', partner: '埃里克（站务）', mascot: 'sami', color: '#2B70C9', deep: '#1E5296', icon: '🚇', level: 'T1', duration: '约 1 分钟', sceneTag: '地铁枢纽',
    turns: [
      { partner_pt: 'Pois não! Precisa de orientação sobre qual linha?', partner_zh: '您好！需要帮您指引哪条地铁线？', replies: [
        { pt: 'Onde faço a baldeação para a linha amarela?', zh: '我在哪里换乘黄线地铁？', hint: '核心问路句。' },
        { pt: 'Qual lado vai para a Avenida Paulista?', zh: '哪一边是去保利斯塔大道的方向？', hint: '确认列车方向。' }
      ]},
      { partner_pt: 'Desce na próxima escada e segue as placas amarelas até o fundo.', partner_zh: '从前面楼梯下去，顺着黄色指示牌一直走到头。', replies: [
        { pt: 'Ah, super fácil! O trem passa de quanto em quanto tempo?', zh: '啊，超好找！地铁大概多久一班？', hint: '问发车间隔。' },
        { pt: 'Preciso pagar outra passagem na troca?', zh: '换乘还需要再刷一次票吗？', hint: '实用追问。' }
      ]},
      { partner_pt: 'Não precisa pagar de novo, e o trem passa a cada quatro minutos!', partner_zh: '不用再买票，每 4 分钟就有一班！', replies: [
        { pt: 'Perfeito! Muito obrigado pela ajuda!', zh: '太好了！非常感谢你的帮忙！', hint: '礼貌道谢。' },
        { pt: 'Valeu, bom trabalho para você!', zh: '谢啦，祝你工作顺利！', hint: '地道温暖。' }
      ]}
    ]
  },

  // === Y2 生活与职场 (10 套，与原有 2 套 Y2 组成 Y2=12 套) ===
  {
    id: 'call_plumber', year: 2, title: '急叫电工/水管工上门', partner: '塞萨尔（师傅）', mascot: 'mia', color: '#FF9600', deep: '#E07B00', icon: '🔧', level: 'T2', duration: '约 1.5 分钟', sceneTag: '居家维修',
    turns: [
      { partner_pt: 'Alô! Você mandou mensagem sobre o chuveiro e o vazamento?', partner_zh: '喂！你是发消息说热水器和漏水的事吗？', replies: [
        { pt: 'Sim! Está vazando água embaixo da pia da cozinha.', zh: '是的！厨房水槽下面正在漏水。', hint: '直接说明故障。' },
        { pt: 'Isso, e o chuveiro queimou ontem à noite.', zh: '对的，而且电淋浴头昨晚烧坏了。', hint: '巴西常见报修。' }
      ]},
      { partner_pt: 'Consigo passar aí hoje às duas. Você pode mandar uma foto da peça?', partner_zh: '我今天两点能过去看看。能发张配件照片吗？', replies: [
        { pt: 'Já mando no Zap! Quanto fica mais ou menos o orçamento?', zh: '马上发 WhatsApp！大概报价多少钱？', hint: '先问大概价。' },
        { pt: 'Perfeito, às duas eu estou em casa esperando.', zh: '太好了，两点我正好在家等你。', hint: '确认上门时间。' }
      ]},
      { partner_pt: 'Combinado! Chegando aí eu confirmo tudo direitinho com você.', partner_zh: '说定了！到了我再跟你详细核对费用。', replies: [
        { pt: 'Ótimo, até às duas então!', zh: '好咧，那两点见！', hint: '爽快收尾。' },
        { pt: 'Obrigado por vir tão rápido!', zh: '谢谢你这么快就赶过来！', hint: '表达感激。' }
      ]}
    ]
  },
  {
    id: 'call_refund', year: 2, title: '网购缺件申请退款', partner: '塔蒂（售后）', mascot: 'mia', color: '#FF4B4B', deep: '#EA2B2B', icon: '🧾', level: 'T2', duration: '约 1.5 分钟', sceneTag: '电商客服',
    turns: [
      { partner_pt: 'Atendimento da loja, bom dia! Em que posso ajudar com seu pedido?', partner_zh: '店铺客服早上好！您的订单需要什么帮助？', replies: [
        { pt: 'Veio faltando um item na minha caixa.', zh: '我收到的箱子里少了一样东西。', hint: '说清问题。' },
        { pt: 'O produto chegou quebrado e quero trocar ou reembolsar.', zh: '商品收到就坏了，我想换货或退款。', hint: '合法维权。' }
      ]},
      { partner_pt: 'Desculpe o transtorno! Prefere receber o novo item ou o estorno no cartão?', partner_zh: '抱歉给您添麻烦了！您想补发新品还是原路退卡？', replies: [
        { pt: 'Prefiro o reembolso mesmo, obrigado.', zh: '我还是想退款吧，谢谢。', hint: '清晰选择。' },
        { pt: 'Pode mandar o item que faltou sem cobrar frete?', zh: '能免费给我补发缺的那件吗？', hint: '确认免运费。' }
      ]},
      { partner_pt: 'Anotado! O prazo é de três dias úteis. Te mando o protocolo no e-mail.', partner_zh: '记下了！三个工作日内处理完，单号发您邮箱。', replies: [
        { pt: 'Perfeito, fico aguardando a confirmação!', zh: '好的，我等您确认邮件！', hint: '礼貌闭环。' },
        { pt: 'Muito obrigado pela solução rápida!', zh: '非常感谢这么快解决！', hint: '温和有力。' }
      ]}
    ]
  },
  {
    id: 'call_neighbor', year: 2, title: '找物业礼貌沟通噪音', partner: '若昂（业委会）', mascot: 'leo', color: '#CE82FF', deep: '#A568CC', icon: '🏢', level: 'T2', duration: '约 1.5 分钟', sceneTag: '公寓物业',
    turns: [
      { partner_pt: 'Olá, síndico falando! Está tudo bem aí no seu apartamento?', partner_zh: '你好，我是物业负责人！你住处那边都还好吗？', replies: [
        { pt: 'Oi, tudo bem, só queria avisar sobre o barulho da obra cedo.', zh: '嗨都挺好，就是想反映下早上装修声太早了。', hint: '先肯定再温和提意见。' },
        { pt: 'O apartamento de cima estava com música muito alta de madrugada.', zh: '楼上半夜音乐放得太大声了。', hint: '冷静陈述事实。' }
      ]},
      { partner_pt: 'Obrigado por avisar! Vou falar com eles com calma para respeitar o horário.', partner_zh: '谢谢反馈！我会礼貌地去跟他们沟通遵守规定时间。', replies: [
        { pt: 'Agradeço muito, não quero criar clima ruim com ninguém.', zh: '太感谢了，我也不想跟邻里闹僵。', hint: '超高情商的缓冲句！' },
        { pt: 'Perfeito, só queria dormir tranquilo essa semana.', zh: '太好了，我这周就想踏实睡个好觉。', hint: '真诚易共情。' }
      ]},
      { partner_pt: 'Pode deixar comigo! Qualquer coisa me manda mensagem.', partner_zh: '交给我处理吧！有什么情况随时发消息。', replies: [
        { pt: 'Valeu demais pela atenção!', zh: '太感谢你的关照了！', hint: '友好收尾。' },
        { pt: 'Ótimo dia para você!', zh: '祝你今天愉快！', hint: '温暖告别。' }
      ]}
    ]
  },
  {
    id: 'call_car_rental', year: 2, title: '机场租车提车确认', partner: '保罗（门店）', mascot: 'sami', color: '#1CB0F6', deep: '#1899D6', icon: '🚗', level: 'T2', duration: '约 1.5 分钟', sceneTag: '租车柜台',
    turns: [
      { partner_pt: 'Boa tarde! Bem-vindo à locadora. Já tem reserva confirmada?', partner_zh: '下午好！欢迎光临租车行，您提前预订了吗？', replies: [
        { pt: 'Sim, reservei um carro econômico automático por cinco dias.', zh: '是的，订了五天的经济型自动挡车。', hint: 'automático = 自动挡。' },
        { pt: 'Tenho reserva no meu nome, preciso incluir seguro completo?', zh: '有预订，需要加购全险吗？', hint: '出行确认保险范围。' }
      ]},
      { partner_pt: 'Com seguro completo você viaja bem mais tranquilo! Vai querer GPS?', partner_zh: '加全险开起来省心多了！需要车载导航吗？', replies: [
        { pt: 'Pode incluir o seguro, mas GPS eu uso no celular mesmo.', zh: '全险加上吧，导航我直接用手机就行。', hint: '省钱又聪明。' },
        { pt: 'Qual é o valor da franquia com o seguro?', zh: '加全险后的免赔额是多少？', hint: '行家必问 franquia！' }
      ]},
      { partner_pt: 'Perfeito! O carro está na vaga doze com tanque cheio.', partner_zh: '办好了！车停在 12 号车位，已加满油。', replies: [
        { pt: 'Obrigado! Vou tirar fotos do carro antes de sair.', zh: '谢谢！出发前我拍几张车况照片。', hint: '安全留痕好习惯。' },
        { pt: 'Excelente, boa tarde!', zh: '太好了，下午愉快！', hint: '轻松告别。' }
      ]}
    ]
  },
  {
    id: 'call_pet', year: 2, title: '带宠物预约看兽医', partner: '比安卡（助理）', mascot: 'mia', color: '#FF86D0', deep: '#E05BB0', icon: '🐶', level: 'T2', duration: '约 1 分钟', sceneTag: '宠物医院',
    turns: [
      { partner_pt: 'Pet Vida, oi! Qual é o nome do seu pet e o que ele está sentindo?', partner_zh: '爱宠医院你好！你家宝贝叫什么，哪里不舒服？', replies: [
        { pt: 'É o Bento! Ele não quis comer hoje de manhã.', zh: '他叫 Bento！今早都不太想吃东西。', hint: '自然描述状态。' },
        { pt: 'Só queria agendar a vacina anual dela.', zh: '我只是想给她约一下年度疫苗。', hint: 'vacina = 疫苗。' }
      ]},
      { partner_pt: 'Certo! Temos horário com a veterinária às quatro da tarde.', partner_zh: '好的！下午四点有兽医空档。', replies: [
        { pt: 'Perfeito, às quatro eu chego aí com ele!', zh: '太好了，四点我带他过去！', hint: '干脆确认。' },
        { pt: 'Precisa levar a carteirinha de vacinação?', zh: '需要带上疫苗接种本吗？', hint: '提前准备。' }
      ]},
      { partner_pt: 'Sim, ajuda muito trazer! Esperamos vocês dois.', partner_zh: '带来的话帮大忙了！等你们俩哦。', replies: [
        { pt: 'Combinado, muito obrigado!', zh: '说定了，非常感谢！', hint: '暖心结束。' },
        { pt: 'Até logo!', zh: '待会见！', hint: '简洁自然。' }
      ]}
    ]
  },
  {
    id: 'call_client', year: 2, title: '跟进客户需求与排期', partner: '古斯塔沃（客户）', mascot: 'bobo', color: '#2B70C9', deep: '#1E5296', icon: '🤝', level: 'T2', duration: '约 1.5 分钟', sceneTag: '商务跟进',
    turns: [
      { partner_pt: 'Oi! Tudo certo? Conseguiu revisar a proposta que mandei?', partner_zh: '嗨一切顺利吗？我发过去的方案你来得及看吗？', replies: [
        { pt: 'Revisei sim! Faz muito sentido, só ajustaria dois pontos.', zh: '看过了！整体很有道理，我只微调两个点。', hint: '先肯定再提修改。' },
        { pt: 'Estou analisando agora e te dou feedback ainda hoje.', zh: '我正在审阅，今天内一定给你反馈。', hint: '给出明确时间。' }
      ]},
      { partner_pt: 'Show! E a gente consegue começar os testes na semana que vem?', partner_zh: '太好了！咱们下周能启动测试吗？', replies: [
        { pt: 'Conseguimos sim se alinharmos o cronograma até sexta.', zh: '只要周五前对齐时间表，完全没问题。', hint: '有条件承诺最专业。' },
        { pt: 'Prefiro confirmar com o time técnico antes de prometer.', zh: '我先跟技术团队确认后再给准信。', hint: '稳重靠谱。' }
      ]},
      { partner_pt: 'Combinado! Adoro trabalhar assim com transparência.', partner_zh: '说定了！超喜欢这种透明高效的合作方式。', replies: [
        { pt: 'O sentimento é mútuo! Te envio o resumo já já.', zh: '彼此彼此！马上把纪要发你。', hint: '商务好感拉满。' },
        { pt: 'Valeu, ótima semana para vocês!', zh: '谢啦，祝你们这周顺利！', hint: '热情收尾。' }
      ]}
    ]
  },
  {
    id: 'call_risk', year: 2, title: '项目中期风险汇报', partner: '莱昂纳多（总监）', mascot: 'bobo', color: '#58CC02', deep: '#58A700', icon: '📊', level: 'T2', duration: '约 1.5 分钟', sceneTag: '管理同步',
    turns: [
      { partner_pt: 'Oi, me atualiza rápido: como está o risco da entrega?', partner_zh: '嗨快速同步下：目前交付风险怎么样？', replies: [
        { pt: 'Identificamos um bloqueio, mas já temos plano B em andamento.', zh: '发现了一个卡点，不过 B 计划已经在推进了。', hint: '带着方案报问题！' },
        { pt: 'Está controlado, precisamos só de dois dias extras para teste.', zh: '总体可控，只需要多两天时间做测试。', hint: '清晰给量化需求。' }
      ]},
      { partner_pt: 'Boa! Qual apoio você precisa da liderança agora?', partner_zh: '很好！现在需要管理层提供什么支持？', replies: [
        { pt: 'Se puder priorizar a aprovação até amanhã, destrava tudo.', zh: '如果明天前能优先批下来，后面全通了。', hint: 'destravar = 打通。' },
        { pt: 'Só manter a equipe focada sem novas demandas essa semana.', zh: '这周不再插新需求，让团队专注就好。', hint: '职场保护团队神句。' }
      ]},
      { partner_pt: 'Fechado, pode deixar comigo! Obrigado pela clareza.', partner_zh: '没问题交给我！谢谢你汇报这么清晰。', replies: [
        { pt: 'Obrigado pela confiança! Vou atualizando no grupo.', zh: '感谢信任！有进展我随时在群里同步。', hint: '专业收尾。' },
        { pt: 'Valeu demais, ótima tarde!', zh: '太感谢了，下午愉快！', hint: '自然收尾。' }
      ]}
    ]
  },
  {
    id: 'call_interview', year: 2, title: '葡语轻面试自我介绍', partner: '艾琳（HR）', mascot: 'leo', color: '#CE82FF', deep: '#A568CC', icon: '🎯', level: 'T2', duration: '约 1.5 分钟', sceneTag: '职场面试',
    turns: [
      { partner_pt: 'Olá! Fala um pouquinho sobre sua experiência e o que te motiva.', partner_zh: '你好！简单聊聊你的经历和你的动力吧。', replies: [
        { pt: 'Trabalho com tecnologia e adoro resolver problemas reais.', zh: '我从事科技行业，特别喜欢解决真实问题。', hint: '简洁有力。' },
        { pt: 'Estou aprendendo português todo dia para colaborar melhor com o time.', zh: '我每天都在学葡语，希望能和团队协作更顺畅。', hint: '超级加分项！' }
      ]},
      { partner_pt: 'Muito legal! Como você lida com mudanças rápidas de prioridade?', partner_zh: '很棒！遇到优先级快速变化你通常怎么应对？', replies: [
        { pt: 'Gosto de alinhar expectativas cedo e focar no maior impacto.', zh: '我习惯趁早对齐预期，把精力放在最大价值上。', hint: '专业结构化回答。' },
        { pt: 'Mantenho a calma, comunico riscos e adapto o plano.', zh: '保持冷静，透明沟通风险然后调整计划。', hint: '稳健可靠。' }
      ]},
      { partner_pt: 'Gostei muito da nossa conversa! Em breve retornamos com os próximos passos.', partner_zh: '今天聊得很愉快！很快反馈下一步安排。', replies: [
        { pt: 'O prazer foi todo meu! Muito obrigado pela oportunidade.', zh: '我也很荣幸！非常感谢这次机会。', hint: '得体致谢。' },
        { pt: 'Fico à disposição se precisarem de algo mais!', zh: '如果还需要补充信息随时联系我！', hint: '主动积极。' }
      ]}
    ]
  },
  {
    id: 'call_laundry', year: 2, title: '干洗店沟通加急取衣', partner: '索尼娅（店主）', mascot: 'mia', color: '#FF9600', deep: '#E07B00', icon: '👔', level: 'T2', duration: '约 1 分钟', sceneTag: '社区干洗',
    turns: [
      { partner_pt: 'Lavanderia Brilho, bom dia! Em que posso ajudar?', partner_zh: '亮洁干洗店早上好！请问有什么可以帮您？', replies: [
        { pt: 'Deixei uma camisa e um casaco aí ontem.', zh: '我昨天在您那儿送洗了一件衬衫和外套。', hint: '交代物品和时间。' },
        { pt: 'Será que fica pronto antes das cinco hoje?', zh: '今天下午五点前能洗好吗？', hint: '问加急时效。' }
      ]},
      { partner_pt: 'Já conferi aqui! Está quase pronto, só falta passar a camisa.', partner_zh: '查到了！差不多好了，就差熨一下衬衫。', replies: [
        { pt: 'Que ótima notícia! Passo para buscar às cinco e meia.', zh: '太好了！那我五点半顺路去取。', hint: 'passar para buscar = 顺路去取。' },
        { pt: 'Obrigado! Aceita Pix na retirada?', zh: '谢谢！取衣服时能付 Pix 吗？', hint: '提前确认支付。' }
      ]},
      { partner_pt: 'Aceito sim! Até mais tarde!', partner_zh: '可以的！待会见！', replies: [
        { pt: 'Valeu, até logo!', zh: '谢啦，待会见！', hint: '轻松告别。' },
        { pt: 'Muito obrigado pela agilidade!', zh: '多谢这么麻利！', hint: '地道夸奖。' }
      ]}
    ]
  },
  {
    id: 'call_ticket', year: 2, title: '剧场/演出改签座位', partner: '莫妮卡（票务）', mascot: 'sami', color: '#00CD9C', deep: '#00A37B', icon: '🎟️', level: 'T2', duration: '约 1 分钟', sceneTag: '文化演出',
    turns: [
      { partner_pt: 'Bilheteria do teatro, boa tarde! Como posso ajudar?', partner_zh: '剧院售票处下午好！请问有什么可以帮您？', replies: [
        { pt: 'Queria trocar meu ingresso de sábado para domingo.', zh: '我想把周六的演出票改签成周日。', hint: 'ingresso = 门票。' },
        { pt: 'Ainda tem dois lugares juntos para o show de hoje?', zh: '今晚的演出还有两个连座吗？', hint: '常见问询。' }
      ]},
      { partner_pt: 'Temos sim! Um pouco mais atrás, mas com ótima visão.', partner_zh: '有的！稍微靠后几排，但视野非常好。', replies: [
        { pt: 'Ótimo, pode fazer a troca para mim!', zh: '太好了，麻烦帮我改一下吧！', hint: '干脆敲定。' },
        { pt: 'Tem alguma diferença de valor?', zh: '需要补差价吗？', hint: '精打细算。' }
      ]},
      { partner_pt: 'Sem taxa extra! O novo ingresso já foi para o seu e-mail.', partner_zh: '不收额外费用！新票已经发您邮箱啦。', replies: [
        { pt: 'Nossa, muito obrigado! Bom trabalho!', zh: '哇塞太感谢了！工作顺利！', hint: '热心赞美。' },
        { pt: 'Perfeito, já vou conferir aqui!', zh: '好咧，我这就去查收！', hint: '自然收尾。' }
      ]}
    ]
  },

  // === Y3 深度社交与文化 (12 套，真正高阶地道对话!) ===
  {
    id: 'call_football', year: 3, title: '跟巴西铁杆聊昨晚球赛', partner: '恩里克（球友）', mascot: 'sami', color: '#58CC02', deep: '#58A700', icon: '⚽', level: 'T3', duration: '约 1.5 分钟', sceneTag: '巴西足球',
    turns: [
      { partner_pt: 'Cara, você viu aquele gol nos acréscimos ontem?!', partner_zh: '兄弟，你昨晚看到补时阶段那个绝杀进球了吗？！', replies: [
        { pt: 'Vi sim! Fiquei sem reação, foi inacreditável!', zh: '看了看了！我整个人都傻眼了，太不可思议了！', hint: '瞬间融入巴西社交！' },
        { pt: 'Perdi o final! Me conta tudo agora!', zh: '我错过结尾了！快给我讲讲！', hint: '热情打开话匣子。' }
      ]},
      { partner_pt: 'O jogo virou em dois minutos! Até meu vizinho gritou na janela!', partner_zh: '两分钟就大逆转！连我邻居都在窗边狂喊！', replies: [
        { pt: 'Hahaha, só no Brasil mesmo para viver essa emoção!', zh: '哈哈哈，也就只有在巴西才能感受这种激情！', hint: '夸出文化共鸣。' },
        { pt: 'Na próxima rodada a gente assiste junto!', zh: '下一轮比赛咱们约着一起看！', hint: '顺势约局。' }
      ]},
      { partner_pt: 'Bora! Já vou separar o lugar na mesa e o petisco!', partner_zh: '走起！我先占好位置备好下酒小菜！', replies: [
        { pt: 'Fechou demais! Vai ser épico!', zh: '太赞了！肯定嗨翻！', hint: '超地道口语收尾。' },
        { pt: 'Pode contar comigo, chego cedo!', zh: '算我一个，我早点到！', hint: '靠谱朋友。' }
      ]}
    ]
  },
  {
    id: 'call_music', year: 3, title: '互相安利巴西音乐歌单', partner: '拉丽萨（乐迷）', mascot: 'leo', color: '#CE82FF', deep: '#A568CC', icon: '🎵', level: 'T3', duration: '约 1.5 分钟', sceneTag: 'Bossa Nova',
    turns: [
      { partner_pt: 'Me diz uma coisa: que estilo de música brasileira você mais curte?', partner_zh: '问你个事：你最喜欢哪种风格的巴西音乐？', replies: [
        { pt: 'Adoro Bossa Nova e MPB para trabalhar focado!', zh: '我超爱工作专注时听 Bossa Nova 和 MPB！', hint: '优雅有品位。' },
        { pt: 'Estou descobrindo samba antigo agora e amando!', zh: '我最近在挖老桑巴歌单，听上瘾了！', hint: '引发热烈讨论。' }
      ]},
      { partner_pt: 'Que bom gosto! Vou te mandar uma playlist cheia de clássicos.', partner_zh: '品味太棒了！我发你一个装满经典的歌单。', replies: [
        { pt: 'Nossa, manda mesmo! Ajuda demais no meu ouvido!', zh: '哇快发我！对练听力太有帮助了！', hint: '顺便学语言。' },
        { pt: 'E depois eu te indico uma música chinesa ótima também!', zh: '回头我也给你推荐一首超好听的中文歌！', hint: '文化双向交流！' }
      ]},
      { partner_pt: 'Amei a troca! Música aproxima todo mundo, né?', partner_zh: '好爱这种交流！音乐真的能拉近所有人，对吧？', replies: [
        { pt: 'Com certeza! Fala muito mais que mil palavras!', zh: '当然！音乐比千言万语更动人！', hint: '高级情感表达。' },
        { pt: 'Total! Vamos trocar dicas toda semana.', zh: '完全同意！咱们每周互相安利！', hint: '保持长久友谊。' }
      ]}
    ]
  },
  {
    id: 'call_comfort', year: 3, title: '温柔安慰情绪低落的好友', partner: '卡罗琳娜（挚友）', mascot: 'mia', color: '#FF86D0', deep: '#E05BB0', icon: '💛', level: 'T3', duration: '约 1.5 分钟', sceneTag: '暖心倾诉',
    turns: [
      { partner_pt: 'Oi… hoje o dia foi pesado demais, tô meio sem energia.', partner_zh: '嗨……今天过得太沉重了，我有点没精打采。', replies: [
        { pt: 'Sinto muito, amiga. Quer desabafar um pouco?', zh: '抱抱你，想稍微吐槽倾诉一下吗？', hint: '温柔共情。' },
        { pt: 'Não precisa ser forte o tempo todo, tô aqui com você.', zh: '没必要一直硬撑，我在这儿陪着你呢。', hint: '极具疗愈力。' }
      ]},
      { partner_pt: 'Obrigada por ouvir sem julgar… já me sinto menos sozinha.', partner_zh: '谢谢你只倾听不指责……我已经觉得没那么孤单了。', replies: [
        { pt: 'Tudo passa, até os dias mais difíceis.', zh: '一切都会过去的，再难的日子也是如此。', hint: '经典安慰金句。' },
        { pt: 'Que tal um café amanhã para dar uma volta e respirar?', zh: '明天一起喝杯咖啡散散步透透气咋样？', hint: '实际陪伴。' }
      ]},
      { partner_pt: 'Toparia demais! Você sempre sabe o que dizer.', partner_zh: '超级愿意！你总是知道该说什么暖心话。', replies: [
        { pt: 'Pode contar comigo sempre! Descansa bem hoje.', zh: '随时都能找我！今晚好好休息。', hint: '温暖收尾。' },
        { pt: 'Amanhã eu pago o café, combinado?', zh: '明天我请咖啡，说好了？', hint: '轻松幽默。' }
      ]}
    ]
  },
  {
    id: 'call_decline', year: 3, title: '委婉拒绝不想去的聚会', partner: '蒂亚戈（同事）', mascot: 'bobo', color: '#FF9600', deep: '#E07B00', icon: '🫶', level: 'T3', duration: '约 1 分钟', sceneTag: '高情商边界',
    turns: [
      { partner_pt: 'E aí! Vamos todo mundo sair hoje depois do expediente, bora?', partner_zh: '嘿！今天下班大家一起出去玩，走不走？', replies: [
        { pt: 'Poxa, hoje não vai dar, preciso mesmo recarregar em casa.', zh: '哎呀今天真不行，我确实得在家充充电。', hint: '委婉又真诚。' },
        { pt: 'Agradeço demais o convite, mas já tinha outro plano!', zh: '太谢谢邀请了，不过我已有其他安排！', hint: '礼貌零冒犯。' }
      ]},
      { partner_pt: 'Tranquilo demais! Vai fazer falta, mas descansa bem.', partner_zh: '完全没关系！会想你的，不过你好好休息。', replies: [
        { pt: 'Na próxima semana eu compenso, prometo!', zh: '下周我一定补上，保证！', hint: '留好下一次门。' },
        { pt: 'Aproveitem bastante por mim!', zh: '替我玩得开心点哈！', hint: '大方得体。' }
      ]},
      { partner_pt: 'Pode deixar! Segunda a gente conta tudo.', partner_zh: '没问题！周一我们把趣事全告诉你。', replies: [
        { pt: 'Combinado, bom fim de semana!', zh: '说好了，周末愉快！', hint: '清爽收尾。' },
        { pt: 'Valeu, se cuidem!', zh: '谢啦，玩得注意安全！', hint: '暖心告别。' }
      ]}
    ]
  },
  {
    id: 'call_debate', year: 3, title: '友好讨论远程办公利弊', partner: '费利佩（伙伴）', mascot: 'bobo', color: '#1CB0F6', deep: '#1899D6', icon: '💬', level: 'T3', duration: '约 1.5 分钟', sceneTag: '观点碰撞',
    turns: [
      { partner_pt: 'Sinceramente, acho que presencial funciona bem melhor para o time.', partner_zh: '说实话，我觉得线下办公对团队协作好得多。', replies: [
        { pt: 'Entendo seu lado, mas o modelo híbrido une o melhor dos dois.', zh: '理解你的角度，不过混合办公结合了两边优势。', hint: '经典平衡观点。' },
        { pt: 'Concordo em parte, mas remoto dá muito mais foco profundo.', zh: '我部分同意，但远程能带来更深的专注度。', hint: '理性表达。' }
      ]},
      { partner_pt: 'Verdade… talvez dependa muito da etapa do projeto, né?', partner_zh: '确实……可能很取决于项目所处的阶段吧？', replies: [
        { pt: 'Exatamente! Início de ideia presencial e execução com foco.', zh: '正是如此！头脑风暴线下碰，执行阶段专注做。', hint: '金句总结！' },
        { pt: 'Faz todo sentido testar e ouvir o feedback do time.', zh: '试点一下再听听团队反馈很有道理。', hint: '开放包容。' }
      ]},
      { partner_pt: 'Que debate bom! Dá gosto conversar com quem escuta de verdade.', partner_zh: '讨论得真棒！跟真正会倾听的人聊天太舒服了。', replies: [
        { pt: 'Igualmente! A gente cresce trocando visões diferentes.', zh: '彼此彼此！交流不同观点才会一起成长。', hint: '格局满满。' },
        { pt: 'Sempre bom alinhar assim sem pressa!', zh: '这么从容地碰撞思路真不错！', hint: '自然收尾。' }
      ]}
    ]
  },
  {
    id: 'call_toast', year: 3, title: '好友生日惊喜祝福通话', partner: '卡米莉（寿星）', mascot: 'sami', color: '#FFC800', deep: '#E0A800', icon: '🎂', level: 'T3', duration: '约 1 分钟', sceneTag: '生日祝福',
    turns: [
      { partner_pt: 'Alô! Que surpresa boa você ligar hoje!', partner_zh: '喂！你今天打过来真是大惊喜！', replies: [
        { pt: 'Parabéns!! Que seu novo ano venha cheio de saúde e alegrias!', zh: '生日快乐！祝你新的一岁健康又快乐！', hint: '标准暖心祝福。' },
        { pt: 'Não podia deixar passar sem te desejar tudo de melhor!', zh: '怎么能不亲自祝你一切都好呢！', hint: '真诚走心。' }
      ]},
      { partner_pt: 'Ayy, que lindo! Quase fiquei emocionada aqui!', partner_zh: '哎呀太感动了！差点都要掉眼泪啦！', replies: [
        { pt: 'Você merece todo o sucesso e carinho do mundo!', zh: '你配得上这世界上所有的成功和温柔！', hint: '情绪价值拉满。' },
        { pt: 'Já comemorou com um bolo gostoso hoje?', zh: '今天吃上美味的生日蛋糕了吗？', hint: '轻松聊近况。' }
      ]},
      { partner_pt: 'Sim! Quando a gente se encontrar vou guardar um pedaço!', partner_zh: '吃了！下次见面给你留一大块！', replies: [
        { pt: 'Oba, vou cobrar hein! Aproveita seu dia!', zh: '好耶我可记着啦！尽情享受你的生日！', hint: '活泼收尾。' },
        { pt: 'Um grande abraço e felicidades sempre!', zh: '给你个大大的拥抱，永远幸福！', hint: '挚友告别。' }
      ]}
    ]
  },
  {
    id: 'call_travel_plan', year: 3, title: '规划去里约/东北海滩自由行', partner: '丹尼尔（旅伴）', mascot: 'sami', color: '#00CD9C', deep: '#00A37B', icon: '🏖️', level: 'T3', duration: '约 1.5 分钟', sceneTag: '旅行策划',
    turns: [
      { partner_pt: 'Bora fechar o roteiro das férias? Prefere praia calma ou cidade agitada?', partner_zh: '来敲定假期行程不？你喜欢安静海滩还是热闹都市？', replies: [
        { pt: 'Quero dois dias no Rio e depois uma praia bem tranquila!', zh: '我想里约玩两天，然后去安静的海滩躺平！', hint: '节奏完美。' },
        { pt: 'Qualquer lugar com sol, música boa e comida fresca!', zh: '只要有阳光、好音乐和新鲜美食我都爱！', hint: '随和旅伴。' }
      ]},
      { partner_pt: 'Fechou! Vamos reservar o hotel com antecedência para economizar.', partner_zh: '说定了！咱们提前订酒店还能省不少钱。', replies: [
        { pt: 'Ótima ideia! Prefiro perto da praia com café incluído.', zh: '好主意！我偏好靠海滩且含早餐的。', hint: '明确条件。' },
        { pt: 'Eu pesquiso os voos e te mando os horários hoje!', zh: '我来查航班，今天把时间发你！', hint: '主动分工。' }
      ]},
      { partner_pt: 'Essa viagem vai ficar para a história!', partner_zh: '这趟旅行绝对会成为永恒回忆！', replies: [
        { pt: 'Não vejo a hora de assistir ao pôr do sol lá!', zh: '我迫不及待想在海边看日落啦！', hint: '浪漫期待。' },
        { pt: 'Vamos nessa! Contagem regressiva começando!', zh: '走起！倒计时开始！', hint: '热血收尾。' }
      ]}
    ]
  },
  {
    id: 'call_humor', year: 3, title: '互聊生活里搞笑糗事', partner: '马塞洛（老友）', mascot: 'sami', color: '#FF9600', deep: '#E07B00', icon: '😂', level: 'T3', duration: '约 1 分钟', sceneTag: '幽默闲聊',
    turns: [
      { partner_pt: 'Não vou nem contar o que eu fiz tentando cozinhar ontem…', partner_zh: '我都不好意思讲昨天自己尝试做饭干了啥……', replies: [
        { pt: 'Agora vai ter que contar! Queimou a panela?', zh: '吊我胃口了快说！把锅烧糊了？', hint: '接梗超自然。' },
        { pt: 'Relaxa, semana passada eu confundi sal com açúcar!', zh: '别慌，上周我把盐当成糖放了！', hint: '自嘲换真心。' }
      ]},
      { partner_pt: 'HAHAHA eu coloquei pimenta demais e tive que pedir pizza!', partner_zh: '哈哈哈我辣椒放猛了最后只好点披萨！', replies: [
        { pt: 'Clássico! O importante é rir e aproveitar a pizza!', zh: '经典剧情！重要的是开心笑完好好吃披萨！', hint: '乐观幽默。' },
        { pt: 'Tô rindo demais aqui! Na próxima cozinha junto!', zh: '笑死我了！下次咱们一起做！', hint: '亲切顺滑。' }
      ]},
      { partner_pt: 'Só você para transformar desastre em risada!', partner_zh: '也就你能把灾难聊成段子！', replies: [
        { pt: 'A vida fica bem mais leve assim!', zh: '生活嘛，这样轻松多了！', hint: '治愈结语。' },
        { pt: 'Haha, combinado! Até logo!', zh: '哈哈说定了，待会见！', hint: '爽快收尾。' }
      ]}
    ]
  },
  {
    id: 'call_emergency_help', year: 3, title: '突发急事冷静电话求助', partner: '安娜（接线员）', mascot: 'leo', color: '#FF4B4B', deep: '#EA2B2B', icon: '🚨', level: 'T3', duration: '约 1 分钟', sceneTag: '应急冷静',
    turns: [
      { partner_pt: 'Emergência, boa tarde! Qual é a sua localização e o que aconteceu?', partner_zh: '应急中心您好！请问您的位置以及发生了什么？', replies: [
        { pt: 'Estou na Avenida Paulista, um amigo passou mal de repente.', zh: '我在保利斯塔大道，有个朋友突然身体不适。', hint: '先报地标再报情况。' },
        { pt: 'Perdi meus documentos e preciso registrar ocorrência.', zh: '我丢了证件，需要登记报案证明。', hint: '清晰冷静。' }
      ]},
      { partner_pt: 'Mantenha a calma! Já estou enviando apoio. Ele está consciente?', partner_zh: '请保持冷静！正在派支援过去。他目前意识清醒吗？', replies: [
        { pt: 'Sim, está consciente e respirando bem, só tonto.', zh: '清醒，呼吸正常，就是有点头晕。', hint: '关键信息简洁清晰。' },
        { pt: 'Estou ficando do lado dele até vocês chegarem.', zh: '我会一直守在他身边等你们来。', hint: '稳住现场。' }
      ]},
      { partner_pt: 'Perfeito! A equipe chega em cerca de cinco minutos.', partner_zh: '很好！救援人员大概五分钟后到达。', replies: [
        { pt: 'Muito obrigado! Vou ficar na frente do prédio para sinalizar.', zh: '非常感谢！我会站在大楼门口招手引导。', hint: '极度实用的协作细节。' },
        { pt: 'Obrigado pela agilidade e calma!', zh: '谢谢你们这么迅速沉着！', hint: '礼貌结尾。' }
      ]}
    ]
  },
  {
    id: 'call_podcast', year: 3, title: '聊聊最近学到的葡语冷知识', partner: '拉斐拉（语伴）', mascot: 'leo', color: '#CE82FF', deep: '#A568CC', icon: '🎙️', level: 'T3', duration: '约 1.5 分钟', sceneTag: '语言交换',
    turns: [
      { partner_pt: 'Descobri uma palavra em português que não tem tradução fácil: saudade!', partner_zh: '我发现葡语里有个超难直译的词：saudade！', replies: [
        { pt: 'Eu amo essa palavra! É tipo uma falta cheia de carinho.', zh: '我超爱这个词！就像充满温情的想念。', hint: '母语级理解！' },
        { pt: 'E o jeito que os brasileiros falam “tô” e “cê” me encanta!', zh: '而且巴西人把 estou 说成 tô 超级有趣！', hint: '聊口语连读。' }
      ]},
      { partner_pt: 'Demais! Qual expressão brasileira você achou mais engraçada?', partner_zh: '太棒啦！你觉得哪句巴西习语最有趣？', replies: [
        { pt: '“Dar a volta por cima” e “pão de queijo quentinho”!', zh: '“扭转低谷重新站起”和“热乎芝士面包”！', hint: '既有哲学又有烟火气。' },
        { pt: '“Beleza?” que serve para perguntar e confirmar ao mesmo tempo!', zh: 'Beleza? 居然同时能问候又能说“没问题”！', hint: '精准抓到精髓！' }
      ]},
      { partner_pt: 'Você já está falando com alma brasileira! Parabéns!', partner_zh: '你说话已经带有巴西灵魂啦！太棒了！', replies: [
        { pt: 'Que elogio lindo! Obrigado por praticar comigo!', zh: '多美好的夸奖！谢谢你陪我练！', hint: '开心收尾。' },
        { pt: 'Bora continuar aprendendo um dia de cada vez!', zh: '咱们一天天继续学下去！', hint: '长期主义收尾。' }
      ]}
    ]
  },
  {
    id: 'call_review', year: 3, title: '年底回顾与明年梦想清单', partner: '维多利亚（导师）', mascot: 'bobo', color: '#2B70C9', deep: '#1E5296', icon: '✨', level: 'T3', duration: '约 1.5 分钟', sceneTag: '年度复盘',
    turns: [
      { partner_pt: 'Chegamos no fim do ano! Qual foi sua maior conquista em português?', partner_zh: '到年底啦！你学葡语最大的成就是什么？', replies: [
        { pt: 'Hoje consigo conversar sem medo e entender áudios rápidos!', zh: '现在我敢大胆开口对话，还能听懂快语速语音了！', hint: '超棒的自我肯定。' },
        { pt: 'Mantive meus vinte minutos por dia mesmo nas semanas corridas!', zh: '再忙的周我也稳稳坚持了每天 20 分钟！', hint: '复盘习惯力量。' }
      ]},
      { partner_pt: 'Que lindo! E qual é o seu próximo grande objetivo?', partner_zh: '太棒了！那你的下一个大目标是什么？', replies: [
        { pt: 'Viajar pelo Brasil e fazer amigos falando só português!', zh: '去巴西旅行，全程只说葡语交朋友！', hint: '充满画面感的愿景。' },
        { pt: 'Participar de reuniões de trabalho com total tranquilidade!', zh: '从容自若地参与全葡语职场会议！', hint: '职业跃升目标。' }
      ]},
      { partner_pt: 'Tenho certeza absoluta de que você vai chegar lá!', partner_zh: '我百分百确信你一定能做到！', replies: [
        { pt: 'Muito obrigado! Um passo de cada vez!', zh: '非常感谢！一步一个脚印！', hint: '稳稳前行。' },
        { pt: 'Bora com tudo para o próximo ano!', zh: '元气满满冲向新一年！', hint: '燃情收尾。' }
      ]}
    ]
  },
  {
    id: 'call_free_talk', year: 3, title: '三年毕业 · 自由畅聊模拟', partner: '全员波波鸟小队', mascot: 'bobo', color: '#58CC02', deep: '#58A700', icon: '🎓', level: 'T3', duration: '约 1.5 分钟', sceneTag: '全员毕业考',
    turns: [
      { partner_pt: 'Parabéns por chegar até aqui! Pronto para bater um papo livre em português?', partner_zh: '恭喜走到这里！准备好来一场全葡语自由畅聊了吗？', replies: [
        { pt: 'Com certeza! Tô muito feliz com toda a jornada até agora!', zh: '当然！我对到目前为止的全部旅程超级开心！', hint: '自信满满开场。' },
        { pt: 'Sim! Erros fazem parte, o importante é falar com o coração!', zh: '是的！犯错是成长的一部分，用心去说才最重要！', hint: '真谛级回答！' }
      ]},
      { partner_pt: 'Se você encontrasse um brasileiro hoje no café, o que diria?', partner_zh: '如果今天在咖啡馆遇见一个巴西人，你会说什么？', replies: [
        { pt: 'Oi, tudo bem? Tô aprendendo português, bora tomar um café?', zh: '嗨你好吗？我正在学葡语，一起喝杯咖啡不？', hint: '最自然真诚的破冰。' },
        { pt: 'Boa tarde! Você me indica algum lugar legal aqui perto?', zh: '下午好！能给我推荐这附近好玩的地方吗？', hint: '高情商开启长聊。' }
      ]},
      { partner_pt: 'Você arrasou! A língua portuguesa agora é sua amiga para a vida toda!', partner_zh: '你表现绝了！葡萄牙语现在是你一辈子的好朋友！', replies: [
        { pt: 'Valeu demais, time! Essa conquista é nossa!', zh: '太谢谢小伙伴啦！这份成就属于我们所有人！', hint: '完美毕业致敬。' },
        { pt: 'Rumo a mais três anos de conversas incríveis!', zh: '迈向接下来更精彩的三年对话！', hint: '开启全新篇章！' }
      ]}
    ]
  }
];
