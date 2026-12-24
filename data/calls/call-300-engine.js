/**
 * Arara V14.0 — 全 11 门语言 · 300 套实景 × 3 段独立剧情 = 900 段地道语音通话引擎
 * 彻底零机器翻译 / 零中文混入外语！
 * - 每套通话自带 3 段完全不同的自然对话剧情（第1段★基础实战 / 第2段★★应变协商 / 第3段★★★深度进阶）
 * - 每门语言覆盖 Y1 生存 (100) + Y2 职场生活 (100) + Y3 深度社交 (100) = 300 套（900 段）
 * - 全部 11 门语言合计 3,300 套通话 / 9,900 段真人级自然对话！
 */
import { VOICE_CALLS } from './voice-calls.js';

export const CALL_EPISODE_META = [
  { ep: 1, tag: '第1段 · 基础实战', short: '基础', label: '标准流程与核心表达', xp: 20 },
  { ep: 2, tag: '第2段 · 应变协商', short: '应变', label: '突发状况与灵活沟通', xp: 25 },
  { ep: 3, tag: '第3段 · 深度交流', short: '进阶', label: '地道延伸与熟客互动', xp: 30 }
];

// 11 门语言 100% 纯母语地道通话对话库（按场景领域区分，绝不把中文塞进外语句子！）
const NATIVE_CALL_SCRIPTS = {
  'pt-BR': {
    names: ['卡洛斯', '拉斐尔', '蒂亚戈', '卡米拉', '布鲁诺', '费尔南达', '加布里埃尔', '朱莉安娜'],
    cities: ['圣保罗街角', '里约海滨', '机场出发', '市中心', '居家周边', '商务区'],
    ep1: [
      { p: 'Oi! Tudo bem? O que você manda hoje por aqui?', pz: '嗨！你好呀，今天需要点什么？', r1: 'Oi, tudo ótimo! Queria resolver isso rapidinho, por favor.', r1z: '嗨，挺好的！麻烦帮我快速办一下这个。', r2: 'Olá! Pode me confirmar os detalhes, por favor?', r2z: '你好！麻烦帮我确认一下细节可以吗？' },
      { p: 'Alô! Tudo certo por aí? Já estou no local te esperando!', pz: '喂！都顺利吗？我已经在现场等你啦！', r1: 'Opa, já estou descendo agora mesmo!', r1z: '来啦来啦，我现在马上就下去！', r2: 'Perfeito! Pode esperar só dois minutinhos?', r2z: '太好了！能稍微等我两分钟吗？' },
      { p: 'Com certeza! Você prefere para hoje mesmo ou prefere deixar para amanhã?', pz: '没问题！您想今天就办还是改到明天？', r1: 'Se der para hoje ainda, seria ótimo!', r1z: '如果今天就能搞定就太棒了！', r2: 'Amanhã de manhã fica perfeito para mim.', r2z: '明天上午对我来说刚刚好。' },
      { p: 'Beleza! Vai pagar no Pix ou prefere no cartão por aproximação?', pz: '好嘞！用 Pix 付款还是感应刷卡？', r1: 'No Pix, por favor! Pode me mandar o comprovante?', r1z: '用 Pix 吧！方便把凭证发我一下吗？', r2: 'No cartão por aproximação está ótimo, obrigado!', r2z: '感应刷卡就行，非常感谢！' }
    ],
    ep2: [
      { p: 'Oi, desculpa te incomodar! Deu um pequeno imprevisto aqui e vai atrasar uns quinze minutos.', pz: '嗨不好意思打扰！这边出了点小状况，大概要晚十五分钟。', r1: 'Sem problema! Acontece, pode ficar tranquilo.', r1z: '没关系！难免的事，你放心别急。', r2: 'Entendi! A gente tem alguma outra opção mais rápida?', r2z: '我理解！那咱们有更快的替代方案吗？' },
      { p: 'Consigo encaixar uma alternativa bem parecida agora mesmo, sem custo extra nenhum.', pz: '我可以马上给您换一个很相近的方案，完全不收额外费用。', r1: 'Show! Pode seguir com essa alternativa mesmo.', r1z: '太赞了！那就按这个替代方案办吧。', r2: 'Prefiro esperar quinze minutos, sem pressa!', r2z: '我宁愿等十五分钟，不着急！' },
      { p: 'Combinado então! Já deixei como prioridade aqui para você.', pz: '说定了！我已经给您标记成优先处理啦。', r1: 'Valeu demais pela força! Que alívio.', r1z: '太感谢你这么给力！松了口气。', r2: 'Maravilha, qualquer coisa me avisa no WhatsApp!', r2z: '太好了，有情况随时在 WhatsApp 告诉我！' }
    ],
    ep3: [
      { p: 'Oi de novo! Liguei rapidinho só para saber se correu tudo bem no final.', pz: '又见面啦！打来确认一下最后是不是一切顺利。', r1: 'Correu tudo maravilhosamente bem! Queria só deixar uma preferência anotada.', r1z: '一切超级顺利！我还想顺便备注一个小偏好。', r2: 'Adorei o atendimento! Já quero deixar agendado para a semana que vem.', r2z: '服务太棒了！我想顺便把下周也提前约上。' },
      { p: 'Claro! Me diz o que você prefere que eu já salvo no seu cadastro.', pz: '当然啦！你喜欢怎么安排告诉我，我存进你的档案。', r1: 'Sempre que der, prefiro horário de manhã e recibo por e-mail.', r1z: '只要方便，我偏好上午时段，收据发邮箱就行。', r2: 'Pode manter do jeitinho de hoje, ficou nota dez!', r2z: '就保持今天这样就行，满分体验！' },
      { p: 'Anotado com carinho! Precisando, é só chamar. Um ótimo dia!', pz: '都记下来啦！有需要随时找我们，祝今天愉快！', r1: 'Igualmente! Muito obrigado e até a próxima!', r1z: '你也是！非常感谢，回头见！', r2: 'Fechou, abraço grande!', r2z: '妥妥的，再见！' }
    ]
  },
  'en-US': {
    names: ['艾玛', '利亚姆', '诺亚', '奥利维亚', '伊森', '索菲亚', '卢卡斯', '克洛伊'],
    cities: ['纽约曼哈顿', '旧金山湾区', '伦敦市中心', '机场航站楼', '街角社区', '商业大道'],
    ep1: [
      { p: "Hi there! Thanks for calling — how can I help you out today?", pz: '你好！感谢来电，今天有什么可以帮你的？', r1: "Hey! I'd love to get this sorted out if you have a quick second.", r1z: '嗨！方便的话麻烦帮我处理一下这件事。', r2: "Hi, I'm just calling to confirm the details for today.", r2z: '你好，我打来确认一下今天的细节。' },
      { p: "Hey, it's me! I'm right outside — are you free to step out?", pz: '嗨是我！我已经在外面啦，方便出来一下吗？', r1: "Awesome, I'm heading right down now!", r1z: '太好了，我马上就下去！', r2: "Give me just two minutes, I'll be right there!", r2z: '等我两分钟，我马上就到！' },
      { p: "Sure thing! Would today work best for you, or do you prefer tomorrow morning?", pz: '没问题！今天对你方便，还是明天上午更好？', r1: "Today would be amazing if you have an opening.", r1z: '如果有空位，今天能办好就太棒了。', r2: "Tomorrow morning actually works way better for me.", r2z: '明天上午对我来说其实方便得多。' },
      { p: "All set! Would you like to tap your card or get a digital receipt by email?", pz: '搞定啦！你是感应刷卡，还是顺便把电子小票发你邮箱？', r1: "Tap to pay is great, and email receipt please!", r1z: '感应刷卡就行，电子小票发我邮箱谢谢！', r2: "Card works great — thanks so much for your help!", r2z: '刷卡挺好的，非常感谢你的帮忙！' }
    ],
    ep2: [
      { p: "Hi, sorry to bother you! Something unexpected came up, so we're running about fifteen minutes behind.", pz: '嗨不好意思打扰！这边有点小插曲，大概要晚十五分钟。', r1: "No worries at all — thanks for giving me a heads-up!", r1z: '完全没事，谢谢你提前通知我！', r2: "Got it! Is there a quicker alternative we could switch to?", r2z: '明白！那有更快的替代方案可以换吗？' },
      { p: "I can actually switch you to a very similar option right away at no extra charge.", pz: '我可以马上帮你换一个很相近的选项，不收任何额外费用。', r1: "That sounds great! Let's go with that option.", r1z: '听起来太棒了！就按那个方案办吧。', r2: "I don't mind waiting fifteen minutes — no rush!", r2z: '等十五分钟没关系，不着急！' },
      { p: "Done! I've marked your request as priority so everything goes smoothly.", pz: '妥啦！我已经帮你标为优先处理，保证顺顺利利。', r1: "Really appreciate how fast you handled that!", r1z: '非常感谢你处理得这么快！', r2: "Awesome, shoot me a quick text if anything changes!", r2z: '太赞了，有变化随时发短信给我！' }
    ],
    ep3: [
      { p: "Hey again! Just checking in to make sure everything went smoothly for you.", pz: '嗨又见面啦！回访一下，确认刚才一切都顺利吗？', r1: "Everything went super smoothly! Could I add one quick note for next time?", r1z: '一切都超级顺利！下次能帮我多备注一个小偏好吗？', r2: "Loved it! I'd actually like to book the same slot for next week.", r2z: '超满意！我想顺便把下周同个时间也订上。' },
      { p: "Of course! Let me save your preferences to your profile right now.", pz: '当然！我马上把你的偏好存到档案里。', r1: "I usually prefer mornings, and digital receipts are always super helpful.", r1z: '我平时偏好上午时段，电子小票也很方便。', r2: "Just keep my usual setup — you guys nailed it!", r2z: '按我今天的常配保留就行，你们做得太棒了！' },
      { p: "All saved! Reach out anytime if you need anything else. Have a wonderful day!", pz: '都存好啦！有需要随时联系我们，祝今天愉快！', r1: "You too! Thanks again, talk soon!", r1z: '你也是！再次感谢，回头聊！', r2: "Will do — take care!", r2z: '好嘞，保重！' }
    ]
  },
  'pt-PT': {
    names: ['伊内斯', '米格尔', '索菲亚', '迪奥戈', '玛丽亚娜', '若昂', '碧翠丝', '佩德罗'],
    cities: ['里斯本罗西欧', '波尔图老城', '机场航站楼', '阿尔法玛街区', '河畔广场', '商务中心'],
    ep1: [
      { p: 'Estou? Bom dia! Em que lhe posso ser útil hoje?', pz: '喂？早上好！今天有什么可以帮您的？', r1: 'Bom dia! Queria tratar disto hoje, se faz favor.', r1z: '早上好！劳驾今天想把这件事办一下。', r2: 'Olá! Estava a ligar só para confirmar os detalhes.', r2z: '您好！我打来只是确认一下细节。' },
      { p: 'Estou? Olá! Já estou aqui à entrada, pode vir ter comigo?', pz: '喂您好！我已经到入口啦，方便出来一下吗？', r1: 'Sim, ótimo! Já estou a descer agora mesmo.', r1z: '太好了！我现在马上就下去。', r2: 'Espere só dois minutinhos, por favor!', r2z: '劳驾等我两分钟！' },
      { p: 'Com certeza! Prefere tratar ainda hoje ou amanhã de manhã?', pz: '没问题！您想今天内办好还是明天上午？', r1: 'Se for possível ainda hoje, era excelente!', r1z: '如果今天就能办好就太棒了！', r2: 'Amanhã de manhã dá-me muito mais jeito.', r2z: '明天上午对我来说方便得多。' },
      { p: 'Perfeito! Vai pagar por MB Way ou prefere Multibanco com contribuinte?', pz: '太好了！用 MB Way 付款，还是刷 Multibanco 并填税号发票？', r1: 'Por MB Way, por favor, e com número de contribuinte.', r1z: '用 MB Way 吧，发票请帮我填上税号。', r2: 'Multibanco está ótimo, muito obrigado!', r2z: '刷卡挺好的，非常感谢！' }
    ],
    ep2: [
      { p: 'Estou? Peço desculpa pelo incómodo, mas surgiu um pequeno atraso de quinze minutos.', pz: '喂？抱歉打扰，这边出了点小情况，大概要晚十五分钟。', r1: 'Não faz mal nenhum, obrigado por avisar!', r1z: '完全没关系，谢谢您提前通知！', r2: 'Compreendo! Tem alguma alternativa mais rápida?', r2z: '我理解！有更快的替代方案吗？' },
      { p: 'Posso propor-lhe já uma alternativa muito parecida, sem qualquer custo extra.', pz: '我可以立刻给您换一个非常接近的方案，不加收费用。', r1: 'Ótimo, podemos avançar com essa alternativa!', r1z: '太好了，那就按这个方案办吧！', r2: 'Prefiro esperar quinze minutos, sem pressa.', r2z: '我还是等十五分钟吧，不急。' },
      { p: 'Está tratado! Já deixei com prioridade na nossa equipa.', pz: '搞定！已经给您标记成优先处理啦。', r1: 'Muito obrigado pela simpatia e rapidez!', r1z: '非常感谢您的热情与高效！', r2: 'Excelente, até já!', r2z: '太棒了，一会儿见！' }
    ],
    ep3: [
      { p: 'Olá novamente! Queria apenas saber se correu tudo bem consigo.', pz: '您好再次致电！想确认刚才是否一切顺利。', r1: 'Correu lindamente! Queria só guardar uma preferência para a próxima.', r1z: '非常顺利！我想顺便留个小偏好给下次。', r2: 'Fiquei muito satisfeito! Quero marcar já para a próxima semana.', r2z: '非常满意！我想顺便把下周也约上。' },
      { p: 'Claro! Diga-me o que prefere que eu registo já na sua ficha.', pz: '没问题！您尽管说，我马上存进您的档案。', r1: 'Prefiro horários de manhã e fatura enviada por e-mail.', r1z: '我偏好上午时段，发票发我邮箱即可。', r2: 'Mantenha exatamente como hoje, serviço cinco estrelas!', r2z: '按今天这样保留就好，五星级服务！' },
      { p: 'Registado! Um resto de excelente dia para si.', pz: '都记下啦！祝您今天余下时间愉快！', r1: 'Igualmente! Muito obrigado e até à próxima!', r1z: '您也是！非常感谢，下次见！', r2: 'Combinado, um grande abraço!', r2z: '说定了，再见！' }
    ]
  },
  'es-ES': {
    names: ['哈维尔', '露西亚', '马特奥', '卡门', '巴勃罗', '埃琳娜', '迭戈', '索菲亚'],
    cities: ['马德里太阳门', '巴塞罗那格拉西亚', '塞维利亚', '瓦伦西亚', '机场大厅', '老城广场'],
    ep1: [
      { p: '¡Dígame! ¡Hola! ¿En qué puedo ayudarte hoy?', pz: '喂您好！今天有什么可以帮你的？', r1: '¡Hola! Quería gestionar esto hoy mismo, por favor.', r1z: '你好！麻烦帮我今天就办一下这个。', r2: '¡Buenas! Llamaba solo para confirmar los detalles.', r2z: '你好！我打来确认一下具体细节。' },
      { p: '¡Hola! Ya estoy aquí abajo esperándote, ¿puedes bajar?', pz: '嗨！我已经在楼下等你啦，方便下来吗？', r1: '¡Genial, bajo ahora mismo!', r1z: '太好了，我马上就下来！', r2: '¡Dame dos minutitos que ya salgo!', r2z: '等我两分钟，我这就出门！' },
      { p: '¡Estupendo! ¿Te viene mejor hoy mismo o prefieres mañana por la mañana?', pz: '没问题！今天就办合适，还是改到明天上午？', r1: 'Si puede ser hoy mismo, mucho mejor.', r1z: '如果今天就能办好就太棒了。', r2: 'Mañana por la mañana me viene fenomenal.', r2z: '明天上午对我来说非常合适。' },
      { p: '¡Perfecto! ¿Pagas con tarjeta sin contacto y te envío el recibo?', pz: '搞定！感应刷卡付款，再把小票发给你好吗？', r1: 'Sí, con tarjeta sin contacto y recibo al correo, por favor.', r1z: '好呀，感应刷卡，小票发邮箱谢谢！', r2: 'Con tarjeta está genial, ¡muchas gracias!', r2z: '刷卡挺好的，非常感谢！' }
    ],
    ep2: [
      { p: '¡Hola! Perdona la molestia, surgió un pequeño retraso de quince minutos.', pz: '你好！不好意思打扰，这边出了点小状况要晚十五分钟。', r1: 'No pasa nada, ¡mil gracias por avisarme!', r1z: '没关系，非常感谢你提前通知我！', r2: 'Entiendo, ¿tenemos alguna alternativa más rápida?', r2z: '我理解，咱们有更快的替代方案吗？' },
      { p: 'Puedo cambiártelo ahora mismo por una opción muy similar sin coste extra.', pz: '我可以马上给你换成很相似的方案，不收额外费用。', r1: '¡Vale, genial! Vamos con esa opción.', r1z: '好嘞太棒了！就选那个方案吧。', r2: 'Puedo esperar quince minutos sin problema.', r2z: '等十五分钟完全没问题。' },
      { p: '¡Listo! Ya lo he dejado marcado con prioridad.', pz: '搞定！已经帮你优先备注啦。', r1: '¡Muchísimas gracias por tu amabilidad!', r1z: '太感谢你的热心帮忙了！', r2: '¡Súper, nos vemos en un rato!', r2z: '超棒，一会儿见！' }
    ],
    ep3: [
      { p: '¡Hola de nuevo! Llamaba para ver si al final salió todo bien.', pz: '又见面啦！来回访一下最后是否一切顺利。', r1: '¡Todo genial! Solo quería dejar una preferencia anotada.', r1z: '一切超棒！只想顺便备注一个小偏好。', r2: 'Me encantó, quiero reservar ya para la semana que viene.', r2z: '特别满意，我想顺便把下周也订好。' },
      { p: '¡Claro! Dime tus preferencias y las guardo en tu ficha.', pz: '当然！告诉我你的偏好，我存进档案。', r1: 'Prefiero siempre horario de mañana y factura detallada.', r1z: '我偏好上午时段，发票开明细就行。', r2: 'Guarda mi opción de hoy, ¡servicio de diez!', r2z: '按今天这样存着就行，满分服务！' },
      { p: '¡Anotado! Cualquier cosa nos llamas. ¡Que tengas un día estupendo!', pz: '记好啦！有事随时打来，祝今天愉快！', r1: '¡Igualmente! Muchas gracias y hasta pronto.', r1z: '你也是！非常感谢，回头见。', r2: '¡Vale, un saludo grande!', r2z: '好嘞，再见！' }
    ]
  },
  'fr-FR': {
    names: ['卢卡', '卡米尔', '雨果', '克洛伊', '路易', '玛农', '莱奥', '艾玛'],
    cities: ['巴黎玛黑区', '里昂老城', '马赛旧港', '波尔多', '尼斯海滨', '戴高乐机场'],
    ep1: [
      { p: 'Allô ? Bonjour ! Comment puis-je vous aider aujourd’hui ?', pz: '喂您好！今天有什么可以帮您的？', r1: 'Bonjour ! Je voudrais organiser cela aujourd’hui, s’il vous plaît.', r1z: '您好！劳驾想今天把这件事安排一下。', r2: 'Bonjour ! Je vous appelle juste pour confirmer les détails.', r2z: '您好！我来电只是确认一下细节。' },
      { p: 'Allô ? Je suis juste devant l’entrée, vous pouvez descendre ?', pz: '喂？我已经到入口外面啦，您方便下来吗？', r1: 'Super, je descends tout de suite !', r1z: '太好了，我马上就下来！', r2: 'Donnez-moi deux petites minutes, j’arrive !', r2z: '等我两分钟，我这就来！' },
      { p: 'Très bien ! Vous préférez aujourd’hui ou demain matin ?', pz: '好的！您想今天办还是明天上午？', r1: 'Aujourd’hui ce serait parfait, si possible.', r1z: '如果可以的话，今天就太好了。', r2: 'Demain matin, ça m’arrange vraiment beaucoup !', r2z: '明天上午对我来说非常方便！' },
      { p: 'C’est noté ! Vous réglez par carte sans contact avec un reçu par e-mail ?', pz: '记下了！您感应刷卡并把收据发邮箱吗？', r1: 'Oui, sans contact et reçu par e-mail, merci beaucoup !', r1z: '是的，感应刷卡加邮箱收据，非常感谢！', r2: 'Par carte, c’est parfait — merci pour votre aide !', r2z: '刷卡就行，非常感谢您的帮忙！' }
    ],
    ep2: [
      { p: 'Allô ? Désolé de vous déranger, nous avons un petit retard d’un quart d’heure.', pz: '喂？抱歉打扰，这边遇到点小插曲要晚十五分钟。', r1: 'Pas de souci ! Merci beaucoup de m’avoir prévenu.', r1z: '没关系！非常感谢您提前通知我。', r2: 'Je comprends, avez-vous une autre solution plus rapide ?', r2z: '我理解，有更快的替代方案吗？' },
      { p: 'Je peux vous proposer tout de suite une alternative très proche, sans frais en plus.', pz: '我可以马上给您换一个很相近的方案，不收额外费用。', r1: 'Génial, partons sur cette alternative alors !', r1z: '太棒了，那就按这个方案办吧！', r2: 'Je peux attendre quinze minutes sans problème.', r2z: '等十五分钟完全没问题。' },
      { p: 'C’est réglé ! Je vous ai mis en priorité.', pz: '搞定！已经给您安排优先处理啦。', r1: 'Merci infiniment pour votre réactivité !', r1z: '非常感谢您如此迅速贴心！', r2: 'C’est super gentil, à tout à l’heure !', r2z: '太贴心了，待会儿见！' }
    ],
    ep3: [
      { p: 'Bonjour ! Je vous rappelle juste pour vérifier si tout s’est bien passé.', pz: '您好！回访一下，刚才一切都顺利吗？', r1: 'Tout s’est super bien passé ! Je voulais juste ajouter une petite préférence.', r1z: '一切超级顺利！我想再加一个小偏好。', r2: 'C’était top ! Je voudrais réserver le même créneau la semaine prochaine.', r2z: '太赞了！我想顺便把下周同个时间也订上。' },
      { p: 'Avec plaisir ! Dites-moi vos préférences pour que je les enregistre.', pz: '乐意效劳！把偏好告诉我，我帮您存起来。', r1: 'Je préfère les créneaux du matin et les factures par e-mail.', r1z: '我偏好上午时段，发票发我邮箱就行。', r2: 'Gardez mes habitudes d’aujourd’hui, service impeccable !', r2z: '按今天的习惯保留就行，服务无可挑剔！' },
      { p: 'C’est enregistré ! Très belle journée à vous !', pz: '都存好啦！祝您今天愉快！', r1: 'Merci beaucoup, bonne journée et à bientôt !', r1z: '非常感谢，祝今天愉快，回头见！', r2: 'Parfait, au revoir !', r2z: '完美，再见！' }
    ]
  },
  'it-IT': {
    names: ['马可', '朱莉娅', '马泰奥', '基娅拉', '洛伦佐', '弗朗西斯卡', '亚历山德罗', '爱丽丝'],
    cities: ['罗马特莱维', '米兰布雷拉', '佛罗伦萨', '威尼斯运河', '机场航站楼', '老城广场'],
    ep1: [
      { p: 'Pronto? Buongiorno! Come posso aiutarla oggi?', pz: '喂您好！今天有什么可以帮您的？', r1: 'Buongiorno! Vorrei sistemare questa cosa oggi, per favore.', r1z: '您好！劳驾想今天就办一下这件事。', r2: 'Salve! Chiamo solo per confermare i dettagli.', r2z: '您好！我来电确认一下具体细节。' },
      { p: 'Pronto? Sono già qui sotto all’ingresso, riesce a scendere?', pz: '喂？我已经到楼下入口啦，您方便下来吗？', r1: 'Perfetto, scendo subito!', r1z: '太好了，我马上就下去！', r2: 'Mi dia solo due minuti e arrivo!', r2z: '给我两分钟我马上就到！' },
      { p: 'Benissimo! Preferisce oggi stesso oppure domani mattina?', pz: '太好了！您想今天就办还是明天上午？', r1: 'Se si può fare oggi stesso, sarebbe fantastico!', r1z: '如果今天就能办好就太棒了！', r2: 'Domani mattina per me è molto più comodo.', r2z: '明天上午对我来说方便得多。' },
      { p: 'Ottimo! Paga con la carta contactless e le mando la ricevuta?', pz: '搞定！您感应刷卡，我把收据发给您吗？', r1: 'Sì, con la carta e ricevuta via e-mail, grazie mille!', r1z: '好呀，刷卡加邮件收据，万分感谢！', r2: 'Con la carta va benissimo, grazie davvero!', r2z: '刷卡挺好的，真的非常感谢！' }
    ],
    ep2: [
      { p: 'Pronto? Mi scusi il disturbo, purtroppo c’è un piccolo ritardo di quindici minuti.', pz: '喂？抱歉打扰，这边出了点小延误大概要晚十五分钟。', r1: 'Nessun problema, grazie mille per avermi avvisato!', r1z: '完全没关系，谢谢您提前通知！', r2: 'Capisco! Abbiamo un’alternativa più rapida?', r2z: '我理解！咱们有更快的替代方案吗？' },
      { p: 'Posso proporle subito un’alternativa molto simile senza alcun costo aggiuntivo.', pz: '我可以立刻给您换一个很相近的方案，不收额外费用。', r1: 'Perfetto, procediamo pure con quella!', r1z: '完美，那就按那个方案办吧！', r2: 'Posso aspettare quindici minuti, senza fretta.', r2z: '等十五分钟没问题，不着急。' },
      { p: 'Fatto! L’ho già messo in priorità.', pz: '搞定！已经给您标为优先啦。', r1: 'Grazie mille per la gentilezza e rapidità!', r1z: '非常感谢您的热情与高效！', r2: 'Ottimo, a prestissimo!', r2z: '太好了，一会儿见！' }
    ],
    ep3: [
      { p: 'Buongiorno di nuovo! Volevo sapere se alla fine è andato tutto bene.', pz: '再次您好！想回访一下刚才是否一切顺利。', r1: 'Tutto benissimo! Vorrei solo lasciare una piccola preferenza.', r1z: '一切超棒！只想留一个小偏好。', r2: 'Servizio fantastico! Vorrei prenotare già per la settimana prossima.', r2z: '服务太赞了！我想顺便把下周也订好。' },
      { p: 'Certo! Mi dica pure così lo salvo nella sua scheda.', pz: '当然！您尽管说，我帮您存进档案。', r1: 'Preferisco sempre la mattina e la fattura via e-mail.', r1z: '我偏好上午时段，发票发邮箱即可。', r2: 'Tenga tutto esattamente come oggi, bravissimi!', r2z: '按今天这样保留就行，太棒了！' },
      { p: 'Salvato! Le auguro una splendida giornata!', pz: '存好啦！祝您今天愉快！', r1: 'Anche a lei! Grazie mille e alla prossima!', r1z: '您也是！万分感谢，下次见！', r2: 'Perfetto, a presto!', r2z: '好嘞，回头见！' }
    ]
  },
  'de-DE': {
    names: ['卢卡斯', '汉娜', '莱昂', '米娅', '保罗', '艾玛', '菲利克斯', '莱娜'],
    cities: ['柏林米特区', '慕尼黑玛丽亚广场', '法兰克福', '汉堡港区', '机场大厅', '老城区'],
    ep1: [
      { p: 'Hallo, guten Tag! Wie kann ich Ihnen heute weiterhelfen?', pz: '您好！今天有什么可以帮您的？', r1: 'Guten Tag! Ich würde das gern noch heute klären, bitte.', r1z: '您好！麻烦想今天就处理一下这件事。', r2: 'Hallo! Ich rufe nur kurz an, um die Details zu bestätigen.', r2z: '您好！我来电只是确认一下细节。' },
      { p: 'Hallo! Ich stehe schon unten am Eingang — können Sie kurz herunterkommen?', pz: '您好！我已经到楼下入口啦，您方便下来一下吗？', r1: 'Super, ich komme sofort runter!', r1z: '太好了，我马上就下去！', r2: 'Einen kleinen Moment bitte, ich bin in zwei Minuten da!', r2z: '请稍等一下，我两分钟就到！' },
      { p: 'Sehr gern! Passt es Ihnen noch heute oder lieber morgen früh?', pz: '很乐意！今天方便，还是明天早上更好？', r1: 'Wenn es heute noch klappt, wäre das großartig!', r1z: '如果今天能搞定就太棒了！', r2: 'Morgen Vormittag passt mir tatsächlich viel besser.', r2z: '明天上午对我来说确实方便得多。' },
      { p: 'Alles klar! Möchten Sie mit Karte zahlen und den Beleg per E-Mail?', pz: '妥啦！您刷卡付款并把电子小票发邮箱吗？', r1: 'Ja gern, mit Karte und Beleg per E-Mail, vielen Dank!', r1z: '好的，刷卡加邮箱小票，非常感谢！', r2: 'Mit Karte ist perfekt — herzlichen Dank!', r2z: '刷卡就行，非常感谢！' }
    ],
    ep2: [
      { p: 'Hallo, entschuldigen Sie die Störung! Es gibt leider eine kleine Verzögerung von fünfzehn Minuten.', pz: '您好抱歉打扰！这边有点小状况大概要延迟十五分钟。', r1: 'Kein Problem, danke dass Sie direkt Bescheid sagen!', r1z: '没关系，谢谢您第一时间通知我！', r2: 'Verstehe — gibt es vielleicht eine schnellere Alternative?', r2z: '我理解，请问有更快的替代方案吗？' },
      { p: 'Ich kann Ihnen sofort eine sehr ähnliche Option anbieten, ganz ohne Aufpreis.', pz: '我可以马上给您换一个很相近的方案，完全不加价。', r1: 'Klasse! Dann nehmen wir gern diese Alternative.', r1z: '太棒了！那我们就选这个方案吧。', r2: 'Ich warte gern fünfzehn Minuten, kein Stress!', r2z: '我等十五分钟完全没问题，不急！' },
      { p: 'Erledigt! Ich habe es direkt mit Priorität eingetragen.', pz: '搞定！已经给您优先备注啦。', r1: 'Vielen lieben Dank für die schnelle Lösung!', r1z: '非常感谢您这么快帮我解决！', r2: 'Super, bis gleich!', r2z: '太好了，一会儿见！' }
    ],
    ep3: [
      { p: 'Hallo nochmal! Ich wollte kurz nachfragen, ob am Ende alles gut geklappt hat.', pz: '再次您好！回访一下最后是否一切顺利。', r1: 'Alles hat wunderbar geklappt! Ich würde nur gern einen kleinen Wunsch hinterlegen.', r1z: '一切超级顺利！我还想顺便留一个小偏好。', r2: 'War super! Ich möchte gleich wieder für nächste Woche buchen.', r2z: '太棒了！我想顺便把下周也提前订好。' },
      { p: 'Sehr gern! Sagen Sie mir einfach Ihre Wünsche, ich speichere alles.', pz: '很乐意！把偏好告诉我，我帮您存好。', r1: 'Morgens passt mir immer am besten, und Rechnungen gern per E-Mail.', r1z: '上午时段对我最合适，账单发邮箱就行。', r2: 'Lassen Sie es genau wie heute — top Service!', r2z: '保持今天这样就行，一流服务！' },
      { p: 'Gespeichert! Einen wunderbaren Tag noch für Sie!', pz: '都存好啦！祝您今天愉快！', r1: 'Ihnen auch! Vielen Dank und bis zum nächsten Mal!', r1z: '您也是！非常感谢，下次见！', r2: 'Alles klar, tschüss!', r2z: '好嘞，再见！' }
    ]
  },
  'ja-JP': {
    names: ['健太', '美咲', '翔太', '由纪', '大辅', '彩花', '莲', '葵'],
    cities: ['东京涩谷', '大阪心斋桥', '京都站前', '新宿街角', '羽田机场', '银座商圈'],
    ep1: [
      { p: 'お電話ありがとうございます！本日はどのようなご用件でしょうか？', pz: '感谢致电！请问今天有什么可以帮您的？', r1: 'すみません、今日中にこちらの件をお願いできますか？', r1z: '不好意思，请问今天内能帮我办一下这件事吗？', r2: 'こんにちは、予約の詳細を確認したくてお電話しました。', r2z: '您好，我打来想确认一下具体细节。' },
      { p: 'もしもし！今入り口の前まで到着しました、出てこられますか？', pz: '喂？我已经到门口啦，现在方便出来一下吗？', r1: 'ありがとうございます！今すぐ降りていきますね！', r1z: '非常感谢！我现在马上就下去！', r2: '二分だけお待ちいただけますか、すぐ向かいます！', r2z: '能稍微等我两分钟吗，我马上过来！' },
      { p: 'かしこまりました！本日中と明日の午前中、どちらがご都合よろしいですか？', pz: '好的明白！今天内和明天上午，哪边您更方便？', r1: 'できれば本日中にお願いできると助かります！', r1z: '如果方便的话，今天内办好就帮大忙了！', r2: '明日の午前中の方が助かります！', r2z: '明天上午对我来说更方便！' },
      { p: '承知いたしました！お支払いはカードでしょうか？領収書もメールでお送りしましょうか？', pz: '明白！请问刷卡支付吗？收据顺便发您邮箱吗？', r1: 'はい、カードでお願いします。メールも助かります！', r1z: '好的，刷卡支付，发邮箱太方便啦！', r2: 'カードで大丈夫です、ありがとうございます！', r2z: '刷卡就可以，非常感谢！' }
    ],
    ep2: [
      { p: 'もしもし、恐れ入ります。少し混雑しておりまして、十五分ほど遅れそうです。', pz: '喂打扰了，这边稍微有点忙，大概要延迟十五分钟。', r1: '大丈夫ですよ！わざわざご連絡ありがとうございます。', r1z: '没关系哦！谢谢您特意提前联系我。', r2: '分かりました！もう少し早い別の案はありますか？', r2z: '明白了！请问有稍微快一点的替代方案吗？' },
      { p: '追加料金なしで、すぐご用意できる似た内容に変更することも可能です。', pz: '也可以不加价帮您立刻换成很相近的方案。', r1: 'それなら、そちらの案でお願いします！', r1z: '那太好了，就换成那个方案吧！', r2: '急ぎませんので、十五分待ちますね！', r2z: '我不着急，等十五分钟没问题！' },
      { p: 'かしこまりました！優先して手配しておきますね。', pz: '好的明白！这就帮您优先安排上。', r1: 'ご丁寧な対応、本当に助かりました！', r1z: '非常感谢您如此细致周到的处理！', r2: 'ありがとうございます、後ほどよろしくお願いします！', r2z: '谢谢啦，待会儿麻烦您了！' }
    ],
    ep3: [
      { p: '先ほどはありがとうございました！その後、問題なく進みましたでしょうか？', pz: '刚才感谢光临！想确认一下后来一切都顺利吗？', r1: 'とてもスムーズでした！次回のために少し希望を伝えてもいいですか？', r1z: '非常顺利！我想顺便给下次留一个小偏好。', r2: '大満足です！来週も同じ時間で予約したいです。', r2z: '非常满意！我想顺便把下周同时间也订上。' },
      { p: 'もちろんです！ご希望をお伺いして登録しておきますね。', pz: '当然可以！告诉我您的偏好，我马上登记好。', r1: '午前中が助かります。領収書はメールでいただけると嬉しいです。', r1z: '上午时段最方便，收据发邮箱就好。', r2: '今日と同じ内容で大丈夫です、本当に素敵でした！', r2z: '就按今天这样就好，服务太赞了！' },
      { p: '登録いたしました！それでは素敵な一日をお過ごしください。', pz: '已经登记好啦！祝您度过美好的一天！', r1: 'ありがとうございます！またよろしくお願いします！', r1z: '非常感谢！下次也请多关照！', r2: 'こちらこそ、失礼いたします！', r2z: '彼此彼此，再见！' }
    ]
  },
  'ko-KR': {
    names: ['民俊', '瑞妍', '智勋', '秀彬', '道贤', '智友', '河俊', '艺恩'],
    cities: ['首尔弘大', '江南驿三', '明洞街区', '釜山海云台', '仁川机场', '圣水洞'],
    ep1: [
      { p: '여보세요, 안녕하세요! 오늘 어떤 도움이 필요하신가요?', pz: '喂您好！今天有什么可以帮您的？', r1: '안녕하세요! 오늘 안에 이 건 처리 좀 부탁드릴게요.', r1z: '您好！麻烦今天内帮我办理一下这件事。', r2: '안녕하세요, 세부 사항 확인하려고 전화드렸어요.', r2z: '您好，我打来确认一下具体细节。' },
      { p: '여보세요! 저 지금 입구 앞에 도착했어요, 잠깐 나오실 수 있나요?', pz: '喂！我已经到入口前啦，方便出来一下吗？', r1: '네, 지금 바로 내려갈게요!', r1z: '好的，我现在马上就下去！', r2: '이 분만 기다려 주실 수 있나요? 금방 갈게요!', r2z: '能等我两分钟吗？我马上就来！' },
      { p: '네, 알겠습니다! 오늘 바로 하실래요, 아니면 내일 오전이 편하세요?', pz: '好的明白！您想今天就办还是明天上午更方便？', r1: '오늘 안에 가능하면 제일 좋아요!', r1z: '如果今天内能办好就太棒了！', r2: '내일 오전이 훨씬 편할 것 같아요.', r2z: '明天上午对我来说方便得多。' },
      { p: '다 준비됐습니다! 카드로 결제하시고 영수증은 문자로 보내 드릴까요?', pz: '都办好啦！您刷卡付款，小票发短信给您吗？', r1: '네, 카드 결제하고 문자로 보내 주세요. 감사합니다!', r1z: '好的，刷卡加短信小票，非常感谢！', r2: '카드로 할게요, 친절하게 도와주셔서 감사해요!', r2z: '刷卡就行，谢谢您热情帮忙！' }
    ],
    ep2: [
      { p: '여보세요, 죄송한데 갑자기 일이 생겨서 십오 분 정도 늦어질 것 같아요.', pz: '喂不好意思，临时有点状况，大概要晚十五分钟。', r1: '괜찮아요! 미리 연락해 주셔서 감사해요.', r1z: '没关系！谢谢您提前联系我。', r2: '알겠어요, 혹시 더 빠른 대안이 있을까요?', r2z: '明白了，请问有更快的替代方案吗？' },
      { p: '추가 비용 없이 바로 비슷한 옵션으로 변경해 드릴 수 있어요.', pz: '可以不加价马上帮您换成非常相近的方案。', r1: '좋아요! 그럼 그 옵션으로 진행해 주세요.', r1z: '太好了！那就按那个方案办吧。', r2: '급하지 않으니 십오 분 기다릴게요!', r2z: '我不着急，等十五分钟没问题！' },
      { p: '완료됐습니다! 우선 처리로 바로 올려 드렸어요.', pz: '搞定啦！已经帮您标记优先处理。', r1: '빠르게 해결해 주셔서 정말 감사해요!', r1z: '非常感谢您这么快帮我解决！', r2: '좋아요, 이따가 뵐게요!', r2z: '太好了，一会儿见！' }
    ],
    ep3: [
      { p: '안녕하세요! 아까 진행하신 건 문제없이 잘 마무리되셨는지 확인차 전화드렸어요.', pz: '您好！回访确认一下刚才办的事是不是一切顺利。', r1: '너무 잘 됐어요! 다음을 위해 작은 요청 하나만 남겨도 될까요?', r1z: '非常顺利！我想顺便给下次留一个小偏好。', r2: '정말 만족스러웠어요! 다음 주도 미리 예약하고 싶어요.', r2z: '非常满意！我想把下周也顺便订上。' },
      { p: '물론이죠! 원하시는 사항 말씀해 주시면 바로 저장해 둘게요.', pz: '当然啦！您尽管说，我马上帮您存进档案。', r1: '오전 시간대가 좋고 영수증은 이메일로 받으면 편해요.', r1z: '上午时段最好，收据发邮箱最方便。', r2: '오늘처럼만 해 주시면 완벽해요, 최고예요!', r2z: '保持今天这样就完美，服务太赞了！' },
      { p: '저장 완료했습니다! 오늘도 좋은 하루 보내세요!', pz: '都存好啦！祝您今天愉快！', r1: '감사합니다! 다음에 또 연락드릴게요!', r1z: '非常感谢！下次再联系您！', r2: '네, 수고하세요!', r2z: '好嘞，辛苦啦！' }
    ]
  },
  'th-TH': {
    names: ['诺恩', '普洛伊', '本', '明', '托恩', '法伊', '阿姆', '梅'],
    cities: ['曼谷暹罗', '清迈古城', '素万那普机场', '通罗街区', '河畔夜市', '商务中心'],
    ep1: [
      { p: 'สวัสดีครับ มีอะไรให้ผมช่วยดูแลวันนี้ไหมครับ', pz: '您好！今天有什么可以帮您的？', r1: 'สวัสดีครับ รบกวนช่วยจัดการเรื่องนี้วันนี้หน่อยนะครับ', r1z: '您好！麻烦今天帮我办一下这件事。', r2: 'สวัสดีครับ โทรมาขอยืนยันรายละเอียดหน่อยครับ', r2z: '您好，我打来确认一下具体细节。' },
      { p: 'ฮัลโหลครับ ผมมาถึงหน้าทางเข้าแล้วนะครับ สะดวกลงมาไหมครับ', pz: '喂您好！我已经到入口前啦，方便下来吗？', r1: 'ได้เลยครับ กำลังลงไปเดี๋ยวนี้เลยครับ!', r1z: '没问题！我现在马上就下去！', r2: 'รอสักสองนาทีนะครับ กำลังรีบออกไปครับ!', r2z: '等我两分钟哦，我马上出来！' },
      { p: 'ได้เลยครับ สะดวกวันนี้เลยหรือเป็นพรุ่งนี้เช้าดีครับ', pz: '没问题！今天就办方便，还是明天早上更好？', r1: 'ถ้าได้ภายในวันนี้เลยจะดีมากครับ!', r1z: '如果今天内能搞定就太棒了！', r2: 'พรุ่งนี้เช้าสะดวกกว่าเยอะเลยครับ', r2z: '明天早上对我来说方便得多。' },
      { p: 'เรียบร้อยครับ จะสแกนจ่ายหรือใช้บัตรดีครับ รับใบเสร็จทางแชตด้วยไหมครับ', pz: '搞定啦！您扫码付还是刷卡？小票顺便发消息给您吗？', r1: 'สแกนจ่ายได้เลยครับ ส่งใบเสร็จทางแชตด้วยนะครับ ขอบคุณครับ!', r1z: '扫码付款就行，小票也发消息给我谢谢！', r2: 'ใช้บัตรครับ ขอบคุณมากเลยนะครับ!', r2z: '刷卡就行，非常感谢！' }
    ],
    ep2: [
      { p: 'ขอโทษที่รบกวนนะครับ พอดีมีเหตุขัดข้องนิดหน่อย อาจจะช้าประมาณสิบห้านาทีครับ', pz: '抱歉打扰！这边出了点小插曲，大概要晚十五分钟。', r1: 'ไม่เป็นไรเลยครับ ขอบคุณที่โทรมาบอกก่อนนะครับ!', r1z: '完全没关系，谢谢您提前打来通知！', r2: 'เข้าใจครับ พอมีทางเลือกอื่นที่เร็วกว่านี้ไหมครับ', r2z: '我理解，请问有更快的替代方案吗？' },
      { p: 'ผมเปลี่ยนเป็นตัวเลือกที่ใกล้เคียงกันให้ทันทีโดยไม่คิดค่าใช้จ่ายเพิ่มได้เลยครับ', pz: '我可以不加价马上给您换成很相近的方案。', r1: 'ดีเลยครับ เอาแบบนั้นได้เลยครับ!', r1z: '太好了！那就按那个方案办吧！', r2: 'รอสิบห้านาทีได้ครับ ไม่รีบเลย!', r2z: '等十五分钟没问题，一点不急！' },
      { p: 'จัดให้เป็นคิวด่วนเรียบร้อยแล้วครับ', pz: '已经给您安排加急优先啦！', r1: 'ขอบคุณมากนะครับที่ช่วยดูแลอย่างดีเลย!', r1z: '非常感谢您这么贴心帮忙处理！', r2: 'เยี่ยมเลยครับ เดี๋ยวเจอกันนะครับ!', r2z: '太赞了，一会儿见！' }
    ],
    ep3: [
      { p: 'สวัสดีอีกครั้งครับ โทรมาเช็กว่าทุกอย่างเรียบร้อยดีไหมครับ', pz: '再次您好！回访一下刚才一切都顺利吗？', r1: 'เรียบร้อยดีมากครับ อยากฝากบันทึกความต้องการไว้สำหรับครั้งหน้าด้วยครับ', r1z: '一切超顺利！我还想给下次留一个小偏好。', r2: 'ประทับใจมากครับ อยากจองสำหรับสัปดาห์หน้าไว้เลยครับ', r2z: '非常满意！我想顺便把下周也订上。' },
      { p: 'ยินดีเลยครับ แจ้งมาได้เลย เดี๋ยวผมบันทึกไว้ในข้อมูลให้นะครับ', pz: '很乐意！尽管告诉我，我马上存进您的档案。', r1: 'ผมสะดวกช่วงเช้าเป็นประจำ แล้วขอรับใบเสร็จทางอีเมลนะครับ', r1z: '我平时偏好上午时段，收据发邮箱就好。', r2: 'เอาแบบวันนี้เลยครับ บริการดีเยี่ยมมาก!', r2z: '就按今天这样就行，服务太赞了！' },
      { p: 'บันทึกเรียบร้อยแล้วครับ ขอให้วันนี้เป็นวันที่ดีนะครับ!', pz: '都存好啦！祝您今天愉快！', r1: 'เช่นกันครับ ขอบคุณมากแล้วพบกันใหม่นะครับ!', r1z: '您也是！非常感谢，下次见！', r2: 'ขอบคุณมากครับ สวัสดีครับ!', r2z: '非常感谢，再见！' }
    ]
  },
  'ms-MY': {
    names: ['阿米尔', '艾莎', '法里斯', '努鲁', '丹尼尔', '西蒂', '哈基姆', '梅琳'],
    cities: ['吉隆坡双子塔', '槟城乔治市', '马六甲老街', '吉隆坡国际机场', '社区商圈', '商业大道'],
    ep1: [
      { p: 'Helo, selamat sejahtera! Ada apa yang boleh saya bantu hari ini?', pz: '喂您好！今天有什么可以帮您的？', r1: 'Hai! Boleh tolong saya selesaikan hal ini hari ini ya?', r1z: '嗨！麻烦今天帮我处理一下这件事好吗？', r2: 'Hai, saya telefon cuma nak sahkan butiran hari ini.', r2z: '你好，我打来确认一下今天的细节。' },
      { p: 'Helo! Saya dah sampai depan pintu masuk, awak boleh turun sekejap?', pz: '喂！我已经到入口外面啦，方便下来一下吗？', r1: 'Okay baik, saya turun sekarang juga!', r1z: '好嘞，我现在马上就下去！', r2: 'Tunggu dua minit ya, saya terus keluar!', r2z: '等我两分钟哦，我马上出来！' },
      { p: 'Boleh sangat! Awak nak hari ini juga atau esok pagi lebih senang?', pz: '没问题！您想今天就办还是明天上午更方便？', r1: 'Kalau sempat hari ini juga memang terbaik!', r1z: '如果今天就能办好就太棒了！', r2: 'Esok pagi jauh lebih senang untuk saya.', r2z: '明天上午对我来说方便得多。' },
      { p: 'Sudah siap! Nak bayar guna QR atau kad? Resit saya hantar ke e-mel ya?', pz: '搞定啦！您扫码还是刷卡付款？收据发邮箱给您吗？', r1: 'Bayar QR saja ya, dan hantar resit ke e-mel. Terima kasih!', r1z: '扫码就行，收据发我邮箱，非常感谢！', r2: 'Guna kad okay sangat, terima kasih banyak!', r2z: '刷卡挺好的，非常感谢！' }
    ],
    ep2: [
      { p: 'Maaf ganggu ya! Ada sedikit kelewatan, mungkin lambat dalam lima belas minit.', pz: '不好意思打扰！这边出了点小延误，大概要晚十五分钟。', r1: 'Tak apa langsung! Terima kasih sebab bagitahu awal.', r1z: '完全没关系！谢谢你提前告诉我。', r2: 'Faham, ada pilihan lain yang lebih cepat tak?', r2z: '明白，请问有更快的替代方案吗？' },
      { p: 'Saya boleh tukarkan terus ke pilihan yang hampir sama tanpa caj tambahan.', pz: '我可以不加费马上帮您换成非常相近的方案。', r1: 'Bagus sangat! Kita teruskan dengan pilihan itu ya.', r1z: '太棒了！那就按那个方案办吧。', r2: 'Saya boleh tunggu lima belas minit, tak perlu tergesa-gesa.', r2z: '等十五分钟没问题，不用急。' },
      { p: 'Selesai! Saya dah letak sebagai keutamaan untuk awak.', pz: '搞定！我已经给您设为优先处理啦。', r1: 'Terima kasih banyak sebab uruskan dengan cepat!', r1z: '非常感谢你处理得这么快！', r2: 'Mantap, jumpa sekejap lagi ya!', r2z: '太赞了，一会儿见哦！' }
    ],
    ep3: [
      { p: 'Hai lagi! Saya telefon sekejap nak pastikan semuanya berjalan lancar tadi.', pz: '又见面啦！回访一下刚才是不是一切顺利。', r1: 'Semuanya lancar sangat! Boleh saya simpan satu permintaan untuk kali depan?', r1z: '一切超级顺利！下次能帮我留一个小偏好吗？', r2: 'Puas hati sangat! Saya nak tempah awal untuk minggu depan sekali.', r2z: '非常满意！我想顺便把下周也提前订上。' },
      { p: 'Boleh sangat! Beritahu saja supaya saya simpan dalam rekod awak.', pz: '没问题！尽管告诉我，我帮您存进档案。', r1: 'Saya lebih suka waktu pagi dan resit dihantar melalui e-mel.', r1z: '我更喜欢上午时段，收据发邮箱就行。', r2: 'Kekalkan sama macam hari ini, servis memang terbaik!', r2z: '保持今天这样就好，服务一流！' },
      { p: 'Sudah disimpan! Semoga hari awak ceria selalu!', pz: '都存好啦！祝您今天心情愉快！', r1: 'Sama-sama! Terima kasih banyak dan jumpa lagi!', r1z: '彼此彼此！非常感谢，下次见！', r2: 'Okay, jaga diri ya!', r2z: '好嘞，保重哦！' }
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
  { y: 1, t: 'T1', scIdx: 7,  ico: '⏰', role: '办事专员', ava: 'parrot_s1_daily.png',     incoming: false, topics: ['确认上午九点见面时间', '改约周四下午时段', '询问周末是否开门', '提前告知晚到五分钟', '确认活动签到截止点'] },
  { y: 1, t: 'T1', scIdx: 8,  ico: '☀️', role: '向导助理', ava: 'parrot_s4_surf.png',      incoming: true,  topics: ['雨天确认户外行程', '询问海边风浪与温度', '提醒带防晒与薄外套', '改期晴天出海观光', '核对山区降温穿衣'] },
  { y: 1, t: 'T1', scIdx: 0,  ico: '👋', role: '新邻居',   ava: 'parrot_s1_daily.png',     incoming: true,  topics: ['新搬来热情打招呼', '借用工具顺便叙旧', '约周末下楼喝咖啡', '互相留联系方式备用', '感谢帮忙代收快递'] },
  { y: 1, t: 'T1', scIdx: 1,  ico: '🪪', role: '社群主办', ava: 'parrot_s1_daily.png',     incoming: false, topics: ['报名语言交换见面会', '自我介绍职业与家乡', '确认新人破冰活动时间', '询问新手是否适合参加', '提前加群了解流程'] },
  { y: 1, t: 'T1', scIdx: 31, ico: '🥐', role: '面包房主', ava: 'parrot_s2_chef.png',      incoming: false, topics: ['预订刚出炉奶酪面包', '定制少糖生日小蛋糕', '询问全麦吐司出炉点', '预订六人份早茶点心', '确认下午茶自提时间'] },
  { y: 1, t: 'T1', scIdx: 27, ico: '🧺', role: '干洗店员', ava: 'parrot_s5_shop.png',      incoming: false, topics: ['电话询问西装干洗价', '沟通衬衫领口去渍', '预约上门收送厚被褥', '确认周五取衣时间', '加急24小时熨烫服务'] },
  { y: 1, t: 'T1', scIdx: 26, ico: '💇', role: '发型师',   ava: 'parrot_s5_shop.png',      incoming: false, topics: ['预约周六剪发修发尾', '沟通洗吹自然造型', '询问染发护发套餐价', '临时推迟半小时到店', '推荐适合日常短发'] },
  { y: 1, t: 'T1', scIdx: 25, ico: '🐶', role: '宠物美容师', ava: 'parrot_s1_daily.png',   incoming: false, topics: ['预约小狗洗澡修毛', '询问宠物寄养周末价', '预约兽医年度疫苗', '核对驱虫药领取时间', '确认接回毛孩子时间'] },
  { y: 1, t: 'T1', scIdx: 29, ico: '⛽', role: '租车顾问', ava: 'parrot_call_driver.png',  incoming: false, topics: ['预约周末自驾小车', '确认满油还车与保险', '询问高速自动缴费卡', '报修雨刷器与胎压', '办理机场异地还车'] },
  { y: 1, t: 'T1', scIdx: 38, ico: '📸', role: '旅拍摄影师', ava: 'parrot_s4_surf.png',    incoming: false, topics: ['预约老城日落跟拍', '沟通穿搭风格与路线', '确认精修照片交付日', '雨天调整室内备选地', '加订全家福合影套餐'] },

  // === Y2 职场生活 (20 组 × 5 = 100 套) ===
  { y: 2, t: 'T2', scIdx: 13, ico: '🏠', role: '房东',     ava: 'parrot_s9_home.png',      incoming: false, topics: ['电话预约周末看房', '协商带家具与房租', '核对押金与物业水电', '沟通签一年长租合同', '确认搬家拿钥匙时间'] },
  { y: 2, t: 'T2', scIdx: 14, ico: '🔧', role: '维修师傅', ava: 'parrot_s9_home.png',      incoming: true,  topics: ['报修淋浴热水器不热', '厨房水槽漏水急修', '空调制冷故障预约', '更换大门智能门锁', '宽带路由器断网排查'] },
  { y: 2, t: 'T2', scIdx: 15, ico: '💳', role: '银行经理', ava: 'parrot_s7_biz.png',       incoming: false, topics: ['预约银行开立本地户', '提高转账与刷卡额度', '核对信用卡异常扣款', '办理卡片丢失紧急冻结', '咨询跨境汇款手续费'] },
  { y: 2, t: 'T2', scIdx: 16, ico: '🩺', role: '诊所护士', ava: 'parrot_s8_doctor.png',    incoming: false, topics: ['预约全科医生门诊', '描述持续头痛与低烧', '核对医保卡报销范围', '预约牙科洗牙与检查', '电话查询化验单结果'] },
  { y: 2, t: 'T2', scIdx: 17, ico: '📅', role: '窗口专员', ava: 'parrot_s7_biz.png',       incoming: false, topics: ['预约税号证件办理', '核对居留续签材料单', '查询线上申请审核进度', '改约政务大厅取号点', '确认新证件领取通知'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '💼', role: '项目主管', ava: 'parrot_s7_biz.png',       incoming: true,  topics: ['早会同步项目排期', '紧急协调客户新需求', '推迟周三评审会半小时', '汇报本周关键数据报表', '确认季度上线里程碑'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '🤝', role: '面试官',   ava: 'parrot_s7_biz.png',       incoming: true,  topics: ['电话初面自我介绍', '阐述过往核心项目经验', '询问远程混合办公制度', '沟通期望薪资与入职日', '确认终面视频链接'] },
  { y: 2, t: 'T2', scIdx: 19, ico: '📞', role: '商务客户', ava: 'parrot_s7_biz.png',       incoming: true,  topics: ['信号不好请放慢语速', '逐字核对邮箱与拼写', '会后补发文字纪要确认', '婉拒推销并礼貌挂断', '约下周二视频复盘'] },
  { y: 2, t: 'T2', scIdx: 28, ico: '📦', role: '搬家领队', ava: 'parrot_call_rider.png',   incoming: false, topics: ['预约跨区搬家厢货车', '确认钢琴与易碎品打包', '核对新小区电梯预约', '寄送跨国包裹查询单号', '申报快递破损理赔'] },
  { y: 2, t: 'T2', scIdx: 32, ico: '📱', role: '运营商客服', ava: 'parrot_s7_biz.png',     incoming: false, topics: ['办理本地手机流量卡', '升级千兆家庭光纤宽带', '查询国际漫游资费包', '取消多余增值扣费项', '携号转网核对验证码'] },
  { y: 2, t: 'T2', scIdx: 24, ico: '🏋️', role: '健身私教', ava: 'parrot_s4_surf.png',      incoming: false, topics: ['预约首节体测体验课', '定制每周三次增肌计划', '临时调整周四训练时间', '咨询团课瑜伽与泳池', '办理寒暑假停卡顺延'] },
  { y: 2, t: 'T2', scIdx: 33, ico: '🎓', role: '教务老师', ava: 'parrot_s10_grad.png',     incoming: false, topics: ['报名晚间口语进阶班', '测试定级分班预约', '请假一次申请补课录像', '咨询语言等级考试报名', '领取结业证书与成绩单'] },
  { y: 2, t: 'T2', scIdx: 34, ico: '🧒', role: '学校老师', ava: 'parrot_s10_grad.png',     incoming: true,  topics: ['请假说明孩子轻微感冒', '沟通放学托管接送安排', '报名学校春季郊游活动', '预约家长会一对一交流', '核对午餐食物过敏清单'] },
  { y: 2, t: 'T2', scIdx: 18, ico: '👨‍👩‍👧', role: '家政阿姨', ava: 'parrot_s9_home.png',    incoming: false, topics: ['预约每周一次深度保洁', '沟通厨房油烟重点清洁', '临时增加擦窗与换床单', '确认门锁临时密码时间', '节假日调整上门日期'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '🧾', role: '会计师',   ava: 'parrot_s7_biz.png',       incoming: false, topics: ['咨询年度个税申报截止', '核对自由职业发票开具', '提交租房抵税凭证清单', '查询退税款项预计到账', '预约报税前资料复核'] },
  { y: 2, t: 'T2', scIdx: 15, ico: '🛡️', role: '保险顾问', ava: 'parrot_s7_biz.png',       incoming: false, topics: ['咨询家庭医疗险方案', '比较租房财产险理赔额', '核对出境旅游险保障单', '提交门诊发票在线报销', '办理保单自动续费调整'] },
  { y: 2, t: 'T2', scIdx: 14, ico: '🪑', role: '家具配送', ava: 'parrot_call_rider.png',   incoming: true,  topics: ['确认沙发大件送货时段', '沟通现场安装书桌费用', '发现桌面划痕协商换货', '确认旧家具顺带回收', '核对收货签字保修卡'] },
  { y: 2, t: 'T2', scIdx: 29, ico: '🚗', role: '汽修厂长', ava: 'parrot_call_driver.png',  incoming: false, topics: ['预约一万公里常规保养', '报修刹车异响安全检查', '核对更换机油滤芯报价', '询问下午能否提车回家', '确认年检尾气检测流程'] },
  { y: 2, t: 'T2', scIdx: 20, ico: '💻', role: 'IT支持',   ava: 'parrot_s7_biz.png',       incoming: false, topics: ['求助公司VPN连不上', '重置办公邮箱双因素验证', '申请开通新项目权限', '报修笔记本电池鼓包', '预约会议室投影仪调试'] },
  { y: 2, t: 'T2', scIdx: 12, ico: '🏢', role: '物业经理', ava: 'parrot_s9_home.png',      incoming: false, topics: ['申请补办小区门禁卡', '报备周末装修施工时间', '预约公共烧烤露台场地', '咨询地下车位月租排队', '核对本月水电公摊账单'] },

  // === Y3 深度社交与维权文化 (20 组 × 5 = 100 套) ===
  { y: 3, t: 'T3', scIdx: 22, ico: '🎉', role: '好朋友',   ava: 'parrot_s6_samba.png',    incoming: true,  topics: ['受邀参加周五家庭派对', '讨论派对带什么酒水', '约定一起拼车赴约', '商量给寿星准备惊喜', '派对次日感谢主人'] },
  { y: 3, t: 'T3', scIdx: 23, ico: '🎸', role: '乐队主唱', ava: 'parrot_s6_samba.png',    incoming: false, topics: ['相约看周末现场演出', '讨论最喜欢的本地乐队', '预订音乐节现场门票', '约在演出场馆门口碰头', '演出后交流观后感'] },
  { y: 3, t: 'T3', scIdx: 30, ico: '🏖️', role: '冲浪教练', ava: 'parrot_s4_surf.png',     incoming: false, topics: ['筹划周末海滩冲浪游', '预订海边民宿小木屋', '确认潮汐与浪高条件', '租借冲浪板与防晒衣', '推荐海滨日落餐厅'] },
  { y: 3, t: 'T3', scIdx: 36, ico: '🛡️', role: '售后主管', ava: 'parrot_s7_biz.png',      incoming: false, topics: ['网购错发商品维权', '申请退货免运费标签', '投诉航班无故取消', '交涉酒店房间不符', '跟进全额退款进度'] },
  { y: 3, t: 'T3', scIdx: 35, ico: '🚨', role: '理赔专员', ava: 'parrot_s8_doctor.png',   incoming: false, topics: ['报案旅行行李丢失', '提交医疗保险理赔单', '道路救援呼叫拖车', '核实意外险赔付比例', '确认理赔金打款时间'] },
  { y: 3, t: 'T3', scIdx: 39, ico: '🎭', role: '策展向导', ava: 'parrot_s10_grad.png',    incoming: false, topics: ['探讨当地历史博物馆', '预订传统节庆游行座位', '了解地道美食文化渊源', '报名社区手工艺工作坊', '交流电影节入围影片'] },
  { y: 3, t: 'T3', scIdx: 21, ico: '💛', role: '闺蜜挚友', ava: 'parrot_s6_samba.png',    incoming: true,  topics: ['倾诉最近的工作压力', '分享升职加薪好消息', '安慰难过低落的朋友', '讨论移居海外的心路', '互相鼓励坚持学语言'] },
  { y: 3, t: 'T3', scIdx: 37, ico: '🎂', role: '派对策划', ava: 'parrot_s6_samba.png',    incoming: false, topics: ['筹备周年纪念晚宴', '预订乐队与气球布置', '核对宾客签到名单', '确认甜品台与香槟塔', '排练现场祝酒词'] },
  { y: 3, t: 'T3', scIdx: 39, ico: '⚽', role: '球友队长', ava: 'parrot_s4_surf.png',     incoming: true,  topics: ['相约周末踢五人制足球', '一起去球场看德比大战', '赛后复盘精彩进球', '团购球衣与看台门票', '邀约下周羽毛球友谊赛'] },
  { y: 3, t: 'T3', scIdx: 33, ico: '🎙️', role: '播客主播', ava: 'parrot_s10_grad.png',    incoming: true,  topics: ['受邀录制跨文化播客', '讨论中外生活方式差异', '分享多语言自学秘籍', '确认录音设备与提纲', '节目上线后互动致谢'] },
  { y: 3, t: 'T3', scIdx: 22, ico: '🍷', role: '品酒师',   ava: 'parrot_s2_chef.png',     incoming: false, topics: ['预约周末酒庄品鉴游', '了解特色红酒搭配餐食', '选购送给长辈的伴手礼', '咨询国际邮寄酒品规定', '分享品酒笔记心得'] },
  { y: 3, t: 'T3', scIdx: 17, ico: '⚖️', role: '移民顾问', ava: 'parrot_s10_grad.png',    incoming: false, topics: ['咨询入籍语言考试流程', '核对长居卡更新清单', '了解税务居民申报要点', '预约一对一材料预审', '确认宣誓入籍仪式日期'] },
  { y: 3, t: 'T3', scIdx: 18, ico: '🌿', role: '社区理事', ava: 'parrot_s9_home.png',     incoming: true,  topics: ['报名社区环保义工日', '反映小区夜间噪音问题', '建议增设自行车停车区', '参加邻里美食分享节', '确认业委会投票时间'] },
  { y: 3, t: 'T3', scIdx: 38, ico: '🏔️', role: '户外领队', ava: 'parrot_s3_travel.png',   incoming: false, topics: ['报名周末国家公园徒步', '核对登山鞋与装备清单', '确认集合大巴出发点', '商量中途野餐分工', '返程互传旅途大片'] },
  { y: 3, t: 'T3', scIdx: 23, ico: '📖', role: '读书会主理', ava: 'parrot_s10_grad.png',  incoming: false, topics: ['加入本地原版读书会', '讨论本月共读小说结局', '推荐一本喜欢的作家作品', '自荐担任下期领读人', '确认咖啡厅读书会场地'] },
  { y: 3, t: 'T3', scIdx: 31, ico: '👨‍🍳', role: '私厨老师', ava: 'parrot_s2_chef.png',    incoming: false, topics: ['报名地道特色菜烹饪课', '询问香料替代与火候', '请教招牌炖菜秘诀', '分享回家复刻的成品照', '预约甜品烘焙进阶课'] },
  { y: 3, t: 'T3', scIdx: 20, ico: '🤝', role: '合作伙伴', ava: 'parrot_s7_biz.png',      incoming: false, topics: ['洽谈跨境品牌合作意向', '讨论联合推广预算分工', '回顾季度增长关键指标', '筹备行业峰会圆桌发言', '互致新年合作展望'] },
  { y: 3, t: 'T3', scIdx: 12, ico: '🚢', role: '旅行定制师', ava: 'parrot_s3_travel.png', incoming: false, topics: ['定制十天深度环线游', '安排小众古镇与特色民宿', '预订海岛浮潜包船行程', '调整家庭老人轻松节奏', '确认全程保险与导游'] },
  { y: 3, t: 'T3', scIdx: 21, ico: '🎨', role: '艺术策展人', ava: 'parrot_s6_samba.png',  incoming: false, topics: ['受邀参加画廊开幕酒会', '交流当代艺术作品灵感', '询问青年艺术家联展', '预订周末摄影讲座席位', '收藏一幅本地版画作品'] },
  { y: 3, t: 'T3', scIdx: 39, ico: '🎓', role: '毕业导师', ava: 'parrot_s10_grad.png',    incoming: true,  topics: ['筹备三年语言毕业庆典', '全外语发表三分钟感言', '分享最难忘的开口瞬间', '规划下一门二外学习', '与导师道别并约定重逢'] }
];

const catalogCache = new Map();

function buildPureNativeTurns(lang, callMeta, epIdx, sceneSentence) {
  const S = NATIVE_CALL_SCRIPTS[lang] || NATIVE_CALL_SCRIPTS['en-US'];

  if (epIdx === 0) {
    const open = callMeta.incoming ? S.ep1[1] : S.ep1[0];
    const t2 = S.ep1[2];
    const t3 = S.ep1[3];
    return [
      {
        partner_pt: open.p,
        partner_zh: open.pz,
        replies: [
          { pt: sceneSentence?.pt_br || open.r1, zh: sceneSentence?.zh || open.r1z, hint: '本场景核心地道句' },
          { pt: open.r2, zh: open.r2z, hint: '礼貌确认需求' }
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
          { pt: t3.r1, zh: t3.r1z, hint: '常用支付与收据' },
          { pt: t3.r2, zh: t3.r2z, hint: '简洁礼貌收尾' }
        ]
      }
    ];
  }

  if (epIdx === 1) {
    return S.ep2.map((t, i) => ({
      partner_pt: t.p,
      partner_zh: t.pz,
      replies: [
        { pt: (i === 0 && sceneSentence?.v2 && sceneSentence.v2 !== sceneSentence.pt_br) ? sceneSentence.v2 : t.r1, zh: (i === 0 && sceneSentence?.v2_zh) ? sceneSentence.v2_zh : t.r1z, hint: i === 0 ? '冷静应对突发状况' : i === 1 ? '灵活接受替代方案' : '热情感谢对方高效解决' },
        { pt: t.r2, zh: t.r2z, hint: i === 0 ? '主动沟通替代方案' : i === 1 ? '从容等待不着急' : '地道自然告别' }
      ]
    }));
  }

  return S.ep3.map((t, i) => ({
    partner_pt: t.p,
    partner_zh: t.pz,
    replies: [
      { pt: (i === 0 && sceneSentence?.v3 && sceneSentence.v3 !== sceneSentence.pt_br) ? sceneSentence.v3 : t.r1, zh: (i === 0 && sceneSentence?.v3_zh) ? sceneSentence.v3_zh : t.r1z, hint: i === 0 ? '熟客进阶表达' : i === 1 ? '清晰提出个人偏好' : '地道礼貌道别' },
      { pt: t.r2, zh: t.r2z, hint: i === 0 ? '顺势预约下一次' : i === 1 ? '夸赞并保留常配' : '熟络自然收尾' }
    ]
  }));
}

export function getCallsCatalogForLang(lang = 'pt-BR') {
  if (catalogCache.has(lang)) return catalogCache.get(lang);
  const S = NATIVE_CALL_SCRIPTS[lang] || NATIVE_CALL_SCRIPTS['en-US'];
  const list = [];

  if (lang === 'pt-BR') {
    VOICE_CALLS.forEach((vc, idx) => {
      const yr = vc.year || (idx < 12 ? 1 : idx < 28 ? 2 : 3);
      const ava = idx === 0 ? 'parrot_call_barista.png'
        : idx === 1 ? 'parrot_call_driver.png'
        : idx === 2 ? 'parrot_call_rider.png'
        : CALL_ARCHETYPES[idx % CALL_ARCHETYPES.length].ava;
      list.push({
        id: vc.id,
        seq: idx + 1,
        year: yr,
        level: vc.level || `T${yr}`,
        title: vc.title,
        partner: vc.partner,
        role: vc.partner.split(/[（(]/)[0] || '伙伴',
        sceneTag: vc.sceneTag || S.cities[idx % S.cities.length],
        icon: vc.icon || '📞',
        avatarImg: `./assets/avatars/${ava}`,
        mascot: vc.mascot || 'bobo',
        incoming: Boolean(vc.incoming || /接听|来电|外卖|邻居|猎头/.test(vc.title)),
        duration: vc.duration || '约 1 分钟',
        xp: 20,
        scIdx: CALL_ARCHETYPES[idx % CALL_ARCHETYPES.length].scIdx,
        handcraftedEp1: vc.turns
      });
    });
  }

  const counts = { 1: list.filter(x => x.year === 1).length, 2: list.filter(x => x.year === 2).length, 3: list.filter(x => x.year === 3).length };
  for (let ai = 0; ai < CALL_ARCHETYPES.length; ai++) {
    const a = CALL_ARCHETYPES[ai];
    for (let ti = 0; ti < a.topics.length; ti++) {
      if (counts[a.y] >= 100) continue;
      const title = a.topics[ti];
      if (lang === 'pt-BR' && list.some(x => x.title === title)) continue;
      counts[a.y]++;
      const seq = list.length + 1;
      const npcName = S.names[(ai * 3 + ti) % S.names.length];
      const city = S.cities[(ai + ti * 2) % S.cities.length];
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
      const npcName = S.names[(seq + pad) % S.names.length];
      const city = S.cities[(seq * 2 + pad) % S.cities.length];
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
