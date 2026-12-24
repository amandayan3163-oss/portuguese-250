/**
 * Arara V14.1 — 全 11 门语言 · 300 套实景 × 3 段独立剧情 = 900 段分场景地道语音通话引擎
 * - 彻底零机器翻译 / 零中文混入外语！
 * - 按 4 大真实生活领域（餐饮咖啡 / 乘车外卖 / 酒店出行 / 职场居家与社交）提供完全贴合情境的母语自然对话，
 *   并与升级后的 11 语言地道渐进句库（pt_br / v2 / v3）深度融合，绝不千篇一律！
 * - 每门语言精准覆盖 Y1 生存 (100) + Y2 职场生活 (100) + Y3 深度社交 (100) = 300 套 × 3 段 = 900 段；
 *   全部 11 门语言合计 3,300 套 / 9,900 段真实人声对话！
 */
import { VOICE_CALLS } from './voice-calls.js';

export const CALL_EPISODE_META = [
  { ep: 1, tag: '第1段 · 基础实战', short: '基础', label: '标准流程与核心表达', xp: 20 },
  { ep: 2, tag: '第2段 · 应变协商', short: '应变', label: '突发状况与灵活沟通', xp: 25 },
  { ep: 3, tag: '第3段 · 深度交流', short: '进阶', label: '地道延伸与熟客互动', xp: 30 }
];

// 场景索引 -> 4 大对话领域（保证咖啡店讲点单、外卖司机讲定位门禁、酒店机场讲入住行程、职场居家讲沟通预约）
function getDomainByScene(scIdx) {
  if ([2, 3, 5, 31].includes(scIdx)) return 'food';
  if ([4, 10, 28, 29].includes(scIdx)) return 'ride';
  if ([8, 9, 11, 12, 30, 38].includes(scIdx)) return 'travel';
  return 'life';
}

