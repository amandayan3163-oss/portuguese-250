/**
 * 扩展 20 大高频生活细场景万句槽位引擎（纯巴葡 pt-BR）
 * 精确组合容量：20 细分类 × (8 × 8 × 8) = 10,240 句！
 * 与 three-year-engine.js 的 12,288 句 + 805 核心句合计 = 23,333 句！
 */

export const EXTRA_SCENES = [
  { id: 'gym', label: '健身运动', icon: '🏋️' },
  { id: 'pet', label: '宠物日常', icon: '🐶' },
  { id: 'beauty', label: '理发美容', icon: '💇' },
  { id: 'laundry', label: '洗衣家政', icon: '🧺' },
  { id: 'moving', label: '搬家寄件', icon: '📦' },
  { id: 'car', label: '开车加油', icon: '🚗' },
  { id: 'beach', label: '海滩度假', icon: '🏖️' },
  { id: 'cooking', label: '做饭烘焙', icon: '🍳' },
  { id: 'tech', label: '手机网络', icon: '📱' },
  { id: 'school', label: '学校学习', icon: '🎓' },
  { id: 'kids', label: '亲子育儿', icon: '🧒' },
  { id: 'emergency', label: '紧急求助', icon: '🚨' },
  { id: 'complaint', label: '售后维权', icon: '📝' },
  { id: 'party', label: '生日聚会', icon: '🎂' },
  { id: 'photo', label: '拍照打卡', icon: '📸' },
  { id: 'nature', label: '公园露营', icon: '🌳' },
  { id: 'finance', label: '理财报税', icon: '📊' },
  { id: 'freelance', label: '自由职业', icon: '💻' },
  { id: 'news', label: '时事闲聊', icon: '📰' },
  { id: 'culture', label: '节日习俗', icon: '🎭' }
];

