/**
 * Arara V13.0 — 全 11 门语言语法街机同步引擎
 * 让所有 20 款语法街机 + 5 款经典小游戏在全部 11 门语言下原生运行、地道发音、绝不硬编码巴葡！
 */
import {
  MAZE_PUZZLES, PIC_QUIZ_ITEMS, PRICE_DRILLS, CATEGORY_BUBBLES,
  PARTICLE_BUBBLES, GENDER_BASKETS, TIMELINE_ITEMS, CONTRACTION_PUZZLES,
  BALANCE_SCALES, SPOT_ERROR_ITEMS, HEX_VERBS, VERB_MATRIX_3X3,
  FALSE_FRIENDS, CONJ_LAB_QUIZ, GRAMMAR_FLIP_CARDS, BOSS_QUESTIONS
} from './grammar-arcade-data.js';

const EXTRA_MAZE = {
  'en-US': [
    { tag: '不规则过去时 · Past', subj: 'Yesterday I', subjZh: '(昨天我)', start: 'Yesterday I', obj: 'a coffee', objZh: '(一杯咖啡)', goalHint: '昨天我买了一杯咖啡', fullPhrase: 'Yesterday I bought a coffee.', verb: 'buy (买)', ans: 'bought', opts: [{ v: 'bought', s: 'buy 的不规则过去时' }, { v: 'buyed', s: '× 不存在此拼写' }, { v: 'buys', s: '一般现在时三单' }], decoys: ['buyed', 'buys', 'buying'], tip: 'buy 的过去时是不规则的 bought：Yesterday I bought a coffee!' },
    { tag: '第三人称单数 · Present', subj: 'She always', subjZh: '(她总是)', start: 'She always', obj: 'oat milk', objZh: '(燕麦奶)', goalHint: '她总是喝燕麦奶', fullPhrase: 'She always drinks oat milk.', verb: 'drink (喝)', ans: 'drinks', opts: [{ v: 'drinks', s: '三单现在时加 -s' }, { v: 'drink', s: '原形缺 -s' }, { v: 'drank', s: '过去时与 always 不符' }], decoys: ['drink', 'drank', 'drinking'], tip: '主语 She 配一般现在时动词加 -s：She always drinks oat milk!' },
    { tag: '礼貌请求 · Could', subj: 'Could you', subjZh: '(你能…吗)', start: 'Could you', obj: 'the menu', objZh: '(菜单)', goalHint: '你能发一下菜单吗', fullPhrase: 'Could you send the menu, please?', verb: 'send (发送)', ans: 'send', opts: [{ v: 'send', s: '情态动词后接原形' }, { v: 'sends', s: '情态动词后不加 s' }, { v: 'to send', s: '不用加 to' }], decoys: ['sends', 'to send', 'sent'], tip: 'Could / Can 后面直接接动词原形：Could you send the menu?' },
    { tag: '固定短语 · Look for', subj: 'We are', subjZh: '(我们正在)', start: 'We are', obj: 'the hotel', objZh: '(那家酒店)', goalHint: '我们正在找那家酒店', fullPhrase: 'We are looking for the hotel.', verb: 'look for (寻找)', ans: 'looking for', opts: [{ v: 'looking for', s: 'be + looking for' }, { v: 'looking at', s: 'look at 是看着' }, { v: 'look for', s: 'are 后需用 -ing' }], decoys: ['looking at', 'look for', 'looked on'], tip: '正在寻找某处用 be looking for + 宾语：We are looking for the hotel!' }
  ],
  'pt-PT': [
    { tag: '正在进行 · 欧葡特色', subj: 'Eu', subjZh: '(我)', start: 'Eu (我)', obj: 'uma bica', objZh: '(浓缩咖啡)', goalHint: '我正在喝浓缩咖啡', fullPhrase: 'Eu estou a beber uma bica.', verb: 'beber (喝)', ans: 'estou a beber', opts: [{ v: 'estou a beber', s: '欧葡 estar a + 原形' }, { v: 'estou beber', s: '缺少介词 a' }, { v: 'estás a beber', s: '第二人称 Tu' }], decoys: ['estou beber', 'bebo a', 'estás a beber'], tip: '欧洲葡语表示“正在做”必用 estar a + 动词原形：Eu estou a beber uma bica!' },
    { tag: '否定前置 · Próclise', subj: 'Tu não', subjZh: '(你没有)', start: 'Tu não', obj: 'o preço', objZh: '(价格)', goalHint: '你没告诉我价格', fullPhrase: 'Tu não me disseste o preço.', verb: 'dizer (告诉)', ans: 'me disseste', opts: [{ v: 'me disseste', s: '否定句代词前置' }, { v: 'disseste-me', s: '否定句禁止后置' }, { v: 'disse-me', s: '人称与位置均错' }], decoys: ['disseste-me', 'diz-me', 'disse-me'], tip: '欧葡日常爱后置，但遇到 não 必须前置：Tu não me disseste o preço!' },
    { tag: '交通搭车 · 欧葡地道', subj: 'Nós', subjZh: '(我们)', start: 'Nós (我们)', obj: 'o autocarro', objZh: '(公交车)', goalHint: '我们搭公交车', fullPhrase: 'Nós apanhamos o autocarro.', verb: 'apanhar (搭车)', ans: 'apanhamos', opts: [{ v: 'apanhamos', s: 'Nós 现在时变位' }, { v: 'apanho', s: '第一人称 Eu' }, { v: 'apanham', s: '第三人称复数' }], decoys: ['apanho', 'apanham', 'apanhas'], tip: '里斯本说搭公交车叫 apanhar o autocarro：Nós apanhamos o autocarro!' },
    { tag: '礼貌点单 · Queria', subj: 'Eu', subjZh: '(我)', start: 'Eu (我)', obj: 'um pastel', objZh: '(一个蛋挞)', goalHint: '我想要一个蛋挞', fullPhrase: 'Eu queria um pastel, se faz favor.', verb: 'querer (想要)', ans: 'queria', opts: [{ v: 'queria', s: '礼貌委婉点单' }, { v: 'querias', s: '第二人称 Tu' }, { v: 'querem', s: '复数 Eles' }], decoys: ['querias', 'querem', 'quiseste'], tip: '在葡萄牙点心铺用 Eu queria... 既地道又礼貌！' }
  ],
  'es-ES': [
    { tag: '不规则动词 · ir (去)', subj: 'Nosotros', subjZh: '(我们)', start: 'Nosotros', obj: 'la playa', objZh: '(海滩)', goalHint: '我们去海滩', fullPhrase: 'Nosotros vamos a la playa.', verb: 'ir a (去)', ans: 'vamos a', opts: [{ v: 'vamos a', s: 'ir 现在时 Nosotros' }, { v: 'voy a', s: '第一人称单数 Yo' }, { v: 'van a', s: '第三人称复数 Ellos' }], decoys: ['voy a', 'van a', 'vas a'], tip: '西语 ir a + 目的地：Nosotros vamos a la playa！' },
    { tag: '简单过去时 · comprar', subj: 'Ayer yo', subjZh: '(昨天我)', start: 'Ayer yo', obj: 'un libro', objZh: '(一本书)', goalHint: '昨天我买了一本书', fullPhrase: 'Ayer yo compré un libro.', verb: 'comprar (买)', ans: 'compré', opts: [{ v: 'compré', s: '过去完成时 Yo' }, { v: 'compro', s: '现在时 Yo' }, { v: 'compró', s: '第三人称过去时' }], decoys: ['compro', 'compró', 'compramos'], tip: 'ayer（昨天）配第一人称单数，-ar 动词变 -é → Ayer yo compré un libro！' },
    { tag: '高频不规则 · tener', subj: 'Yo', subjZh: '(我)', start: 'Yo (我)', obj: 'una reserva', objZh: '(一个预订)', goalHint: '我有一个预订', fullPhrase: 'Yo tengo una reserva.', verb: 'tener (有)', ans: 'tengo', opts: [{ v: 'tengo', s: 'tener 第一人称 Yo' }, { v: 'tienes', s: '第二人称 Tú' }, { v: 'teno', s: '× 错误规则化拼写' }], decoys: ['tienes', 'tiene', 'teno'], tip: 'tener 第一人称单数不规则加 g：Yo tengo una reserva！' },
    { tag: '词干变音 · querer', subj: 'Ellos', subjZh: '(他们)', start: 'Ellos', obj: 'dos cafés', objZh: '(两杯咖啡)', goalHint: '他们想要两杯咖啡', fullPhrase: 'Ellos quieren dos cafés.', verb: 'querer (想要)', ans: 'quieren', opts: [{ v: 'quieren', s: 'e→ie 复数第三人称' }, { v: 'quiero', s: '第一人称 Yo' }, { v: 'queremos', s: '第一人称复数' }], decoys: ['quiero', 'quiere', 'queremos'], tip: 'querer 发生 e→ie 变音：Ellos quieren dos cafés！' }
  ],
  'fr-FR': [
    { tag: '礼貌点单 · vouloir', subj: 'Je', subjZh: '(我)', start: 'Je (我)', obj: 'un café', objZh: '(一杯咖啡)', goalHint: '我想要一杯咖啡', fullPhrase: 'Je voudrais un café, s’il vous plaît.', verb: 'vouloir (想要)', ans: 'voudrais', opts: [{ v: 'voudrais', s: '条件式最礼貌' }, { v: 'voulons', s: '复数 Nous' }, { v: 'veut', s: '第三人称 Il' }], decoys: ['voulons', 'veut', 'voulez'], tip: '法国餐厅点单黄金主谓宾句：Je voudrais un café！' },
    { tag: '交通动词 · prendre', subj: 'Nous', subjZh: '(我们)', start: 'Nous (我们)', obj: 'le métro', objZh: '(地铁)', goalHint: '我们坐地铁', fullPhrase: 'Nous prenons le métro.', verb: 'prendre (乘坐)', ans: 'prenons', opts: [{ v: 'prenons', s: 'prendre 现在时 Nous' }, { v: 'prends', s: '单数 Je / Tu' }, { v: 'prennent', s: '复数 Ils' }], decoys: ['prends', 'prennent', 'prenez'], tip: '法语乘地铁动词用 prendre：Nous prenons le métro！' },
    { tag: '复合过去时 · acheter', subj: 'Hier, j’', subjZh: '(昨天我)', start: 'Hier, j’', obj: 'un billet', objZh: '(一张车票)', goalHint: '昨天我买了一张车票', fullPhrase: 'Hier, j’ai acheté un billet.', verb: 'acheter (买)', ans: 'ai acheté', opts: [{ v: 'ai acheté', s: 'avoir + 过去分词' }, { v: 'as acheté', s: '第二人称 Tu' }, { v: 'a acheté', s: '第三人称 Il' }], decoys: ['as acheté', 'a acheté', 'achetais'], tip: '法语口语过去时用助动词 ai + 过去分词：Hier, j’ai acheté un billet！' },
    { tag: '日常喜好 · adorer', subj: 'Elle', subjZh: '(她)', start: 'Elle (她)', obj: 'la musique', objZh: '(音乐)', goalHint: '她热爱音乐', fullPhrase: 'Elle adore la musique.', verb: 'adorer (热爱)', ans: 'adore', opts: [{ v: 'adore', s: '第三人称单数 -e' }, { v: 'adores', s: '第二人称 Tu' }, { v: 'adorons', s: '复数 Nous' }], decoys: ['adores', 'adorons', 'adorent'], tip: '法语喜好动词后名词带定冠词：Elle adore la musique！' }
  ],
  'it-IT': [
    { tag: '礼貌点餐 · volere', subj: 'Io', subjZh: '(我)', start: 'Io (我)', obj: 'un caffè', objZh: '(一杯浓缩)', goalHint: '我想要一杯意式浓缩', fullPhrase: 'Io vorrei un caffè, per favore.', verb: 'volere (想要)', ans: 'vorrei', opts: [{ v: 'vorrei', s: '礼貌条件式 Io' }, { v: 'voglio', s: '语气较生硬' }, { v: 'vuole', s: '第三人称 Lui/Lei' }], decoys: ['voglio', 'vuole', 'vogliamo'], tip: '在意大利点单用 Io vorrei + 宾语 超有礼貌！' },
    { tag: '交通出行 · prendere', subj: 'Noi', subjZh: '(我们)', start: 'Noi (我们)', obj: 'il treno', objZh: '(火车)', goalHint: '我们坐火车', fullPhrase: 'Noi prendiamo il treno.', verb: 'prendere (乘坐)', ans: 'prendiamo', opts: [{ v: 'prendiamo', s: 'Noi 统一词尾 -iamo' }, { v: 'prendo', s: '第一人称 Io' }, { v: 'prendono', s: '复数 Loro' }], decoys: ['prendo', 'prendono', 'prendi'], tip: '意语“我们”现在时永远以 -iamo 结尾：Noi prendiamo il treno！' },
    { tag: '现在时变位 · parlare', subj: 'Loro', subjZh: '(他们)', start: 'Loro (他们)', obj: 'italiano', objZh: '(意大利语)', goalHint: '他们说意大利语', fullPhrase: 'Loro parlano italiano.', verb: 'parlare (说)', ans: 'parlano', opts: [{ v: 'parlano', s: 'Loro 变位 -ano' }, { v: 'parlo', s: '第一人称 Io' }, { v: 'parla', s: '单数第三人称' }], decoys: ['parlo', 'parla', 'parliamo'], tip: '-are 动词配 Loro 词尾变 -ano：Loro parlano italiano！' },
    { tag: '近过去时 · comprare', subj: 'Ieri io', subjZh: '(昨天我)', start: 'Ieri io', obj: 'la pizza', objZh: '(披萨)', goalHint: '昨天我买了披萨', fullPhrase: 'Ieri io ho comprato la pizza.', verb: 'comprare (买)', ans: 'ho comprato', opts: [{ v: 'ho comprato', s: 'avere + 过去分词' }, { v: 'ha comprato', s: '第三人称单数' }, { v: 'compro', s: '一般现在时' }], decoys: ['ha comprato', 'hai comprato', 'compro'], tip: '意语日常过去时用 ho + 过去分词：Ieri io ho comprato la pizza！' }
  ],
  'de-DE': [
    { tag: '礼貌点单 · möchten', subj: 'Ich', subjZh: '(我)', start: 'Ich (我)', obj: 'einen Kaffee', objZh: '(一杯咖啡)', goalHint: '我想要一杯咖啡', fullPhrase: 'Ich möchte einen Kaffee.', verb: 'möchten (想要)', ans: 'möchte', opts: [{ v: 'möchte', s: '第一人称 Ich möchte' }, { v: 'möchtest', s: '第二人称 Du' }, { v: 'möchten', s: '复数 Wir / Sie' }], decoys: ['möchtest', 'möchten', 'magst'], tip: '德语点单主谓宾黄金句：Ich möchte einen Kaffee（第四格宾语 einen）！' },
    { tag: '规则变位 · lernen', subj: 'Wir', subjZh: '(我们)', start: 'Wir (我们)', obj: 'Deutsch', objZh: '(德语)', goalHint: '我们学德语', fullPhrase: 'Wir lernen Deutsch.', verb: 'lernen (学习)', ans: 'lernen', opts: [{ v: 'lernen', s: 'Wir 变位与原形同形' }, { v: 'lerne', s: '第一人称 Ich' }, { v: 'lernt', s: '第三人称 Er/Sie' }], decoys: ['lerne', 'lernt', 'lernst'], tip: '主语 Wir 搭配动词词尾 -en：Wir lernen Deutsch！' },
    { tag: '元音换音 · nehmen', subj: 'Er', subjZh: '(他)', start: 'Er (他)', obj: 'den Bus', objZh: '(公交车)', goalHint: '他坐公交车', fullPhrase: 'Er nimmt den Bus.', verb: 'nehmen (乘坐)', ans: 'nimmt', opts: [{ v: 'nimmt', s: 'nehmen 三单换音 nimmt' }, { v: 'nehmt', s: '你们 Ihr' }, { v: 'nehme', s: '第一人称 Ich' }], decoys: ['nehmt', 'nehme', 'nehmen'], tip: '强变化动词 nehmen 在 Er 后变音为 nimmt，宾语第四格 den Bus！' },
    { tag: '日常饮品 · trinken', subj: 'Sie', subjZh: '(她)', start: 'Sie (她)', obj: 'Wasser', objZh: '(水)', goalHint: '她喝水', fullPhrase: 'Sie trinkt Wasser.', verb: 'trinken (喝)', ans: 'trinkt', opts: [{ v: 'trinkt', s: '单数“她”词尾 -t' }, { v: 'trinke', s: '第一人称 Ich' }, { v: 'trinkst', s: '第二人称 Du' }], decoys: ['trinke', 'trinkst', 'trankst'], tip: '单数第三人称 Sie（她）现在时词尾加 -t：Sie trinkt Wasser！' }
  ],
  'ja-JP': [
    { tag: '饮品动词搭配 · 飲む', subj: '私は', subjZh: '(我)', start: '私は (我)', obj: 'コーヒーを', objZh: '(咖啡·宾语)', goalHint: '我喝咖啡', fullPhrase: '私はコーヒーを飲みます。', verb: '飲む (喝 · 日语语序为主宾谓)', ans: '飲みます', opts: [{ v: '飲みます', s: '喝（搭配饮品宾语）' }, { v: '食べます', s: '吃（搭配固体食物）' }, { v: '読みます', s: '阅读（搭配书报）' }], decoys: ['食べます', '読みます', '乗ります'], tip: '饮品宾语「コーヒーを」搭配谓语「飲みます」→ 地道整句：私はコーヒーを飲みます！' },
    { tag: '礼貌过去时 · 買いました', subj: '昨日、私は', subjZh: '(昨天我)', start: '昨日、私は', obj: 'パンを', objZh: '(面包·宾语)', goalHint: '昨天我买了面包', fullPhrase: '昨日、私はパンを買いました。', verb: '買う (买 · 过去敬体)', ans: '買いました', opts: [{ v: '買いました', s: '过去肯定敬体' }, { v: '買います', s: '现在/将来时' }, { v: '買いません', s: '现在否定' }], decoys: ['買います', '買いません', '買って'], tip: '时间词「昨日」配过去时谓语「買いました」→ 昨日、私はパンを買いました！' },
    { tag: '交通乘坐搭配 · 乗る', subj: '私たちは', subjZh: '(我们)', start: '私たちは', obj: '電車に', objZh: '(电车·对象)', goalHint: '我们坐电车', fullPhrase: '私たちは電車に乗ります。', verb: '乗る (乘坐)', ans: '乗ります', opts: [{ v: '乗ります', s: '乘坐交通工具' }, { v: '飲みます', s: '喝饮品' }, { v: '書きます', s: '写字' }], decoys: ['飲みます', '書きます', '寝ます'], tip: '乘坐交通工具用「電車に乗ります」→ 私たちは電車に乗ります！' },
    { tag: '愿望表达 · 見たい', subj: '週末、私は', subjZh: '(周末我)', start: '週末、私は', obj: '映画を', objZh: '(电影·宾语)', goalHint: '周末我想看电影', fullPhrase: '週末、私は映画を見たいです。', verb: '見る (想看 -たい)', ans: '見たいです', opts: [{ v: '見たいです', s: 'ます形去ます + たいです' }, { v: '見ませんでした', s: '过去否定' }, { v: '見ますか', s: '疑问句' }], decoys: ['見ませんでした', '見ますか', '見て'], tip: '表达“想做某事”用 -たいです → 週末、私は映画を見たいです！' }
  ],
  'ko-KR': [
    { tag: '饮品动词搭配 · 마시다', subj: '저는', subjZh: '(我)', start: '저는 (我)', obj: '커피를', objZh: '(咖啡·宾语)', goalHint: '我喝咖啡', fullPhrase: '저는 커피를 마셔요.', verb: '마시다 (喝 · 韩语语序为主宾谓)', ans: '마셔요', opts: [{ v: '마셔요', s: '喝（搭配咖啡宾语）' }, { v: '먹어요', s: '吃（搭配饭菜）' }, { v: '읽어요', s: '读（搭配书本）' }], decoys: ['먹어요', '읽어요', '타요'], tip: '宾语「커피를」搭配谓语「마셔요」→ 地道整句：저는 커피를 마셔요！' },
    { tag: '过去时敬语 · 샀어요', subj: '어제 저는', subjZh: '(昨天我)', start: '어제 저는', obj: '책을', objZh: '(书·宾语)', goalHint: '昨天我买了书', fullPhrase: '어제 저는 책을 샀어요.', verb: '사다 (买 · 过去时)', ans: '샀어요', opts: [{ v: '샀어요', s: '사다 过去敬语' }, { v: '사요', s: '现在时' }, { v: '살 거예요', s: '将来时' }], decoys: ['사요', '살 거예요', '사세요'], tip: '어제（昨天）对应过去时谓语 샀어요 → 어제 저는 책을 샀어요！' },
    { tag: '交通乘坐 · 타다', subj: '우리는', subjZh: '(我们)', start: '우리는 (我们)', obj: '지하철을', objZh: '(地铁·宾语)', goalHint: '我们坐地铁', fullPhrase: '우리는 지하철을 타요.', verb: '타다 (乘坐)', ans: '타요', opts: [{ v: '타요', s: '乘坐交通工具' }, { v: '마셔요', s: '喝饮品' }, { v: '입어요', s: '穿衣服' }], decoys: ['마셔요', '입어요', '자요'], tip: '韩语坐地铁/公交动词用 타요 → 우리는 지하철을 타요！' },
    { tag: '语言学习 · 배우다', subj: '친구는', subjZh: '(朋友)', start: '친구는 (朋友)', obj: '한국어를', objZh: '(韩语·宾语)', goalHint: '朋友学韩语', fullPhrase: '친구는 한국어를 배워요.', verb: '배우다 (学习)', ans: '배워요', opts: [{ v: '배워요', s: '学习某门技能/语言' }, { v: '자요', s: '睡觉' }, { v: '울어요', s: '哭泣' }], decoys: ['자요', '울어요', '앉아요'], tip: '배우다 变 해요体为 배워요 → 친구는 한국어를 배워요！' }
  ],
  'th-TH': [
    { tag: '日常饮品 · ดื่ม (喝)', subj: 'ผม', subjZh: '(我)', start: 'ผม (我)', obj: 'กาแฟเย็น', objZh: '(冰咖啡)', goalHint: '我喝冰咖啡', fullPhrase: 'ผมดื่มกาแฟเย็นครับ', verb: 'ดื่ม (喝)', ans: 'ดื่ม', opts: [{ v: 'ดื่ม', s: '喝（搭配饮品）' }, { v: 'เดิน', s: '走路' }, { v: 'นอน', s: '睡觉' }], decoys: ['เดิน', 'นอน', 'อ่าน'], tip: '泰语和中文一样是纯正「主→谓→宾」：ผม (我) + ดื่ม (喝) + กาแฟเย็น (冰咖啡)！' },
    { tag: '美食搭配 · กิน (吃)', subj: 'พวกเรา', subjZh: '(我们)', start: 'พวกเรา (我们)', obj: 'ผัดไทย', objZh: '(泰式炒河粉)', goalHint: '我们吃泰式炒河粉', fullPhrase: 'พวกเรากินผัดไทยครับ', verb: 'กิน (吃)', ans: 'กิน', opts: [{ v: 'กิน', s: '吃（日常最自然）' }, { v: 'ขับ', s: '开车' }, { v: 'เขียน', s: '写字' }], decoys: ['ขับ', 'ฟัง', 'เขียน'], tip: '主语 พวกเรา + 谓语 กิน + 宾语 ผัดไทย，顺滑连成地道泰语句！' },
    { tag: '集市采购 · ซื้อ (买)', subj: 'ฉัน', subjZh: '(我)', start: 'ฉัน (我)', obj: 'ผลไม้', objZh: '(水果)', goalHint: '我买水果', fullPhrase: 'ฉันซื้อผลไม้ค่ะ', verb: 'ซื้อ (买)', ans: 'ซื้อ', opts: [{ v: 'ซื้อ', s: '购买商品' }, { v: 'วิ่ง', s: '跑步' }, { v: 'นอน', s: '睡觉' }], decoys: ['ไป', 'นอน', 'วิ่ง'], tip: 'ฉัน (我) + ซื้อ (买) + ผลไม้ (水果)，零变位直接拼成主谓宾！' },
    { tag: '城市出行 · ขึ้น (乘坐)', subj: 'เขา', subjZh: '(他)', start: 'เขา (他)', obj: 'รถไฟฟ้า', objZh: '(轻轨 BTS)', goalHint: '他坐轻轨', fullPhrase: 'เขาขึ้นรถไฟฟ้าครับ', verb: 'ขึ้น (搭乘)', ans: 'ขึ้น', opts: [{ v: 'ขึ้น', s: '上车/搭乘轻轨' }, { v: 'ดื่ม', s: '喝' }, { v: 'อ่าน', s: '阅读' }], decoys: ['ดื่ม', 'กิน', 'อ่าน'], tip: '曼谷搭轻轨动词用 ขึ้น：เขาขึ้นรถไฟฟ้าครับ！' }
  ],
  'ms-MY': [
    { tag: '礼貌点单 · mahu (想要)', subj: 'Saya', subjZh: '(我)', start: 'Saya (我)', obj: 'satu kopi', objZh: '(一杯咖啡)', goalHint: '我想要一杯咖啡', fullPhrase: 'Saya mahu satu kopi.', verb: 'mahu (想要)', ans: 'mahu', opts: [{ v: 'mahu', s: '想要（点单高频）' }, { v: 'tidur', s: '睡觉' }, { v: 'duduk', s: '坐下' }], decoys: ['tidur', 'jalan', 'duduk'], tip: '马来语也是标准「主→谓→宾」：Saya (我) + mahu (想要) + satu kopi (一杯咖啡)！' },
    { tag: '国民美食 · makan (吃)', subj: 'Kami', subjZh: '(我们)', start: 'Kami (我们)', obj: 'nasi lemak', objZh: '(椰浆饭)', goalHint: '我们吃椰浆饭', fullPhrase: 'Kami makan nasi lemak.', verb: 'makan (吃)', ans: 'makan', opts: [{ v: 'makan', s: '吃（搭配食物）' }, { v: 'minum', s: '喝（搭配饮品）' }, { v: 'baca', s: '阅读' }], decoys: ['minum', 'baca', 'tidur'], tip: 'Kami (我们) + makan (吃) + nasi lemak (椰浆饭)，零词尾变化超好记！' },
    { tag: '交通出行 · naik (乘坐)', subj: 'Mereka', subjZh: '(他们)', start: 'Mereka (他们)', obj: 'kereta api', objZh: '(火车)', goalHint: '他们坐火车', fullPhrase: 'Mereka naik kereta api.', verb: 'naik (搭乘)', ans: 'naik', opts: [{ v: 'naik', s: '乘坐交通工具' }, { v: 'masak', s: '做饭' }, { v: 'tulis', s: '写字' }], decoys: ['makan', 'tulis', 'masak'], tip: '马来语乘坐车船飞机一律用 naik：Mereka naik kereta api！' },
    { tag: '日常阅读 · baca (读)', subj: 'Dia', subjZh: '(他/她)', start: 'Dia (他/她)', obj: 'buku itu', objZh: '(那本书)', goalHint: '他/她读那本书', fullPhrase: 'Dia baca buku itu.', verb: 'baca (阅读)', ans: 'baca', opts: [{ v: 'baca', s: '阅读书报' }, { v: 'minum', s: '喝水' }, { v: 'lari', s: '跑步' }], decoys: ['minum', 'tidur', 'lari'], tip: '指示词 itu 放名词后作宾语：Dia baca buku itu！' }
  ]
};

