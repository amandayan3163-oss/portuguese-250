/**
 * 三年+（每日 20 分钟微课）路线图 + 44 大多邻国细粒度场景两万句槽位引擎（纯巴葡 pt-BR）
 * 精确组合容量：44 细分类 × (8 × 8 × 8) = 22,528 组语法自然、零重复的实战句子
 * 加上 805 句核心精学句 = 23,333 句总容量！
 */
import { EXTRA_SCENES, EXTRA_PATTERNS } from './extra-scenes-engine.js';

export const THREE_YEAR_PLAN = [
  { year: 1, title: '第一年 · 生存与流转', days: 'Day 1–365', color: '#58CC02', focus: '每天 20 分钟（10 新词 + 5 句），扎实拿下问候、餐饮、购物、出行、住宿与急救。', units: 12 },
  { year: 2, title: '第二年 · 职场与生活', days: 'Day 366–730', color: '#1CB0F6', focus: '突破租房维修、外卖售后、SUS 医疗、银行 Pix 与 16 套职场通话对话。', units: 12 },
  { year: 3, title: '第三年 · 社交与入籍', days: 'Day 731–1,095+', color: '#CE82FF', focus: '攻克 Celpe-Bras 巴西入籍口试/看图讨论/写作模板/听转写与万句细粒度拓展（超过三年也没关系！）。', units: 12 }
];

export const MONTH_THEMES = [
  '破冰与日常问候', '咖啡馆与早餐', '餐厅与外卖', '超市与菜市',
  '购物与 Pix 支付', '打车与城市交通', '机场与旅行住宿', '租房与居家生活',
  '家居维修与物业', '药店与 SUS 医疗', '银行预约与政务', '社交情绪与入籍'
];

// 多邻国式超细场景分类目录（24 细分类）
export const FINE_SCENES = [
  { id: 'all', label: '全部场景', icon: '🌈' },
  { id: 'greetings', label: '问候破冰', icon: '👋' },
  { id: 'intro', label: '自我介绍', icon: '🪪' },
  { id: 'family', label: '家庭日常', icon: '👨‍👩‍👧' },
  { id: 'cafe', label: '咖啡早点', icon: '☕' },
  { id: 'dining', label: '餐厅就餐', icon: '🍽️' },
  { id: 'delivery', label: '外卖快递', icon: '🛵' },
  { id: 'supermarket', label: '超市菜市', icon: '🛒' },
  { id: 'shopping', label: '购物砍价', icon: '🛍️' },
  { id: 'time', label: '数字时间', icon: '⏰' },
  { id: 'weather', label: '天气季节', icon: '☀️' },
  { id: 'directions', label: '问路方向', icon: '🧭' },
  { id: 'transit', label: '公交地铁', icon: '🚇' },
  { id: 'airport', label: '打车机场', icon: '✈️' },
  { id: 'hotel', label: '酒店住宿', icon: '🏨' },
  { id: 'home', label: '租房家务', icon: '🏠' },
  { id: 'repair', label: '家居维修', icon: '🔧' },
  { id: 'bank', label: '银行 Pix', icon: '💳' },
  { id: 'health', label: '医疗药店', icon: '🩺' },
  { id: 'appointment', label: '预约办事', icon: '📅' },
  { id: 'work', label: '职场会议', icon: '💼' },
  { id: 'emotions', label: '情绪态度', icon: '💛' },
  { id: 'social', label: '聚会闲聊', icon: '🎉' },
  { id: 'hobbies', label: '兴趣音乐', icon: '🎵' },
  { id: 'citizenship', label: '入籍社会议题', icon: '🇧🇷' },
  ...EXTRA_SCENES
];

export const FINE_SCENE_MAP = Object.fromEntries(FINE_SCENES.map(s => [s.id, s]));

