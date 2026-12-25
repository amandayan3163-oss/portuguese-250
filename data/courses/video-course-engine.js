/**
 * Arara V15.1 — 全 3 年每周微课 × 全 11 门语言 × 全 40 细场景 实景互动视频课程引擎
 * 特点：
 *  1. 每周微课均自带 6 轮深度实景对话（共 13–14 条对话气泡）+ 难度自评 + 全对话点读复盘；
 *  2. 内置双语语音教练：开场先播外语原句，再用中文语音提示“这句话的意思 + 你该怎么回复”并慢速示范一遍；
 *  3. 用户说完/跟读后，Arara 用中文语音鼓励并指出更地道/礼貌的说法，随后按「慢速清晰 + 自然语速」再示范两遍，
 *     并支持一键「再听再读一遍」无限次巩固跟读；
 *  4. 覆盖全 11 门语言（pt-BR / en-US / pt-PT / es-ES / fr-FR / it-IT / de-DE / ja-JP / ko-KR / th-TH / ms-MY），
 *     自动衔接本周微课真实母语例句与 v2/v3 礼貌进阶表达，0 机翻。
 */

const BACKDROPS = {
  cafe:   { bgImg: './assets/video/cafe_stage_bg.jpg',   counterFgImg: './assets/video/cafe_counter_fg.png',   openStage: false },
  market: { bgImg: './assets/video/market_stage_bg.jpg', counterFgImg: './assets/video/market_counter_fg.png', openStage: false },
  hotel:  { bgImg: './assets/video/hotel_stage_bg.jpg',  counterFgImg: './assets/video/hotel_counter_fg.png',  openStage: false },
  office: { bgImg: './assets/video/office_stage_bg.jpg', counterFgImg: './assets/video/office_counter_fg.png', openStage: false },
  beach:  { bgImg: './assets/video/beach_stage_bg.jpg',  counterFgImg: './assets/video/beach_counter_fg.png',  openStage: false },
  street: { bgImg: './assets/video/street_stage_bg.jpg', counterFgImg: './assets/video/street_counter_fg.png', openStage: false }
};

export const VIDEO_SCENE_VISUALS = {
  greet:    { bd: 'street', nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '活力 Arara（街头好友）' },
  intro:    { bd: 'street', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '介绍官 Arara（社群主机）' },
  cafe:     { bd: 'cafe',   nativeSceneImg: './assets/video/scene_03_cafe.jpg',     partnerImg: './assets/video/scene_03_cafe.jpg',     partnerName: '卡洛斯（咖啡师 Arara）' },
  dining:   { bd: 'cafe',   nativeSceneImg: './assets/video/scene_04_dining.jpg',   partnerImg: './assets/video/scene_04_dining.jpg',   partnerName: '主厨 Arara（餐厅领班）' },
  delivery: { bd: 'street', nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '蒂亚戈（外卖骑手 Arara）' },
  market:   { bd: 'market', nativeSceneImg: './assets/video/scene_06_market.jpg',   partnerImg: './assets/video/scene_06_market.jpg',   partnerName: '采买 Arara（市集摊主）' },
  shop:     { bd: 'market', nativeSceneImg: './assets/video/scene_07_shop.jpg',     partnerImg: './assets/video/scene_07_shop.jpg',     partnerName: '逛街 Arara（门店顾问）' },
  time:     { bd: 'street', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '守时 Arara（行程助手）' },
  weather:  { bd: 'beach',  nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '气象 Arara（户外向导）' },
  dir:      { bd: 'street', nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '向导 Arara（热心路人）' },
  transit:  { bd: 'street', nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '领航 Arara（出行站务）' },
  airport:  { bd: 'hotel',  nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '机长 Arara（值机专员）' },
  hotel:    { bd: 'hotel',  nativeSceneImg: './assets/video/scene_07_shop.jpg',     partnerImg: './assets/video/scene_07_shop.jpg',     partnerName: '礼宾 Arara（酒店前台）' },
  home:     { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '定居 Arara（房东顾问）' },
  repair:   { bd: 'office', nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '管家 Arara（维修师傅）' },
  bank:     { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '金融 Arara（银行经理）' },
  health:   { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '医师 Arara（诊所顾问）' },
  appt:     { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '专员 Arara（预约窗口）' },
  family:   { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '暖家 Arara（家人朋友）' },
  phone:    { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '接线 Arara（通话伙伴）' },
  work:     { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '精英 Arara（项目主管）' },
  emo:      { bd: 'beach',  nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '暖心 Arara（贴心挚友）' },
  social:   { bd: 'beach',  nativeSceneImg: './assets/video/scene_03_cafe.jpg',     partnerImg: './assets/video/scene_03_cafe.jpg',     partnerName: '派对 Arara（聚会主办）' },
  hobby:    { bd: 'beach',  nativeSceneImg: './assets/video/scene_03_cafe.jpg',     partnerImg: './assets/video/scene_03_cafe.jpg',     partnerName: '乐迷 Arara（兴趣伙伴）' },
  gym:      { bd: 'beach',  nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '健身 Arara（活力教练）' },
  pet:      { bd: 'street', nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '萌宠 Arara（宠物顾问）' },
  beauty:   { bd: 'market', nativeSceneImg: './assets/video/scene_07_shop.jpg',     partnerImg: './assets/video/scene_07_shop.jpg',     partnerName: '造型 Arara（形象顾问）' },
  laundry:  { bd: 'market', nativeSceneImg: './assets/video/scene_07_shop.jpg',     partnerImg: './assets/video/scene_07_shop.jpg',     partnerName: '家政 Arara（干洗店主）' },
  moving:   { bd: 'street', nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '搬家 Arara（物流领队）' },
  car:      { bd: 'street', nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '拉斐尔（出行司机 Arara）' },
  beach:    { bd: 'beach',  nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '阳光 Arara（海滨向导）' },
  cook:     { bd: 'cafe',   nativeSceneImg: './assets/video/scene_04_dining.jpg',   partnerImg: './assets/video/scene_04_dining.jpg',   partnerName: '烘焙 Arara（美食主厨）' },
  tech:     { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '数码 Arara（技术顾问）' },
  school:   { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '学霸 Arara（教务导师）' },
  kids:     { bd: 'office', nativeSceneImg: './assets/video/scene_02_intro.jpg',    partnerImg: './assets/video/scene_02_intro.jpg',    partnerName: '育儿 Arara（学校老师）' },
  emerg:    { bd: 'office', nativeSceneImg: './assets/video/scene_05_delivery.jpg', partnerImg: './assets/video/scene_05_delivery.jpg', partnerName: '救援 Arara（应急专员）' },
  comp:     { bd: 'office', nativeSceneImg: './assets/video/scene_07_shop.jpg',     partnerImg: './assets/video/scene_07_shop.jpg',     partnerName: '维权 Arara（售后主管）' },
  party:    { bd: 'beach',  nativeSceneImg: './assets/video/scene_03_cafe.jpg',     partnerImg: './assets/video/scene_03_cafe.jpg',     partnerName: '庆典 Arara（派对策划）' },
  photo:    { bd: 'hotel',  nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '旅拍 Arara（摄影向导）' },
  culture:  { bd: 'beach',  nativeSceneImg: './assets/video/scene_01_greet.jpg',    partnerImg: './assets/video/scene_01_greet.jpg',    partnerName: '文化 Arara（节庆策展）' }
};