const EXTRA_PIC_QUIZ = {
  'en-US': [
    { targetZh: '面包', ans: 'bread', mnemonic: '发音接近 /bred/，早餐常配咖啡！', opts: [{ w: 'bread', icon: '🍞' }, { w: 'coffee', icon: '☕' }, { w: 'water', icon: '💧' }, { w: 'milk', icon: '🥛' }] },
    { targetZh: '汽车', ans: 'car', mnemonic: '简短干脆 /kɑːr/，打车 rent a car！', opts: [{ w: 'car', icon: '🚗' }, { w: 'bus', icon: '🚌' }, { w: 'key', icon: '🔑' }, { w: 'book', icon: '📘' }] }
  ],
  'es-ES': [
    { targetZh: '面包', ans: 'el pan', mnemonic: '西语面包是阳性 el pan！', opts: [{ w: 'el pan', icon: '🍞' }, { w: 'el café', icon: '☕' }, { w: 'el agua', icon: '💧' }, { w: 'la leche', icon: '🥛' }] },
    { targetZh: '汽车', ans: 'el coche', mnemonic: '西班牙常用 el coche 表示小汽车！', opts: [{ w: 'el coche', icon: '🚗' }, { w: 'el libro', icon: '📘' }, { w: 'la mesa', icon: '🪑' }, { w: 'la casa', icon: '🏠' }] }
  ],
  'fr-FR': [
    { targetZh: '面包', ans: 'le pain', mnemonic: '鼻元音 /pɛ̃/，法国长棍面包！', opts: [{ w: 'le pain', icon: '🍞' }, { w: 'le café', icon: '☕' }, { w: 'l’eau', icon: '💧' }, { w: 'le lait', icon: '🥛' }] },
    { targetZh: '房子', ans: 'la maison', mnemonic: '法语阴性 la maison（家/房子）！', opts: [{ w: 'la maison', icon: '🏠' }, { w: 'le livre', icon: '📘' }, { w: 'la clé', icon: '🔑' }, { w: 'le bus', icon: '🚌' }] }
  ],
  'it-IT': [
    { targetZh: '面包', ans: 'il pane', mnemonic: '意语每个元音都发得清脆饱满：PA-ne！', opts: [{ w: 'il pane', icon: '🍞' }, { w: 'il caffè', icon: '☕' }, { w: 'l’acqua', icon: '💧' }, { w: 'il latte', icon: '🥛' }] }
  ],
  'de-DE': [
    { targetZh: '面包', ans: 'das Brot', mnemonic: '德语名词首字母永远大写：das Brot！', opts: [{ w: 'das Brot', icon: '🍞' }, { w: 'der Kaffee', icon: '☕' }, { w: 'das Wasser', icon: '💧' }, { w: 'die Milch', icon: '🥛' }] }
  ],
  'ja-JP': [
    { targetZh: '面包', ans: 'パン', mnemonic: '源自葡语 pão！日语片假名读 pan！', opts: [{ w: 'パン', icon: '🍞' }, { w: 'コーヒー', icon: '☕' }, { w: '水', icon: '💧' }, { w: '牛乳', icon: '🥛' }] },
    { targetZh: '书本', ans: '本', mnemonic: '读作 ほん (hon)，书店是本屋！', opts: [{ w: '本', icon: '📘' }, { w: '車', icon: '🚗' }, { w: '家', icon: '🏠' }, { w: 'お茶', icon: '🍵' }] }
  ],
  'ko-KR': [
    { targetZh: '面包', ans: '빵', mnemonic: '也源自葡语 pão！韩语读 ppang！', opts: [{ w: '빵', icon: '🍞' }, { w: '커피', icon: '☕' }, { w: '물', icon: '💧' }, { w: '우유', icon: '🥛' }] }
  ],
  'th-TH': [
    { targetZh: '咖啡', ans: 'กาแฟ', mnemonic: '读作 kaa-fae，冰咖啡是 กาแฟเย็น！', opts: [{ w: 'กาแฟ', icon: '☕' }, { w: 'น้ำ', icon: '💧' }, { w: 'นม', icon: '🥛' }, { w: 'ขนมปัง', icon: '🍞' }] }
  ],
  'ms-MY': [
    { targetZh: '面包', ans: 'roti', mnemonic: '马来西亚国民早餐 roti canai！', opts: [{ w: 'roti', icon: '🍞' }, { w: 'kopi', icon: '☕' }, { w: 'air', icon: '💧' }, { w: 'susu', icon: '🥛' }] }
  ]
};