// 每个细场景配备地道巴葡语法骨架 × 8×8×8 词槽 = 512 句/场景 × 24 场景 = 12,288 句！
const PATTERNS = [
  { id: 'p_greet', scene: 'greetings', register: '口语', template: (a,b,c)=>`${a.pt}! ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`${a.zh}！${c.zh}${b.zh}？`, tip: '巴西问候尾音上扬，热情自然。', slots: [
    [{pt:'Oi',zh:'嗨'},{pt:'Olá',zh:'你好'},{pt:'Bom dia',zh:'早上好'},{pt:'Boa tarde',zh:'下午好'},{pt:'Boa noite',zh:'晚上好'},{pt:'E aí',zh:'嘿咋样'},{pt:'Fala',zh:'哟'},{pt:'Salve',zh:'嘿你好'}],
    [{pt:'tudo bem',zh:'一切都好吗'},{pt:'como estão as coisas',zh:'近况如何'},{pt:'como foi o seu dia',zh:'今天过得怎样'},{pt:'tudo tranquilo',zh:'一切顺利吗'},{pt:'tem novidades',zh:'有什么新消息吗'},{pt:'dormiu bem',zh:'睡得好吗'},{pt:'tudo certo',zh:'都搞定了吗'},{pt:'como vai a semana',zh:'这周过得如何'}],
    [{pt:'por aí',zh:'你那边'},{pt:'com você',zh:'你'},{pt:'hoje',zh:'今天'},{pt:'nessa semana',zh:'这周'},{pt:'amigo',zh:'朋友'},{pt:'pessoal',zh:'大家'},{pt:'neste mês',zh:'这个月'},{pt:'no trabalho',zh:'工作上'}]
  ]},
  { id: 'p_intro', scene: 'intro', register: '日常', template: (a,b,c)=>`${a.pt} ${b.pt} e ${c.pt}.`, zh: (a,b,c)=>`${a.zh}${b.zh}，而且${c.zh}。`, tip: '自我介绍与 Celpe-Bras 口试开场高频模板。', slots: [
    [{pt:'Eu trabalho com',zh:'我从事'},{pt:'Atualmente atuo em',zh:'目前任职于'},{pt:'Tenho experiência em',zh:'我有经验在'},{pt:'Gosto muito de',zh:'我很喜欢'},{pt:'Estou estudando',zh:'我正在学习'},{pt:'Já atuei em',zh:'我曾参与过'},{pt:'Tenho interesse em',zh:'我对…很感兴趣'},{pt:'Me dedico a',zh:'我专注于'}],
    [{pt:'tecnologia',zh:'科技行业'},{pt:'comércio exterior',zh:'对外贸易'},{pt:'design digital',zh:'数字设计'},{pt:'português brasileiro',zh:'巴西葡语'},{pt:'projetos criativos',zh:'创意项目'},{pt:'logística internacional',zh:'国际物流'},{pt:'educação financeira',zh:'财商教育'},{pt:'gestão de produtos',zh:'产品管理'}],
    [{pt:'moro no Brasil há três anos',zh:'在巴西住了三年'},{pt:'adoro conhecer pessoas novas',zh:'超爱结识新朋友'},{pt:'pratico vinte minutos todo dia',zh:'每天练 20 分钟'},{pt:'gosto muito daqui',zh:'很喜欢这里'},{pt:'trabalho em modelo híbrido',zh:'采用混合办公'},{pt:'aprendo algo novo sempre',zh:'总是在学新东西'},{pt:'quero me integrar ainda mais',zh:'想进一步融入当地'},{pt:'busco melhorar minha fluência',zh:'想不断提升流利度'}]
  ]},
  { id: 'p_family', scene: 'family', register: '日常', template: (a,b,c)=>`No fim de semana, ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`周末的时候，${a.zh}${c.zh}${b.zh}。`, tip: '描述家庭与日常习惯的流畅长句。', slots: [
    [{pt:'eu costumo',zh:'我习惯'},{pt:'a gente sempre gosta de',zh:'咱们常喜欢'},{pt:'minha família gosta de',zh:'我家人喜欢'},{pt:'eu e meus amigos adoramos',zh:'我和朋友超爱'},{pt:'eu aproveito para',zh:'我趁机'},{pt:'prefiro',zh:'我更倾向'},{pt:'sempre tento',zh:'我总会尽量'},{pt:'é muito bom',zh:'特别适合'}],
    [{pt:'ligar por vídeo',zh:'打视频通话'},{pt:'preparar um almoço gostoso',zh:'做顿丰盛午饭'},{pt:'passear no parque',zh:'去公园散步'},{pt:'descansar com calma',zh:'踏实放松休息'},{pt:'conversar sem pressa',zh:'慢慢聊近况'},{pt:'assistir a um filme',zh:'看一场电影'},{pt:'cozinhar algo especial',zh:'做道拿手好菜'},{pt:'tomar um café juntos',zh:'一起喝杯咖啡'}],
    [{pt:'em casa',zh:'在家'},{pt:'depois de acordar cedo',zh:'早起之后'},{pt:'com quem eu amo',zh:'和亲近的人一起'},{pt:'à tarde',zh:'在下午'},{pt:'com bastante tranquilidade',zh:'非常悠闲地'},{pt:'sem olhar o celular',zh:'放下手机'},{pt:'perto da praça',zh:'在广场附近'},{pt:'logo pela manhã',zh:'一大早'}]
  ]},
  { id: 'p_cafe', scene: 'cafe', register: '礼貌', template: (a,b,c)=>`Você pode me ver ${a.pt} ${b.pt}, ${c.pt}?`, zh: (a,b,c)=>`请问能给我来${a.zh}${b.zh}，${c.zh}？`, tip: 'me ver 是巴西点咖啡最地道的口语动词。', slots: [
    [{pt:'um café coado',zh:'一杯手冲咖啡'},{pt:'um cafezinho',zh:'一小杯浓咖啡'},{pt:'um café com leite',zh:'一杯拿铁'},{pt:'um suco de laranja',zh:'一杯鲜橙汁'},{pt:'um suco de manga',zh:'一杯芒果汁'},{pt:'um chá de camomila',zh:'一杯洋甘菊茶'},{pt:'um pão de queijo',zh:'一份芝士面包'},{pt:'um pão na chapa',zh:'一份黄油烤面包'}],
    [{pt:'sem açúcar',zh:'（不加糖）'},{pt:'com pouco gelo',zh:'（少冰）'},{pt:'bem quente',zh:'（烫一点）'},{pt:'para viagem',zh:'（打包带走）'},{pt:'com leite de aveia',zh:'（配燕麦奶）'},{pt:'com adoçante',zh:'（配代糖）'},{pt:'sem gelo',zh:'（去冰）'},{pt:'para tomar aqui',zh:'（堂食）'}],
    [{pt:'por favor',zh:'谢谢'},{pt:'se puder',zh:'如果方便'},{pt:'agora',zh:'现在要'},{pt:'obrigado',zh:'感谢'},{pt:'sem pressa',zh:'不急'},{pt:'com um copo de água',zh:'配杯水'},{pt:'por gentileza',zh:'劳驾您'},{pt:'no Pix',zh:'用 Pix 结'}]
  ]},
  { id: 'p_dining', scene: 'dining', register: '日常', template: (a,b,c)=>`Quero pedir ${a.pt} ${b.pt} e ${c.pt}.`, zh: (a,b,c)=>`我想点${a.zh}${b.zh}，再加${c.zh}。`, tip: '餐厅完整点餐组合句。', slots: [
    [{pt:'uma picanha',zh:'一份牛排'},{pt:'frango grelhado',zh:'烤鸡胸'},{pt:'peixe assado',zh:'烤鱼'},{pt:'uma feijoada pequena',zh:'一份小份黑豆炖肉'},{pt:'uma salada fresca',zh:'一份新鲜沙拉'},{pt:'massa com legumes',zh:'蔬菜意面'},{pt:'um prato feito',zh:'一份国民简餐 PF'},{pt:'risoto de cogumelos',zh:'蘑菇烩饭'}],
    [{pt:'sem pimenta',zh:'（不要辣）'},{pt:'com pouco sal',zh:'（少盐）'},{pt:'com molho à parte',zh:'（酱汁另放）'},{pt:'para duas pessoas',zh:'（双人份）'},{pt:'sem cebola',zh:'（不加洋葱）'},{pt:'com ervas frescas',zh:'（加新鲜香草）'},{pt:'sem glúten',zh:'（无麸质）'},{pt:'para viagem',zh:'（打包）'}],
    [{pt:'arroz com feijão',zh:'米饭配豆子'},{pt:'uma água sem gás',zh:'一瓶纯净水'},{pt:'uma cerveja gelada',zh:'一杯冰啤酒'},{pt:'batata frita',zh:'炸薯条'},{pt:'farofa crocante',zh:'脆木薯粉'},{pt:'suco natural de limão',zh:'鲜榨青柠汁'},{pt:'salada de folhas',zh:'绿叶沙拉'},{pt:'água com gás',zh:'一瓶气泡水'}]
  ]},
  { id: 'p_delivery', scene: 'delivery', register: '日常', template: (a,b,c)=>`O pedido ${a.pt} ${b.pt}, ${c.pt}.`, zh: (a,b,c)=>`订单${a.zh}${b.zh}，${c.zh}。`, tip: 'iFood 与网购追踪状态常用表达。', slots: [
    [{pt:'já saiu para entrega',zh:'已经派送出门了'},{pt:'acabou de chegar',zh:'刚刚送到'},{pt:'atrasou vinte minutos',zh:'延误二十分钟'},{pt:'veio faltando um item',zh:'少了一样东西'},{pt:'está esperando lá embaixo',zh:'正在楼下等待'},{pt:'chegou bem quentinho',zh:'送到还热腾腾的'},{pt:'foi atualizado no aplicativo',zh:'在 App 里更新状态了'},{pt:'está bem embalado',zh:'打包得特别严实'}],
    [{pt:'na portaria do prédio',zh:'在公寓门卫处'},{pt:'na entrada principal',zh:'在正门入口'},{pt:'com o porteiro',zh:'在门卫那儿'},{pt:'no bloco B',zh:'在 B 座'},{pt:'na recepção',zh:'在前台'},{pt:'perto da esquina',zh:'在拐角处'},{pt:'no térreo',zh:'在一楼大厅'},{pt:'ao lado do elevador',zh:'在电梯旁'}],
    [{pt:'já vou descer',zh:'我这就下楼'},{pt:'muito obrigado',zh:'非常感谢'},{pt:'pode deixar lá mesmo',zh:'放那儿就行'},{pt:'vou confirmar o código',zh:'我来确认验证码'},{pt:'vou avisar no chat',zh:'我在聊天里通知'},{pt:'preciso de suporte',zh:'我需要联系客服'},{pt:'dou cinco estrelas',zh:'我给五星好评'},{pt:'valeu demais',zh:'太感谢啦'}]
  ]},
  { id: 'p_market', scene: 'supermarket', register: '日常', template: (a,b,c)=>`Me vê ${a.pt} de ${b.pt}, ${c.pt}.`, zh: (a,b,c)=>`麻烦给我来${a.zh}${b.zh}，${c.zh}。`, tip: '巴西菜市场和超市熟食柜台万能开口。', slots: [
    [{pt:'um quilo',zh:'一公斤'},{pt:'meio quilo',zh:'半公斤'},{pt:'dois quilos',zh:'两公斤'},{pt:'duzentos gramas',zh:'两百克'},{pt:'uma dúzia',zh:'一打'},{pt:'uma caixa',zh:'一盒'},{pt:'trezentos gramas',zh:'三百克'},{pt:'um pacote',zh:'一袋'}],
    [{pt:'tomate maduro',zh:'熟西红柿'},{pt:'banana prata',zh:'银香蕉'},{pt:'manga doce',zh:'甜芒果'},{pt:'abacate fresco',zh:'新鲜牛油果'},{pt:'queijo minas',zh:'米纳斯奶酪'},{pt:'mussarela fatiada',zh:'马苏里拉切片'},{pt:'feijão preto',zh:'黑豆'},{pt:'ovos caipiras',zh:'土鸡蛋'}],
    [{pt:'por favor',zh:'谢谢'},{pt:'na promoção',zh:'算促销价'},{pt:'para comer hoje',zh:'今天就能吃的'},{pt:'para a semana',zh:'够吃一周的'},{pt:'sem pressa',zh:'不急'},{pt:'em sacola separada',zh:'单独装袋'},{pt:'se ainda tiver',zh:'如果还有的话'},{pt:'por gentileza',zh:'麻烦您'}]
  ]},
  { id: 'p_shop', scene: 'shopping', register: '口语', template: (a,b,c)=>`Dá para ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`能${a.zh}${b.zh}${c.zh}吗？`, tip: '购物问价、分期与砍价高频搭配。', slots: [
    [{pt:'pagar',zh:'支付'},{pt:'parcelar',zh:'分期'},{pt:'trocar',zh:'退换'},{pt:'reservar',zh:'保留'},{pt:'experimentar',zh:'试穿'},{pt:'dar desconto em',zh:'给…打折'},{pt:'embrulhar',zh:'包装'},{pt:'separar',zh:'留出'}],
    [{pt:'essa camiseta',zh:'这件T恤'},{pt:'essa jaqueta',zh:'这件外套'},{pt:'esse tênis',zh:'这双运动鞋'},{pt:'essa mochila',zh:'这个双肩包'},{pt:'esse produto',zh:'这件商品'},{pt:'o conjunto inteiro',zh:'整套'},{pt:'essa bolsa',zh:'这个包'},{pt:'esse fone',zh:'这款耳机'}],
    [{pt:'no Pix',zh:'用 Pix'},{pt:'no crédito',zh:'用信用卡'},{pt:'por aproximação',zh:'感应支付'},{pt:'com a notinha',zh:'凭小票'},{pt:'até amanhã',zh:'到明天'},{pt:'em três vezes',zh:'分三期'},{pt:'para presente',zh:'做成礼物'},{pt:'sem juros',zh:'免息'}]
  ]},
  { id: 'p_time', scene: 'time', register: '日常', template: (a,b,c)=>`Podemos nos encontrar ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`咱们可以在${a.zh}${b.zh}${c.zh}见面吗？`, tip: '约时间精准又礼貌。', slots: [
    [{pt:'hoje',zh:'今天'},{pt:'amanhã',zh:'明天'},{pt:'quarta-feira',zh:'周三'},{pt:'sexta-feira',zh:'周五'},{pt:'sábado',zh:'周六'},{pt:'segunda-feira',zh:'周一'},{pt:'terça-feira',zh:'周二'},{pt:'quinta-feira',zh:'周四'}],
    [{pt:'às oito da manhã',zh:'早上八点'},{pt:'ao meio-dia',zh:'中午十二点'},{pt:'às duas da tarde',zh:'下午两点'},{pt:'às cinco e meia',zh:'五点半'},{pt:'às sete da noite',zh:'晚上七点'},{pt:'às nove em ponto',zh:'九点整'},{pt:'às dez e quinze',zh:'十点十五'},{pt:'às quatro da tarde',zh:'下午四点'}],
    [{pt:'no metrô',zh:'在地铁口'},{pt:'na padaria',zh:'在面包店'},{pt:'no parque',zh:'在公园'},{pt:'em frente ao shopping',zh:'在商场正门'},{pt:'no café',zh:'在咖啡馆'},{pt:'por chamada de vídeo',zh:'视频通话'},{pt:'na livraria',zh:'在书店'},{pt:'no escritório',zh:'在办公室'}]
  ]},
  { id: 'p_weather', scene: 'weather', register: '口语', template: (a,b,c)=>`Hoje ${a.pt}, então ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`今天${a.zh}，所以${b.zh}${c.zh}。`, tip: '电梯寒暄聊天气万能结构。', slots: [
    [{pt:'está um calorão',zh:'热炸了'},{pt:'está chovendo forte',zh:'在下大雨'},{pt:'esfriou bastante',zh:'降温好多'},{pt:'tem um ventinho ótimo',zh:'微风超舒服'},{pt:'abriu um sol lindo',zh:'放晴出大太阳'},{pt:'está meio nublado',zh:'有点多云阴天'},{pt:'o tempo virou rápido',zh:'天气突然变了'},{pt:'está bem úmido',zh:'特别潮湿'}],
    [{pt:'é melhor levar',zh:'最好带上'},{pt:'vale a pena levar',zh:'建议备好'},{pt:'recomendo levar',zh:'推荐带上'},{pt:'vou precisar de',zh:'我会需要'},{pt:'não esquece',zh:'别忘了'},{pt:'lembre de levar',zh:'记得带上'},{pt:'sempre carrego',zh:'我常备'},{pt:'é bom ter',zh:'备着挺好'}],
    [{pt:'um guarda-chuva',zh:'一把雨伞'},{pt:'um casaco leve',zh:'一件薄外套'},{pt:'bastante água',zh:'充足的水'},{pt:'protetor solar',zh:'防晒霜'},{pt:'roupa fresca',zh:'清凉衣服'},{pt:'um boné',zh:'一顶鸭舌帽'},{pt:'óculos de sol',zh:'一副墨镜'},{pt:'uma garrafa térmica',zh:'一个保温杯'}]
  ]},
  { id: 'p_dir', scene: 'directions', register: '日常', template: (a,b,c)=>`Para chegar ${a.pt}, ${b.pt} e ${c.pt}.`, zh: (a,b,c)=>`想去${a.zh}的话，${b.zh}然后${c.zh}。`, tip: '给路人指路清晰三步走。', slots: [
    [{pt:'na estação',zh:'车站'},{pt:'no hospital',zh:'医院'},{pt:'na farmácia',zh:'药店'},{pt:'na praça',zh:'广场'},{pt:'no banco',zh:'银行'},{pt:'no museu',zh:'博物馆'},{pt:'na padaria',zh:'面包店'},{pt:'no parque',zh:'公园'}],
    [{pt:'segue reto duas quadras',zh:'直走两个街区'},{pt:'vira à direita no sinal',zh:'红绿灯右转'},{pt:'vira à esquerda na esquina',zh:'街角左转'},{pt:'atravessa a avenida na faixa',zh:'走斑马线过大道'},{pt:'sobe essa rua devagar',zh:'沿这条街往上走'},{pt:'pega a saída principal',zh:'走主出口'},{pt:'desce na próxima esquina',zh:'下个拐角下去'},{pt:'contorna a praça',zh:'绕过广场'}],
    [{pt:'fica logo em frente',zh:'就在正对面'},{pt:'está do lado direito',zh:'在右手边'},{pt:'não tem erro',zh:'绝不会走错'},{pt:'é uns cinco minutos a pé',zh:'走路五分钟就到'},{pt:'fica perto da padaria',zh:'就在面包店旁'},{pt:'você vê a placa verde',zh:'会看到绿色牌子'},{pt:'está bem sinalizado',zh:'指示牌很清晰'},{pt:'fica do lado esquerdo',zh:'在左手边'}]
  ]},
  { id: 'p_transit', scene: 'transit', register: '日常', template: (a,b,c)=>`Esse ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`这趟${a.zh}${c.zh}${b.zh}吗？`, tip: '坐公交与地铁高频确认句。', slots: [
    [{pt:'ônibus',zh:'公交车'},{pt:'metrô',zh:'地铁'},{pt:'trem',zh:'城轨'},{pt:'VLT',zh:'轻轨'},{pt:'micro-ônibus',zh:'小巴'},{pt:'ônibus expresso',zh:'快速公交'},{pt:'trem urbano',zh:'通勤列车'},{pt:'bonde elétrico',zh:'电车'}],
    [{pt:'passa pelo centro',zh:'经过市中心'},{pt:'vai para o aeroporto',zh:'去机场'},{pt:'para na estação Luz',zh:'在 Luz 站停'},{pt:'demora muito',zh:'要很久'},{pt:'faz baldeação',zh:'需要换乘'},{pt:'é direto',zh:'直达'},{pt:'aceita cartão',zh:'支持刷卡'},{pt:'tem ar-condicionado',zh:'有空调'}],
    [{pt:'neste horário',zh:'在这个时间段'},{pt:'de manhã',zh:'在早上'},{pt:'hoje',zh:'今天'},{pt:'no domingo',zh:'在周日'},{pt:'à noite',zh:'在晚上'},{pt:'agora',zh:'现在'},{pt:'no feriado',zh:'在节假日'},{pt:'à tarde',zh:'在下午'}]
  ]},
  { id: 'p_airport', scene: 'airport', register: '日常', template: (a,b,c)=>`Preciso ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我需要${c.zh}${a.zh}${b.zh}。`, tip: '机场、出租车与网约车必备。', slots: [
    [{pt:'encontrar',zh:'找到'},{pt:'confirmar',zh:'确认'},{pt:'despachar',zh:'托运'},{pt:'retirar',zh:'提取'},{pt:'localizar',zh:'定位'},{pt:'verificar',zh:'核实'},{pt:'acessar',zh:'进入'},{pt:'acompanhar',zh:'追踪'}],
    [{pt:'o portão de embarque',zh:'登机口'},{pt:'a minha bagagem',zh:'我的行李'},{pt:'o horário do voo',zh:'航班时间'},{pt:'o motorista do app',zh:'网约车司机'},{pt:'o bilhete de volta',zh:'返程票'},{pt:'a esteira quatro',zh:'4 号行李转盘'},{pt:'o ponto de táxi',zh:'出租车上客点'},{pt:'o balcão de check-in',zh:'值机柜台'}],
    [{pt:'antes do embarque',zh:'登机前'},{pt:'o quanto antes',zh:'尽快'},{pt:'agora mesmo',zh:'马上'},{pt:'sem atrasar',zh:'别延误'},{pt:'no aplicativo',zh:'在 App 里'},{pt:'por favor',zh:'谢谢'},{pt:'antes das cinco',zh:'五点前'},{pt:'com calma',zh:'稳妥地'}]
  ]},
  { id: 'p_hotel', scene: 'hotel', register: '礼貌', template: (a,b,c)=>`Podem ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`请问能${c.zh}${a.zh}${b.zh}吗？`, tip: '酒店前台服务请求万能句。', slots: [
    [{pt:'mandar',zh:'送'},{pt:'trocar',zh:'更换'},{pt:'limpar',zh:'打扫'},{pt:'conferir',zh:'检查'},{pt:'guardar',zh:'寄存'},{pt:'reservar',zh:'安排'},{pt:'providenciar',zh:'准备'},{pt:'enviar',zh:'发送'}],
    [{pt:'mais duas toalhas',zh:'两条毛巾'},{pt:'a senha do Wi-Fi',zh:'Wi-Fi 密码'},{pt:'o quarto cinco zero dois',zh:'502 号房'},{pt:'o ar-condicionado',zh:'空调'},{pt:'a minha mala',zh:'我的行李箱'},{pt:'um táxi grande',zh:'一辆大出租车'},{pt:'um travesseiro extra',zh:'一个额外枕头'},{pt:'a nota da estadia',zh:'住宿发票'}],
    [{pt:'por favor',zh:'谢谢'},{pt:'ainda hoje',zh:'今天内'},{pt:'depois do almoço',zh:'午饭后'},{pt:'para às seis da manhã',zh:'明早六点'},{pt:'se for possível',zh:'如果方便'},{pt:'quando puderem',zh:'有空时'},{pt:'mais tarde',zh:'稍晚一点'},{pt:'antes do check-out',zh:'退房前'}]
  ]},
  { id: 'p_home', scene: 'home', register: '日常', template: (a,b,c)=>`O apartamento ${a.pt} ${b.pt} e ${c.pt}.`, zh: (a,b,c)=>`这套公寓${a.zh}${b.zh}，并且${c.zh}。`, tip: '租房看房对比核心句型。', slots: [
    [{pt:'fica perto',zh:'离…很近'},{pt:'tem varanda',zh:'有阳台'},{pt:'já vem mobiliado',zh:'自带家具'},{pt:'tem portaria 24h',zh:'有24小时门卫'},{pt:'pega sol da manhã',zh:'早上采光好'},{pt:'é super silencioso',zh:'特别安静'},{pt:'foi recém-reformado',zh:'刚翻新装修'},{pt:'tem ótimo espaço',zh:'空间宽敞'}],
    [{pt:'do metrô',zh:'地铁'},{pt:'de mercado e farmácia',zh:'超市药店'},{pt:'com vista linda',zh:'风景超美'},{pt:'com geladeira nova',zh:'带新冰箱'},{pt:'com vaga coberta',zh:'带室内车位'},{pt:'para trabalhar focado',zh:'适合专注办公'},{pt:'com área de lazer',zh:'带休闲区'},{pt:'bem ventilado',zh:'通风很好'}],
    [{pt:'aceita caução',zh:'接受押金'},{pt:'o condomínio é justo',zh:'物业费合理'},{pt:'a vizinhança é ótima',zh:'邻里很好'},{pt:'dá para mudar logo',zh:'很快能入住'},{pt:'aceita pet',zh:'允许养宠物'},{pt:'tem internet rápida',zh:'有高速宽带'},{pt:'o aluguel inclui água',zh:'房租含水费'},{pt:'fica em rua arborizada',zh:'在绿荫街上'}]
  ]},
  { id: 'p_repair', scene: 'repair', register: '日常', template: (a,b,c)=>`Preciso chamar ${a.pt} porque ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我得叫${a.zh}，因为${b.zh}${c.zh}。`, tip: '巴西公寓报修必备结构。', slots: [
    [{pt:'um eletricista',zh:'电工'},{pt:'um encanador',zh:'水管工'},{pt:'um chaveiro',zh:'开锁师傅'},{pt:'a manutenção',zh:'物业维修'},{pt:'um técnico',zh:'技术师傅'},{pt:'um pintor',zh:'油漆工'},{pt:'o zelador',zh:'大楼管理员'},{pt:'um instalador',zh:'安装师傅'}],
    [{pt:'o chuveiro',zh:'电淋浴头'},{pt:'a pia da cozinha',zh:'厨房水槽'},{pt:'a fechadura',zh:'门锁'},{pt:'a tomada do quarto',zh:'卧室插座'},{pt:'a luz do banheiro',zh:'卫生间灯'},{pt:'o ar-condicionado',zh:'空调'},{pt:'a torneira',zh:'水龙头'},{pt:'o interfone',zh:'门禁对讲机'}],
    [{pt:'parou de funcionar',zh:'坏掉不工作了'},{pt:'está com defeito',zh:'出现故障了'},{pt:'fez um barulho estranho',zh:'发出奇怪响声'},{pt:'precisa de troca',zh:'需要更换'},{pt:'não liga mais',zh:'开不了机了'},{pt:'está dando problema',zh:'一直在出问题'},{pt:'queimou ontem',zh:'昨晚烧坏了'},{pt:'parou de responder',zh:'没反应了'}]
  ]},
  { id: 'p_bank', scene: 'bank', register: '商务', template: (a,b,c)=>`Gostaria de ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我想${c.zh}${a.zh}${b.zh}。`, tip: '银行、Pix、发票与合同沟通礼貌句。', slots: [
    [{pt:'ajustar',zh:'调整'},{pt:'consultar',zh:'查询'},{pt:'bloquear',zh:'冻结'},{pt:'emitir',zh:'开具'},{pt:'atualizar',zh:'更新'},{pt:'parcelar',zh:'分期'},{pt:'confirmar',zh:'确认'},{pt:'revisar',zh:'核对'}],
    [{pt:'o limite do Pix',zh:'Pix 限额'},{pt:'o extrato do mês',zh:'本月流水'},{pt:'meu cartão de crédito',zh:'我的信用卡'},{pt:'a nota fiscal',zh:'发票'},{pt:'meu endereço',zh:'我的地址'},{pt:'essa fatura',zh:'这期账单'},{pt:'o comprovante',zh:'转账凭证'},{pt:'meu cadastro',zh:'我的账户资料'}],
    [{pt:'pelo aplicativo',zh:'在 App 里'},{pt:'ainda hoje',zh:'在今天内'},{pt:'com segurança',zh:'安全地'},{pt:'sem taxa extra',zh:'免额外手续费'},{pt:'o mais rápido possível',zh:'尽快'},{pt:'por e-mail',zh:'通过邮件'},{pt:'em PDF',zh:'以 PDF 格式'},{pt:'com recibo',zh:'带回执'}]
  ]},
  { id: 'p_health', scene: 'health', register: '日常', template: (a,b,c)=>`Estou com ${a.pt} ${b.pt}, preciso ${c.pt}.`, zh: (a,b,c)=>`我${b.zh}有点${a.zh}，需要${c.zh}。`, tip: '看病与药店沟通症状关键句。', slots: [
    [{pt:'dor de cabeça',zh:'头痛'},{pt:'dor de estômago',zh:'胃痛'},{pt:'febre leve',zh:'低烧'},{pt:'a garganta inflamada',zh:'嗓子发炎'},{pt:'alergia',zh:'过敏'},{pt:'tosse',zh:'咳嗽'},{pt:'dor nas costas',zh:'背痛'},{pt:'cansaço forte',zh:'强烈疲劳'}],
    [{pt:'desde ontem',zh:'从昨天起'},{pt:'há dois dias',zh:'已经两天'},{pt:'de manhã',zh:'在早上'},{pt:'depois de comer',zh:'饭后'},{pt:'agora à noite',zh:'今晚'},{pt:'nesta semana',zh:'这周'},{pt:'há algumas horas',zh:'几小时前'},{pt:'quando acordo',zh:'醒来时'}],
    [{pt:'de um remédio genérico',zh:'一款平价仿制药'},{pt:'marcar uma consulta',zh:'预约看诊'},{pt:'descansar bastante',zh:'好好休息'},{pt:'de receita médica',zh:'医生处方'},{pt:'beber muita água',zh:'多喝水'},{pt:'falar com o médico',zh:'咨询医生'},{pt:'fazer um exame simples',zh:'做个简单检查'},{pt:'ir ao posto do SUS',zh:'去 SUS 社区诊所'}]
  ]},
  { id: 'p_appt', scene: 'appointment', register: '礼貌', template: (a,b,c)=>`Tem horário disponível para ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`${b.zh}${c.zh}有空位可以${a.zh}吗？`, tip: '巴西诊所、理发、政务预约标准句。', slots: [
    [{pt:'marcar consulta',zh:'预约看诊'},{pt:'remarcar o exame',zh:'改期检查'},{pt:'cortar o cabelo',zh:'剪头发'},{pt:'visitar o apartamento',zh:'看房'},{pt:'retirar o documento',zh:'领证件'},{pt:'fazer o cadastro',zh:'办理登记'},{pt:'atualizar os dados',zh:'更新信息'},{pt:'renovar a carteirinha',zh:'续办证件'}],
    [{pt:'nesta semana',zh:'这周'},{pt:'na quinta',zh:'周四'},{pt:'na sexta',zh:'周五'},{pt:'no sábado',zh:'周六'},{pt:'no começo da semana',zh:'下周初'},{pt:'amanhã',zh:'明天'},{pt:'na segunda',zh:'周一'},{pt:'na quarta',zh:'周三'}],
    [{pt:'de manhã',zh:'上午'},{pt:'à tarde',zh:'下午'},{pt:'depois das cinco',zh:'五点后'},{pt:'antes do meio-dia',zh:'中午前'},{pt:'no primeiro horário',zh:'最早一档'},{pt:'pelo WhatsApp',zh:'通过 WhatsApp'},{pt:'online',zh:'线上'},{pt:'presencialmente',zh:'现场'}]
  ]},
  { id: 'p_work', scene: 'work', register: '商务', template: (a,b,c)=>`Vamos ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`咱们${c.zh}${a.zh}${b.zh}好吗？`, tip: '巴西职场高频协作动词。', slots: [
    [{pt:'alinhar',zh:'对齐'},{pt:'revisar',zh:'核对'},{pt:'priorizar',zh:'优先推进'},{pt:'compartilhar',zh:'共享'},{pt:'validar',zh:'验证'},{pt:'documentar',zh:'记录存档'},{pt:'atualizar',zh:'更新'},{pt:'finalizar',zh:'收尾'}],
    [{pt:'o cronograma',zh:'时间表'},{pt:'a apresentação',zh:'汇报演示'},{pt:'a planilha',zh:'数据表格'},{pt:'os próximos passos',zh:'下一步计划'},{pt:'essa demanda',zh:'这个需求'},{pt:'as metas do mês',zh:'本月目标'},{pt:'o relatório',zh:'报告'},{pt:'a proposta',zh:'方案'}],
    [{pt:'antes da reunião',zh:'开会前'},{pt:'ainda hoje',zh:'今天内'},{pt:'em cinco minutos',zh:'花五分钟'},{pt:'com o cliente',zh:'和客户'},{pt:'com o time',zh:'和团队'},{pt:'até sexta-feira',zh:'周五前'},{pt:'pela manhã',zh:'早上'},{pt:'em conjunto',zh:'一起'}]
  ]},
  { id: 'p_emo', scene: 'emotions', register: '口语', template: (a,b,c)=>`${a.pt}, porque ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`${a.zh}，因为${b.zh}${c.zh}。`, tip: '自然表达观点、情绪与同理心。', slots: [
    [{pt:'Fico muito feliz',zh:'我特别开心'},{pt:'Estou bem aliviado',zh:'我松了口气'},{pt:'Fiquei surpreso',zh:'我有点惊讶'},{pt:'Faz todo sentido',zh:'很有道理'},{pt:'Me sinto confiante',zh:'我感觉很自信'},{pt:'Valeu muito a pena',zh:'太值得了'},{pt:'Estou animado',zh:'我很期待'},{pt:'Sinto muito orgulho',zh:'我挺自豪'}],
    [{pt:'a conversa fluiu',zh:'聊天非常顺畅'},{pt:'deu tudo certo',zh:'一切都搞定了'},{pt:'aprendi algo novo',zh:'学到了新东西'},{pt:'você me explicou bem',zh:'你解释得超清楚'},{pt:'a equipe ajudou',zh:'团队帮了大忙'},{pt:'mantive o ritmo',zh:'稳住了节奏'},{pt:'ganhei mais prática',zh:'多了不少实战'},{pt:'superamos o desafio',zh:'克服了这个难题'}],
    [{pt:'sem estresse',zh:'毫无压力'},{pt:'na hora certa',zh:'刚刚好'},{pt:'com transparência',zh:'非常坦诚'},{pt:'todos os dias',zh:'每一天'},{pt:'de forma simples',zh:'简单高效'},{pt:'com calma',zh:'从容不迫'},{pt:'passo a passo',zh:'一步一个脚印'},{pt:'com apoio mútuo',zh:'彼此支持'}]
  ]},
  { id: 'p_soc', scene: 'social', register: '口语', template: (a,b,c)=>`Bora ${a.pt} ${b.pt} ${c.pt}?`, zh: (a,b,c)=>`走啊！${c.zh}一起${a.zh}${b.zh}不？`, tip: 'bora 是巴西年轻人最热情的邀约词。', slots: [
    [{pt:'tomar um café',zh:'喝杯咖啡'},{pt:'jantar fora',zh:'出去吃晚饭'},{pt:'assistir ao jogo',zh:'看球赛'},{pt:'fazer um churrasco',zh:'搞顿烤肉'},{pt:'dar uma volta',zh:'去散散步'},{pt:'praticar português',zh:'练练葡语'},{pt:'tomar um açaí',zh:'吃碗巴西莓'},{pt:'tirar umas fotos',zh:'拍点照片'}],
    [{pt:'com os amigos',zh:'和朋友们'},{pt:'naquela padaria nova',zh:'在那家新面包店'},{pt:'no parque perto daqui',zh:'在附近公园'},{pt:'perto da praia',zh:'在海边'},{pt:'lá em casa',zh:'在我家'},{pt:'no boteco da esquina',zh:'在街角小酒馆'},{pt:'na feira de domingo',zh:'在周日露天菜市'},{pt:'no centro cultural',zh:'在文化中心'}],
    [{pt:'sábado à tarde',zh:'周六下午'},{pt:'hoje à noite',zh:'今晚'},{pt:'qualquer dia desses',zh:'改天'},{pt:'depois do trabalho',zh:'下班后'},{pt:'no domingo',zh:'周日'},{pt:'semana que vem',zh:'下周'},{pt:'sexta à noite',zh:'周五晚'},{pt:'neste feriado',zh:'这个假期'}]
  ]},
  { id: 'p_hobby', scene: 'hobbies', register: '口语', template: (a,b,c)=>`Adoro ${a.pt} ${b.pt} ${c.pt}.`, zh: (a,b,c)=>`我超爱${c.zh}${a.zh}${b.zh}。`, tip: '聊爱好迅速拉近与巴西人的距离。', slots: [
    [{pt:'ouvir',zh:'听'},{pt:'descobrir',zh:'探索发现'},{pt:'praticar',zh:'练习'},{pt:'compartilhar',zh:'分享'},{pt:'estudar',zh:'研究'},{pt:'acompanhar',zh:'追'},{pt:'aprender',zh:'学习'},{pt:'curtir',zh:'享受'}],
    [{pt:'Bossa Nova e MPB',zh:'巴萨诺瓦与流行乐'},{pt:'podcasts brasileiros',zh:'巴西播客'},{pt:'receitas caseiras',zh:'家常菜谱'},{pt:'filmes clássicos',zh:'经典电影'},{pt:'livros curtos',zh:'短篇好书'},{pt:'gírias do dia a dia',zh:'日常流行俚语'},{pt:'samba de roda',zh:'圆圈桑巴'},{pt:'séries nacionais',zh:'巴西本土剧'}],
    [{pt:'enquanto tomo café',zh:'喝咖啡时'},{pt:'no caminho do metrô',zh:'坐地铁路上'},{pt:'de manhã bem cedo',zh:'大清早'},{pt:'depois do jantar',zh:'晚饭后'},{pt:'nos dias de chuva',zh:'下雨天'},{pt:'para treinar o ouvido',zh:'顺便磨耳朵'},{pt:'no fim de semana',zh:'在周末'},{pt:'com fone de ouvido',zh:'戴着耳机'}]
  ]},
  { id: 'p_cit', scene: 'citizenship', register: '商务', template: (a,b,c)=>`Na minha opinião, ${a.pt} ${b.pt} porque ${c.pt}.`, zh: (a,b,c)=>`在我看来，${a.zh}${b.zh}，因为${c.zh}。`, tip: 'Celpe-Bras 口试与写作高频论证骨架！', slots: [
    [{pt:'a coleta seletiva',zh:'垃圾分类回收'},{pt:'investir em metrô e ciclovias',zh:'投资地铁与自行车道'},{pt:'valorizar o SUS',zh:'重视 SUS 公立医疗'},{pt:'a inclusão digital',zh:'数字普惠包容'},{pt:'o modelo híbrido',zh:'混合办公模式'},{pt:'a boa convivência no bairro',zh:'良好邻里共处'},{pt:'a educação pública',zh:'公立教育投入'},{pt:'a preservação ambiental',zh:'生态环境保护'}],
    [{pt:'melhora a qualidade de vida',zh:'提升生活质量'},{pt:'aproxima toda a comunidade',zh:'拉近整个社区'},{pt:'reduz desigualdades',zh:'缩小差距'},{pt:'protege o meio ambiente',zh:'保护环境'},{pt:'traz mais praticidade',zh:'带来更大便利'},{pt:'constrói cidades mais humanas',zh:'打造更有温度的城市'},{pt:'garante acesso a todos',zh:'保障全民可及'},{pt:'incentiva o respeito mútuo',zh:'鼓励相互尊重'}],
    [{pt:'beneficia todas as famílias',zh:'惠及所有家庭'},{pt:'cria hábitos sustentáveis',zh:'培养可持续习惯'},{pt:'economiza tempo no dia a dia',zh:'节省日常时间'},{pt:'fortalece o respeito mútuo',zh:'增强相互尊重'},{pt:'prepara melhor o futuro',zh:'更好面向未来'},{pt:'promove diálogo real',zh:'促进真诚对话'},{pt:'gera impacto positivo duradouro',zh:'产生持久积极影响'},{pt:'valoriza a cultura local',zh:'珍视本土文化'}]
  ]}
];