export function getVideoSceneVisual(sceneId) {
  const v = VIDEO_SCENE_VISUALS[sceneId] || VIDEO_SCENE_VISUALS.cafe;
  const b = BACKDROPS[v.bd] || BACKDROPS.cafe;
  const isNativeScene = Boolean(v.nativeSceneImg);
  return {
    ...v, ...b,
    bgImg: v.nativeSceneImg || b.bgImg,
    thumbImg: v.nativeSceneImg || v.partnerImg,
    isNativeScene,
    userImg: './assets/video/user_avatar_blue.png'
  };
}

// 11 门语言地道母语对话引导框架（用于与每周微课真实母语句库无缝衔接，0 机翻）
const LANG_CONV_FRAMES = {
  'pt-BR': {
    ttsLang: 'pt-BR',
    greetAsk: 'Olá! Tudo bem? Que bom falar com você hoje!',
    greetAskZh: '你好！一切都好吗？很高兴今天和你视频聊天！',
    greetReply: 'Olá! Tudo ótimo, e você?',
    greetReplyZh: '你好！我很好，你呢？',
    greetPolite: 'Olá! Tudo ótimo por aqui, obrigado por perguntar!',
    askNeed: 'Ótimo! Vamos praticar essa situação de hoje. Como você diria isso?',
    askNeedZh: '太好了！我们来练今天这个场景，这句话你该怎么说呢？',
    askDetail: 'Perfeito! E se você quiser dar mais um detalhe, como você fala?',
    askDetailZh: '很棒！如果想再补充一个细节，你会怎么表达？',
    askPolite: 'Muito bom! Agora tenta dizer de um jeito bem natural no dia a dia:',
    askPoliteZh: '非常好！现在试着用巴西人日常最自然的语气说这一句：',
    askConfirm: 'Excelente! Vamos confirmar mais uma frase essencial dessa semana:',
    askConfirmZh: '太赞了！我们再来巩固一句本周必会的核心表达：',
    askWrap: 'Você mandou super bem! Agora vamos encerrar com educação!',
    askWrapZh: '你表现超棒！最后礼貌地道谢并道别吧！',
    thankReply: 'Muito obrigado! Foi ótimo conversar com você.',
    thankReplyZh: '非常感谢！和你聊天很开心。',
    thankPolite: 'Muito obrigado pela ajuda! Até a próxima!',
    farewell: 'De nada! Até a próxima aula! 明天见！',
    farewellSpeak: 'De nada! Até a próxima aula!',
    farewellZh: '不客气！我们下节课见，继续加油！'
  },
  'en-US': {
    ttsLang: 'en-US',
    greetAsk: 'Hi there! Good to see you! Ready for today’s chat?',
    greetAskZh: '嗨！很高兴见到你！准备好开始今天的实景对话了吗？',
    greetReply: 'Hi! I’m doing great, how about you?',
    greetReplyZh: '嗨！我状态很好，你呢？',
    greetPolite: 'Hi there! I’m doing great, thanks for asking!',
    askNeed: 'Awesome! Let’s jump right in. How would you say this naturally?',
    askNeedZh: '太棒了！我们直接切入今天的场景，这句话怎么自然地说？',
    askDetail: 'Nice job! Now let’s add one more useful detail:',
    askDetailZh: '说得不错！接下来再补充一句很实用的细节表达：',
    askPolite: 'Love it! Try saying this next line like a local:',
    askPoliteZh: '太棒了！试试像当地人一样自然说出这一句：',
    askConfirm: 'You’re doing great! Let’s lock in one more key phrase for this week:',
    askConfirmZh: '你进步很快！再巩固一句本周核心高频句：',
    askWrap: 'Fantastic work today! Let’s wrap up politely:',
    askWrapZh: '今天表现超赞！最后礼貌地道谢收尾吧：',
    thankReply: 'Thank you so much! That was really helpful.',
    thankReplyZh: '非常感谢！这真的很有帮助。',
    thankPolite: 'Thank you so much for your help! See you soon!',
    farewell: 'You’re welcome! See you next time! 明天见！',
    farewellSpeak: 'You are welcome! See you next time!',
    farewellZh: '不客气！我们下次见！'
  },
  'pt-PT': {
    ttsLang: 'pt-PT',
    greetAsk: 'Olá! Bom dia! Como está hoje?',
    greetAskZh: '你好！早上好！你今天好吗？',
    greetReply: 'Olá! Estou ótimo, obrigado!',
    greetReplyZh: '你好！我很好，谢谢！',
    greetPolite: 'Olá! Estou muito bem, obrigado por perguntar!',
    askNeed: 'Excelente! Vamos treinar a situação desta semana. Como diria?',
    askNeedZh: '太好了！我们来演练本周场景，这句话用欧葡怎么说？',
    askDetail: 'Muito bem! Agora acrescente mais um detalhe importante:',
    askDetailZh: '非常好！现在再补充一个关键细节：',
    askPolite: 'Ótimo! Tente dizer a próxima frase de forma bem educada:',
    askPoliteZh: '很棒！试着用地道礼貌的语气说下一句：',
    askConfirm: 'Fantástico! Vamos consolidar mais uma frase essencial:',
    askConfirmZh: '太赞了！再来巩固一句核心句：',
    askWrap: 'Excelente trabalho! Vamos terminar com uma despedida educada:',
    askWrapZh: '表现超棒！最后礼貌致谢道别吧：',
    thankReply: 'Muito obrigado! Até breve!',
    thankReplyZh: '非常感谢！回头见！',
    thankPolite: 'Muito obrigado pela sua ajuda! Até à próxima!',
    farewell: 'De nada! Até à próxima! 明天见！',
    farewellSpeak: 'De nada! Até à próxima!',
    farewellZh: '不客气！下次见！'
  },
  'es-ES': {
    ttsLang: 'es-ES',
    greetAsk: '¡Hola! ¿Qué tal estás hoy?',
    greetAskZh: '你好！今天过得怎么样？',
    greetReply: '¡Hola! Muy bien, ¿y tú?',
    greetReplyZh: '你好！我很好，你呢？',
    greetPolite: '¡Hola! Todo muy bien, muchas gracias por preguntar.',
    askNeed: '¡Genial! Vamos a practicar esta situación. ¿Cómo lo dirías?',
    askNeedZh: '太好了！我们来练今天这个场景，这句话怎么说？',
    askDetail: '¡Muy bien! Ahora añade un detalle más:',
    askDetailZh: '说得很好！现在再补充一个细节：',
    askPolite: '¡Estupendo! Intenta decirlo de forma natural y amable:',
    askPoliteZh: '太赞了！试着用自然礼貌的方式说这一句：',
    askConfirm: '¡Perfecto! Repasemos una frase clave más de esta semana:',
    askConfirmZh: '完美！再巩固一句本周必会句：',
    askWrap: '¡Lo hiciste genial! Ahora despídete dando las gracias:',
    askWrapZh: '表现超棒！最后礼貌感谢并道别吧：',
    thankReply: '¡Muchas gracias! Hasta pronto.',
    thankReplyZh: '非常感谢！回头见。',
    thankPolite: '¡Muchísimas gracias por tu ayuda! ¡Hasta la próxima!',
    farewell: '¡De nada! ¡Hasta mañana! 明天见！',
    farewellSpeak: 'De nada! Hasta mañana!',
    farewellZh: '不客气！明天见！'
  },
  'fr-FR': {
    ttsLang: 'fr-FR',
    greetAsk: 'Bonjour ! Comment allez-vous aujourd’hui ?',
    greetAskZh: '你好！今天过得好吗？',
    greetReply: 'Bonjour ! Ça va très bien, merci !',
    greetReplyZh: '你好！我很好，谢谢！',
    greetPolite: 'Bonjour ! Je vais très bien, merci, et vous ?',
    askNeed: 'Super ! Pratiquons la situation d’aujourd’hui. Comment le dites-vous ?',
    askNeedZh: '太好了！我们来演练今天的场景，这句话用法语怎么说？',
    askDetail: 'Très bien ! Ajoutons un petit détail utile :',
    askDetailZh: '非常好！再补充一个实用细节：',
    askPolite: 'Parfait ! Essayez de dire la phrase suivante poliment :',
    askPoliteZh: '太棒了！试着用礼貌的语气说下一句：',
    askConfirm: 'Bravo ! Consolidons encore une phrase essentielle :',
    askConfirmZh: '干得漂亮！再巩固一句本周核心句：',
    askWrap: 'Excellent travail ! Remerciez et dites au revoir :',
    askWrapZh: '今天太棒了！最后道谢并说再见吧：',
    thankReply: 'Merci beaucoup ! À bientôt !',
    thankReplyZh: '非常感谢！回头见！',
    thankPolite: 'Merci beaucoup pour votre aide ! Bonne journée !',
    farewell: 'Je vous en prie ! À demain ! 明天见！',
    farewellSpeak: 'Je vous en prie ! À demain !',
    farewellZh: '不客气！明天见！'
  },
  'it-IT': {
    ttsLang: 'it-IT',
    greetAsk: 'Ciao! Come stai oggi?',
    greetAskZh: '你好！今天怎么样？',
    greetReply: 'Ciao! Tutto bene, grazie!',
    greetReplyZh: '你好！一切都好，谢谢！',
    greetPolite: 'Buongiorno! Tutto benissimo, grazie, e tu?',
    askNeed: 'Benissimo! Proviamo questa situazione di oggi. Come lo dici?',
    askNeedZh: '太好了！我们来练今天这个场景，这句话意语怎么说？',
    askDetail: 'Bravo! Ora aggiungi un altro dettaglio:',
    askDetailZh: '真棒！再补充一个细节吧：',
    askPolite: 'Ottimo! Prova a dirlo in modo naturale e gentile:',
    askPoliteZh: '太好了！试着用自然礼貌的方式说出来：',
    askConfirm: 'Perfetto! Ripassiamo un’altra frase fondamentale:',
    askConfirmZh: '完美！再巩固一句本周重点句：',
    askWrap: 'Sei stato bravissimo! Ora ringrazia e saluta:',
    askWrapZh: '你表现太棒了！最后道谢并告别吧：',
    thankReply: 'Grazie mille! A presto!',
    thankReplyZh: '非常感谢！回头见！',
    thankPolite: 'Grazie mille per l’aiuto! Buona giornata!',
    farewell: 'Prego! A domani! 明天见！',
    farewellSpeak: 'Prego! A domani!',
    farewellZh: '不客气！明天见！'
  },
  'de-DE': {
    ttsLang: 'de-DE',
    greetAsk: 'Hallo! Wie geht es dir heute?',
    greetAskZh: '你好！今天过得怎么样？',
    greetReply: 'Hallo! Mir geht es gut, danke!',
    greetReplyZh: '你好！我很好，谢谢！',
    greetPolite: 'Guten Tag! Mir geht es sehr gut, danke der Nachfrage!',
    askNeed: 'Super! Üben wir diese Situation. Wie sagst du das auf Deutsch?',
    askNeedZh: '太好了！我们来练今天的场景，这句话德语怎么说？',
    askDetail: 'Sehr gut! Und wie ergänzt du noch ein Detail?',
    askDetailZh: '非常好！再补充一个细节怎么说？',
    askPolite: 'Klasse! Sag den nächsten Satz ganz natürlich und höflich:',
    askPoliteZh: '太棒了！用自然礼貌的语气说下一句：',
    askConfirm: 'Wunderbar! Festigen wir noch einen wichtigen Satz:',
    askConfirmZh: '太赞了！再巩固一句本周核心句：',
    askWrap: 'Großartig gemacht! Bedanke dich zum Schluss:',
    askWrapZh: '表现超棒！最后礼貌感谢收尾吧：',
    thankReply: 'Vielen Dank! Bis bald!',
    thankReplyZh: '非常感谢！回头见！',
    thankPolite: 'Vielen herzlichen Dank für Ihre Hilfe! Bis zum nächsten Mal!',
    farewell: 'Gern geschehen! Bis morgen! 明天见！',
    farewellSpeak: 'Gern geschehen! Bis morgen!',
    farewellZh: '不客气！明天见！'
  },
  'ja-JP': {
    ttsLang: 'ja-JP',
    greetAsk: 'こんにちは！今日の調子はどうですか？',
    greetAskZh: '你好！今天状态怎么样？',
    greetReply: 'こんにちは！元気です、ありがとうございます。',
    greetReplyZh: '你好！我很好，谢谢。',
    greetPolite: 'こんにちは！おかげさまで元気です。よろしくお願いします。',
    askNeed: 'いいですね！今日の場面を練習しましょう。日本語でどう言いますか？',
    askNeedZh: '太好了！我们来练今天的场景，这句话用日语怎么说？',
    askDetail: '上手ですね！もう一つ詳しく伝えてみましょう：',
    askDetailZh: '说得很棒！再补充一个细节吧：',
    askPolite: 'ばっちりです！次も自然な言い方で言ってみましょう：',
    askPoliteZh: '完美！下一句也用自然的日语说出来吧：',
    askConfirm: '素晴らしい！今週の大切なフレーズをもう一つ定着させましょう：',
    askConfirmZh: '太赞了！再巩固一句本周重点表达：',
    askWrap: 'とてもよくできました！最後にお礼を言いましょう：',
    askWrapZh: '今天表现超棒！最后礼貌道谢吧：',
    thankReply: 'ありがとうございます！またお願いします。',
    thankReplyZh: '非常感谢！下次再见。',
    thankPolite: '本当にありがとうございました！また次回よろしくお願いします。',
    farewell: 'どういたしまして！また明日！明天见！',
    farewellSpeak: 'どういたしまして！また明日！',
    farewellZh: '不客气！明天见！'
  },
  'ko-KR': {
    ttsLang: 'ko-KR',
    greetAsk: '안녕하세요! 오늘 기분이 어떠세요?',
    greetAskZh: '你好！今天心情怎么样？',
    greetReply: '안녕하세요! 아주 좋아요, 감사합니다.',
    greetReplyZh: '你好！非常好，谢谢。',
    greetPolite: '안녕하세요! 덕분에 아주 잘 지내고 있어요.',
    askNeed: '좋아요! 오늘 상황을 연습해 볼까요? 한국어로 어떻게 말할까요?',
    askNeedZh: '太好了！我们来练今天的场景，这句话韩语怎么说？',
    askDetail: '잘하셨어요! 조금 더 자세히 말해 볼까요?',
    askDetailZh: '说得真棒！再补充一个细节吧：',
    askPolite: '완벽해요! 다음 문장도 자연스럽게 말해 보세요:',
    askPoliteZh: '完美！下一句也自然地说出来吧：',
    askConfirm: '대단해요! 이번 주 핵심 표현을 하나 더 복습해 볼게요:',
    askConfirmZh: '太厉害了！再巩固一句本周核心表达：',
    askWrap: '정말 잘하셨어요! 마지막으로 감사 인사를 해 보세요:',
    askWrapZh: '表现超棒！最后礼貌道谢收尾吧：',
    thankReply: '정말 감사합니다! 다음에 또 봐요.',
    thankReplyZh: '非常感谢！下次见。',
    thankPolite: '도와주셔서 정말 감사합니다! 좋은 하루 보내세요.',
    farewell: '천만에요! 내일 또 만나요! 明天见！',
    farewellSpeak: '천만에요! 내일 또 만나요!',
    farewellZh: '不客气！明天见！'
  },
  'th-TH': {
    ttsLang: 'th-TH',
    greetAsk: 'สวัสดีครับ! วันนี้สบายดีไหมครับ?',
    greetAskZh: '你好！今天过得好吗？',
    greetReply: 'สวัสดีครับ สบายดีครับ ขอบคุณครับ',
    greetReplyZh: '你好！我很好，谢谢。',
    greetPolite: 'สวัสดีครับ สบายดีมากครับ ขอบคุณที่ถามนะครับ',
    askNeed: 'ดีเลยครับ! มาฝึกสถานการณ์วันนี้กันนะครับ พูดว่าอย่างไรดีครับ?',
    askNeedZh: '太好了！我们来练今天的场景，这句话泰语怎么说？',
    askDetail: 'เก่งมากครับ! ลองเพิ่มรายละเอียดอีกนิดนะครับ:',
    askDetailZh: '真棒！试着再补充一个细节：',
    askPolite: 'เยี่ยมเลยครับ! ลองพูดประโยคถัดไปแบบสุภาพดูนะครับ:',
    askPoliteZh: '太棒了！试着用礼貌自然的语气说下一句：',
    askConfirm: 'สุดยอดครับ! มาทบทวนประโยคสำคัญของสัปดาห์นี้อีกข้อนะครับ:',
    askConfirmZh: '超赞！再来巩固一句本周必会句：',
    askWrap: 'เก่งมากเลยครับวันนี้! ปิดท้ายด้วยคำขอบคุณกันนะครับ:',
    askWrapZh: '今天表现超赞！最后礼貌道谢吧：',
    thankReply: 'ขอบคุณมากครับ แล้วพบกันใหม่นะครับ',
    thankReplyZh: '非常感谢！回头见。',
    thankPolite: 'ขอบคุณมากเลยนะครับที่ช่วย ไว้เจอกันใหม่ครับ',
    farewell: 'ยินดีครับ! เจอกันพรุ่งนี้นะครับ 明天见！',
    farewellSpeak: 'ยินดีครับ! เจอกันพรุ่งนี้นะครับ',
    farewellZh: '不客气！明天见！'
  },
  'ms-MY': {
    ttsLang: 'ms-MY',
    greetAsk: 'Hai! Apa khabar hari ini?',
    greetAskZh: '你好！今天过得怎么样？',
    greetReply: 'Hai! Khabar baik, terima kasih!',
    greetReplyZh: '你好！我很好，谢谢！',
    greetPolite: 'Selamat pagi! Saya sihat, terima kasih kerana bertanya.',
    askNeed: 'Bagus! Mari kita berlatih situasi hari ini. Bagaimana nak cakap?',
    askNeedZh: '太好了！我们来练今天的场景，这句话马来语怎么说？',
    askDetail: 'Pandai! Sekarang tambah satu lagi maklumat penting:',
    askDetailZh: '真棒！现在再补充一个关键细节：',
    askPolite: 'Hebat! Cuba sebut ayat seterusnya dengan sopan:',
    askPoliteZh: '太棒了！试着用礼貌自然的语气说下一句：',
    askConfirm: 'Cemerlang! Mari kukuhkan satu lagi ayat penting minggu ini:',
    askConfirmZh: '非常优秀！再巩固一句本周重点句：',
    askWrap: 'Syabas! Mari akhiri perbualan dengan ucapan terima kasih:',
    askWrapZh: '表现超棒！最后礼貌道谢收尾吧：',
    thankReply: 'Terima kasih banyak! Jumpa lagi.',
    thankReplyZh: '非常感谢！下次见。',
    thankPolite: 'Terima kasih banyak atas bantuan anda! Semoga hari anda indah.',
    farewell: 'Sama-sama! Jumpa esok! 明天见！',
    farewellSpeak: 'Sama-sama! Jumpa esok!',
    farewellZh: '不客气！明天见！'
  }
};