const EXTRA_PRICE = {
  'pt-PT': [{ spoken: 'São quinze euros, por favor.', zh: '一共 15 欧元。', tip: '葡萄牙使用欧元 (euros)，quinze = 15。', ans: '15 €', opts: [{ v: '15 €', s: 'Quinze euros' }, { v: '50 €', s: 'Cinquenta euros' }, { v: '5 €', s: 'Cinco euros' }, { v: '25 €', s: 'Vinte e cinco' }] }],
  'fr-FR': [{ spoken: 'Ça fait vingt euros.', zh: '一共 20 欧元。', tip: 'vingt = 20，t 在词尾不发音！', ans: '20 €', opts: [{ v: '20 €', s: 'Vingt euros' }, { v: '12 €', s: 'Douze euros' }, { v: '30 €', s: 'Trente euros' }, { v: '50 €', s: 'Cinquante euros' }] }],
  'it-IT': [{ spoken: 'Sono venti euro.', zh: '一共 20 欧元。', tip: 'venti = 20，euro 单复数同形！', ans: '20 €', opts: [{ v: '20 €', s: 'Venti euro' }, { v: '12 €', s: 'Dodici euro' }, { v: '50 €', s: 'Cinquanta euro' }, { v: '15 €', s: 'Quindici euro' }] }],
  'de-DE': [{ spoken: 'Das macht zwanzig Euro.', zh: '一共 20 欧元。', tip: 'zwanzig = 20，结账常听 Das macht...！', ans: '20 €', opts: [{ v: '20 €', s: 'Zwanzig Euro' }, { v: '12 €', s: 'Zwölf Euro' }, { v: '30 €', s: 'Dreißig Euro' }, { v: '50 €', s: 'Fünfzig Euro' }] }],
  'ko-KR': [{ spoken: '오천 원입니다.', zh: '5,000 韩元。', tip: '오 = 5，천 = 千，오천 원 = 5,000 韩元。', ans: '₩5,000', opts: [{ v: '₩5,000', s: '오천 원' }, { v: '₩500', s: '오백 원' }, { v: '₩1,000', s: '천 원' }, { v: '₩15,000', s: '만 오천 원' }] }],
  'ms-MY': [{ spoken: 'Semuanya dua puluh ringgit.', zh: '一共 20 令吉。', tip: 'dua puluh = 20，ringgit = 马来西亚令吉 (RM)。', ans: 'RM 20', opts: [{ v: 'RM 20', s: 'Dua puluh ringgit' }, { v: 'RM 12', s: 'Dua belas ringgit' }, { v: 'RM 50', s: 'Lima puluh ringgit' }, { v: 'RM 25', s: 'Dua puluh lima' }] }]
};