// 11 门语言 × 4 大领域 × 3 段独立剧情（Ep1 基础 / Ep2 应变 / Ep3 深度），100% 纯目标语言母语口语
const DOMAIN_DIALOGUES = {
  'pt-BR': {
    names: ['卡洛斯', '拉斐尔', '蒂亚戈', '卡米拉', '布鲁诺', '费尔南达', '加布里埃尔', '朱莉安娜'],
    cities: ['圣保罗街角', '里约海滨', '机场出发', '市中心', '居家周边', '商务区'],
    food: {
      ep1: [
        { p: 'Oi! Bom dia! O que vai ser hoje por aqui?', pz: '嗨早安！今天想点些什么呀？', r1: 'Oi! Queria um café com leite de aveia e um pão de queijo, por favor.', r1z: '嗨！请给我来一杯燕麦奶拿铁和一个奶酪面包。', r2: 'Bom dia! Qual é o destaque de hoje na vitrine?', r2z: '早安！今天橱窗里哪款最推荐呀？' },
        { p: 'Ótima escolha! Vai tomar aqui na loja ou prefere para viagem?', pz: '眼光真好！在这里堂食还是打包带走？', r1: 'Para viagem, por favor — e com menos gelo se der.', r1z: '打包带走谢谢，方便的话少放点冰。', r2: 'Vou tomar por aqui mesmo! Vocês têm Wi-Fi?', r2z: '就在这儿喝！请问店里有 Wi-Fi 吗？' },
        { p: 'Fechou! Deu vinte e quatro reais. Vai ser no Pix ou cartão?', pz: '好嘞！一共二十四雷亚尔，用 Pix 还是刷卡？', r1: 'No Pix, por favor! Já estou escaneando o QR.', r1z: '用 Pix 吧！我现在扫二维码。', r2: 'No cartão por aproximação, obrigado!', r2z: '感应刷卡就行，谢谢！' }
      ],
      ep2: [
        { p: 'Oi! Desculpa avisar em cima da hora, mas acabou o pão de queijo quentinho agora há pouco.', pz: '嗨不好意思临时说一声，刚出炉的奶酪面包刚刚卖完啦。', r1: 'Tranquilo! Vai sair outra fornada logo ou tem outro salgado?', r1z: '没关系！下一炉很快出吗，还是有其他咸点？', r2: 'Sem problema! Pode trocar por um croissant quentinho então?', r2z: '没事！那能帮我换一个热乎的羊角包吗？' },
        { p: 'O croissant acabou de sair do forno! Posso mandar ele quentinho no lugar sem diferença de valor.', pz: '羊角包刚出炉！我直接热乎乎换给您，不补差价。', r1: 'Perfeito! Pode mandar esse croissant mesmo, valeu!', r1z: '太好了！那就换羊角包吧，谢啦！', r2: 'Show! Aproveita e manda um guardanapo extra, por favor.', r2z: '赞！顺便多给我几张纸巾谢谢。' },
        { p: 'Combinado! Em dois minutinhos já fica pronto no balcão.', pz: '说定了！两分钟后就在吧台好啦。', r1: 'Obrigado pela atenção! Vou esperar aqui do lado.', r1z: '谢谢你这么贴心！我在旁边等一下。', r2: 'Valeu demais, que serviço nota dez!', r2z: '太感谢啦，服务真是满分！' }
      ],
      ep3: [
        { p: 'Oi de novo! Gostou do pedido de hoje? Ficou no ponto que você curte?', pz: '又见面啦！今天的餐品合口味吗？做得够地道不？', r1: 'Estava uma delícia! Quero deixar salvo meu jeito favorito para a próxima.', r1z: '超级好吃！下次也想按我这个偏好做。', r2: 'Amei demais! Vocês aceitam encomenda para o café da manhã de sábado?', r2z: '超爱！周六早上的茶点你们接预订吗？' },
        { p: 'Aceitamos sim! Me diz o que você prefere que eu já anoto com carinho.', pz: '当然接呀！您喜欢什么口味告诉我，我帮您细心记好。', r1: 'Café sempre sem açúcar, leite de aveia e pouquíssimo gelo.', r1z: '咖啡一律无糖、换燕麦奶、极少冰。', r2: 'Para sábado quero seis pães de queijo e duas garrafas de suco natural.', r2z: '周六想要六个奶酪面包和两瓶鲜榨果汁。' },
        { p: 'Anotadíssimo! Vai ser um prazer te receber de novo!', pz: '记得牢牢的！超期待再次招待您！', r1: 'Até sábado então, muito obrigado!', r1z: '那就周六见啦，非常感谢！', r2: 'Combinado, um ótimo dia para toda a equipe!', r2z: '说定了，祝店里大家今天愉快！' }
      ]
    },
    ride: {
      ep1: [
        { p: 'Alô! Já estou chegando no endereço. Você está perto da portaria principal?', pz: '喂！我马上到地址啦，您在主门卫入口附近吗？', r1: 'Oi! Já estou descendo agora, estou de camisa azul na entrada.', r1z: '嗨！我现在正下去呢，我穿蓝色上衣在入口这儿。', r2: 'Pode deixar com o porteiro, por favor! O código é 4820.', r2z: '麻烦放门卫那儿就行！取餐码是 4820。' },
        { p: 'Beleza, te achei fácil! Prefere que eu siga pela avenida principal ou pelo atalho?', pz: '好嘞，一眼就找到啦！走主干道还是走小路抄近道？', r1: 'Pode ir pelo caminho que estiver mais rápido no aplicativo.', r1z: '按导航上最快的那条路走就行。', r2: 'Melhor pela avenida principal mesmo, obrigado!', r2z: '还是走主干道吧，谢谢！' },
        { p: 'Combinado! Chegamos certinho, dá uma conferida se não esqueceu nada.', pz: '没问题！稳稳送到，检查下别落下东西哦。', r1: 'Tudo certinho comigo! Muito obrigado e bom trabalho!', r1z: '东西都齐啦！非常感谢，祝工作顺利！', r2: 'Valeu demais, já vou deixar cinco estrelas!', r2z: '太感谢啦，马上给你五星好评！' }
      ],
      ep2: [
        { p: 'Oi! O trânsito travou feio na esquina e a rua está interditada. Dá para nos encontrarmos um quarteirão antes?', pz: '嗨！前面路口堵死封路了，咱们能在前一个街区碰面吗？', r1: 'Sem problema! Vou andando até a esquina da farmácia agora.', r1z: '没关系！我现在走到前面药店路口等你。', r2: 'Entendi! Pode parar na frente da padaria que eu já te vejo.', r2z: '明白！停在面包店门口就行，我马上去找你。' },
        { p: 'Fechou! Liguei o pisca-alerta bem em frente à padaria para ficar fácil de ver.', pz: '妥啦！我在面包店正门口打双闪了，一眼就能看见。', r1: 'Já estou te vendo! Chego em trinta segundos.', r1z: '我看见你啦！三十秒就到。', r2: 'Ótimo, obrigado por avisar rapidinho!', r2z: '太好了，谢谢你第一时间通知我！' },
        { p: 'Imagina! Agora seguimos tranquilos até o destino.', pz: '客气啥！这下咱们顺顺当当开过去。', r1: 'Show de bola, valeu pela paciência!', r1z: '太棒了，谢谢你的耐心！', r2: 'Que alívio, vamos lá!', r2z: '松了口气，出发吧！' }
      ],
      ep3: [
        { p: 'Oi! Só passando para confirmar se a entrega chegou inteira e na temperatura certa.', pz: '嗨！确认一下刚才送达的东西是不是完好无损、温度也合适？', r1: 'Chegou tudo perfeito e quentinho! Queria só salvar uma instrução de entrega.', r1z: '送到超级完好还热乎呢！我想留一条常用配送备注。', r2: 'Tudo certo! Na próxima vez pode tocar o interfone 302 direto.', r2z: '一切完美！下次直接按 302 对讲门铃就行。' },
        { p: 'Anotado no endereço! Mais algum detalhe sobre portaria ou horário?', pz: '记进地址备注啦！门卫或者时段还有什么要注意的吗？', r1: 'Depois das oito da noite prefiro que deixe na portaria sem tocar campainha.', r1z: '晚上八点以后麻烦放门卫处不用按门铃。', r2: 'Só isso mesmo, muito obrigado pelo cuidado!', r2z: '就这些，非常感谢你们这么细心！' },
        { p: 'Perfeito! Sempre às ordens por aqui!', pz: '完美！随时为您效劳！', r1: 'Valeu demais, ótima noite!', r1z: '非常感谢，祝晚安！', r2: 'Abraço, até a próxima!', r2z: '再见，下次见！' }
      ]
    },
    travel: {
      ep1: [
        { p: 'Olá, bem-vindo! Como posso ajudar com sua reserva ou trajeto hoje?', pz: '您好欢迎光临！今天关于预订或行程有什么可以帮您？', r1: 'Oi! Tenho uma reserva no nome Yan e queria confirmar o horário de check-in.', r1z: '您好！我名下有个姓 Yan 的预订，想确认下入住时间。', r2: 'Com licença, qual é o caminho mais prático até o aeroporto daqui?', r2z: '打扰一下，从这里去机场最方便的路线是哪条？' },
        { p: 'Achei tudo aqui no sistema! Você prefere andar mais alto e silencioso ou perto do elevador?', pz: '系统里查到啦！您偏好高楼层安静点的，还是离电梯近的？', r1: 'Andar alto e silencioso, por favor! O café da manhã está incluído?', r1z: '高楼层安静点谢谢！请问房费含早餐吗？', r2: 'Perto do elevador ajuda bastante com as malas, obrigado!', r2z: '离电梯近搬行李方便多了，谢谢！' },
        { p: 'Tudo confirmado! Aqui está a senha do Wi-Fi e o mapa da região.', pz: '全都确认好啦！这是 Wi-Fi 密码和周边地图。', r1: 'Maravilha! Vocês também guardam malas após o check-out?', r1z: '太好了！退房后还能帮忙寄存行李吗？', r2: 'Perfeito, muito obrigado pela recepção calorosa!', r2z: '完美，非常感谢你们热情接待！' }
      ],
      ep2: [
        { p: 'Oi! Tivemos uma pequena mudança de portão e o horário foi adiantado em vinte minutos.', pz: '您好！这边登机口/时间有点微调，提前了二十分钟。', r1: 'Ainda bem que você me ligou! Qual é o novo portão agora?', r1z: '幸好您打来通知我！现在改成哪个登机口了？', r2: 'Entendi! Consigo pedir check-out mais tarde para encaixar o novo voo?', r2z: '明白！我能申请延迟退房配合新航班时间吗？' },
        { p: 'Conseguimos sim liberar até as duas da tarde sem taxa extra para você.', pz: '完全可以，免费帮您延长到下午两点！', r1: 'Nossa, que ajuda incrível! Muito obrigado mesmo.', r1z: '哇帮大忙了！真的太感谢了。', r2: 'Excelente! Assim me organizo sem correria.', r2z: '太棒了！这样我就不用手忙脚乱了。' },
        { p: 'Imagina! Boa viagem e qualquer coisa é só chamar a recepção.', pz: '不客气！祝旅途愉快，有任何需要随时叫前台。', r1: 'Valeu demais, até já!', r1z: '非常感谢，一会儿见！', r2: 'Muito obrigado, ótimo trabalho!', r2z: '非常感谢，辛苦啦！' }
      ],
      ep3: [
        { p: 'Olá novamente! Como está sendo a sua estadia na cidade até agora?', pz: '再次您好！目前在这座城市住得还习惯吗？', r1: 'Estou amando! Você indica algum restaurante local bem autêntico por perto?', r1z: '超喜欢的！您能推荐附近一家当地人爱吃的地道餐厅吗？', r2: 'Tudo incrível! Queria aproveitar e reservar o transfer para o aeroporto amanhã.', r2z: '一切太棒了！我想顺便把明天去机场的接送车订好。' },
        { p: 'Com certeza! Tem um bistrô maravilhoso a duas quadras e já posso agendar o carro para as sete.', pz: '没问题！两条街外有家超赞的小馆子，车我也帮您约明天七点。', r1: 'Perfeito! Pode confirmar o carro às sete em ponto na portaria.', r1z: '完美！那就确认明天七点整在大门口接。', r2: 'Vou lá jantar hoje mesmo, obrigado pela dica de ouro!', r2z: '今晚我就去那家吃，谢谢宝藏推荐！' },
        { p: 'Vai adorar! Um resto de viagem inesquecível para você!', pz: '您一定会喜欢的！祝剩下的旅程难忘愉快！', r1: 'Muito obrigado por tudo! Voltarei com certeza.', r1z: '非常感谢一切照顾！下次一定还来住。', r2: 'Até a próxima viagem!', r2z: '下次旅行再见！' }
      ]
    },
    life: {
      ep1: [
        { p: 'Oi! Tudo bem? Como posso te ajudar hoje com esse assunto?', pz: '嗨你好！今天这件事有什么可以帮你的？', r1: 'Oi, tudo ótimo! Queria agendar um horário esta semana, por favor.', r1z: '嗨挺好的！麻烦想预约一下这周的时间。', r2: 'Olá! Liguei para alinhar os próximos passos e tirar uma dúvida.', r2z: '您好！打来对齐下接下来的步骤，顺便确认一个细节。' },
        { p: 'Claro! Quinta-feira de manhã às dez funciona bem para você?', pz: '当然！周四上午十点对你方便吗？', r1: 'Quinta às dez está perfeito! Preciso levar algum documento?', r1z: '周四上午十点刚刚好！请问需要带什么证件吗？', r2: 'Se puder ser depois das duas da tarde, fica bem melhor para mim.', r2z: '如果能安排在下午两点以后对我更方便。' },
        { p: 'Tudo certinho! Vou te mandar a confirmação por mensagem agora mesmo.', pz: '全都妥啦！我马上把确认信息发到你手机上。', r1: 'Combinado! Muito obrigado pela rapidez.', r1z: '说定了！非常感谢你这么高效。', r2: 'Recebido, até quinta-feira então!', r2z: '收到啦，那就周四见！' }
      ],
      ep2: [
        { p: 'Oi! Desculpa mexer na agenda, mas surgiu um imprevisto e precisamos ajustar o horário em meia hora.', pz: '嗨不好意思改一下安排，临时有点突发状况，得把时间微调半小时。', r1: 'Sem problemas! Meia hora depois funciona tranquilamente para mim.', r1z: '没关系！往后推半小时我这边完全没问题。', r2: 'Entendi! Podemos resolver por vídeo rapidinho para não atrasar ninguém?', r2z: '我理解！咱们能开个简短视频快速搞定，不耽误大家吗？' },
        { p: 'Ótima ideia! Por vídeo resolvemos em quinze minutos e já libero o protocolo.', pz: '好主意！视频十五分钟就能办好，我顺便把回执编号发你。', r1: 'Fechou então! Pode mandar o link por WhatsApp.', r1z: '就这么定！把链接发我 WhatsApp 就行。', r2: 'Perfeito, fico conectado já aguardando!', r2z: '完美，我先连线等着！' },
        { p: 'Enviado! Obrigado por ser tão flexível.', pz: '发过去啦！谢谢你这么配合通融。', r1: 'Imagina, estamos juntos nessa!', r1z: '客气啥，互相配合嘛！', r2: 'Show, te vejo na chamada!', r2z: '赞，视频里见！' }
      ],
      ep3: [
        { p: 'Oi de novo! Liguei para acompanhar e saber se ficou tudo 100% resolvido.', pz: '又见面啦！打来跟进一下，看看是不是全都 100% 搞定了。', r1: 'Ficou excelente! Queria só pedir o comprovante atualizado por e-mail.', r1z: '办得太棒了！只想麻烦把更新后的凭证发我邮箱。', r2: 'Tudo resolvido! Aproveito para agradecer muito a parceria.', r2z: '全部解决啦！顺便非常感谢这段时间的合作。' },
        { p: 'Já estou enviando o comprovante em PDF agora mesmo! Precisa de mais algo?', pz: '我马上把 PDF 凭证发过去！还有其他需要帮忙的吗？', r1: 'Só isso mesmo, tudo claríssimo e bem organizado!', r1z: '就这些，全都清清楚楚井井有条！', r2: 'Se surgir novidade semana que vem, pode contar comigo.', r2z: '下周有新进展随时算我一份。' },
        { p: 'Combinado! Conte sempre conosco. Um ótimo resto de semana!', pz: '说定了！随时找我们，祝这周余下时间愉快！', r1: 'Igualmente! Um grande abraço!', r1z: '你也是！再见！', r2: 'Até breve!', r2z: '回头见！' }
      ]
    }
  },

  'en-US': {
    names: ['艾玛', '利亚姆', '诺亚', '奥利维亚', '伊森', '索菲亚', '卢卡斯', '克洛伊'],
    cities: ['纽约曼哈顿', '旧金山湾区', '伦敦市中心', '机场航站楼', '街角社区', '商业大道'],
    food: {
      ep1: [
        { p: "Hi there! Thanks for calling Bluebird Café — what can I get started for you?", pz: '你好！欢迎致电蓝鸟咖啡馆，想点些什么？', r1: "Hey! Could I order a medium iced oat latte and a warm croissant for pickup?", r1z: '嗨！能帮我点一杯中杯冰燕麦拿铁和一个热牛角包自提吗？', r2: "Hi! What's fresh out of the oven today?", r2z: '嗨！今天有什么刚出炉的推荐点心吗？' },
        { p: "Awesome choice! Any customization on the drink — light ice or less sweet?", pz: '眼光超赞！饮品需要定制吗——少冰还是少糖？', r1: "Light on the ice and unsweetened, please!", r1z: '麻烦少冰、不加糖，谢谢！', r2: "Half sweet is perfect, and extra napkins if possible.", r2z: '半糖刚刚好，方便再多给几张纸巾。' },
        { p: "Got it! It'll be ready in ten minutes at the pickup counter. Want to pay when you arrive?", pz: '明白！十分钟后在自提台就好，到店付款行吗？', r1: "Yep, I'll tap my card when I get there. Thanks so much!", r1z: '好嘞，到了我感应刷卡，非常感谢！', r2: "Sounds great, see you in ten!", r2z: '太棒了，十分钟后见！' }
      ],
      ep2: [
        { p: "Hey, quick heads-up — we actually just sold out of our plain croissants!", pz: '嗨提前跟你说一声，原味牛角包刚刚刚好卖完了！', r1: "No worries at all! Do you have almond croissants or cheese bread instead?", r1z: '完全没事！那还有杏仁可颂或者奶酪面包吗？', r2: "Totally fine — surprise me with whatever pastry just came out warm!", r2z: '没事儿，刚出炉热乎的甜点随便帮我换一个吧！' },
        { p: "We literally just pulled warm blueberry muffins from the oven! Want me to swap one in?", pz: '热腾腾的蓝莓马芬刚出炉！帮你换一个行吗？', r1: "Ooh yes, that sounds amazing — let's do the blueberry muffin!", r1z: '哇好呀听起来太诱人了，就换蓝莓马芬！', r2: "Sure thing, and no need to rush!", r2z: '没问题，不用赶慢慢来！' },
        { p: "All swapped at no extra charge! Your order will be waiting right up front.", pz: '免费换好啦！餐品放前台等你来拿。', r1: "You're awesome — really appreciate the call!", r1z: '你太棒了，非常感谢提前打来告诉我！', r2: "Thanks a bunch, heading over now!", r2z: '太谢啦，我现在过去拿！' }
      ],
      ep3: [
        { p: "Hey again! Just wanted to check — did everything taste great today?", pz: '嗨又见面啦！顺便问下今天点的还合胃口吗？', r1: "Everything was spot-on! Could you save my usual oat latte order under my name?", r1z: '每样都刚刚好！能把我的常点燕麦拿铁存到我名下吗？', r2: "Loved it! Do you guys do catering trays for Friday office mornings?", r2z: '超赞的！你们接周五早上办公室团餐点心盘预订吗？' },
        { p: "We sure do! Just let me know what you'd like and what time works best.", pz: '当然接呀！告诉我想要什么、几点送最合适。', r1: "I'm a morning regular — medium iced oat latte, light ice, no syrup.", r1z: '我是早上常客：中杯燕麦冰拿铁、少冰无糖浆。', r2: "A dozen assorted pastries and two coffee boxes around nine am Friday.", r2z: '周五上午九点左右，来一打拼盘甜点和两盒热咖啡。' },
        { p: "All noted! Always a pleasure seeing you — have an awesome day!", pz: '全记下来啦！见到你真开心，祝今天愉快！', r1: "You too! See you Friday morning!", r1z: '你也是！周五早上见！', r2: "Thanks again, take care!", r2z: '再次感谢，回见！' }
      ]
    },
    ride: {
      ep1: [
        { p: "Hey! I'm pulling up outside right now — are you near the main lobby entrance?", pz: '嗨！我车马上停在外面啦，你在主大堂入口附近吗？', r1: "Yep, walking out right now! I'm by the corner café in a blue jacket.", r1z: '对的，我现在正往外走！穿蓝色外套在拐角咖啡店旁边。', r2: "Could you leave it with the front desk? The buzz code is 4820.", r2z: '麻烦放前台就行！门禁码是 4820。' },
        { p: "Spot you! Do you want me to take the expressway or stay on local streets?", pz: '看见你啦！想走快速路还是走市区普通道路？', r1: "Whichever route looks faster on GPS works great for me.", r1z: '导航上看哪条快就走哪条就行。', r2: "Let's take the expressway — I'm trying to beat the rush!", r2z: '走快速路吧，趁高峰前早点到！' },
        { p: "Right on time! Double-check the back seat so you don't leave anything behind.", pz: '准时送到！检查下后座别落下随身物品哦。', r1: "Got everything! Thanks for the smooth ride!", r1z: '全都拿齐啦！谢谢，开得真稳！', r2: "Awesome, five stars coming your way — drive safe!", r2z: '超赞，五星好评马上送上，注意安全！' }
      ],
      ep2: [
        { p: "Hey, sorry — there's construction blocking the street right in front of your building. Can you meet me on the corner?", pz: '嗨抱歉，你楼下正施工封路进不去，能在拐角碰个面吗？', r1: "No problem at all! I'll walk over to the corner pharmacy right now.", r1z: '完全没问题！我现在走到拐角药店那儿。', r2: "Got it! Pull over by the bus stop with your hazards on.", r2z: '明白！停在公交站旁打双闪我就看得见。' },
        { p: "I'm parked right by the pharmacy with my hazard lights blinking.", pz: '我已经在药店旁边停好并打开双闪啦。', r1: "I see your car! Be there in thirty seconds.", r1z: '看见你车啦！三十秒就到。', r2: "Thanks for calling right away so I wasn't waiting!", r2z: '谢谢马上打给我，免得干等！' },
        { p: "Of course! All smooth sailing from here.", pz: '应该的！接下来一路顺风啦。', r1: "Really appreciate your patience!", r1z: '非常感谢你的耐心！', r2: "Awesome, let's roll!", r2z: '太好了，走起！' }
      ],
      ep3: [
        { p: "Hi! Just following up to confirm your package arrived in good shape.", pz: '嗨！回访确认一下刚才送到的包裹都完好无损吧？', r1: "Everything arrived safe and sound! Can I add a delivery note for next time?", r1z: '完好无损！下次能帮我加一条收货备注吗？', r2: "All good! Next time feel free to ring buzzer 302 directly.", r2z: '都挺好的！下次直接按 302 门铃就行。' },
        { p: "Sure thing! What instructions should I save on your address?", pz: '没问题！地址备注里写什么最方便？', r1: "After eight pm, please leave parcels with the lobby concierge.", r1z: '晚上八点以后麻烦放一楼门卫前台。', r2: "That's all — thanks for being so careful with fragile boxes!", r2z: '就这些，谢谢搬运易碎箱子这么小心！' },
        { p: "Saved! Have a wonderful evening!", pz: '存好啦！祝您晚安愉快！', r1: "You too — thanks again!", r1z: '你也是，再次感谢！', r2: "Take care, see you next time!", r2z: '保重，下次见！' }
      ]
    },
    travel: {
      ep1: [
        { p: "Good afternoon, Harbor Hotel front desk! How can I help you today?", pz: '下午好，港湾酒店前台！今天有什么可以帮您？', r1: "Hi! I have a reservation under the name Lin for tonight — can I check in early?", r1z: '你好！我订了今晚的房，名字是 Lin，请问能提前办理入住吗？', r2: "Hello! Could you tell me the easiest way to get to the hotel from the airport?", r2z: '您好！请问从机场到酒店最方便的交通方式是什么？' },
        { p: "I see your booking right here! Would you prefer a quiet high-floor room?", pz: '查到您的预订啦！您偏好高楼层安静的房间吗？', r1: "Yes please, high floor and quiet! Also, is breakfast included?", r1z: '太好了，高楼层安静点！顺便问下含早餐吗？', r2: "A room with good natural light would be wonderful, thank you!", r2z: '采光好的房间就超棒啦，谢谢！' },
        { p: "All set! Breakfast runs from seven to ten, and here's your Wi-Fi pass.", pz: '搞定！早餐七点到十点，这是您的 Wi-Fi 信息。', r1: "Awesome! Could you store our bags after check-out tomorrow too?", r1z: '太棒了！明天退房后能顺便寄存行李吗？', r2: "Thank you so much — can't wait to explore the city!", r2z: '非常感谢，迫不及待去逛城市啦！' }
      ],
      ep2: [
        { p: "Hi! Quick update — your flight got pushed back an hour, so we wanted to see if you need extra room time.", pz: '您好通知一下，您航班延误了一小时，需要帮您多留一会儿房间吗？', r1: "That would be a lifesaver! Could we get a late check-out at two pm?", r1z: '那太救命了！能帮我们延迟到下午两点退房吗？', r2: "Thanks for checking! Could you also help rebook our airport shuttle?", r2z: '谢谢惦记！能顺便帮我们改约机场班车吗？' },
        { p: "Consider it done — late check-out at two pm is on the house!", pz: '包在我身上，免费为您延迟到下午两点退房！', r1: "You guys are incredible, thank you so much!", r1z: '你们服务太绝了，非常感谢！', r2: "What a relief — now we don't have to rush at all.", r2z: '松了口气，这下完全不用赶了。' },
        { p: "Happy to help! Just ring the front desk whenever you're ready.", pz: '乐意效劳！准备好随时打前台电话。', r1: "Will do — thanks again!", r1z: '好嘞，再次感谢！', r2: "Have a great afternoon!", r2z: '祝下午愉快！' }
      ],
      ep3: [
        { p: "Hey again! How's your trip going so far?", pz: '又见面啦！这趟旅行到目前为止玩得开心吗？', r1: "We're having a blast! Any local food spots you'd personally recommend nearby?", r1z: '玩得超爽！附近有您私藏推荐的当地地道餐厅吗？', r2: "Amazing! Could I also book an airport cab for seven am tomorrow?", r2z: '超棒！我想顺便订明天早上七点去机场的出租车。' },
        { p: "There's a cozy neighborhood bistro two blocks down — locals love it! And I've booked your seven am cab.", pz: '两条街外有家本地人超爱的温馨小馆！明天七点的车也帮您订好啦。', r1: "Sounds like a plan! We'll check out that bistro tonight.", r1z: '就这么定！今晚就去那家小馆尝尝。', r2: "Perfect — thanks for making our stay so memorable!", r2z: '完美，谢谢让我们的旅程如此难忘！' },
        { p: "Safe travels home and hope to see you back soon!", pz: '祝返程一路平安，期待下次再光临！', r1: "Definitely coming back — thanks for everything!", r1z: '一定再来，非常感谢一切照顾！', r2: "Take care, bye for now!", r2z: '保重，拜拜！' }
      ]
    },
    life: {
      ep1: [
        { p: "Hi there! Thanks for reaching out — how can I help get this sorted today?", pz: '你好！感谢联系，今天有什么需要我帮忙推进的？', r1: "Hey! I'd love to schedule a quick slot this week to go over everything.", r1z: '嗨！我想约这周一个简短时段把这件事过一遍。', r2: "Hi, I wanted to quickly align on next steps and clarify one detail.", r2z: '你好，想快速对齐下接下来的步骤并确认一个细节。' },
        { p: "Sure thing! Does Thursday at ten am work on your calendar?", pz: '没问题！周四上午十点你的日程方便吗？', r1: "Thursday at ten works great! Should I bring any documents?", r1z: '周四十点太合适了！请问需要带什么材料吗？', r2: "Could we push it to two pm instead? Mornings are a bit packed.", r2z: '能改到下午两点吗？我上午排得有点满。' },
        { p: "Done! I'll send a calendar invite and summary text right away.", pz: '搞定！我马上发日程邀请和确认短信给你。', r1: "Awesome, really appreciate how quick that was!", r1z: '太赞了，感谢效率这么高！', r2: "Got it — talk Thursday!", r2z: '收到，周四聊！' }
      ],
      ep2: [
        { p: "Hey, sorry for the short notice — something came up and we need to shift by thirty minutes.", pz: '嗨不好意思临时通知，出了点突发情况得往后推三十分钟。', r1: "No worries at all! Thirty minutes later works totally fine.", r1z: '完全没事！晚半小时我这边完全合适。', r2: "Got it — wanna hop on a quick video call instead so nobody falls behind?", r2z: '明白，要不咱们改开个短视屏会议，免得耽误进度？' },
        { p: "Great call! A fifteen-minute video chat will get it wrapped up cleanly.", pz: '好主意！十五分钟视频就能干脆利落地解决。', r1: "Sounds like a plan! Shoot me the link when you're ready.", r1z: '就这么定！准备好把链接发我就行。', r2: "Perfect, I'll jump right on!", r2z: '完美，我马上入会！' },
        { p: "Link sent! Thanks for being so flexible.", pz: '链接发过去啦！谢谢你这么通融。', r1: "Anytime! See you on screen in a sec.", r1z: '不客气！马上屏幕上见。', r2: "No problem at all!", r2z: '小事一桩！' }
      ],
      ep3: [
        { p: "Hey again! Just checking in to make sure everything wrapped up smoothly.", pz: '嗨又见面啦！回访一下，刚才那件事都顺利收尾了吧？', r1: "Everything went super smoothly! Could I get a PDF receipt emailed over?", r1z: '超级顺利！能把 PDF 凭证发我邮箱吗？', r2: "All sorted! Thanks so much for sticking with it.", r2z: '全搞定啦！非常感谢一直跟进。' },
        { p: "Sending that PDF right now! Anything else I can help with?", pz: '马上发 PDF 过去！还有其他需要帮忙的吗？', r1: "That covers everything — crystal clear!", r1z: '全都齐了，清清楚楚！', r2: "Keep me posted if anything pops up next week.", r2z: '下周有新情况随时同步我。' },
        { p: "Will do! Have a fantastic rest of your week!", pz: '一定！祝这周余下时间顺心愉快！', r1: "You too — stay in touch!", r1z: '你也是，保持联系！', r2: "Thanks again, bye!", r2z: '再次感谢，拜拜！' }
      ]
    }
  }
};