// 旗舰手工精编 6 轮深度脚本（巴葡咖啡馆早间点单 — 纯中文圆润自然口语引导，不混外文字母！）
const PTBR_CAFE_FLAGSHIP_TURNS = [
  {
    araraDisplay: 'Olá! Bom dia! O que você vai pedir?',
    araraSpeak: 'Olá! Bom dia! O que você vai pedir?',
    araraZh: '你好！早上好！请问你今天要点点什么？',
    zhPromptCoach: '他在热情地向你打招呼，问你今天想点什么呢，先礼貌回一句早上好，听我读一遍',
    modelReply: 'Olá, bom dia!',
    modelZh: '你好，早上好！',
    politeUpgrade: 'Olá, bom dia! Tudo bem?',
    politeZh: '加上「Tudo bem?（你好吗？）」在巴西咖啡馆会显得更热情自然！',
    zhEchoCoach: '嗯，说得真自然，在巴西咖啡馆顺口加上一句你好吗，听起来会更亲切哦，听我示范两遍',
    keywords: ['ola', 'olá', 'oi', 'bom', 'dia', 'tudo'],
    quickReplies: [
      { text: 'Olá, bom dia!', zh: '你好，早上好！' },
      { text: 'Olá, bom dia! Tudo bem?', zh: '你好，早上好！你好吗？' }
    ]
  },
  {
    araraDisplay: 'Tudo ótimo! Vai querer um café quentinho hoje?',
    araraSpeak: 'Tudo ótimo! Vai querer um café quentinho hoje?',
    araraZh: '我很好！今天想来一杯热腾腾的咖啡吗？',
    zhPromptCoach: '接下来试着用葡语点一杯拿铁咖啡吧，听我先慢一点示范一遍',
    modelReply: 'Eu quero um café com leite.',
    modelZh: '我想要一杯拿铁咖啡。',
    politeUpgrade: 'Eu gostaria de um café com leite, por favor.',
    politeZh: '用「Eu gostaria de...（我想要……）」加上「por favor（请问）」，比直接说 quero 更礼貌地道！',
    zhEchoCoach: '很棒呀，如果想表达得更礼貌更地道，当地人更喜欢用这一句，听我示范两遍，你可以跟着念一念',
    keywords: ['cafe', 'café', 'leite', 'quero', 'gostaria', 'pedir'],
    quickReplies: [
      { text: 'Eu quero um café com leite.', zh: '我想要一杯拿铁咖啡。' },
      { text: 'Eu gostaria de um café com leite, por favor.', zh: '请问我想要一杯拿铁咖啡。（更礼貌）' }
    ]
  },
  {
    araraDisplay: 'Claro! Você prefere sem açúcar ou com pouco gelo?',
    araraSpeak: 'Claro! Você prefere sem açúcar ou com pouco gelo?',
    araraZh: '当然可以！你喜欢无糖还是少冰？',
    zhPromptCoach: '咖啡师在问你喜欢什么口味呢，试着告诉他要热的，不加糖，听我读一遍',
    modelReply: 'Quente e sem açúcar, por favor.',
    modelZh: '请给我热的、不加糖。',
    politeUpgrade: 'Eu prefiro quente e sem açúcar, por favor.',
    politeZh: '加上「Eu prefiro（我偏好……）」整句话立刻变得非常流畅！',
    zhEchoCoach: '表达得非常清楚，听我用更连贯的语调再示范两遍，顺着节奏巩固一下吧',
    keywords: ['sem', 'acucar', 'açúcar', 'quente', 'gelo', 'prefiro', 'pouco'],
    quickReplies: [
      { text: 'Quente e sem açúcar, por favor.', zh: '请给我热的、不加糖。' },
      { text: 'Eu prefiro quente e sem açúcar, por favor.', zh: '我偏好热的无糖，谢谢。' }
    ]
  },
  {
    araraDisplay: 'Anotado! Vai querer um pão de queijo ou croissant para acompanhar?',
    araraSpeak: 'Anotado! Vai querer um pão de queijo ou croissant para acompanhar?',
    araraZh: '记下了！要配一份巴西奶酪面包还是牛角包吗？',
    zhPromptCoach: '他推荐配一份小点心呢，试着加点一份热乎乎的奶酪面包，听我先读一遍',
    modelReply: 'Quero um pão de queijo também.',
    modelZh: '我也要一份巴西奶酪面包。',
    politeUpgrade: 'Pode incluir um pão de queijo quentinho, por favor?',
    politeZh: '用「Pode incluir...（可以加上……吗？）」是圣保罗街头最地道的加单说法！',
    zhEchoCoach: '太地道啦，这是圣保罗街头超常用的加单语气，听我再示范两遍，感受一下连读节奏',
    keywords: ['pao', 'pão', 'queijo', 'croissant', 'tambem', 'também', 'incluir', 'quero'],
    quickReplies: [
      { text: 'Quero um pão de queijo também.', zh: '我也要一份巴西奶酪面包。' },
      { text: 'Pode incluir um pão de queijo quentinho, por favor?', zh: '可以顺便加一份热奶酪面包吗？' }
    ]
  },
  {
    araraDisplay: 'Perfeito! Vai ser para comer aqui ou para viagem?',
    araraSpeak: 'Perfeito! Vai ser para comer aqui ou para viagem?',
    araraZh: '完美！请问在这里堂食还是打包带走？',
    zhPromptCoach: '他在问堂食还是打包带走呢，试着说打包带走，再顺便问问多少钱，听我读一遍',
    modelReply: 'Para viagem, por favor. Quanto fica?',
    modelZh: '请帮我打包带走。一共多少钱？',
    politeUpgrade: 'Vai ser para viagem, por favor. Quanto fica tudo?',
    politeZh: '「para viagem（打包带走）」和「Quanto fica tudo?（总共多少钱？）」是每天必用黄金组合！',
    zhEchoCoach: '说得越来越顺口啦，打包带走和问总价每天都会用到，听我再标准示范两遍',
    keywords: ['viagem', 'aqui', 'quanto', 'fica', 'conta', 'tudo', 'comer'],
    quickReplies: [
      { text: 'Para viagem, por favor. Quanto fica?', zh: '请打包带走，一共多少钱？' },
      { text: 'Vai ser para viagem, por favor. Quanto fica tudo?', zh: '我要打包带走，请问总共多少钱？' }
    ]
  },
  {
    araraDisplay: 'Fica dezoito reais! Aqui está seu pedido quentinho!',
    araraSpeak: 'Fica dezoito reais! Aqui está seu pedido quentinho!',
    araraZh: '一共 18 雷亚尔！这是您热乎乎的餐点！',
    zhPromptCoach: '拿到热咖啡啦，最后真诚地道一声谢，祝他今天愉快，听我先读一遍',
    modelReply: 'Muito obrigado! Tenha um ótimo dia!',
    modelZh: '非常感谢！祝你今天愉快！',
    politeUpgrade: 'Muito obrigado! Bom trabalho e tenha um ótimo dia!',
    politeZh: '加上「Bom trabalho（工作顺利）」，当地人听到一定会超开心！',
    zhEchoCoach: '收尾太暖心啦，当地人听到一定会特别开心，听我最后再示范两遍，巩固一下吧',
    keywords: ['obrigado', 'obrigada', 'valeu', 'otimo', 'ótimo', 'dia', 'muito'],
    quickReplies: [
      { text: 'Muito obrigado! Tenha um ótimo dia!', zh: '非常感谢！祝你今天愉快！' },
      { text: 'Obrigado!', zh: '谢谢！' }
    ]
  },
  {
    araraDisplay: 'De nada! Até amanhã! 明天见！',
    araraSpeak: 'De nada! Até amanhã!',
    araraZh: '不客气！明天见！',
    zhPromptCoach: '太棒啦，你已经完整通关今天的六轮咖啡馆实景对话啦',
    isClosing: true
  }
];