const EXTRA_BASKETS = {
  'en-US': {
    tip: '元音发音开头用 an（如 an apple / an hour），辅音发音开头用 a！',
    bins: [{ id: 'm', label: '辅音开头 (a)', badge: 'a', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '元音开头 (an)', badge: 'an', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'coffee', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'apple', zh: '苹果', icon: '🍎', bin: 'f' },
      { w: 'car', zh: '汽车', icon: '🚗', bin: 'm' }, { w: 'umbrella', zh: '雨伞', icon: '☂️', bin: 'f' },
      { w: 'book', zh: '书', icon: '📘', bin: 'm' }, { w: 'orange', zh: '橙子', icon: '🍊', bin: 'f' }
    ]
  },
  'ja-JP': {
    tip: '区分日语饮品词与出行/日常名词，边投放边听发音！',
    bins: [{ id: 'm', label: '饮品美食', badge: '食', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '出行日用', badge: '行', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'コーヒー', zh: '咖啡', icon: '☕', bin: 'm' }, { w: '駅', zh: '车站', icon: '🚌', bin: 'f' },
      { w: 'パン', zh: '面包', icon: '🍞', bin: 'm' }, { w: '本', zh: '书', icon: '📘', bin: 'f' },
      { w: '水', zh: '水', icon: '💧', bin: 'm' }, { w: '車', zh: '汽车', icon: '🚗', bin: 'f' }
    ]
  },
  'ko-KR': {
    tip: '区分韩语结尾“有收音(받침→을/은)”与“无收音(→를/는)”！',
    bins: [{ id: 'm', label: '无收音 (를/는)', badge: '를', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '有收音 (을/은)', badge: '을', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: '커피', zh: '咖啡', icon: '☕', bin: 'm' }, { w: '물', zh: '水', icon: '💧', bin: 'f' },
      { w: '우유', zh: '牛奶', icon: '🥛', bin: 'm' }, { w: '빵', zh: '面包', icon: '🍞', bin: 'f' },
      { w: '차', zh: '茶/车', icon: '🍵', bin: 'm' }, { w: '책', zh: '书', icon: '📘', bin: 'f' }
    ]
  },
  'th-TH': {
    tip: '快速将泰语高频词归入「饮品」与「日常出行」两个篮子！',
    bins: [{ id: 'm', label: '饮品美食', badge: '食', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '生活出行', badge: '行', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'กาแฟ', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'บ้าน', zh: '房子', icon: '🏠', bin: 'f' },
      { w: 'น้ำ', zh: '水', icon: '💧', bin: 'm' }, { w: 'รถ', zh: '汽车', icon: '🚗', bin: 'f' },
      { w: 'นม', zh: '牛奶', icon: '🥛', bin: 'm' }, { w: 'ขนมปัง', zh: '面包', icon: '🍞', bin: 'm' }
    ]
  },
  'ms-MY': {
    tip: '将马来语高频生活词分入「饮食」与「日常物品」篮子！',
    bins: [{ id: 'm', label: '饮食饮品', badge: '食', color: '#1CB0F6', bg: '#E8F6FE' }, { id: 'f', label: '出行物品', badge: '物', color: '#EC4899', bg: '#FDF0F6' }],
    items: [
      { w: 'kopi', zh: '咖啡', icon: '☕', bin: 'm' }, { w: 'kereta', zh: '汽车', icon: '🚗', bin: 'f' },
      { w: 'air', zh: '水', icon: '💧', bin: 'm' }, { w: 'buku', zh: '书', icon: '📘', bin: 'f' },
      { w: 'roti', zh: '面包', icon: '🍞', bin: 'm' }, { w: 'rumah', zh: '房子', icon: '🏠', bin: 'f' }
    ]
  }
};