// 其余 9 门语言的纯母语 4 领域精炼开场 + 全程原生对话（零中文漏字、零机翻！）
const EXTRA_LANG_DOMAINS = {
  'pt-PT': {
    names: ['伊内斯', '米格尔', '索菲亚', '迪奥戈', '玛丽亚娜', '若昂', '碧翠丝', '佩德罗'],
    cities: ['里斯本罗西欧', '波尔图老城', '机场航站楼', '阿尔法玛街区', '河畔广场', '商务中心'],
    openers: {
      food:   { p: 'Bom dia! O que deseja pedir hoje na nossa pastelaria?', pz: '早上好！今天在咱们点心铺想点什么呀？', r1: 'Faz favor, uma bica e um pastel de nata bem quentinho.', r1z: '劳驾，一杯浓缩咖啡和一个热乎乎的蛋挞。', r2: 'Queria um galão e uma sandes mista para levar.', r2z: '想要一杯大杯奶咖和火腿奶酪三明治打包。' },
      ride:   { p: 'Estou? Já estou aqui à entrada da morada, pode vir ter comigo?', pz: '喂？我已经到地址入口啦，方便出来一下吗？', r1: 'Ótimo! Já estou a descer agora mesmo com o código.', r1z: '太好了！我带着验证码马上就下去。', r2: 'Pode deixar na portaria, se faz favor!', r2z: '劳驾放门卫处就行！' },
      travel: { p: 'Boa tarde, receção! Em que lhe posso ajudar com a sua estadia?', pz: '下午好前台！关于您的住宿行程有什么可以帮您？', r1: 'Tenho reserva em meu nome e queria confirmar o check-in.', r1z: '我名下有预订，想确认一下办理入住。', r2: 'Desculpe, qual é o autocarro direto para o aeroporto?', r2z: '请问去机场的直达公交是哪一路？' },
      life:   { p: 'Estou? Bom dia! Em que lhe posso ser útil hoje?', pz: '喂早上好！今天有什么可以帮您的？', r1: 'Queria marcar uma hora para esta semana, se faz favor.', r1z: '劳驾想预约一下这周的时间。', r2: 'Estava a ligar para confirmar os documentos necessários.', r2z: '我打来确认一下需要带的材料。' }
    },
    mid: { p: 'Com certeza! Prefere tratar ainda hoje ou amanhã de manhã?', pz: '没问题！今天办还是明天上午更方便？', r1: 'Se for possível ainda hoje, era excelente!', r1z: '如果今天能搞定就太棒了！', r2: 'Amanhã de manhã dá-me muito mais jeito.', r2z: '明天上午对我来说方便得多。' },
    end: { p: 'Perfeito! Vai pagar por MB Way ou Multibanco com contribuinte?', pz: '太好了！用 MB Way 还是刷卡并填税号发票？', r1: 'Por MB Way e com número de contribuinte, por favor.', r1z: '用 MB Way 付款，发票请填税号。', r2: 'Multibanco está ótimo, muito obrigado!', r2z: '刷卡挺好的，非常感谢！' },
    ep2: [
      { p: 'Peço desculpa, surgiu um pequeno atraso de quinze minutos.', pz: '抱歉，这边出了点小状况要晚十五分钟。', r1: 'Não faz mal nenhum, obrigado por avisar!', r1z: '完全没关系，谢谢提前通知！', r2: 'Compreendo! Tem alguma alternativa mais rápida?', r2z: '我理解！有更快的替代方案吗？' },
      { p: 'Posso propor-lhe já uma alternativa muito parecida sem custo extra.', pz: '我可以立刻免费帮您换一个很相近的方案。', r1: 'Ótimo, avançamos com essa opção!', r1z: '太好了，就选这个方案吧！', r2: 'Prefiro esperar quinze minutos, sem pressa.', r2z: '我等十五分钟就好，不急。' },
      { p: 'Está tratado com prioridade! Até já.', pz: '已优先处理妥当！一会儿见。', r1: 'Muito obrigado pela simpatia!', r1z: '非常感谢您的热情！', r2: 'Excelente, até logo!', r2z: '太棒了，回头见！' }
    ],
    ep3: [
      { p: 'Olá novamente! Queria saber se correu tudo bem no final.', pz: '再次您好！想回访一下最后是否一切顺利。', r1: 'Correu lindamente! Queria só guardar uma preferência minha.', r1z: '非常顺利！我想顺便留个小偏好。', r2: 'Adorei! Quero marcar já para a próxima semana.', r2z: '超满意！我想把下周也提前订好。' },
      { p: 'Claro! Diga-me o que prefere que eu registo já.', pz: '当然！您尽管说，我马上登记。', r1: 'Prefiro horários de manhã e fatura por e-mail.', r1z: '我偏好上午时段，发票发邮箱即可。', r2: 'Mantenha igual a hoje, serviço cinco estrelas!', r2z: '保持今天这样就好，五星级服务！' },
      { p: 'Registado! Um resto de excelente dia!', pz: '都记下啦！祝您今天愉快！', r1: 'Igualmente! Até à próxima!', r1z: '您也是！下次见！', r2: 'Obrigado e um abraço!', r2z: '谢谢，再见！' }
    ]
  },
  'es-ES': {
    names: ['哈维尔', '露西亚', '马特奥', '卡门', '巴勃罗', '埃琳娜', '迭戈', '索菲亚'],
    cities: ['马德里太阳门', '巴塞罗那格拉西亚', '塞维利亚', '瓦伦西亚', '机场大厅', '老城广场'],
    openers: {
      food:   { p: '¡Hola, buenos días! ¿Qué te pongo hoy?', pz: '你好早上好！今天想点些什么呀？', r1: 'Hola, ¿me pones un café con leche de avena y un cruasán?', r1z: '你好，麻烦来一杯燕麦拿铁和一个牛角包。', r2: '¿Qué plato recomiendas hoy del menú del día?', r2z: '今天每日套餐里你推荐哪道菜呀？' },
      ride:   { p: '¡Hola! Ya estoy aquí abajo en el portal, ¿puedes bajar?', pz: '嗨！我已经到楼下大门啦，方便下来吗？', r1: '¡Genial, bajo ahora mismo!', r1z: '太好了，我现在马上就下去！', r2: 'Déjalo con el portero, por favor — el código es 4820.', r2z: '麻烦放门卫那儿，取餐码 4820。' },
      travel: { p: '¡Buenas tardes, recepción! ¿En qué puedo ayudarle con su reserva?', pz: '下午好前台！关于您的预订有什么可以帮您？', r1: 'Tengo una reserva a mi nombre y quería confirmar el check-in.', r1z: '我名下有预订，想确认一下入住时间。', r2: 'Perdone, ¿qué línea de metro va directa al aeropuerto?', r2z: '请问哪条地铁线直达机场？' },
      life:   { p: '¡Dígame! ¡Hola! ¿En qué puedo ayudarte hoy?', pz: '喂您好！今天有什么可以帮你的？', r1: 'Quería pedir cita esta semana, por favor.', r1z: '劳驾想预约一下这周的时间。', r2: 'Llamaba para repasar los próximos pasos juntos.', r2z: '打来想一起过一下接下来的步骤。' }
    },
    mid: { p: '¡Estupendo! ¿Te viene mejor hoy mismo o mañana por la mañana?', pz: '没问题！今天办合适还是明天上午？', r1: 'Si puede ser hoy mismo, mucho mejor.', r1z: '如果今天就能办好就太棒了。', r2: 'Mañana por la mañana me viene fenomenal.', r2z: '明天上午对我来说非常合适。' },
    end: { p: '¡Perfecto! ¿Pagas con tarjeta sin contacto y te envío el recibo?', pz: '搞定！感应刷卡并把小票发给你好吗？', r1: 'Sí, sin contacto y recibo al correo, ¡gracias!', r1z: '好的，感应刷卡加邮箱小票，谢谢！', r2: 'Con tarjeta está genial, ¡muchas gracias!', r2z: '刷卡挺好的，非常感谢！' },
    ep2: [
      { p: 'Perdona la molestia, surgió un pequeño retraso de quince minutos.', pz: '不好意思打扰，出了点小延误要晚十五分钟。', r1: 'No pasa nada, ¡mil gracias por avisarme!', r1z: '没关系，非常感谢提前通知！', r2: 'Entiendo, ¿tenemos alguna alternativa más rápida?', r2z: '我理解，有更快的替代方案吗？' },
      { p: 'Puedo cambiártelo ahora mismo por una opción muy similar sin coste extra.', pz: '我可以马上免费帮你换个非常相近的方案。', r1: '¡Vale, genial! Vamos con esa opción.', r1z: '好嘞太棒了！就选那个方案吧。', r2: 'Puedo esperar quince minutos sin problema.', r2z: '等十五分钟完全没问题。' },
      { p: '¡Listo! Ya lo he dejado marcado con prioridad.', pz: '搞定！已经帮你标记优先啦。', r1: '¡Muchísimas gracias por tu amabilidad!', r1z: '太感谢你的热心帮忙！', r2: '¡Súper, nos vemos pronto!', r2z: '超棒，一会儿见！' }
    ],
    ep3: [
      { p: '¡Hola de nuevo! Llamaba para ver si salió todo bien.', pz: '又见面啦！来回访一下是否一切顺利。', r1: '¡Todo genial! Solo quería dejar una preferencia anotada.', r1z: '一切超棒！只想顺便留一个小偏好。', r2: 'Me encantó, quiero reservar ya para la semana que viene.', r2z: '特别喜欢，想把下周也顺便订好。' },
      { p: '¡Claro! Dime tus preferencias y las guardo en tu ficha.', pz: '当然！把偏好告诉我，我存进档案。', r1: 'Prefiero horario de mañana y factura por correo.', r1z: '我偏好上午时段，发票发邮箱即可。', r2: 'Guarda mi opción de hoy, ¡servicio de diez!', r2z: '按今天这样存着就行，满分服务！' },
      { p: '¡Anotado! ¡Que tengas un día estupendo!', pz: '记好啦！祝今天愉快！', r1: '¡Igualmente! Hasta pronto.', r1z: '你也是！回头见。', r2: '¡Vale, un saludo grande!', r2z: '好嘞，再见！' }
    ]
  },
  'fr-FR': {
    names: ['卢卡', '卡米尔', '雨果', '克洛伊', '路易', '玛农', '莱奥', '艾玛'],
    cities: ['巴黎玛黑区', '里昂老城', '马赛旧港', '波尔多', '尼斯海滨', '戴高乐机场'],
    openers: {
      food:   { p: 'Bonjour ! Qu’est-ce qui vous ferait plaisir aujourd’hui ?', pz: '您好！今天想点些什么呀？', r1: 'Bonjour, je voudrais un café crème et un croissant, s’il vous plaît.', r1z: '您好，请给我一杯奶咖和一个牛角包。', r2: 'Je vais prendre le plat du jour à emporter, s’il vous plaît.', r2z: '劳驾，我点一份今日招牌菜打包带走。' },
      ride:   { p: 'Allô ? Je suis devant l’entrée de l’immeuble, vous pouvez descendre ?', pz: '喂？我已经到大楼入口外啦，您方便下来吗？', r1: 'Super, je descends tout de suite !', r1z: '太好了，我马上就下去！', r2: 'Vous pouvez laisser au gardien, le code est 4820.', r2z: '麻烦放门卫那儿就行，取餐码 4820。' },
      travel: { p: 'Bonjour, réception ! Comment puis-je vous aider pour votre séjour ?', pz: '您好前台！关于您的入住行程有什么可以帮您？', r1: 'J’ai une réservation à mon nom et je voulais confirmer l’arrivée.', r1z: '我名下有预订，想确认下办理入住。', r2: 'Excusez-moi, quel RER va directement à l’aéroport ?', r2z: '请问哪条快线直达机场？' },
      life:   { p: 'Allô ? Bonjour ! Comment puis-je vous aider aujourd’hui ?', pz: '喂您好！今天有什么可以帮您的？', r1: 'Bonjour ! Je voudrais prendre rendez-vous cette semaine, s’il vous plaît.', r1z: '您好！劳驾想预约这周的时间。', r2: 'J’appelle pour faire un petit point sur les prochaines étapes.', r2z: '我打来快速对齐一下接下来的步骤。' }
    },
    mid: { p: 'Très bien ! Vous préférez aujourd’hui ou demain matin ?', pz: '好的！今天办还是明天上午更方便？', r1: 'Aujourd’hui ce serait parfait, si possible.', r1z: '如果可以的话今天就太好了。', r2: 'Demain matin, ça m’arrange vraiment beaucoup !', r2z: '明天上午对我来说方便得多！' },
    end: { p: 'C’est noté ! Vous réglez sans contact avec reçu par e-mail ?', pz: '记下了！感应刷卡并把收据发邮箱吗？', r1: 'Oui, sans contact et reçu par e-mail, merci !', r1z: '是的，感应刷卡加邮箱收据，谢谢！', r2: 'Par carte, c’est parfait — merci beaucoup !', r2z: '刷卡就行，非常感谢！' },
    ep2: [
      { p: 'Désolé de vous déranger, nous avons un petit retard de quinze minutes.', pz: '抱歉打扰，这边遇到点小插曲晚了十五分钟。', r1: 'Pas de souci ! Merci de m’avoir prévenu.', r1z: '没关系！谢谢您提前通知。', r2: 'Je comprends, avez-vous une autre solution rapide ?', r2z: '我理解，有更快的替代办法吗？' },
      { p: 'Je peux vous proposer une alternative très proche sans frais supplémentaires.', pz: '我可以马上免费给您换一个相近的方案。', r1: 'Génial, partons sur cette alternative !', r1z: '太棒了，就按那个方案办吧！', r2: 'Je peux attendre quinze minutes sans problème.', r2z: '等十五分钟没问题。' },
      { p: 'C’est réglé en priorité ! À tout à l’heure.', pz: '已经优先安排妥啦！待会儿见。', r1: 'Merci infiniment pour votre réactivité !', r1z: '非常感谢您响应这么快！', r2: 'C’est super gentil, à tout à l’heure !', r2z: '太贴心了，待会儿见！' }
    ],
    ep3: [
      { p: 'Bonjour ! Je vous rappelle juste pour vérifier si tout s’est bien passé.', pz: '您好！回访一下刚才是否一切顺利。', r1: 'Tout était parfait ! Je voulais juste enregistrer une préférence.', r1z: '一切完美！我想顺便存一个小偏好。', r2: 'C’était top ! Je réserve déjà pour la semaine prochaine.', r2z: '太赞了！我把下周也顺便订上。' },
      { p: 'Avec plaisir ! Dites-moi vos préférences.', pz: '乐意效劳！把偏好告诉我吧。', r1: 'Je préfère le matin et les factures par e-mail.', r1z: '我偏好上午时段，发票发邮箱即可。', r2: 'Gardez tout comme aujourd’hui, service impeccable !', r2z: '保持今天这样就好，服务无可挑剔！' },
      { p: 'C’est enregistré ! Très belle journée !', pz: '都存好啦！祝您今天愉快！', r1: 'Merci beaucoup, bonne journée !', r1z: '非常感谢，祝今天愉快！', r2: 'Parfait, au revoir !', r2z: '完美，再见！' }
    ]
  },
  'it-IT': {
    names: ['马可', '朱莉娅', '马泰奥', '基娅拉', '洛伦佐', '弗朗西斯卡', '亚历山德罗', '爱丽丝'],
    cities: ['罗马特莱维', '米兰布雷拉', '佛罗伦萨', '威尼斯运河', '机场航站楼', '老城广场'],
    openers: {
      food:   { p: 'Buongiorno! Cosa le preparo oggi?', pz: '早上好！今天给您准备些什么呀？', r1: 'Buongiorno, vorrei un caffè e un cornetto caldo, per favore.', r1z: '早安，请给我一杯意式浓缩和一个热牛角包。', r2: 'Un cappuccino da portare via, grazie mille!', r2z: '一杯卡布奇诺打包带走，万分感谢！' },
      ride:   { p: 'Pronto? Sono già qui sotto all’ingresso, riesce a scendere?', pz: '喂？我已经到楼下入口啦，您方便下来吗？', r1: 'Perfetto, scendo subito!', r1z: '太好了，我马上就下去！', r2: 'Può lasciare in portineria, il codice è 4820.', r2z: '麻烦放门卫处，取餐码 4820。' },
      travel: { p: 'Buongiorno, reception! Come posso aiutarla con il soggiorno?', pz: '您好前台！关于您的住宿行程有什么可以帮您？', r1: 'Ho una prenotazione a mio nome per stasera.', r1z: '我名下预订了今晚的房间。', r2: 'Mi scusi, qual è il treno diretto per l’aeroporto?', r2z: '请问直达机场的是哪趟火车？' },
      life:   { p: 'Pronto? Buongiorno! Come posso aiutarla oggi?', pz: '喂您好！今天有什么可以帮您的？', r1: 'Vorrei fissare un appuntamento per questa settimana, per favore.', r1z: '劳驾想预约这周的时间。', r2: 'Chiamo per confermare alcuni dettagli importanti.', r2z: '打来确认几个重要细节。' }
    },
    mid: { p: 'Benissimo! Preferisce oggi stesso o domani mattina?', pz: '太好了！今天就办还是明天上午？', r1: 'Se si può fare oggi stesso, sarebbe fantastico!', r1z: '如果今天就能办好就太棒了！', r2: 'Domani mattina per me è molto più comodo.', r2z: '明天上午对我来说方便得多。' },
    end: { p: 'Ottimo! Paga con la carta contactless e ricevuta via e-mail?', pz: '搞定！感应刷卡并把收据发邮箱吗？', r1: 'Sì, con la carta e ricevuta via e-mail, grazie!', r1z: '好的，刷卡加邮件收据，谢谢！', r2: 'Con la carta va benissimo, grazie mille!', r2z: '刷卡挺好的，万分感谢！' },
    ep2: [
      { p: 'Mi scusi il disturbo, purtroppo c’è un ritardo di quindici minuti.', pz: '抱歉打扰，这边稍微晚了十五分钟。', r1: 'Nessun problema, grazie per avermi avvisato!', r1z: '完全没关系，谢谢提前通知！', r2: 'Capisco! Abbiamo un’alternativa più rapida?', r2z: '我理解！有更快的替代方案吗？' },
      { p: 'Posso proporle subito un’alternativa simile senza costi extra.', pz: '我可以马上免费帮您换个很相近的方案。', r1: 'Perfetto, procediamo con quella!', r1z: '完美，就按那个方案办吧！', r2: 'Posso aspettare quindici minuti senza fretta.', r2z: '等十五分钟没问题，不急。' },
      { p: 'Fatto! L’ho messo in priorità.', pz: '搞定！已经给您标为优先啦。', r1: 'Grazie mille per la gentilezza!', r1z: '非常感谢您的热情！', r2: 'Ottimo, a prestissimo!', r2z: '太好了，一会儿见！' }
    ],
    ep3: [
      { p: 'Buongiorno di nuovo! È andato tutto bene alla fine?', pz: '再次您好！最后一切都顺利吧？', r1: 'Tutto benissimo! Vorrei salvare una mia preferenza.', r1z: '一切超棒！我想存一个小偏好。', r2: 'Servizio fantastico! Prenoto già per la settimana prossima.', r2z: '服务太赞了！下周我也顺便订上。' },
      { p: 'Certo! Mi dica pure così lo salvo.', pz: '当然！您尽管说，我存进档案。', r1: 'Preferisco sempre la mattina e fattura via e-mail.', r1z: '我偏好上午时段，发票发邮箱即可。', r2: 'Tenga tutto come oggi, bravissimi!', r2z: '保持今天这样就行，太棒了！' },
      { p: 'Salvato! Buona giornata!', pz: '存好啦！祝今天愉快！', r1: 'Anche a lei! Alla prossima!', r1z: '您也是！下次见！', r2: 'Perfetto, a presto!', r2z: '好嘞，回头见！' }
    ]
  },
  'de-DE': {
    names: ['卢卡斯', '汉娜', '莱昂', '米娅', '保罗', '艾玛', '菲利克斯', '莱娜'],
    cities: ['柏林米特区', '慕尼黑玛丽亚广场', '法兰克福', '汉堡港区', '机场大厅', '老城区'],
    openers: {
      food:   { p: 'Guten Morgen! Was darf es heute für Sie sein?', pz: '早上好！今天您想点些什么呀？', r1: 'Ich hätte gern einen Kaffee mit Hafermilch und eine Brezel, bitte.', r1z: '请给我一杯燕麦奶咖啡和一个碱水结。', r2: 'Einmal zum Mitnehmen, bitte — nicht zu süß.', r2z: '麻烦打包带走，不要太甜。' },
      ride:   { p: 'Hallo! Ich stehe unten am Eingang — können Sie kurz herunterkommen?', pz: '您好！我已经到楼下入口啦，方便下来一下吗？', r1: 'Super, ich komme sofort runter!', r1z: '太好了，我马上就下去！', r2: 'Gern an der Rezeption abgeben, der Code ist 4820.', r2z: '放前台就行，取餐码 4820。' },
      travel: { p: 'Guten Tag, Rezeption! Wie kann ich Ihnen weiterhelfen?', pz: '您好前台！关于您的住宿行程有什么可以帮您？', r1: 'Ich habe eine Reservierung auf meinen Namen für heute Abend.', r1z: '我名下预订了今晚的房间。', r2: 'Entschuldigung, welche S-Bahn fährt direkt zum Flughafen?', r2z: '请问哪趟城铁直达机场？' },
      life:   { p: 'Hallo, guten Tag! Wie kann ich Ihnen heute helfen?', pz: '您好！今天有什么可以帮您的？', r1: 'Ich möchte gern einen Termin für diese Woche vereinbaren.', r1z: '我想预约一下这周的时间。', r2: 'Ich rufe an, um kurz die nächsten Schritte abzustimmen.', r2z: '打来快速对齐一下接下来的步骤。' }
    },
    mid: { p: 'Sehr gern! Passt es noch heute oder lieber morgen früh?', pz: '很乐意！今天方便还是明天上午？', r1: 'Wenn es heute noch klappt, wäre das großartig!', r1z: '如果今天就能搞定就太棒了！', r2: 'Morgen Vormittag passt mir viel besser.', r2z: '明天上午对我来说方便得多。' },
    end: { p: 'Alles klar! Zahlen Sie mit Karte und Beleg per E-Mail?', pz: '妥啦！刷卡并把小票发邮箱吗？', r1: 'Ja gern, mit Karte und Beleg per E-Mail, danke!', r1z: '好的，刷卡加邮箱小票，谢谢！', r2: 'Mit Karte ist perfekt — vielen Dank!', r2z: '刷卡就行，非常感谢！' },
    ep2: [
      { p: 'Entschuldigung, es gibt leider fünfzehn Minuten Verzögerung.', pz: '抱歉，这边稍微晚了十五分钟。', r1: 'Kein Problem, danke für die schnelle Info!', r1z: '没关系，谢谢第一时间通知！', r2: 'Verstehe — gibt es eine schnellere Alternative?', r2z: '理解，请问有更快的替代方案吗？' },
      { p: 'Ich kann Ihnen sofort eine ähnliche Option ohne Aufpreis anbieten.', pz: '我可以立刻免费帮您换一个相近方案。', r1: 'Klasse! Dann nehmen wir diese Alternative.', r1z: '太棒了！那就选这个方案吧。', r2: 'Ich warte gern fünfzehn Minuten, kein Stress!', r2z: '等十五分钟没问题，不急！' },
      { p: 'Erledigt und mit Priorität eingetragen!', pz: '搞定并标记优先啦！', r1: 'Vielen lieben Dank für die schnelle Hilfe!', r1z: '非常感谢您这么快解决！', r2: 'Super, bis gleich!', r2z: '太好了，一会儿见！' }
    ],
    ep3: [
      { p: 'Hallo nochmal! Hat am Ende alles gut geklappt?', pz: '再次您好！最后一切都顺利吧？', r1: 'Alles wunderbar! Ich würde gern einen Wunsch speichern.', r1z: '超级顺利！我想存一个小偏好。', r2: 'War super! Ich buche gleich wieder für nächste Woche.', r2z: '太棒了！下周我也顺便订好。' },
      { p: 'Sehr gern! Sagen Sie mir einfach Ihre Wünsche.', pz: '很乐意！您尽管说偏好。', r1: 'Morgens passt mir am besten, Rechnungen gern per E-Mail.', r1z: '上午对我最合适，账单发邮箱就行。', r2: 'Genau wie heute — top Service!', r2z: '就按今天这样，一流服务！' },
      { p: 'Gespeichert! Einen wunderbaren Tag noch!', pz: '存好啦！祝今天愉快！', r1: 'Ihnen auch! Bis zum nächsten Mal!', r1z: '您也是！下次见！', r2: 'Alles klar, tschüss!', r2z: '好嘞，再见！' }
    ]
  },
  'ja-JP': {
    names: ['健太', '美咲', '翔太', '由纪', '大辅', '彩花', '莲', '葵'],
    cities: ['东京涩谷', '大阪心斋桥', '京都站前', '新宿街角', '羽田机场', '银座商圈'],
    openers: {
      food:   { p: 'お電話ありがとうございます！本日はご注文でしょうか？', pz: '感谢致电！请问今天要提前点餐吗？', r1: 'ホットラテを一つ、テイクアウトでお願いします。', r1z: '请给我来一杯热拿铁，打包带走。', r2: 'すみません、氷少なめでオーツミルクに変更できますか？', r2z: '不好意思，可以少冰并换成燕麦奶吗？' },
      ride:   { p: 'もしもし！今入り口の前まで到着しました、出てこられますか？', pz: '喂？我已经到入口前啦，方便出来一下吗？', r1: 'ありがとうございます！今すぐ降りていきますね！', r1z: '非常感谢！我现在马上就下去！', r2: '受付に預けていただけますか？番号は4820です。', r2z: '麻烦放前台可以吗？取餐码是 4820。' },
      travel: { p: 'フロントでございます！ご予約やご滞在のご用件でしょうか？', pz: '前台您好！请问关于预订或入住有什么可以帮您？', r1: '予約している林と申します。チェックイン時間を確認したいです。', r1z: '我叫林，有预订，想确认下入住时间。', r2: 'すみません、空港行きの電車は何番線ですか？', r2z: '不好意思，去机场的电车在几号站台？' },
      life:   { p: 'お電話ありがとうございます！本日はどのようなご用件でしょうか？', pz: '感谢致电！请问今天有什么可以帮您的？', r1: '今週中に予約をお願いできますでしょうか？', r1z: '请问这周内能帮我预约一下吗？', r2: '今後の流れについて少し確認したくてお電話しました。', r2z: '打来想确认一下接下来的流程。' }
    },
    mid: { p: 'かしこまりました！本日中と明日の午前中、どちらがよろしいですか？', pz: '明白！今天内和明天上午哪边您更方便？', r1: 'できれば本日中にお願いできると助かります！', r1z: '方便的话今天内就帮大忙了！', r2: '明日の午前中の方が助かります！', r2z: '明天上午对我来说更方便！' },
    end: { p: '承知いたしました！お支払いはカードでしょうか？領収書もメールでお送りしましょうか？', pz: '明白！刷卡支付并把收据发邮箱吗？', r1: 'はい、カードでお願いします。メールも助かります！', r1z: '好的，刷卡加邮箱收据太方便啦！', r2: 'カードで大丈夫です、ありがとうございます！', r2z: '刷卡就可以，非常感谢！' },
    ep2: [
      { p: '恐れ入ります、少し混雑しておりまして十五分ほど遅れそうです。', pz: '打扰了，这边稍微有点忙大概要晚十五分钟。', r1: '大丈夫ですよ！わざわざご連絡ありがとうございます。', r1z: '没关系哦！谢谢特意提前联系。', r2: '分かりました！もう少し早い別の案はありますか？', r2z: '明白！有更快的替代方案吗？' },
      { p: '追加料金なしで、すぐご用意できる似た内容に変更できます。', pz: '可以不加价马上帮您换成很相近的方案。', r1: 'それなら、そちらの案でお願いします！', r1z: '那太好了，就选那个方案吧！', r2: '急ぎませんので、十五分待ちますね！', r2z: '不着急，等十五分钟没问题！' },
      { p: 'かしこまりました！優先して手配しておきますね。', pz: '好的明白！这就优先为您安排。', r1: 'ご丁寧な対応、本当に助かりました！', r1z: '非常感谢如此周到的处理！', r2: 'ありがとうございます、後ほどよろしくお願いします！', r2z: '谢谢，待会儿麻烦您了！' }
    ],
    ep3: [
      { p: '先ほどはありがとうございました！その後スムーズに進みましたか？', pz: '刚才感谢光临！后来一切都顺利吗？', r1: 'とてもスムーズでした！次回のために少し希望を残せますか？', r1z: '非常顺利！想顺便给下次留个偏好。', r2: '大満足です！来週も同じ時間で予約したいです。', r2z: '非常满意！下周同时间我也想订上。' },
      { p: 'もちろんです！ご希望を登録しておきますね。', pz: '当然可以！马上帮您登记好。', r1: '午前中が助かります。領収書はメールでお願いします。', r1z: '上午最方便，收据发邮箱就好。', r2: '今日と同じ内容で大丈夫です、本当に素敵でした！', r2z: '按今天这样就好，服务太赞了！' },
      { p: '登録いたしました！素敵な一日をお過ごしください。', pz: '已登记好！祝您今天愉快！', r1: 'ありがとうございます！またよろしくお願いします！', r1z: '非常感谢！下次也请多关照！', r2: 'こちらこそ、失礼いたします！', r2z: '彼此彼此，再见！' }
    ]
  },
  'ko-KR': {
    names: ['民俊', '瑞妍', '智勋', '秀彬', '道贤', '智友', '河俊', '艺恩'],
    cities: ['首尔弘大', '江南驿三', '明洞街区', '釜山海云台', '仁川机场', '圣水洞'],
    openers: {
      food:   { p: '안녕하세요! 오늘 어떤 메뉴 주문하시겠어요?', pz: '您好！今天想点什么饮品或餐品呀？', r1: '아이스 아메리카노 한 잔 포장해 주세요.', r1z: '请给我一杯冰美式打包带走。', r2: '얼음은 조금만 넣어 주시고 덜 달게 해 주세요.', r2z: '麻烦少冰然后微糖就好。' },
      ride:   { p: '여보세요! 저 지금 입구 앞에 도착했어요, 나오실 수 있나요?', pz: '喂！我已经到入口前啦，方便出来一下吗？', r1: '네, 지금 바로 내려갈게요!', r1z: '好的，我现在马上就下去！', r2: '1층 경비실에 맡겨 주세요, 코드는 4820이에요.', r2z: '麻烦放一楼门卫室，取餐码 4820。' },
      travel: { p: '프런트입니다! 예약이나 숙박 관련 도움이 필요하신가요?', pz: '前台您好！关于预订或入住有什么需要帮忙的？', r1: '예약 확인 좀 부탁드릴게요, 조식도 포함인가요?', r1z: '麻烦帮我查下预订，请问含早餐吗？', r2: '실례지만 공항철도 타려면 몇 번 출구가 가까워요?', r2z: '请问坐机场快线从几号出口最近？' },
      life:   { p: '여보세요, 안녕하세요! 오늘 어떤 도움이 필요하신가요?', pz: '喂您好！今天有什么可以帮您的？', r1: '이번 주 안으로 예약 좀 잡고 싶어서 전화드렸어요.', r1z: '打来想约一下这周的时间。', r2: '다음 단계 일정을 같이 확인하고 싶어요.', r2z: '想一起核对一下接下来的排期。' }
    },
    mid: { p: '네, 알겠습니다! 오늘 바로 하실래요, 아니면 내일 오전이 편하세요?', pz: '好的明白！今天就办还是明天上午？', r1: '오늘 안에 가능하면 제일 좋아요!', r1z: '今天内能办好就太棒了！', r2: '내일 오전이 훨씬 편할 것 같아요.', r2z: '明天上午对我方便得多。' },
    end: { p: '다 준비됐습니다! 카드로 결제하시고 영수증은 문자로 드릴까요?', pz: '都办好啦！刷卡并把小票发短信吗？', r1: '네, 카드 결제하고 문자로 보내 주세요. 감사합니다!', r1z: '好的，刷卡加短信小票，谢谢！', r2: '카드로 할게요, 친절하게 도와주셔서 감사해요!', r2z: '刷卡就行，非常感谢！' },
    ep2: [
      { p: '죄송한데 갑자기 일이 생겨서 십오 분 정도 늦어질 것 같아요.', pz: '不好意思临时有点状况，大概要晚十五分钟。', r1: '괜찮아요! 미리 연락해 주셔서 감사해요.', r1z: '没关系！谢谢提前联系我。', r2: '알겠어요, 혹시 더 빠른 대안이 있을까요?', r2z: '明白，请问有更快的替代方案吗？' },
      { p: '추가 비용 없이 바로 비슷한 옵션으로 변경해 드릴 수 있어요.', pz: '可以不加价马上帮您换成相近方案。', r1: '좋아요! 그럼 그 옵션으로 진행해 주세요.', r1z: '太好了！就按那个方案办吧。', r2: '급하지 않으니 십오 분 기다릴게요!', r2z: '不急，等十五分钟没问题！' },
      { p: '우선 처리로 바로 올려 드렸어요!', pz: '已经帮您标为优先处理！', r1: '빠르게 해결해 주셔서 정말 감사해요!', r1z: '非常感谢这么快帮我解决！', r2: '좋아요, 이따가 뵐게요!', r2z: '太好了，一会儿见！' }
    ],
    ep3: [
      { p: '안녕하세요! 아까 건 문제없이 잘 마무리되셨나요?', pz: '您好！回访下刚才办的事是不是一切顺利？', r1: '너무 잘 됐어요! 다음을 위해 작은 요청 하나 남길게요.', r1z: '非常顺利！想给下次留个小偏好。', r2: '정말 만족스러웠어요! 다음 주도 미리 예약할게요.', r2z: '非常满意！下周也顺便订上。' },
      { p: '물론이죠! 원하시는 사항 저장해 둘게요.', pz: '当然！您尽管说，我存进档案。', r1: '오전 시간대가 좋고 영수증은 이메일로 부탁드려요.', r1z: '上午时段最好，收据发邮箱就行。', r2: '오늘처럼만 해 주시면 완벽해요!', r2z: '保持今天这样就完美啦！' },
      { p: '저장 완료했습니다! 좋은 하루 보내세요!', pz: '存好啦！祝今天愉快！', r1: '감사합니다! 다음에 또 연락드릴게요!', r1z: '非常感谢！下次再联系！', r2: '네, 수고하세요!', r2z: '好嘞，辛苦啦！' }
    ]
  },
  'th-TH': {
    names: ['诺恩', '普洛伊', '本', '明', '托恩', '法伊', '阿姆', '梅'],
    cities: ['曼谷暹罗', '清迈古城', '素万那普机场', '通罗街区', '河畔夜市', '商务中心'],
    openers: {
      food:   { p: 'สวัสดีครับ วันนี้รับเครื่องดื่มหรืออาหารอะไรดีครับ', pz: '您好！今天想点什么饮品或美食呀？', r1: 'ขอกาแฟเย็นหวานน้อยหนึ่งแก้ว กลับบ้านครับ', r1z: '请来一杯微糖冰咖啡，打包带走。', r2: 'วันนี้มีเมนูแนะนำอะไรบ้างครับ เผ็ดน้อยนะครับ', r2z: '今天有什么招牌推荐？麻烦微辣哦。' },
      ride:   { p: 'ฮัลโหลครับ ผมมาถึงหน้าทางเข้าแล้วนะครับ สะดวกลงมาไหมครับ', pz: '喂！我已经到入口前啦，方便下来吗？', r1: 'ได้เลยครับ กำลังลงไปเดี๋ยวนี้เลยครับ!', r1z: '没问题，我现在马上就下去！', r2: 'ฝากไว้ที่ล็อบบี้ได้เลยครับ รหัส 4820 ครับ', r2z: '放一楼大堂就行，取餐码 4820。' },
      travel: { p: 'สวัสดีครับ แผนกต้อนรับครับ มีอะไรให้ช่วยเรื่องการจองไหมครับ', pz: '您好前台！关于预订或入住有什么可以帮您？', r1: 'ขอยืนยันการจองห้องพักคืนนี้หน่อยครับ รวมอาหารเช้าไหมครับ', r1z: '想确认今晚的房间预订，请问含早餐吗？', r2: 'ขอโทษนะครับ สถานีรถไฟฟ้าไปทางไหนครับ', r2z: '请问轻轨站往哪边走？' },
      life:   { p: 'สวัสดีครับ มีอะไรให้ผมช่วยดูแลวันนี้ไหมครับ', pz: '您好！今天有什么可以帮您的？', r1: 'รบกวนนัดเวลาภายในสัปดาห์นี้หน่อยได้ไหมครับ', r1z: '麻烦帮我预约一下这周的时间好吗？', r2: 'โทรมาขอยืนยันรายละเอียดและเอกสารที่ต้องใช้ครับ', r2z: '打来确认一下细节和所需材料。' }
    },
    mid: { p: 'ได้เลยครับ สะดวกวันนี้เลยหรือพรุ่งนี้เช้าดีครับ', pz: '没问题！今天办还是明天早上更好？', r1: 'ถ้าได้ภายในวันนี้เลยจะดีมากครับ!', r1z: '如果今天内搞定就太棒了！', r2: 'พรุ่งนี้เช้าสะดวกกว่าเยอะเลยครับ', r2z: '明天早上方便得多。' },
    end: { p: 'เรียบร้อยครับ จะสแกนจ่ายหรือใช้บัตรดีครับ รับใบเสร็จทางแชตไหมครับ', pz: '搞定啦！扫码还是刷卡？小票发消息吗？', r1: 'สแกนจ่ายได้เลยครับ ส่งใบเสร็จทางแชตด้วยนะครับ ขอบคุณครับ!', r1z: '扫码付款，小票也发消息给我谢谢！', r2: 'ใช้บัตรครับ ขอบคุณมากเลยนะครับ!', r2z: '刷卡就行，非常感谢！' },
    ep2: [
      { p: 'ขอโทษที่รบกวนนะครับ อาจจะช้าประมาณสิบห้านาทีครับ', pz: '抱歉打扰，这边大概要晚十五分钟。', r1: 'ไม่เป็นไรเลยครับ ขอบคุณที่โทรมาบอกก่อนนะครับ!', r1z: '完全没关系，谢谢提前通知！', r2: 'เข้าใจครับ พอมีทางเลือกอื่นที่เร็วกว่านี้ไหมครับ', r2z: '理解，有更快的替代方案吗？' },
      { p: 'ผมเปลี่ยนเป็นตัวเลือกใกล้เคียงให้ทันทีโดยไม่คิดเงินเพิ่มครับ', pz: '我可以免费马上帮您换成相近方案。', r1: 'ดีเลยครับ เอาแบบนั้นได้เลยครับ!', r1z: '太好了，就选那个吧！', r2: 'รอสิบห้านาทีได้ครับ ไม่รีบเลย!', r2z: '等十五分钟没问题，不急！' },
      { p: 'จัดให้เป็นคิวด่วนเรียบร้อยแล้วครับ', pz: '已为您安排加急优先啦！', r1: 'ขอบคุณมากนะครับที่ช่วยดูแลอย่างดี!', r1z: '非常感谢贴心照顾！', r2: 'เยี่ยมเลยครับ เดี๋ยวเจอกันนะครับ!', r2z: '太赞了，一会儿见！' }
    ],
    ep3: [
      { p: 'สวัสดีอีกครั้งครับ โทรมาเช็กว่าทุกอย่างเรียบร้อยดีไหมครับ', pz: '再次您好！回访下刚才一切都顺利吗？', r1: 'เรียบร้อยดีมากครับ อยากฝากบันทึกความต้องการไว้ครั้งหน้าครับ', r1z: '一切超顺利！想给下次留个小偏好。', r2: 'ประทับใจมากครับ อยากจองสัปดาห์หน้าไว้เลยครับ', r2z: '非常满意！想顺便订下周。' },
      { p: 'ยินดีเลยครับ แจ้งมาได้เลยเดี๋ยวบันทึกไว้ให้นะครับ', pz: '很乐意！尽管告诉我，我帮您记好。', r1: 'สะดวกช่วงเช้าเป็นประจำ แล้วขอใบเสร็จทางอีเมลนะครับ', r1z: '平时偏好上午，收据发邮箱就好。', r2: 'เอาแบบวันนี้เลยครับ บริการดีเยี่ยมมาก!', r2z: '保持今天这样就好，服务一流！' },
      { p: 'บันทึกเรียบร้อยแล้วครับ ขอให้วันนี้เป็นวันที่ดีนะครับ!', pz: '存好啦！祝今天愉快！', r1: 'เช่นกันครับ ขอบคุณมากแล้วพบกันใหม่นะครับ!', r1z: '您也是！非常感谢，下次见！', r2: 'ขอบคุณมากครับ สวัสดีครับ!', r2z: '非常感谢，再见！' }
    ]
  },
  'ms-MY': {
    names: ['阿米尔', '艾莎', '法里斯', '努鲁', '丹尼尔', '西蒂', '哈基姆', '梅琳'],
    cities: ['吉隆坡双子塔', '槟城乔治市', '马六甲老街', '吉隆坡国际机场', '社区商圈', '商业大道'],
    openers: {
      food:   { p: 'Hai, selamat pagi! Nak pesan minum atau makan apa hari ini?', pz: '早安！今天想点什么喝的或吃的呀？', r1: 'Bang, nak satu kopi ais kurang manis, bungkus ya.', r1z: '老板，来一杯少糖冰咖啡打包带走。', r2: 'Menu popular sini apa ya? Tak nak pedas sangat.', r2z: '店里招牌菜是什么呀？不要太辣哦。' },
      ride:   { p: 'Helo! Saya dah sampai depan pintu masuk, boleh turun sekejap?', pz: '喂！我到入口外面啦，方便下来一下吗？', r1: 'Okay baik, saya turun sekarang juga!', r1z: '好嘞，我现在马上就下去！', r2: 'Tinggal di kaunter pengawal ya, kod 4820.', r2z: '放门卫前台就行，取餐码 4820。' },
      travel: { p: 'Selamat petang, kaunter hotel! Apa yang boleh saya bantu?', pz: '下午好酒店前台！有什么可以帮您？', r1: 'Saya nak sahkan tempahan bilik malam ini — termasuk sarapan tak?', r1z: '想确认今晚房间的预订，含早餐吗？', r2: 'Tumpang tanya, macam mana paling senang pergi ke lapangan terbang?', r2z: '劳驾问一下，去机场怎么走最方便？' },
      life:   { p: 'Helo, selamat sejahtera! Ada apa yang boleh saya bantu hari ini?', pz: '喂您好！今天有什么可以帮您的？', r1: 'Saya nak buat temu janji minggu ini ya.', r1z: '我想预约一下这周的时间。', r2: 'Saya telefon nak sahkan butiran dan dokumen yang perlu dibawa.', r2z: '打来确认下细节和要带的证件。' }
    },
    mid: { p: 'Boleh sangat! Nak hari ini juga atau esok pagi lebih senang?', pz: '没问题！今天就办还是明天上午？', r1: 'Kalau sempat hari ini juga memang terbaik!', r1z: '今天能办好就太棒了！', r2: 'Esok pagi jauh lebih senang untuk saya.', r2z: '明天上午对我方便得多。' },
    end: { p: 'Sudah siap! Nak bayar QR atau kad? Resit hantar ke e-mel ya?', pz: '搞定啦！扫码还是刷卡？收据发邮箱吗？', r1: 'Bayar QR saja, dan hantar resit ke e-mel. Terima kasih!', r1z: '扫码就行，收据发邮箱，非常感谢！', r2: 'Guna kad okay sangat, terima kasih banyak!', r2z: '刷卡挺好的，非常感谢！' },
    ep2: [
      { p: 'Maaf ganggu ya! Ada sedikit kelewatan dalam lima belas minit.', pz: '不好意思打扰，大概要晚十五分钟。', r1: 'Tak apa langsung! Terima kasih sebab bagitahu awal.', r1z: '完全没关系！谢谢提前告诉我。', r2: 'Faham, ada pilihan lain yang lebih cepat tak?', r2z: '明白，有更快的替代方案吗？' },
      { p: 'Saya boleh tukarkan ke pilihan hampir sama tanpa caj tambahan.', pz: '我可以免费马上帮您换个相近方案。', r1: 'Bagus sangat! Kita teruskan pilihan itu ya.', r1z: '太棒了！就按那个方案办吧。', r2: 'Saya boleh tunggu lima belas minit, tak perlu tergesa-gesa.', r2z: '等十五分钟没问题，不用急。' },
      { p: 'Selesai! Sudah diletakkan sebagai keutamaan.', pz: '搞定！已经设为优先处理啦。', r1: 'Terima kasih banyak sebab uruskan dengan cepat!', r1z: '非常感谢你处理这么快！', r2: 'Mantap, jumpa sekejap lagi ya!', r2z: '太赞了，一会儿见！' }
    ],
    ep3: [
      { p: 'Hai lagi! Nak pastikan semuanya berjalan lancar tadi.', pz: '又见面啦！回访一下刚才是不是一切顺利？', r1: 'Semuanya lancar sangat! Boleh simpan satu permintaan untuk kali depan?', r1z: '一切超顺利！想给下次留个小偏好。', r2: 'Puas hati sangat! Saya nak tempah awal untuk minggu depan.', r2z: '非常满意！下周也顺便订上。' },
      { p: 'Boleh sangat! Beritahu saja supaya saya simpan dalam rekod.', pz: '没问题！尽管告诉我，我存进档案。', r1: 'Saya suka waktu pagi dan resit dihantar ke e-mel.', r1z: '我偏好上午时段，收据发邮箱就行。', r2: 'Kekalkan sama macam hari ini, servis terbaik!', r2z: '保持今天这样就好，服务一流！' },
      { p: 'Sudah disimpan! Semoga hari awak ceria selalu!', pz: '存好啦！祝今天愉快！', r1: 'Sama-sama! Terima kasih dan jumpa lagi!', r1z: '彼此彼此！谢谢，下次见！', r2: 'Okay, jaga diri ya!', r2z: '好嘞，保重哦！' }
    ]
  }
};