export const EXTRA_PATTERNS = [
  { id: 'p_gym', scene: 'gym', register: '口语', template: (a,b,c)=>`Hoje vou ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`今天我要${c.zh}${a.zh}${b.zh}。`, tip: '巴西健身房高频打卡句。', slots: [
    [{pt:'fazer',zh:'练'},{pt:'treinar',zh:'训练'},{pt:'reforçar',zh:'强化'},{pt:'alongar',zh:'拉伸'},{pt:'praticar',zh:'练习'},{pt:'terminar',zh:'完成'},{pt:'começar',zh:'开始'},{pt:'focar em',zh:'专注'}],
    [{pt:'peito e tríceps',zh:'胸和三头'},{pt:'perna',zh:'腿部'},{pt:'costas e bíceps',zh:'背和二头'},{pt:'abdominais',zh:'核心腹肌'},{pt:'corrida leve',zh:'慢跑'},{pt:'musculação',zh:'力量训练'},{pt:'spinning',zh:'动感单车'},{pt:'yoga',zh:'瑜伽'}],
    [{pt:'na academia',zh:'在健身房'},{pt:'de manhã cedo',zh:'大清早'},{pt:'por quarenta minutos',zh:'40 分钟'},{pt:'com o instrutor',zh:'跟着教练'},{pt:'depois do trabalho',zh:'下班后'},{pt:'sem pressa',zh:'不慌不忙地'},{pt:'com música animada',zh:'听着动感音乐'},{pt:'no parque',zh:'在公园里'}]
  ]},
  { id: 'p_pet', scene: 'pet', register: '日常', template: (a,b,c)=>`Preciso ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我需要${c.zh}${a.zh}${b.zh}。`, tip: '巴西养宠超普及，遛狗闲聊超实用。', slots: [
    [{pt:'levar',zh:'带'},{pt:'dar banho em',zh:'给…洗澡'},{pt:'comprar ração para',zh:'给…买粮'},{pt:'passear com',zh:'遛'},{pt:'vacinar',zh:'给…打疫苗'},{pt:'escovar',zh:'给…梳毛'},{pt:'brincar com',zh:'陪…玩'},{pt:'cuidar de',zh:'照顾'}],
    [{pt:'meu cachorro',zh:'我的狗狗'},{pt:'minha gata',zh:'我的猫咪'},{pt:'o filhote',zh:'小幼崽'},{pt:'o pet da casa',zh:'家里的毛孩子'},{pt:'o doguinho',zh:'小可爱狗'},{pt:'meu gatinho',zh:'我的小猫'},{pt:'os dois cachorros',zh:'两只狗狗'},{pt:'a cachorrinha',zh:'小母狗'}],
    [{pt:'no pet shop',zh:'去宠物店'},{pt:'ao veterinário',zh:'去兽医诊所'},{pt:'todo dia à tarde',zh:'每天下午'},{pt:'antes de chover',zh:'下雨前'},{pt:'na praça',zh:'在广场'},{pt:'ainda hoje',zh:'今天内'},{pt:'no sábado',zh:'周六'},{pt:'com carinho',zh:'温柔地'}]
  ]},
  { id: 'p_beauty', scene: 'beauty', register: '礼貌', template: (a,b,c)=>`Quero ${a.pt} ${b.pt}, ${c.pt}.`, zh: (a,b,c)=>`我想${a.zh}${b.zh}，${c.zh}。`, tip: '理发店和美容沙龙沟通需求。', slots: [
    [{pt:'cortar',zh:'剪'},{pt:'aparar',zh:'修剪'},{pt:'hidratar',zh:'护理补水'},{pt:'pintar',zh:'染'},{pt:'escovar',zh:'吹顺'},{pt:'lavar',zh:'洗'},{pt:'modelar',zh:'造型'},{pt:'fazer',zh:'做'}],
    [{pt:'só as pontas',zh:'只修发尾'},{pt:'um pouco mais curto',zh:'再剪短一点'},{pt:'a barba',zh:'胡子'},{pt:'a franja',zh:'刘海'},{pt:'as unhas',zh:'指甲'},{pt:'o cabelo inteiro',zh:'整头头发'},{pt:'a sobrancelha',zh:'眉毛'},{pt:'o degradê',zh:'渐变寸头'}],
    [{pt:'por favor',zh:'谢谢'},{pt:'bem natural',zh:'要自然一点'},{pt:'sem tirar muito',zh:'别剪太多'},{pt:'como na foto',zh:'照着照片做'},{pt:'bem alinhado',zh:'修整齐'},{pt:'rápido se puder',zh:'如果可以快点'},{pt:'com acabamento limpo',zh:'收边干净'},{pt:'mantendo o volume',zh:'保留蓬松感'}]
  ]},
  { id: 'p_laundry', scene: 'laundry', register: '日常', template: (a,b,c)=>`Pode ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`能帮忙${c.zh}${a.zh}${b.zh}吗？`, tip: '洗衣房与家政沟通。', slots: [
    [{pt:'lavar',zh:'洗'},{pt:'passar',zh:'熨'},{pt:'secar',zh:'烘干'},{pt:'dobrar',zh:'叠'},{pt:'separar',zh:'分类'},{pt:'tirar mancha de',zh:'去污渍'},{pt:'entregar',zh:'送回'},{pt:'higienizar',zh:'深层清洁'}],
    [{pt:'essa camisa branca',zh:'这件白衬衫'},{pt:'as roupas escuras',zh:'深色衣服'},{pt:'o edredom',zh:'厚被子'},{pt:'as toalhas',zh:'毛巾'},{pt:'a jaqueta de couro',zh:'皮夹克'},{pt:'esse vestido',zh:'这条裙子'},{pt:'os lençóis',zh:'床单'},{pt:'esse casaco',zh:'这件外套'}],
    [{pt:'em água fria',zh:'用冷水'},{pt:'para sexta-feira',zh:'周五前'},{pt:'no modo delicado',zh:'用轻柔档'},{pt:'sem amaciante',zh:'不放柔顺剂'},{pt:'no cabide',zh:'挂衣架上'},{pt:'ainda hoje',zh:'今天内'},{pt:'com cuidado',zh:'小心处理'},{pt:'por favor',zh:'谢谢'}]
  ]},
  { id: 'p_moving', scene: 'moving', register: '日常', template: (a,b,c)=>`Quero ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我想${a.zh}${b.zh}${c.zh}。`, tip: 'Correios 寄件与搬家常用。', slots: [
    [{pt:'enviar',zh:'寄出'},{pt:'embalar',zh:'打包'},{pt:'rastrear',zh:'追踪'},{pt:'desmontar',zh:'拆开'},{pt:'proteger',zh:'保护'},{pt:'entregar',zh:'运送'},{pt:'levar',zh:'搬运'},{pt:'despachar',zh:'发货'}],
    [{pt:'essa caixa grande',zh:'这个大箱子'},{pt:'os documentos',zh:'重要文件'},{pt:'esse móvel',zh:'这件家具'},{pt:'as malas',zh:'行李箱'},{pt:'um pacote frágil',zh:'易碎包裹'},{pt:'o sofá',zh:'沙发'},{pt:'a encomenda',zh:'快递件'},{pt:'os livros',zh:'这些书'}],
    [{pt:'por Sedex',zh:'走 Sedex 快件'},{pt:'com seguro',zh:'保价'},{pt:'no sábado de manhã',zh:'周六早上'},{pt:'para outro estado',zh:'寄到外州'},{pt:'com plástico bolha',zh:'包气泡膜'},{pt:'até às cinco',zh:'五点前'},{pt:'para o novo endereço',zh:'到新地址'},{pt:'com comprovante',zh:'拿回执单'}]
  ]},
  { id: 'p_car', scene: 'car', register: '日常', template: (a,b,c)=>`${a.pt}, ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`${a.zh}，${b.zh}${c.zh}。`, tip: '加油站与修车必备（巴西常用酒精/汽油）。', slots: [
    [{pt:'Completa o tanque',zh:'加满油箱'},{pt:'Coloca cem reais',zh:'加一百雷亚尔'},{pt:'Confere o óleo',zh:'检查机油'},{pt:'Calibra os pneus',zh:'充胎压'},{pt:'Limpa o para-brisa',zh:'擦挡风玻璃'},{pt:'Troca a palheta',zh:'换雨刷'},{pt:'Verifica a bateria',zh:'查电瓶'},{pt:'Lava por fora',zh:'外部洗车'}],
    [{pt:'de gasolina comum',zh:'普通汽油'},{pt:'de etanol',zh:'乙醇燃料'},{pt:'de gasolina aditivada',zh:'高标号汽油'},{pt:'com calma',zh:'不急慢慢弄'},{pt:'antes da viagem',zh:'出发前'},{pt:'com trinta libras',zh:'打 30 磅胎压'},{pt:'e a água também',zh:'顺便看水箱'},{pt:'no posto',zh:'在加油站'}],
    [{pt:'por favor',zh:'谢谢'},{pt:'no débito',zh:'刷借记卡'},{pt:'no Pix',zh:'用 Pix 付'},{pt:'com notinha',zh:'开小票'},{pt:'se puder',zh:'如果方便'},{pt:'obrigado chefe',zh:'谢啦师傅'},{pt:'agora mesmo',zh:'就现在'},{pt:'sem pressa',zh:'不急'}]
  ]},
  { id: 'p_beach', scene: 'beach', register: '口语', template: (a,b,c)=>`Na praia, ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`在海滩上，${a.zh}${c.zh}${b.zh}。`, tip: '巴西海滩休闲文化必备表达。', slots: [
    [{pt:'vamos alugar',zh:'咱们租'},{pt:'adora tomar',zh:'超爱喝'},{pt:'prefiro ficar',zh:'我喜欢待'},{pt:'é bom passar',zh:'记得涂'},{pt:'quero comer',zh:'想吃'},{pt:'vale a pena ver',zh:'值得看'},{pt:'costumo caminhar',zh:'我习惯散步'},{pt:'não esqueça',zh:'别忘了'}],
    [{pt:'duas cadeiras e guarda-sol',zh:'两把躺椅和遮阳伞'},{pt:'água de coco gelada',zh:'冰椰子水'},{pt:'na sombra',zh:'阴凉处'},{pt:'protetor solar',zh:'防晒霜'},{pt:'queijo coalho assado',zh:'烤奶酪串'},{pt:'o pôr do sol',zh:'日落'},{pt:'perto da água',zh:'水边'},{pt:'chinelo confortável',zh:'舒适人字拖'}],
    [{pt:'bem cedinho',zh:'大清早'},{pt:'à tarde',zh:'下午'},{pt:'com os amigos',zh:'和朋友'},{pt:'com vento fresco',zh:'吹着凉风'},{pt:'ouvindo música',zh:'听着音乐'},{pt:'no domingo',zh:'周日'},{pt:'sem pressa',zh:'慢悠悠地'},{pt:'perto do quiosque',zh:'在海边小亭旁'}]
  ]},
  { id: 'p_cook', scene: 'cooking', register: '日常', template: (a,b,c)=>`Hoje vou preparar ${a.pt} com ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`今天我要用${b.zh}${c.zh}做${a.zh}。`, tip: '在家做饭与聊巴西美食。', slots: [
    [{pt:'moqueca de peixe',zh:'椰奶炖鱼'},{pt:'arroz de forno',zh:'焗饭'},{pt:'panqueca de aveia',zh:'燕麦松饼'},{pt:'salada colorida',zh:'彩色沙拉'},{pt:'sopa de legumes',zh:'蔬菜汤'},{pt:'bolo de cenoura',zh:'胡萝卜蛋糕'},{pt:'macarrão ao alho',zh:'蒜香意面'},{pt:'tapioca recheada',zh:'夹馅木薯饼'}],
    [{pt:'azeite e ervas',zh:'橄榄油和香草'},{pt:'limão fresco',zh:'新鲜青柠'},{pt:'alho dourado',zh:'金黄蒜蓉'},{pt:'queijo ralado',zh:'奶酪碎'},{pt:'coentro fresco',zh:'新鲜香菜'},{pt:'pimenta-do-reino',zh:'黑胡椒'},{pt:'tomate cereja',zh:'小番茄'},{pt:'chocolate meio amargo',zh:'半苦黑巧'}],
    [{pt:'para o jantar',zh:'当晚饭'},{pt:'na airfryer',zh:'用空气炸锅'},{pt:'em vinte minutos',zh:'二十分钟内'},{pt:'bem temperado',zh:'调味香浓'},{pt:'sem fritura',zh:'少油免炸'},{pt:'com carinho',zh:'用心做'},{pt:'para dividir',zh:'大家一起分'},{pt:'bem fresquinho',zh:'新鲜出炉'}]
  ]},
  { id: 'p_tech', scene: 'tech', register: '日常', template: (a,b,c)=>`${a.pt} está ${b.pt}, vou ${c.pt}.`, zh: (a,b,c)=>`${a.zh}${b.zh}，我这就${c.zh}。`, tip: '手机、App、Wi-Fi 故障沟通。', slots: [
    [{pt:'Meu celular',zh:'我的手机'},{pt:'O Wi-Fi',zh:'Wi-Fi'},{pt:'O aplicativo',zh:'这个 App'},{pt:'Meu notebook',zh:'我的笔记本'},{pt:'A bateria',zh:'电量'},{pt:'A internet móvel',zh:'移动流量'},{pt:'O bluetooth',zh:'蓝牙'},{pt:'A câmera',zh:'摄像头'}],
    [{pt:'sem sinal',zh:'没信号'},{pt:'muito lento',zh:'特别慢'},{pt:'travando direto',zh:'一直卡顿'},{pt:'descarregando rápido',zh:'掉电很快'},{pt:'fora do ar',zh:'断连离线'},{pt:'pedindo atualização',zh:'提示要更新'},{pt:'sem espaço',zh:'内存满了'},{pt:'com erro no login',zh:'登录报错'}],
    [{pt:'reiniciar agora',zh:'重启一下'},{pt:'ligar para o suporte',zh:'打给客服'},{pt:'limpar o cache',zh:'清理缓存'},{pt:'trocar o cabo',zh:'换根数据线'},{pt:'fazer o backup',zh:'先做备份'},{pt:'colocar no carregador',zh:'充上电'},{pt:'atualizar a senha',zh:'改下密码'},{pt:'testar outra rede',zh:'换个网络试试'}]
  ]},
  { id: 'p_school', scene: 'school', register: '日常', template: (a,b,c)=>`Na aula de ${a.pt}, aprendemos a ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`在${a.zh}课上，我们学了如何${c.zh}${b.zh}。`, tip: '语言班、大学与网课交流。', slots: [
    [{pt:'português',zh:'葡语'},{pt:'conversação',zh:'口语会话'},{pt:'pronúncia',zh:'发音'},{pt:'redação',zh:'写作'},{pt:'gramática',zh:'语法'},{pt:'história',zh:'历史'},{pt:'cultura brasileira',zh:'巴西文化'},{pt:'oratória',zh:'演讲'}],
    [{pt:'fazer perguntas',zh:'提问'},{pt:'argumentar melhor',zh:'更好论证'},{pt:'escrever e-mails',zh:'写邮件'},{pt:'entender gírias',zh:'听懂俚语'},{pt:'conjugar verbos',zh:'动词变位'},{pt:'usar conectores',zh:'用连接词'},{pt:'resumir textos',zh:'概括文章'},{pt:'dar opinião',zh:'表达观点'}],
    [{pt:'com mais segurança',zh:'更自信地'},{pt:'de forma natural',zh:'自然地道地'},{pt:'em grupo',zh:'小组合作'},{pt:'no dia a dia',zh:'在日常中'},{pt:'sem medo de errar',zh:'不怕出错'},{pt:'com exemplos reais',zh:'用真实案例'},{pt:'mais rápido',zh:'更快地'},{pt:'com clareza',zh:'清晰明了地'}]
  ]},
  { id: 'p_kids', scene: 'kids', register: '日常', template: (a,b,c)=>`A criança precisa ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`孩子需要${c.zh}${a.zh}${b.zh}。`, tip: '家长接送、学校与生活习惯。', slots: [
    [{pt:'estudar',zh:'复习'},{pt:'descansar',zh:'休息'},{pt:'beber',zh:'喝'},{pt:'arrumar',zh:'收拾'},{pt:'escovar',zh:'刷'},{pt:'almoçar',zh:'吃午饭'},{pt:'brincar',zh:'玩耍'},{pt:'dormir',zh:'睡觉'}],
    [{pt:'a lição de casa',zh:'作业'},{pt:'um pouco mais',zh:'多一会儿'},{pt:'bastante água',zh:'充足的水'},{pt:'a mochila escolar',zh:'书包'},{pt:'os dentes',zh:'牙齿'},{pt:'com calma',zh:'慢慢吃'},{pt:'ao ar livre',zh:'去户外'},{pt:'mais cedo',zh:'早一点'}],
    [{pt:'antes do jantar',zh:'晚饭前'},{pt:'depois da escola',zh:'放学后'},{pt:'todo dia',zh:'每天'},{pt:'no fim da tarde',zh:'傍晚'},{pt:'antes das nove',zh:'九点前'},{pt:'sem tablet',zh:'不看平板'},{pt:'com alegria',zh:'开开心心地'},{pt:'com supervisão',zh:'在看护下'}]
  ]},
  { id: 'p_emerg', scene: 'emergency', register: '口语', template: (a,b,c)=>`Socorro! ${a.pt} ${b.pt}, ${c.pt}!`, zh: (a,b,c)=>`帮帮忙！${a.zh}${b.zh}，${c.zh}！`, tip: '巴西急救号码：190 报警 / 192 救护车 / 193 消防。', slots: [
    [{pt:'Preciso de ajuda',zh:'我需要帮助'},{pt:'Houve um acidente',zh:'发生事故了'},{pt:'Alguém passou mal',zh:'有人身体不适'},{pt:'Perdi meus documentos',zh:'我丢了证件'},{pt:'Fiquei trancado',zh:'我被锁在外面了'},{pt:'Tem fumaça',zh:'有烟雾'},{pt:'Roubaram meu celular',zh:'我手机被抢了'},{pt:'Caí na escada',zh:'我在楼梯摔倒了'}],
    [{pt:'aqui na esquina',zh:'就在这个街角'},{pt:'no segundo andar',zh:'在二楼'},{pt:'perto do metrô',zh:'在地铁站旁'},{pt:'em frente ao banco',zh:'在银行正门'},{pt:'no estacionamento',zh:'在停车场'},{pt:'na entrada principal',zh:'在正门入口'},{pt:'no cruzamento',zh:'在十字路口'},{pt:'aqui no prédio',zh:'就在这栋楼'}],
    [{pt:'chama o SAMU 192',zh:'快打 192 救护车'},{pt:'chama a polícia 190',zh:'快打 190 报警'},{pt:'chama o bombeiro 193',zh:'快打 193 消防'},{pt:'chama o porteiro',zh:'快叫门卫'},{pt:'traz água por favor',zh:'麻烦拿点水'},{pt:'me ajuda a levantar',zh:'扶我起来一下'},{pt:'liga para minha família',zh:'联系我家人'},{pt:'fica aqui comigo',zh:'陪我待在这儿'}]
  ]},
  { id: 'p_comp', scene: 'complaint', register: '礼貌', template: (a,b,c)=>`Quero registrar uma reclamação sobre ${a.pt} porque ${b.pt}, ${c.pt}.`, zh: (a,b,c)=>`我要投诉${a.zh}，因为${b.zh}，${c.zh}。`, tip: '售后退款与消费者维权（Procon）礼貌有力表达。', slots: [
    [{pt:'o serviço de entrega',zh:'配送服务'},{pt:'a cobrança na fatura',zh:'账单扣款'},{pt:'o atendimento online',zh:'线上客服'},{pt:'esse produto novo',zh:'这件新商品'},{pt:'a assinatura mensal',zh:'包月订阅'},{pt:'a garantia estendida',zh:'延保服务'},{pt:'o cancelamento',zh:'取消流程'},{pt:'a internet contratada',zh:'宽带套餐'}],
    [{pt:'veio com defeito',zh:'有质量问题'},{pt:'foi cobrado em duplicidade',zh:'重复扣款了'},{pt:'não foi resolvido',zh:'一直没解决'},{pt:'não corresponde ao anúncio',zh:'和宣传不符'},{pt:'cancelaram sem aviso',zh:'无通知取消了'},{pt:'está muito atrasado',zh:'严重延误'},{pt:'não recebi o estorno',zh:'没收到退款'},{pt:'perdi o sinal',zh:'完全断网了'}],
    [{pt:'quero o reembolso',zh:'我要求退款'},{pt:'quero o protocolo',zh:'请给我工单号'},{pt:'quero cancelar hoje',zh:'今天就要取消'},{pt:'quero a troca imediata',zh:'请立刻换货'},{pt:'quero falar com o supervisor',zh:'我要找主管'},{pt:'preciso da solução hoje',zh:'今天需要方案'},{pt:'vou aguardar retorno',zh:'我等你们回复'},{pt:'obrigado pela atenção',zh:'感谢重视'}]
  ]},
  { id: 'p_party', scene: 'party', register: '口语', template: (a,b,c)=>`Parabéns! ${a.pt} ${b.pt} ${c.pt}!`, zh: (a,b,c)=>`恭喜/生日快乐！${a.zh}${c.zh}${b.zh}！`, tip: '巴西生日聚会祝福语超级暖心。', slots: [
    [{pt:'Muita saúde e',zh:'祝你健康和'},{pt:'Desejo sempre',zh:'一直祝你'},{pt:'Que venham',zh:'愿迎来'},{pt:'Vamos comemorar',zh:'咱们庆祝'},{pt:'Aproveita bastante',zh:'尽情享受'},{pt:'Todo sucesso e',zh:'祝你成功和'},{pt:'Que seja',zh:'愿这是'},{pt:'Muitos anos de',zh:'祝长长久久'}],
    [{pt:'alegrias sem fim',zh:'无尽快乐'},{pt:'paz no coração',zh:'内心平安'},{pt:'ótimas novidades',zh:'好消息连连'},{pt:'esse dia especial',zh:'这个特别的日子'},{pt:'o bolo com brigadeiro',zh:'巧克力球蛋糕'},{pt:'novas conquistas',zh:'全新成就'},{pt:'um ano inesquecível',zh:'难忘的一年'},{pt:'muitas viagens',zh:'许多精彩旅行'}],
    [{pt:'junto da família',zh:'和家人一起'},{pt:'com os amigos',zh:'和朋友们'},{pt:'nessa festa linda',zh:'在这场美妙聚会'},{pt:'hoje à noite',zh:'就在今晚'},{pt:'o ano inteiro',zh:'一整年'},{pt:'sempre sorrindo',zh:'永远笑容灿烂'},{pt:'com muito amor',zh:'充满爱意'},{pt:'de coração',zh:'发自内心'}]
  ]},
  { id: 'p_photo', scene: 'photo', register: '口语', template: (a,b,c)=>`Você pode ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`麻烦能帮我${c.zh}${a.zh}${b.zh}吗？`, tip: '旅游打卡请路人拍照常用句。', slots: [
    [{pt:'tirar uma foto',zh:'拍张照'},{pt:'gravar um vídeo',zh:'录个小视频'},{pt:'tirar mais uma',zh:'再拍一张'},{pt:'pegar o fundo',zh:'带到背景'},{pt:'fazer na vertical',zh:'竖屏拍'},{pt:'fazer na horizontal',zh:'横屏拍'},{pt:'bater uma selfie',zh:'合拍自拍'},{pt:'dar um zoom',zh:'拉近一点'}],
    [{pt:'nossa aqui',zh:'我们在这里'},{pt:'com a paisagem',zh:'连着风景'},{pt:'bem enquadrada',zh:'构图端正'},{pt:'com boa luz',zh:'光线好看'},{pt:'do grupo inteiro',zh:'全员合照'},{pt:'em frente à placa',zh:'在牌子前面'},{pt:'com o pôr do sol',zh:'带日落背景'},{pt:'bem nítida',zh:'拍清晰点'}],
    [{pt:'por favor',zh:'谢谢'},{pt:'se não for incômodo',zh:'不麻烦的话'},{pt:'rapidinho',zh:'很快就好'},{pt:'de longe',zh:'稍远一点'},{pt:'bem pertinho',zh:'近一点'},{pt:'com o celular',zh:'用我手机'},{pt:'duas vezes',zh:'连拍两张'},{pt:'obrigado mesmo',zh:'真的超感谢'}]
  ]},
  { id: 'p_nature', scene: 'nature', register: '口语', template: (a,b,c)=>`Adoramos ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我们超爱${c.zh}${a.zh}${b.zh}。`, tip: '公园野餐与徒步露营词汇。', slots: [
    [{pt:'fazer trilha',zh:'徒步爬山'},{pt:'fazer piquenique',zh:'去野餐'},{pt:'ver os pássaros',zh:'观鸟'},{pt:'andar de bicicleta',zh:'骑自行车'},{pt:'respirar ar puro',zh:'呼吸新鲜空气'},{pt:'acampar',zh:'去露营'},{pt:'estender a canga',zh:'铺野餐布'},{pt:'ler embaixo das árvores',zh:'在树下看书'}],
    [{pt:'no parque estadual',zh:'在州立公园'},{pt:'na serra',zh:'在山上'},{pt:'perto do lago',zh:'在湖边'},{pt:'na ciclovia',zh:'在绿道'},{pt:'no bosque',zh:'在小树林'},{pt:'no mirante',zh:'在观景台'},{pt:'no gramado',zh:'在草坪上'},{pt:'na reserva verde',zh:'在自然保护区'}],
    [{pt:'no sábado cedinho',zh:'周六一早'},{pt:'no feriado longo',zh:'在小长假'},{pt:'sem celular',zh:'放下手机'},{pt:'com tempo fresco',zh:'凉爽天气时'},{pt:'em família',zh:'全家一起'},{pt:'tomando tereré',zh:'喝冰马黛茶'},{pt:'com muita calma',zh:'特别惬意地'},{pt:'no fim da tarde',zh:'傍晚时分'}]
  ]},
  { id: 'p_fin', scene: 'finance', register: '商务', template: (a,b,c)=>`Quero organizar ${a.pt} para ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我想梳理好${a.zh}，以便${c.zh}${b.zh}。`, tip: '巴西报税 (IRPF)、理财与预算表达。', slots: [
    [{pt:'meu orçamento',zh:'我的预算'},{pt:'os gastos fixos',zh:'固定开支'},{pt:'a reserva de emergência',zh:'应急储备金'},{pt:'os comprovantes',zh:'票据凭证'},{pt:'minha renda mensal',zh:'月收入'},{pt:'a declaração anual',zh:'年度报税'},{pt:'os investimentos',zh:'投资组合'},{pt:'as faturas',zh:'各项账单'}],
    [{pt:'economizar mais',zh:'存更多钱'},{pt:'evitar juros altos',zh:'避免高额利息'},{pt:'declarar tudo certinho',zh:'准确申报'},{pt:'investir com segurança',zh:'稳健投资'},{pt:'controlar melhor',zh:'更好掌控'},{pt:'pagar em dia',zh:'按时结清'},{pt:'planejar viagens',zh:'规划旅行'},{pt:'ter tranquilidade',zh:'心里踏实'}],
    [{pt:'todo mês',zh:'每个月'},{pt:'neste ano',zh:'在今年'},{pt:'sem surpresas',zh:'不出意外'},{pt:'de forma simples',zh:'简单清晰'},{pt:'com planilha',zh:'用表格'},{pt:'antes do prazo',zh:'截止前'},{pt:'passo a passo',zh:'稳步推进'},{pt:'com disciplina',zh:'有纪律地'}]
  ]},
  { id: 'p_free', scene: 'freelance', register: '商务', template: (a,b,c)=>`Posso ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我可以${c.zh}${a.zh}${b.zh}。`, tip: '远程办公与自由职业接单高频。', slots: [
    [{pt:'entregar',zh:'交付'},{pt:'enviar o orçamento de',zh:'发报价单'},{pt:'revisar',zh:'修改润色'},{pt:'aprovar',zh:'确认通过'},{pt:'ajustar',zh:'微调'},{pt:'emitir nota para',zh:'开具发票'},{pt:'apresentar',zh:'展示'},{pt:'finalizar',zh:'完成'}],
    [{pt:'o projeto',zh:'这个项目'},{pt:'a primeira versão',zh:'初稿版本'},{pt:'o design',zh:'设计稿'},{pt:'o contrato',zh:'合同'},{pt:'a consultoria',zh:'咨询方案'},{pt:'o site novo',zh:'新网站'},{pt:'o cronograma',zh:'排期表'},{pt:'esse módulo',zh:'这个模块'}],
    [{pt:'até quarta-feira',zh:'周三前'},{pt:'em horário comercial',zh:'工作时间内'},{pt:'remotamente',zh:'远程线上'},{pt:'por Pix ou transferência',zh:'走 Pix 或转账'},{pt:'com nota fiscal',zh:'含正规发票'},{pt:'em duas etapas',zh:'分两阶段'},{pt:'ainda essa semana',zh:'就在本周'},{pt:'sem custo extra',zh:'不另收费'}]
  ]},
  { id: 'p_news', scene: 'news', register: '日常', template: (a,b,c)=>`Você viu a notícia sobre ${a.pt}? ${b.pt}, ${c.pt}.`, zh: (a,b,c)=>`你看到关于${a.zh}的新闻了吗？${b.zh}，${c.zh}。`, tip: '与巴西同事朋友聊新闻的礼貌转折。', slots: [
    [{pt:'a nova linha do metrô',zh:'地铁新线'},{pt:'o feriado prolongado',zh:'小长假安排'},{pt:'a previsão do tempo',zh:'天气预报'},{pt:'o trânsito no centro',zh:'市中心交通'},{pt:'o festival de música',zh:'音乐节'},{pt:'o jogo de domingo',zh:'周日球赛'},{pt:'a feira gastronômica',zh:'美食集市'},{pt:'as mudanças no Pix',zh:'Pix 新功能'}],
    [{pt:'Parece bem útil',zh:'看起来挺实用'},{pt:'Todo mundo comentou',zh:'大家都在聊'},{pt:'Eu achei bem legal',zh:'我觉得超棒'},{pt:'Vai facilitar muito',zh:'会方便很多'},{pt:'Fiquei bem curioso',zh:'我挺好奇的'},{pt:'É uma boa notícia',zh:'真是个好消息'},{pt:'Vale acompanhar',zh:'值得关注'},{pt:'Mudou bem rápido',zh:'变化真快'}],
    [{pt:'vamos ver como fica',zh:'看看后面怎样'},{pt:'melhor já se planejar',zh:'最好提前安排'},{pt:'quem sabe a gente vai',zh:'说不定咱们去看看'},{pt:'tomara que dê certo',zh:'希望一切顺利'},{pt:'faz diferença no dia a dia',zh:'日常确实方便'},{pt:'depois te mando o link',zh:'回头把链接发你'},{pt:'achei super prático',zh:'感觉非常实用'},{pt:'ajuda toda a cidade',zh:'整个城市都受益'}]
  ]},
  { id: 'p_cult', scene: 'culture', register: '日常', template: (a,b,c)=>`No Brasil, ${a.pt} costuma ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`在巴西，${a.zh}通常会${c.zh}${b.zh}。`, tip: '了解巴西传统节日与文化习俗。', slots: [
    [{pt:'o Carnaval',zh:'狂欢节'},{pt:'a Festa Junina',zh:'六月节'},{pt:'o Natal',zh:'圣诞节'},{pt:'o Réveillon',zh:'跨年之夜'},{pt:'o churrasco de domingo',zh:'周日烤肉'},{pt:'o cafezinho',zh:'小杯咖啡文化'},{pt:'o futebol',zh:'足球文化'},{pt:'a roda de samba',zh:'桑巴乐聚'}],
    [{pt:'reunir a família',zh:'让家人团聚'},{pt:'animar a rua toda',zh:'让整条街热闹起来'},{pt:'ter música ao vivo',zh:'有现场音乐'},{pt:'celebrar com comida típica',zh:'吃传统美食庆祝'},{pt:'aproximar os vizinhos',zh:'拉近邻里感情'},{pt:'virar assunto certo',zh:'成为必聊话题'},{pt:'começar bem animado',zh:'气氛热烈开场'},{pt:'criar memórias ótimas',zh:'留下超棒回忆'}],
    [{pt:'o mês inteiro',zh:'整整一个月'},{pt:'em cada bairro',zh:'在每个街区'},{pt:'com roupas coloridas',zh:'穿彩色盛装'},{pt:'perto da praia',zh:'在海边'},{pt:'até tarde da noite',zh:'一直到深夜'},{pt:'com muita simpatia',zh:'充满热情友善'},{pt:'de norte a sul',zh:'从南到北'},{pt:'com todo mundo junto',zh:'大家欢聚一堂'}]
  ]}
];

export function getExtraMatrixTotalCount() {
  return EXTRA_PATTERNS.reduce((sum, p) => sum + p.slots.reduce((prod, s) => prod * s.length, 1), 0);
}

export function generateExtraMatrixSentences({ count = 12, seed = 0, scene = 'all' } = {}) {
  const pool = scene === 'all' ? EXTRA_PATTERNS : EXTRA_PATTERNS.filter(p => p.scene === scene);
  const usePatterns = pool.length ? pool : EXTRA_PATTERNS;
  const out = [];
  for (let i = 0; i < count; i++) {
    const p = usePatterns[(seed + i) % usePatterns.length];
    const [s0, s1, s2] = p.slots;
    const h = Math.abs((seed + i * 71 + 19) * 2654435761) >>> 0;
    const a = s0[h % s0.length];
    const b = s1[(h >>> 6) % s1.length];
    const c = s2[(h >>> 12) % s2.length];
    out.push({
      id: `mx2_${p.id}_${(h % 99999).toString().padStart(5, '0')}`,
      tier: 'MATRIX',
      scene: p.scene,
      register: p.register,
      pt_br: p.template(a, b, c),
      zh: p.zh(a, b, c),
      ipa_hint: 'pt-BR 扩展细场景万句库 · 点击听自然发音',
      audio_id: null,
      vocab_ids: [],
      tip: p.tip
    });
  }
  return out;
}