const EXTRA_HEX = {
  'en-US': [{ title: '不规则动词 be / go 蜂巢配对', tip: '配对主语与正确动词形式：I am, He is, They are, Past went！', pairs: [['I', 'am'], ['He / She', 'is'], ['We / They', 'are'], ['Yesterday go', 'went'], ['Yesterday eat', 'ate']] }],
  'es-ES': [{ title: '不规则动词 ir（去）西语蜂巢', tip: 'Yo voy, Tú vas, Él va, Nosotros vamos, Ellos van！', pairs: [['Yo', 'voy'], ['Tú', 'vas'], ['Él / Ella', 'va'], ['Nosotros', 'vamos'], ['Ellos', 'van']] }],
  'fr-FR': [{ title: '不规则动词 aller（去）法语蜂巢', tip: 'Je vais, Tu vas, Il va, Nous allons, Ils vont！', pairs: [['Je', 'vais'], ['Tu', 'vas'], ['Il / Elle', 'va'], ['Nous', 'allons'], ['Ils / Elles', 'vont']] }],
  'it-IT': [{ title: '不规则动词 andare（去）意语蜂巢', tip: 'Io vado, Tu vai, Lui va, Noi andiamo, Loro vanno！', pairs: [['Io', 'vado'], ['Tu', 'vai'], ['Lui / Lei', 'va'], ['Noi', 'andiamo'], ['Loro', 'vanno']] }],
  'de-DE': [{ title: '核心动词 sein（是）德语蜂巢', tip: 'Ich bin, Du bist, Er ist, Wir sind, Sie sind！', pairs: [['Ich', 'bin'], ['Du', 'bist'], ['Er / Sie', 'ist'], ['Wir', 'sind'], ['Ihr', 'seid']] }],
  'ja-JP': [{ title: '日语动词 辞书形 ↔ ます形 蜂巢', tip: '配对基本形与礼貌ます形！', pairs: [['行く', '行きます'], ['食べる', '食べます'], ['飲む', '飲みます'], ['見る', '見ます'], ['買う', '買います']] }],
  'ko-KR': [{ title: '韩语动词 原形 ↔ 해요体 蜂巢', tip: '配对动词原形与日常敬语 해요 体！', pairs: [['가다', '가요'], ['먹다', '먹어요'], ['마시다', '마셔요'], ['보다', '봐요'], ['사다', '사요']] }],
  'th-TH': [{ title: '泰语高频动词 ↔ 中文义 蜂巢', tip: '点击泰语词汇配对词义，边点边听地道发音！', pairs: [['ไป', '去'], ['กิน', '吃'], ['ดื่ม', '喝'], ['ซื้อ', '买'], ['ขอบคุณ', '谢谢']] }],
  'ms-MY': [{ title: '马来语高频动词 ↔ 中文义 蜂巢', tip: '马来语无变位，记住动词词根即可秒造句！', pairs: [['pergi', '去'], ['makan', '吃'], ['minum', '喝'], ['beli', '买'], ['terima kasih', '谢谢']] }]
};