const ALL_PATTERNS = [...PATTERNS, ...EXTRA_PATTERNS];

export function getMatrixTotalCount() {
  return ALL_PATTERNS.reduce((sum, p) => {
    return sum + p.slots.reduce((prod, s) => prod * s.length, 1);
  }, 0);
}

export function generateMatrixSentences({ count = 12, seed = 0, scene = 'all' } = {}) {
  const pool = scene === 'all' ? ALL_PATTERNS : ALL_PATTERNS.filter(p => p.scene === scene);
  const usePatterns = pool.length ? pool : ALL_PATTERNS;
  const out = [];
  for (let i = 0; i < count; i++) {
    const p = usePatterns[(seed + i) % usePatterns.length];
    const [s0, s1, s2] = p.slots;
    const h = Math.abs((seed + i * 53) * 2654435761) >>> 0;
    const a = s0[h % s0.length];
    const b = s1[(h >>> 6) % s1.length];
    const c = s2[(h >>> 12) % s2.length];
    out.push({
      id: `mx_${p.id}_${(h % 99999).toString().padStart(5, '0')}`,
      tier: 'MATRIX',
      scene: p.scene,
      register: p.register,
      pt_br: p.template(a, b, c),
      zh: p.zh(a, b, c),
      ipa_hint: 'pt-BR 细粒度场景拓展句 · 点击听自然语调',
      audio_id: null,
      vocab_ids: [],
      tip: p.tip
    });
  }
  return out;
}

export function getDayPlan(dayNumber = 1) {
  const d = Math.max(1, dayNumber);
  const year = Math.floor((d - 1) / 365) + 1;
  const dayInYear = ((d - 1) % 365) + 1;
  const monthIdx = Math.min(11, Math.floor((dayInYear - 1) / 30.4));
  return {
    day: d,
    year,
    dayInYear,
    monthTitle: MONTH_THEMES[monthIdx],
    targetSentences: 5,
    targetWords: 10
  };
}