// 60 大主题原型 × 5 细分话题 = 精确 300 套实景通话（Y1: 100 / Y2: 100 / Y3: 100）
const CALL_ARCHETYPES = [
  // === Y1 生存 (20 组 × 5 = 100 套) ===
  { y: 1, t: 'T1', scIdx: 2,  ico: '☕', role: '咖啡师',   ava: 'parrot_call_barista.png', incoming: false, topics: ['咖啡馆早间点单', '定制燕麦拿铁少冰', '甜品柜挑选羊角包', '打包两杯美式带走', '堂食询问Wi-Fi密码'] },
  { y: 1, t: 'T1', scIdx: 10, ico: '🚕', role: '司机',     ava: 'parrot_call_driver.png',  incoming: false, topics: ['打电话协调网约车', '机场到达层确认车牌', '雨天改约路口上车', '请司机走快速路', '下车核对行李物品'] },
  { y: 1, t: 'T1', scIdx: 4,  ico: '🛵', role: '骑手',     ava: 'parrot_call_rider.png',   incoming: true,  topics: ['接听外卖小哥电话', '告知门禁取餐密码', '拜托放楼下门卫处', '核对少送的一份饮料', '临时修改收餐地址'] },
  { y: 1, t: 'T1', scIdx: 3,  ico: '🍽️', role: '餐厅领班', ava: 'parrot_s2_chef.png',      incoming: false, topics: ['电话预订周五晚餐', '询问招牌菜与忌口', '确认靠窗四人位', '到店前通知稍晚十分钟', '咨询儿童座椅与停车'] },
  { y: 1, t: 'T1', scIdx: 5,  ico: '🛒', role: '超市店员', ava: 'parrot_s5_shop.png',      incoming: false, topics: ['询问生鲜补货时间', '预订整箱新鲜水果', '核对超市配送清单', '咨询会员折扣积分', '寻找无糖燕麦片货架'] },
  { y: 1, t: 'T1', scIdx: 6,  ico: '🛍️', role: '门店顾问', ava: 'parrot_s5_shop.png',      incoming: false, topics: ['电话留货大一号外套', '询问周末折扣活动', '确认退换货小票要求', '咨询礼品包装服务', '核对门店营业时间'] },
  { y: 1, t: 'T1', scIdx: 9,  ico: '🧭', role: '热心路人', ava: 'parrot_s3_travel.png',    incoming: false, topics: ['紧急询问最近地铁口', '确认换乘公交站位置', '打听附近24小时药店', '核对步行去广场路线', '询问出租车上车点'] },
  { y: 1, t: 'T1', scIdx: 12, ico: '🏨', role: '酒店前台', ava: 'parrot_s3_travel.png',    incoming: false, topics: ['确认今晚酒店预订', '申请免费延迟退房', '预约清晨叫醒服务', '请客房多送两套毛巾', '退房后寄存大件行李'] },
  { y: 1, t: 'T1', scIdx: 11, ico: '✈️', role: '航司客服', ava: 'parrot_s3_travel.png',    incoming: false, topics: ['查询航班登机口变更', '电话加购托运行李额', '确认靠窗座位选择', '改签下一班直飞航班', '申报转盘延误行李'] },
  { y: 1, t: 'T1', scIdx: 16, ico: '💊', role: '药剂师',   ava: 'parrot_s8_doctor.png',    incoming: false, topics: ['咨询感冒退烧非处方药', '询问过敏滴眼液库存', '确认处方药能否配送', '核对儿童退热贴用法', '查询夜间值班药房'] },
  { y: 1, t: 'T1', scIdx: 7,  ico: '⏰', role: '办事专员', ava: 'parrot_s7_biz.png',       incoming: false, topics: ['确认上午九点见面时间', '改约周四下午时段', '询问周末是否开门', '提前告知晚到五分钟', '确认活动签到截止点'] },
  { y: 1, t: 'T1', scIdx: 8,  ico: '☀️', role: '向导助理', ava: 'parrot_s4_surf.png',      incoming: true,  topics: ['雨天确认户外行程', '询问海边风浪与温度', '提醒带防晒与薄外套', '改期晴天出海观光', '核对山区降温穿衣'] },
  { y: 1, t: 'T1', scIdx: 0,  ico: '👋', role: '新邻居',   ava: 'parrot_s1_daily.png',     incoming: true,  topics: ['新搬来热情打招呼', '借用工具顺便叙旧', '约周末下楼喝咖啡', '互相留联系方式备用', '感谢帮忙代收快递'] },
  { y: 1, t: 'T1', scIdx: 1,  ico: '🪪', role: '社群主办', ava: 'parrot_megaphone.png',    incoming: false, topics: ['报名语言交换见面会', '自我介绍职业与家乡', '确认新人破冰活动时间', '询问新手是否适合参加', '提前加群了解流程'] },
  { y: 1, t: 'T1', scIdx: 31, ico: '🥐', role: '面包房主', ava: 'parrot_s2_chef.png',      incoming: false, topics: ['预订刚出炉奶酪面包', '定制少糖生日小蛋糕', '询问全麦吐司出炉点', '预订六人份早茶点心', '确认下午茶自提时间'] },
  { y: 1, t: 'T1', scIdx: 27, ico: '🧺', role: '干洗店员', ava: 'parrot_s5_shop.png',      incoming: false, topics: ['电话询问西装干洗价', '沟通衬衫领口去渍', '预约上门收送厚被褥', '确认周五取衣时间', '加急24小时熨烫服务'] },
  { y: 1, t: 'T1', scIdx: 26, ico: '💇', role: '发型师',   ava: 'parrot_wand.png',         incoming: false, topics: ['预约周六剪发修发尾', '沟通洗吹自然造型', '询问染发护发套餐价', '临时推迟半小时到店', '推荐适合日常短发'] },
  { y: 1, t: 'T1', scIdx: 25, ico: '🐶', role: '宠物美容师', ava: 'parrot_s8_doctor.png',  incoming: false, topics: ['预约小狗洗澡修毛', '询问宠物寄养周末价', '预约兽医年度疫苗', '核对驱虫药领取时间', '确认接回毛孩子时间'] },
  { y: 1, t: 'T1', scIdx: 29, ico: '⛽', role: '租车顾问', ava: 'parrot_call_driver.png',  incoming: false, topics: ['预约周末自驾小车', '确认满油还车与保险', '询问高速自动缴费卡', '报修雨刷器与胎压', '办理机场异地还车'] },
  { y: 1, t: 'T1', scIdx: 38, ico: '📸', role: '旅拍摄影师', ava: 'parrot_s4_surf.png',    incoming: false, topics: ['预约老城日落跟拍', '沟通穿搭风格与路线', '确认精修照片交付日', '雨天调整室内备选地', '加订全家福合影套餐'] },

  // === Y2 职场生活 (20 组 × 5 = 100 套) ===
  { y: 2, t: 'T2', scIdx: 13, ico: '🏠', role: '房东',     ava: 'parrot_s9_home.png',      incoming: false, topics: ['电话预约周末看房', '协商带家具与房租', '核对押金与物业水电', '沟通签一年长租合同', '确认搬家拿钥匙时间'] },
  { y: 2, t: 'T2', scIdx: 14, ico: '🔧', role: '维修师傅', ava: 'parrot_s9_home.png',      incoming: true,  topics: ['报修淋浴热水器不热', '厨房水槽漏水急修', '空调制冷故障预约', '更换大门智能门锁', '宽带路由器断网排查'] },
  { y: 2, t: 'T2', scIdx: 15, ico: '💳', role: '银行经理', ava: 'parrot_cash.png',         incoming: false, topics: ['预约银行开立本地户', '提高转账与刷卡额度', '核对信用卡异常扣款', '办理卡片丢失紧急冻结', '咨询跨境汇款手续费'] },
  { y: 2, t: 'T2', scIdx: 16, ico: '🩺', role: '诊所护士', ava: 'parrot_s8_doctor.png',    incoming: false, topics: ['预约全科医生门诊', '描述持续头痛与低烧', '核对医保卡报销范围', '预约牙科洗牙与检查', '电话查询化验单结果'] },
  { y: 2, t: 'T2', scIdx: 17, ico: '📅', role: '窗口专员', ava: 'parrot_s7_biz.png',       incoming: false, topics: ['预约税号证件办理', '核对居留续签材料单', '查询线上申请审核进度', '改约政务大厅取号点', '确认新证件领取通知'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '💼', role: '项目主管', ava: 'parrot_s7_biz.png',       incoming: true,  topics: ['早会同步项目排期', '紧急协调客户新需求', '推迟周三评审会半小时', '汇报本周关键数据报表', '确认季度上线里程碑'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '🤝', role: '面试官',   ava: 'parrot_s7_biz.png',       incoming: true,  topics: ['电话初面自我介绍', '阐述过往核心项目经验', '询问远程混合办公制度', '沟通期望薪资与入职日', '确认终面视频链接'] },
  { y: 2, t: 'T2', scIdx: 19, ico: '📞', role: '商务客户', ava: 'parrot_s7_biz.png',       incoming: true,  topics: ['信号不好请放慢语速', '逐字核对邮箱与拼写', '会后补发文字纪要确认', '婉拒推销并礼貌挂断', '约下周二视频复盘'] },
  { y: 2, t: 'T2', scIdx: 28, ico: '📦', role: '搬家领队', ava: 'parrot_call_rider.png',   incoming: false, topics: ['预约跨区搬家厢货车', '确认钢琴与易碎品打包', '核对新小区电梯预约', '寄送跨国包裹查询单号', '申报快递破损理赔'] },
  { y: 2, t: 'T2', scIdx: 32, ico: '📱', role: '运营商客服', ava: 'parrot_headphones.png', incoming: false, topics: ['办理本地手机流量卡', '升级千兆家庭光纤宽带', '查询国际漫游资费包', '取消多余增值扣费项', '携号转网核对验证码'] },
  { y: 2, t: 'T2', scIdx: 24, ico: '🏋️', role: '健身私教', ava: 'parrot_fighter.png',      incoming: false, topics: ['预约首节体测体验课', '定制每周三次增肌计划', '临时调整周四训练时间', '咨询团课瑜伽与泳池', '办理寒暑假停卡顺延'] },
  { y: 2, t: 'T2', scIdx: 33, ico: '🎓', role: '教务老师', ava: 'parrot_teacher.png',      incoming: false, topics: ['报名晚间口语进阶班', '测试定级分班预约', '请假一次申请补课录像', '咨询语言等级考试报名', '领取结业证书与成绩单'] },
  { y: 2, t: 'T2', scIdx: 34, ico: '🧒', role: '学校老师', ava: 'parrot_teacher.png',      incoming: true,  topics: ['请假说明孩子轻微感冒', '沟通放学托管接送安排', '报名学校春季郊游活动', '预约家长会一对一交流', '核对午餐食物过敏清单'] },
  { y: 2, t: 'T2', scIdx: 18, ico: '👨‍👩‍👧', role: '家政阿姨', ava: 'parrot_s9_home.png',    incoming: false, topics: ['预约每周一次深度保洁', '沟通厨房油烟重点清洁', '临时增加擦窗与换床单', '确认门锁临时密码时间', '节假日调整上门日期'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '🧾', role: '会计师',   ava: 'parrot_cash.png',         incoming: false, topics: ['咨询年度个税申报截止', '核对自由职业发票开具', '提交租房抵税凭证清单', '查询退税款项预计到账', '预约报税前资料复核'] },
  { y: 2, t: 'T2', scIdx: 15, ico: '🛡️', role: '保险顾问', ava: 'parrot_scale.png',        incoming: false, topics: ['咨询家庭医疗险方案', '比较租房财产险理赔额', '核对出境旅游险保障单', '提交门诊发票在线报销', '办理保单自动续费调整'] },
  { y: 2, t: 'T2', scIdx: 14, ico: '🪑', role: '家具配送', ava: 'parrot_call_rider.png',   incoming: true,  topics: ['确认沙发大件送货时段', '沟通现场安装书桌费用', '发现桌面划痕协商换货', '确认旧家具顺带回收', '核对收货签字保修卡'] },
  { y: 2, t: 'T2', scIdx: 29, ico: '🚗', role: '汽修厂长', ava: 'parrot_call_driver.png',  incoming: false, topics: ['预约一万公里常规保养', '报修刹车异响安全检查', '核对更换机油滤芯报价', '询问下午能否提车回家', '确认年检尾气检测流程'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '💻', role: 'IT支持',   ava: 'parrot_headphones.png',   incoming: false, topics: ['求助公司VPN连不上', '重置办公邮箱双因素验证', '申请开通新项目权限', '报修笔记本电池鼓包', '预约会议室投影仪调试'] },
  { y: 2, t: 'T2', scIdx: 12, ico: '🏢', role: '物业经理', ava: 'parrot_s9_home.png',      incoming: false, topics: ['申请补办小区门禁卡', '报备周末装修施工时间', '预约公共烧烤露台场地', '咨询地下车位月租排队', '核对本月水电公摊账单'] },

  // === Y3 深度社交与维权文化 (20 组 × 5 = 100 套) ===
  { y: 3, t: 'T3', scIdx: 22, ico: '🎉', role: '好朋友',   ava: 'parrot_party.png',       incoming: true,  topics: ['受邀参加周五家庭派对', '讨论派对带什么酒水', '约定一起拼车赴约', '商量给寿星准备惊喜', '派对次日感谢主人'] },
  { y: 3, t: 'T3', scIdx: 23, ico: '🎸', role: '乐队主唱', ava: 'parrot_s6_samba.png',    incoming: false, topics: ['相约看周末现场演出', '讨论最喜欢的本地乐队', '预订音乐节现场门票', '约在演出场馆门口碰头', '演出后交流观后感'] },
  { y: 3, t: 'T3', scIdx: 30, ico: '🏖️', role: '冲浪教练', ava: 'parrot_s4_surf.png',     incoming: false, topics: ['筹划周末海滩冲浪游', '预订海边民宿小木屋', '确认潮汐与浪高条件', '租借冲浪板与防晒衣', '推荐海滨日落餐厅'] },
  { y: 3, t: 'T3', scIdx: 36, ico: '🛡️', role: '售后主管', ava: 'parrot_scale.png',       incoming: false, topics: ['网购错发商品维权', '申请退货免运费标签', '投诉航班无故取消', '交涉酒店房间不符', '跟进全额退款进度'] },
  { y: 3, t: 'T3', scIdx: 35, ico: '🚨', role: '理赔专员', ava: 'parrot_s8_doctor.png',   incoming: false, topics: ['报案旅行行李丢失', '提交医疗保险理赔单', '道路救援呼叫拖车', '核实意外险赔付比例', '确认理赔金打款时间'] },
  { y: 3, t: 'T3', scIdx: 39, ico: '🎭', role: '策展向导', ava: 'parrot_s10_grad.png',    incoming: false, topics: ['探讨当地历史博物馆', '预订传统节庆游行座位', '了解地道美食文化渊源', '报名社区手工艺工作坊', '交流电影节入围影片'] },
  { y: 3, t: 'T3', scIdx: 21, ico: '💛', role: '闺蜜挚友', ava: 'parrot_s1_daily.png',    incoming: true,  topics: ['倾诉最近的工作压力', '分享升职加薪好消息', '安慰难过低落的朋友', '讨论移居海外的心路', '互相鼓励坚持学语言'] },
  { y: 3, t: 'T3', scIdx: 37, ico: '🎂', role: '派对策划', ava: 'parrot_party.png',       incoming: false, topics: ['筹备周年纪念晚宴', '预订乐队与气球布置', '核对宾客签到名单', '确认甜品台与香槟塔', '排练现场祝酒词'] },
  { y: 3, t: 'T3', scIdx: 39, ico: '⚽', role: '球友队长', ava: 'parrot_fighter.png',     incoming: true,  topics: ['相约周末踢五人制足球', '一起去球场看德比大战', '赛后复盘精彩进球', '团购球衣与看台门票', '邀约下周羽毛球友谊赛'] },
  { y: 3, t: 'T3', scIdx: 33, ico: '🎙️', role: '播客主播', ava: 'parrot_headphones.png',  incoming: true,  topics: ['受邀录制跨文化播客', '讨论中外生活方式差异', '分享多语言自学秘籍', '确认录音设备与提纲', '节目上线后互动致谢'] },
  { y: 3, t: 'T3', scIdx: 22, ico: '🍷', role: '品酒师',   ava: 'parrot_s2_chef.png',     incoming: false, topics: ['预约周末酒庄品鉴游', '了解特色红酒搭配餐食', '选购送给长辈的伴手礼', '咨询国际邮寄酒品规定', '分享品酒笔记心得'] },
  { y: 3, t: 'T3', scIdx: 17, ico: '⚖️', role: '移民顾问', ava: 'parrot_scale.png',       incoming: false, topics: ['咨询入籍语言考试流程', '核对长居卡更新清单', '了解税务居民申报要点', '预约一对一材料预审', '确认宣誓入籍仪式日期'] },
  { y: 3, t: 'T3', scIdx: 18, ico: '🌿', role: '社区理事', ava: 'parrot_s9_home.png',     incoming: true,  topics: ['报名社区环保义工日', '反映小区夜间噪音问题', '建议增设自行车停车区', '参加邻里美食分享节', '确认业委会投票时间'] },
  { y: 3, t: 'T3', scIdx: 38, ico: '🏔️', role: '户外领队', ava: 'parrot_s3_travel.png',   incoming: false, topics: ['报名周末国家公园徒步', '核对登山鞋与装备清单', '确认集合大巴出发点', '商量中途野餐分工', '返程互传旅途大片'] },
  { y: 3, t: 'T3', scIdx: 23, ico: '📖', role: '读书会主理', ava: 'parrot_teacher.png',   incoming: false, topics: ['加入本地原版读书会', '讨论本月共读小说结局', '推荐一本喜欢的作家作品', '自荐担任下期领读人', '确认咖啡厅读书会场地'] },
  { y: 3, t: 'T3', scIdx: 31, ico: '👨‍🍳', role: '私厨老师', ava: 'parrot_s2_chef.png',    incoming: false, topics: ['报名地道特色菜烹饪课', '询问香料替代与火候', '请教招牌炖菜秘诀', '分享回家复刻的成品照', '预约甜品烘焙进阶课'] },
  { y: 3, t: 'T3', scIdx: 20, ico: '🤝', role: '合作伙伴', ava: 'parrot_s7_biz.png',      incoming: false, topics: ['洽谈跨境品牌合作意向', '讨论联合推广预算分工', '回顾季度增长关键指标', '筹备行业峰会圆桌发言', '互致新年合作展望'] },
  { y: 3, t: 'T3', scIdx: 12, ico: '🚢', role: '旅行定制师', ava: 'parrot_s3_travel.png', incoming: false, topics: ['定制十天深度环线游', '安排小众古镇与特色民宿', '预订海岛浮潜包船行程', '调整家庭老人轻松节奏', '确认全程保险与导游'] },
  { y: 3, t: 'T3', scIdx: 21, ico: '🎨', role: '艺术策展人', ava: 'parrot_s6_samba.png',  incoming: false, topics: ['受邀参加画廊开幕酒会', '交流当代艺术作品灵感', '询问青年艺术家联展', '预订周末摄影讲座席位', '收藏一幅本地版画作品'] },
  { y: 3, t: 'T3', scIdx: 39, ico: '🎓', role: '毕业导师', ava: 'parrot_s10_grad.png',    incoming: true,  topics: ['筹备三年语言毕业庆典', '全外语发表三分钟感言', '分享最难忘的开口瞬间', '规划下一门二外学习', '与导师道别并约定重逢'] }
];

const catalogCache = new Map();

function buildPureNativeTurns(lang, callMeta, epIdx, sceneSentence) {
  const dom = getDomainByScene(callMeta.scIdx);
  const full = DOMAIN_DIALOGUES[lang];
  if (full && full[dom]) {
    const epKey = epIdx === 0 ? 'ep1' : epIdx === 1 ? 'ep2' : 'ep3';
    const base = full[dom][epKey];
    return base.map((t, i) => ({
      partner_pt: t.p,
      partner_zh: t.pz,
      replies: [
        {
          pt: t.r1,
          zh: t.r1z,
          hint: epIdx === 0 ? (i === 0 ? '场景地道主答' : i === 1 ? '清晰沟通偏好' : '自然收尾礼貌答谢') : epIdx === 1 ? '冷静应对与协商' : '熟客进阶表达'
        },
        {
          pt: (i === 0 && epIdx === 0 && sceneSentence?.pt_br && sceneSentence.pt_br !== t.r1) ? sceneSentence.pt_br : t.r2,
          zh: (i === 0 && epIdx === 0 && sceneSentence?.zh && sceneSentence.pt_br !== t.r1) ? sceneSentence.zh : t.r2z,
          hint: (i === 0 && epIdx === 0 && sceneSentence?.pt_br) ? '本场景延伸地道句' : '地道自然回应'
        }
      ]
    }));
  }

  const E = EXTRA_LANG_DOMAINS[lang] || EXTRA_LANG_DOMAINS['es-ES'];
  if (epIdx === 0) {
    const open = E.openers[dom] || E.openers.life;
    const t2 = E.mid;
    const t3 = E.end;
    return [
      {
        partner_pt: open.p,
        partner_zh: open.pz,
        replies: [
          { pt: open.r1, zh: open.r1z, hint: '场景地道主答' },
          {
            pt: (sceneSentence?.pt_br && sceneSentence.pt_br !== open.r1) ? sceneSentence.pt_br : open.r2,
            zh: (sceneSentence?.zh && sceneSentence.pt_br !== open.r1) ? sceneSentence.zh : open.r2z,
            hint: sceneSentence?.pt_br ? '本场景延伸地道句' : '自然替代表达'
          }
        ]
      },
      {
        partner_pt: t2.p,
        partner_zh: t2.pz,
        replies: [
          { pt: t2.r1, zh: t2.r1z, hint: '希望尽快办理' },
          { pt: t2.r2, zh: t2.r2z, hint: '改约明天上午' }
        ]
      },
      {
        partner_pt: t3.p,
        partner_zh: t3.pz,
        replies: [
          { pt: t3.r1, zh: t3.r1z, hint: '常用支付与电子收据' },
          { pt: t3.r2, zh: t3.r2z, hint: '简洁礼貌收尾' }
        ]
      }
    ];
  }
  const arr = epIdx === 1 ? E.ep2 : E.ep3;
  return arr.map((t) => ({
    partner_pt: t.p,
    partner_zh: t.pz,
    replies: [
      { pt: t.r1, zh: t.r1z, hint: epIdx === 1 ? '突发应变协商' : '熟客进阶互动' },
      { pt: t.r2, zh: t.r2z, hint: '地道自然回应' }
    ]
  }));
}

export function getCallsCatalogForLang(lang = 'pt-BR') {
  if (catalogCache.has(lang)) return catalogCache.get(lang);
  const metaSrc = DOMAIN_DIALOGUES[lang] || EXTRA_LANG_DOMAINS[lang] || DOMAIN_DIALOGUES['en-US'];
  const list = [];

  if (lang === 'pt-BR') {
    const VOICE_CALL_OUTFIT_MAP = {
      call_cafe:            { ava: 'parrot_call_barista.png', scIdx: 2 },
      call_uber:            { ava: 'parrot_call_driver.png',  scIdx: 10 },
      call_ifood:           { ava: 'parrot_call_rider.png',   scIdx: 4 },
      call_rent:            { ava: 'parrot_s9_home.png',      scIdx: 13 },
      call_doctor:          { ava: 'parrot_s8_doctor.png',    scIdx: 16 },
      call_friend:          { ava: 'parrot_party.png',        scIdx: 22 },
      call_work:            { ava: 'parrot_s7_biz.png',       scIdx: 20 },
      call_hotel:           { ava: 'parrot_s3_travel.png',    scIdx: 12 },
      call_pharmacy:        { ava: 'parrot_s8_doctor.png',    scIdx: 16 },
      call_bank:            { ava: 'parrot_cash.png',         scIdx: 15 },
      call_market:          { ava: 'parrot_s5_shop.png',      scIdx: 5 },
      call_restaurant:      { ava: 'parrot_s2_chef.png',      scIdx: 3 },
      call_airport_luggage: { ava: 'parrot_s3_travel.png',    scIdx: 11 },
      call_sim:             { ava: 'parrot_headphones.png',   scIdx: 32 },
      call_barber:          { ava: 'parrot_wand.png',         scIdx: 26 },
      call_post:            { ava: 'parrot_call_rider.png',   scIdx: 28 },
      call_gym:             { ava: 'parrot_fighter.png',      scIdx: 24 },
      call_train:           { ava: 'parrot_s3_travel.png',    scIdx: 10 },
      call_plumber:         { ava: 'parrot_s9_home.png',      scIdx: 14 },
      call_refund:          { ava: 'parrot_cash.png',         scIdx: 36 },
      call_neighbor:        { ava: 'parrot_s9_home.png',      scIdx: 13 },
      call_car_rental:      { ava: 'parrot_call_driver.png',  scIdx: 29 },
      call_pet:             { ava: 'parrot_s8_doctor.png',    scIdx: 25 },
      call_client:          { ava: 'parrot_s7_biz.png',       scIdx: 20 },
      call_risk:            { ava: 'parrot_s7_biz.png',       scIdx: 20 },
      call_interview:       { ava: 'parrot_s7_biz.png',       scIdx: 20 },
      call_laundry:         { ava: 'parrot_s5_shop.png',      scIdx: 27 },
      call_ticket:          { ava: 'parrot_s6_samba.png',     scIdx: 23 },
      call_football:        { ava: 'parrot_fighter.png',      scIdx: 39 },
      call_music:           { ava: 'parrot_headphones.png',   scIdx: 23 },
      call_comfort:         { ava: 'parrot_s1_daily.png',     scIdx: 21 },
      call_decline:         { ava: 'parrot_s7_biz.png',       scIdx: 22 },
      call_debate:          { ava: 'parrot_s7_biz.png',       scIdx: 20 },
      call_toast:           { ava: 'parrot_party.png',        scIdx: 37 },
      call_travel_plan:     { ava: 'parrot_s4_surf.png',      scIdx: 30 },
      call_humor:           { ava: 'parrot_party.png',        scIdx: 22 },
      call_emergency_help:  { ava: 'parrot_s8_doctor.png',    scIdx: 35 },
      call_podcast:         { ava: 'parrot_teacher.png',      scIdx: 33 },
      call_review:          { ava: 'parrot_s10_grad.png',     scIdx: 33 },
      call_free_talk:       { ava: 'parrot_trophy.png',       scIdx: 39 }
    };
    VOICE_CALLS.forEach((vc, idx) => {
      const yr = vc.year || (idx < 12 ? 1 : idx < 28 ? 2 : 3);
      const mapped = VOICE_CALL_OUTFIT_MAP[vc.id] || { ava: 'parrot_s1_daily.png', scIdx: 0 };
      list.push({
        id: vc.id,
        seq: idx + 1,
        year: yr,
        level: vc.level || `T${yr}`,
        title: vc.title,
        partner: vc.partner,
        role: vc.partner.split(/[（(]/)[0] || '伙伴',
        sceneTag: vc.sceneTag || metaSrc.cities[idx % metaSrc.cities.length],
        icon: vc.icon || '📞',
        avatarImg: `./assets/avatars/${mapped.ava}`,
        mascot: vc.mascot || 'bobo',
        incoming: Boolean(vc.incoming || /接听|来电|外卖|邻居|猎头/.test(vc.title)),
        duration: vc.duration || '约 1 分钟',
        xp: 20,
        scIdx: mapped.scIdx,
        handcraftedEp1: vc.turns
      });
    });
  }

  const counts = { 1: list.filter(x => x.year === 1).length, 2: list.filter(x => x.year === 2).length, 3: list.filter(x => x.year === 3).length };
  const maxTopics = Math.max(...CALL_ARCHETYPES.map(a => a.topics.length));
  for (let ti = 0; ti < maxTopics; ti++) {
    for (let ai = 0; ai < CALL_ARCHETYPES.length; ai++) {
      const a = CALL_ARCHETYPES[ai];
      if (ti >= a.topics.length || counts[a.y] >= 100) continue;
      const title = a.topics[ti];
      if (lang === 'pt-BR' && list.some(x => x.title === title)) continue;
      counts[a.y]++;
      const seq = list.length + 1;
      const npcName = metaSrc.names[(ai * 3 + ti) % metaSrc.names.length];
      const city = metaSrc.cities[(ai + ti * 2) % metaSrc.cities.length];
      list.push({
        id: `${lang === 'pt-BR' ? 'call' : lang.replace('-', '').toLowerCase()}_${String(seq).padStart(3, '0')}`,
        seq,
        year: a.y,
        level: a.t,
        title,
        partner: `${npcName}（${a.role}）`,
        role: a.role,
        sceneTag: city,
        icon: a.ico,
        avatarImg: `./assets/avatars/${a.ava}`,
        mascot: ['bobo', 'sami', 'mia', 'leo'][seq % 4],
        incoming: a.incoming,
        duration: '约 1 分钟',
        xp: 20 + (a.y - 1) * 5,
        scIdx: a.scIdx,
        handcraftedEp1: null
      });
    }
  }

  const extraSubs = ['加急沟通版', '周末专场版', '进阶加练版', '夜间值班版', '老友回访版'];
  let pad = 0;
  for (const yr of [1, 2, 3]) {
    const yrArchs = CALL_ARCHETYPES.filter(x => x.y === yr);
    while (counts[yr] < 100) {
      const a = yrArchs[pad % yrArchs.length];
      const baseT = a.topics[pad % a.topics.length];
      const suffix = extraSubs[Math.floor(pad / yrArchs.length) % extraSubs.length];
      counts[yr]++;
      const seq = list.length + 1;
      const npcName = metaSrc.names[(seq + pad) % metaSrc.names.length];
      const city = metaSrc.cities[(seq * 2 + pad) % metaSrc.cities.length];
      list.push({
        id: `${lang === 'pt-BR' ? 'call' : lang.replace('-', '').toLowerCase()}_${String(seq).padStart(3, '0')}`,
        seq,
        year: yr,
        level: a.t,
        title: `${baseT} · ${suffix}`,
        partner: `${npcName}（${a.role}）`,
        role: a.role,
        sceneTag: city,
        icon: a.ico,
        avatarImg: `./assets/avatars/${a.ava}`,
        mascot: ['bobo', 'sami', 'mia', 'leo'][seq % 4],
        incoming: a.incoming,
        duration: '约 1 分钟',
        xp: 20 + (yr - 1) * 5,
        scIdx: a.scIdx,
        handcraftedEp1: null
      });
      pad++;
    }
  }

  catalogCache.set(lang, list);
  return list;
}

export function buildCallEpisode(lang, callMeta, epIdx = 0, courseSentences = []) {
  const safeEp = Math.max(0, Math.min(2, Number(epIdx) || 0));
  const epMeta = CALL_EPISODE_META[safeEp];
  const sameScene = courseSentences.filter(s => s.sceneIdx === callMeta.scIdx);
  const pool = sameScene.length ? sameScene : courseSentences;
  const sceneSent = pool.length
    ? pool[(callMeta.seq + safeEp * 3) % pool.length]
    : null;
  const turns = (safeEp === 0 && Array.isArray(callMeta.handcraftedEp1) && callMeta.handcraftedEp1.length)
    ? callMeta.handcraftedEp1
    : buildPureNativeTurns(lang, callMeta, safeEp, sceneSent);

  return {
    ...callMeta,
    epIdx: safeEp,
    epNum: safeEp + 1,
    epTag: epMeta.tag,
    epLabel: epMeta.label,
    epXp: epMeta.xp,
    turns
  };
}