const EXTRA_PARTICLES = {
  'en-US': { title: '点击正确的英语介词泡泡', sent: 'I am looking [ ? ] my keys.', zh: '我正在寻找我的钥匙。', ans: 'for', tip: 'look for = 寻找！', bubbles: [{ w: 'for', zh: '寻找', c: '#1CB0F6' }, { w: 'at', zh: '看', c: '#FF9600' }, { w: 'in', zh: '在…里', c: '#58CC02' }, { w: 'on', zh: '在…上', c: '#14B8A6' }, { w: 'by', zh: '通过', c: '#64748B' }] },
  'es-ES': { title: '点击正确的西语间接宾语泡泡', sent: 'Yo [ ? ] doy un libro.', zh: '我（给 他/她）一本书。', ans: 'le', tip: '西语第三人称间接宾语用 le！', bubbles: [{ w: 'le', zh: '给他/她', c: '#1CB0F6' }, { w: 'me', zh: '给我', c: '#FF9600' }, { w: 'te', zh: '给你', c: '#58CC02' }, { w: 'nos', zh: '给我们', c: '#14B8A6' }, { w: 'lo', zh: '直接宾语', c: '#64748B' }] },
  'fr-FR': { title: '点击正确的法语介词泡泡', sent: 'Je vais [ ? ] Paris demain.', zh: '我明天去巴黎。', ans: 'à', tip: '城市名前一律用介词 à（à Paris）！', bubbles: [{ w: 'à', zh: '去城市', c: '#1CB0F6' }, { w: 'en', zh: '去阴性国', c: '#FF9600' }, { w: 'de', zh: '从/的', c: '#58CC02' }, { w: 'pour', zh: '为了', c: '#14B8A6' }, { w: 'avec', zh: '和', c: '#64748B' }] },
  'it-IT': { title: '点击正确的意语介词泡泡', sent: 'Vado [ ? ] Roma domani.', zh: '我明天去罗马。', ans: 'a', tip: '意语城市前用介词 a（a Roma）！', bubbles: [{ w: 'a', zh: '去城市', c: '#1CB0F6' }, { w: 'in', zh: '去国家', c: '#FF9600' }, { w: 'di', zh: '的', c: '#58CC02' }, { w: 'con', zh: '和', c: '#14B8A6' }, { w: 'per', zh: '为了', c: '#64748B' }] },
  'de-DE': { title: '点击正确的德语介词泡泡', sent: 'Ich fahre [ ? ] Berlin.', zh: '我乘车去柏林。', ans: 'nach', tip: '德语去城市或无冠词国家用 nach！', bubbles: [{ w: 'nach', zh: '去城市', c: '#1CB0F6' }, { w: 'in', zh: '进入', c: '#FF9600' }, { w: 'mit', zh: '乘坐/和', c: '#58CC02' }, { w: 'aus', zh: '来自', c: '#14B8A6' }, { w: 'von', zh: '从', c: '#64748B' }] },
  'th-TH': { title: '点击正确的泰语礼貌尾词泡泡', sent: 'ขอบคุณมาก [ ? ] (女生说)', zh: '非常感谢！（女生礼貌尾词）', ans: 'ค่ะ', tip: '女生陈述/道谢句尾用 ค่ะ (khâ)，男生用 ครับ！', bubbles: [{ w: 'ค่ะ', zh: '女生陈述', c: '#1CB0F6' }, { w: 'ครับ', zh: '男生礼貌', c: '#FF9600' }, { w: 'ไหม', zh: '疑问吗', c: '#58CC02' }, { w: 'ไม่', zh: '否定不', c: '#14B8A6' }] },
  'ms-MY': { title: '点击正确的马来语介词泡泡', sent: 'Saya tinggal [ ? ] Kuala Lumpur.', zh: '我住在吉隆坡。', ans: 'di', tip: '表示“在某地”用介词 di！', bubbles: [{ w: 'di', zh: '在(地点)', c: '#1CB0F6' }, { w: 'ke', zh: '去(方向)', c: '#FF9600' }, { w: 'dari', zh: '来自', c: '#58CC02' }, { w: 'dengan', zh: '和', c: '#14B8A6' }] }
};