function extractKeywords(sentence) {
  return String(sentence || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u3040-\u30ff\uac00-\ud7af\u0e00-\u0e7f\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2)
    .slice(0, 6);
}

/**
 * 为任意语种、任意月、任意周生成 6 轮完整双语视频通话课（严格衔接本周微课真实句库）
 */
export function buildWeeklyVideoLesson({ course, monthObj, wkIdx = 0, scene, daySentences = [], startDay = 1, endDay = 5 }) {
  const langId = course?.id || 'pt-BR';
  const scId = scene?.id || 'cafe';
  const scIcon = scene?.icon || '☕';
  const scLabel = scene?.label || '咖啡早点';
  const vis = getVideoSceneVisual(scId);
  const frame = LANG_CONV_FRAMES[langId] || LANG_CONV_FRAMES['en-US'];
  const lessonId = `vid_M${monthObj?.m || 1}_W${wkIdx + 1}_${scId}`;

  // 巴葡的「咖啡早点」场景直接使用 6 轮旗舰手工咖啡馆剧本
  if (langId === 'pt-BR' && scId === 'cafe') {
    return {
      id: lessonId,
      badge: `☕ 咖啡馆早间点单 · M${monthObj?.m || 1} 第${wkIdx + 1}周`,
      title: '咖啡馆早间点单（6 轮深度实景）',
      sceneLabel: scLabel,
      sceneIcon: scIcon,
      weekLabel: `第 ${monthObj?.m || 1} 月 · 第 ${wkIdx + 1} 周（Day ${startDay}–${endDay}）`,
      ttsLang: 'pt-BR',
      ...vis,
      turns: PTBR_CAFE_FLAGSHIP_TURNS
    };
  }

  // 取出本周微课的真实母语例句（至少 4 句用于 Turn 2–5），绝不机翻
  const pool = (daySentences || []).filter(s => s && s.pt_br && s.zh);
  const pick = (i) => pool[i % Math.max(1, pool.length)] || { pt_br: frame.greetReply, zh: frame.greetReplyZh };
  const s1 = pick(0);
  const s2 = pick(1);
  const s3 = pick(2);
  const s4 = pick(3);

  const mkUpgrade = (s) => {
    const up = (s.v2 && s.v2 !== s.pt_br) ? s.v2 : (s.v3 && s.v3 !== s.pt_br) ? s.v3 : s.pt_br;
    const upZh = (s.v2 && s.v2 !== s.pt_br && s.v2_zh) ? s.v2_zh : s.zh;
    return { up, upZh };
  };

  const u1 = mkUpgrade(s1);
  const u2 = mkUpgrade(s2);
  const u3 = mkUpgrade(s3);
  const u4 = mkUpgrade(s4);

  const turns = [
    // Turn 1: 热身问候
    {
      araraDisplay: frame.greetAsk,
      araraSpeak: frame.greetAsk,
      araraZh: frame.greetAskZh,
      zhPromptCoach: `欢迎来到${scLabel}实景视频课，对方先在向你打招呼呢，试着自然地回应一下，听我读一遍`,
      modelReply: frame.greetReply,
      modelZh: frame.greetReplyZh,
      politeUpgrade: frame.greetPolite,
      politeZh: `更热情礼貌的母语回应：「${frame.greetReplyZh}」`,
      zhEchoCoach: '开场非常自然呀，听我用更礼貌亲切的说法再示范两遍，顺着语调跟着念一念',
      keywords: extractKeywords(frame.greetReply + ' ' + frame.greetPolite),
      quickReplies: [
        { text: frame.greetReply, zh: frame.greetReplyZh },
        { text: frame.greetPolite, zh: `${frame.greetReplyZh}（更礼貌）` }
      ]
    },
    // Turn 2: 本周核心句 1
    {
      araraDisplay: frame.askNeed,
      araraSpeak: frame.askNeed,
      araraZh: frame.askNeedZh,
      zhPromptCoach: `接下来进入${scLabel}核心对话，如果想说${s1.zh}，听我先慢一点示范一遍`,
      modelReply: s1.pt_br,
      modelZh: s1.zh,
      politeUpgrade: u1.up,
      politeZh: u1.up !== s1.pt_br ? `地道进阶表达：「${u1.upZh}」` : `标准核心句：「${s1.zh}」`,
      zhEchoCoach: u1.up !== s1.pt_br
        ? '说得太棒啦，当地人日常也常这样升级表达，听我慢速和常速各示范一遍，跟着巩固一下吧'
        : '发音很稳呀，听我把这句核心表达再标准示范两遍，跟着多念一遍记住它哦',
      keywords: extractKeywords(s1.pt_br + ' ' + u1.up),
      quickReplies: u1.up !== s1.pt_br
        ? [{ text: s1.pt_br, zh: s1.zh }, { text: u1.up, zh: `${u1.upZh}（地道进阶）` }]
        : [{ text: s1.pt_br, zh: s1.zh }]
    },
    // Turn 3: 本周核心句 2
    {
      araraDisplay: frame.askDetail,
      araraSpeak: frame.askDetail,
      araraZh: frame.askDetailZh,
      zhPromptCoach: `继续推进对话哦，接下来想表达${s2.zh}，听我读一遍后试着说出来`,
      modelReply: s2.pt_br,
      modelZh: s2.zh,
      politeUpgrade: u2.up,
      politeZh: u2.up !== s2.pt_br ? `地道进阶表达：「${u2.upZh}」` : `标准核心句：「${s2.zh}」`,
      zhEchoCoach: '太赞啦，听我用清晰的节奏再读两遍标准说法，顺着复述一遍效果最好',
      keywords: extractKeywords(s2.pt_br + ' ' + u2.up),
      quickReplies: u2.up !== s2.pt_br
        ? [{ text: s2.pt_br, zh: s2.zh }, { text: u2.up, zh: `${u2.upZh}（地道进阶）` }]
        : [{ text: s2.pt_br, zh: s2.zh }]
    },
    // Turn 4: 本周核心句 3
    {
      araraDisplay: frame.askPolite,
      araraSpeak: frame.askPolite,
      araraZh: frame.askPoliteZh,
      zhPromptCoach: `来到第四轮啦，如果要表达${s3.zh}，听我先示范一遍，跟着一起说`,
      modelReply: s3.pt_br,
      modelZh: s3.zh,
      politeUpgrade: u3.up,
      politeZh: u3.up !== s3.pt_br ? `地道进阶表达：「${u3.upZh}」` : `标准核心句：「${s3.zh}」`,
      zhEchoCoach: '越来越流利啦，听我把最地道的语调再示范两遍，顺着节奏多巩固一遍哦',
      keywords: extractKeywords(s3.pt_br + ' ' + u3.up),
      quickReplies: u3.up !== s3.pt_br
        ? [{ text: s3.pt_br, zh: s3.zh }, { text: u3.up, zh: `${u3.upZh}（地道进阶）` }]
        : [{ text: s3.pt_br, zh: s3.zh }]
    },
    // Turn 5: 本周核心句 4（巩固强化）
    {
      araraDisplay: frame.askConfirm,
      araraSpeak: frame.askConfirm,
      araraZh: frame.askConfirmZh,
      zhPromptCoach: `马上就完成啦，再来一句高频表达，意思是${s4.zh}，听我读一遍后大胆开口吧`,
      modelReply: s4.pt_br,
      modelZh: s4.zh,
      politeUpgrade: u4.up,
      politeZh: u4.up !== s4.pt_br ? `地道进阶表达：「${u4.upZh}」` : `标准核心句：「${s4.zh}」`,
      zhEchoCoach: '表现满分呀，再来听我标准示范两遍，把这句话彻底记进肌肉记忆里',
      keywords: extractKeywords(s4.pt_br + ' ' + u4.up),
      quickReplies: u4.up !== s4.pt_br
        ? [{ text: s4.pt_br, zh: s4.zh }, { text: u4.up, zh: `${u4.upZh}（地道进阶）` }]
        : [{ text: s4.pt_br, zh: s4.zh }]
    },
    // Turn 6: 致谢道别
    {
      araraDisplay: frame.askWrap,
      araraSpeak: frame.askWrap,
      araraZh: frame.askWrapZh,
      zhPromptCoach: '最后一轮啦，用最真诚礼貌的母语道一声谢并告别吧，听我先示范一遍',
      modelReply: frame.thankReply,
      modelZh: frame.thankReplyZh,
      politeUpgrade: frame.thankPolite,
      politeZh: `完整礼貌收尾：「${frame.thankReplyZh}」`,
      zhEchoCoach: '精彩收尾呀，听我把这句暖心道谢再示范两遍，跟着念完就大功告成啦',
      keywords: extractKeywords(frame.thankReply + ' ' + frame.thankPolite),
      quickReplies: [
        { text: frame.thankReply, zh: frame.thankReplyZh },
        { text: frame.thankPolite, zh: `${frame.thankReplyZh}（更礼貌）` }
      ]
    },
    // Turn 7: Closing
    {
      araraDisplay: frame.farewell,
      araraSpeak: frame.farewellSpeak,
      araraZh: frame.farewellZh,
      zhPromptCoach: `恭喜通关${scLabel}六轮实景视频课，马上为你展示完整对话复盘`,
      isClosing: true
    }
  ];

  return {
    id: lessonId,
    badge: `${scIcon} ${scLabel} · M${monthObj?.m || 1} 第${wkIdx + 1}周（${course?.shortLabel || langId}）`,
    title: `${scLabel} · 实景视频对话`,
    sceneLabel: scLabel,
    sceneIcon: scIcon,
    weekLabel: `第 ${monthObj?.m || 1} 月 · 第 ${wkIdx + 1} 周（Day ${startDay}–${endDay}）`,
    ttsLang: course?.ttsLang || frame.ttsLang,
    ...vis,
    turns
  };
}