export function getMazePuzzlesForLang(lang) {
  return EXTRA_MAZE[lang] || MAZE_PUZZLES;
}

export function getPicQuizForLang(lang) {
  return EXTRA_PIC_QUIZ[lang] || PIC_QUIZ_ITEMS;
}

export function getPriceDrillsForLang(lang) {
  return PRICE_DRILLS[lang] || EXTRA_PRICE[lang] || PRICE_DRILLS['pt-BR'];
}

export function getCategoryBubblesForLang(lang) {
  if (lang === 'pt-PT') {
    return [{ cat: '饮品', sub: 'Bebidas (PT)', targets: ['água', 'café', 'sumo', 'leite', 'chá'], decoys: ['pão', 'mesa', 'livro'], icons: { água: '💧', café: '☕', sumo: '🧃', leite: '🥛', chá: '🍵', pão: '🍞', mesa: '🪑', livro: '📘' } }];
  }
  return CATEGORY_BUBBLES[lang] || CATEGORY_BUBBLES['pt-BR'];
}

export function getParticleBubbleForLang(lang) {
  return PARTICLE_BUBBLES[lang] || EXTRA_PARTICLES[lang] || PARTICLE_BUBBLES['pt-BR'];
}

export function getGenderBasketForLang(lang) {
  if (lang === 'pt-PT') return GENDER_BASKETS['pt-BR'];
  return GENDER_BASKETS[lang] || EXTRA_BASKETS[lang] || GENDER_BASKETS['pt-BR'];
}

export function getHexVerbsForLang(lang) {
  return EXTRA_HEX[lang] || HEX_VERBS;
}

export function getVerbMatrixForLang(lang) {
  if (EXTRA_HEX[lang]?.[0]) {
    const h = EXTRA_HEX[lang][0];
    return { title: h.title, tip: h.tip, pairs: h.pairs.slice(0, 4) };
  }
  return VERB_MATRIX_3X3;
}

export function getBossQuestionsForLang(lang, course) {
  if (lang === 'pt-BR') return BOSS_QUESTIONS;
  const sents = (course?.sentences || []).filter(s => s.pt_br && s.zh).slice(0, 20);
  if (sents.length < 4) return BOSS_QUESTIONS;
  return sents.slice(0, 5).map((s, idx) => {
    const distractors = sents.filter(x => x.id !== s.id).slice(idx, idx + 3);
    const opts = [
      { v: s.pt_br, s: '最地道表达 ✓' },
      ...distractors.map(d => ({ v: d.pt_br, s: d.zh.slice(0, 12) }))
    ].sort(() => Math.random() - 0.5);
    return {
      zh: s.zh,
      prompt: `用${course.shortLabel}快速说出这句：`,
      ans: s.pt_br,
      opts
    };
  });
}

export function getTimelineForLang(lang) {
  if (lang === 'pt-BR' || lang === 'pt-PT') return TIMELINE_ITEMS;
  if (lang === 'en-US') {
    return [
      { pt: 'I bought a book yesterday.', zh: '昨天我买了一本书。', ans: 'past', hint: 'yesterday（昨天）+ bought 表示过去！' },
      { pt: 'Today I study English.', zh: '今天我在学英语。', ans: 'present', hint: 'today（今天）+ study 表示现在！' },
      { pt: 'Tomorrow we will travel.', zh: '明天我们要去旅行。', ans: 'future', hint: 'tomorrow + will 表示将来！' }
    ];
  }
  if (lang === 'ja-JP') {
    return [
      { pt: '昨日、本を買いました。', zh: '昨天我买了一本书。', ans: 'past', hint: '昨日 + ました 表示过去完成！' },
      { pt: '毎日コーヒーを飲みます。', zh: '我每天都喝咖啡。', ans: 'present', hint: '毎日 + ます 表示现在习惯！' },
      { pt: '明日、東京へ行きます。', zh: '明天我要去东京。', ans: 'future', hint: '明日（明天）表示将来计划！' }
    ];
  }
  if (lang === 'es-ES') {
    return [
      { pt: 'Ayer compré un libro.', zh: '昨天我买了一本书。', ans: 'past', hint: 'ayer（昨天）+ compré 为过去完成时！' },
      { pt: 'Hoy estudio español.', zh: '今天我学西班牙语。', ans: 'present', hint: 'hoy（今天）+ estudio 为现在时！' },
      { pt: 'Mañana vamos a viajar.', zh: '明天我们要去旅行。', ans: 'future', hint: 'mañana（明天）表示将来！' }
    ];
  }
  if (lang === 'fr-FR') {
    return [
      { pt: 'Hier, j’ai acheté un livre.', zh: '昨天我买了一本书。', ans: 'past', hint: 'hier + passé composé 表示过去！' },
      { pt: 'Aujourd’hui, j’étudie le français.', zh: '今天我学法语。', ans: 'present', hint: 'aujourd’hui 表示现在！' },
      { pt: 'Demain, nous allons voyager.', zh: '明天我们要去旅行。', ans: 'future', hint: 'demain + aller 表示将来！' }
    ];
  }
  if (lang === 'ko-KR') {
    return [
      { pt: '어제 책을 샀어요.', zh: '昨天买了书。', ans: 'past', hint: '어제 + 았/었어요 表示过去！' },
      { pt: '오늘 한국어를 공부해요.', zh: '今天在学韩语。', ans: 'present', hint: '오늘 表示现在！' },
      { pt: '내일 여행할 거예요.', zh: '明天要去旅行。', ans: 'future', hint: '내일 + ㄹ 거예요 表示将来！' }
    ];
  }
  return TIMELINE_ITEMS;
}

export {
  CONTRACTION_PUZZLES, BALANCE_SCALES, SPOT_ERROR_ITEMS,
  FALSE_FRIENDS, CONJ_LAB_QUIZ, GRAMMAR_FLIP_CARDS
};
