/**
 * Arara V7.0 日耳曼 & 东南亚 & 英语/欧葡 20,480句升级包：
 *   🇺🇸 实用英语 (en-US) · 🇵🇹 欧洲葡语 (pt-PT) · 🇩🇪 德语 (de-DE) · 🇲🇾 马来语 (ms-MY)
 * 每门语言：40 细场景 × (8 × 8 × 8) = 20,480 句 + 高频词典 + 多轮语音通话剧本
 */
import { EN_DICT, EN_CALLS } from '../en-course.js';
import { PTPT_DICT, PTPT_CALLS, PTPT_VOCAB_PAIRS, PTPT_GRAMMAR_TIPS } from '../pt-pt-course.js';

export { PTPT_VOCAB_PAIRS, PTPT_GRAMMAR_TIPS };

export const EN_PACK = {
  id: 'en-US', shortLabel: '英语', fullLabel: '实用英语', ttsLang: 'en-US', badge: 'EN-US · 美式实用',
  hintLabel: 'en-US 原声发音 · 连读与重音自然',
  pastel: { bg: '#EDF6FF', bd: '#C4DFFA', ink: '#1B4E7A', node: '#64B5F6', deep: '#3E92D6' },
  desc: '40 大生活细场景、20,480 句美式英语实用表达、英语字典自动入回炉、通话与 4 款小游戏全配套！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'I would like', z: '我想要', reg: '礼貌' },
    { t: 'I need', z: '我需要', reg: '日常' },
    { t: 'Could you help with', z: '能帮忙处理', reg: '礼貌' },
    { t: 'I am looking for', z: '我在找', reg: '日常' },
    { t: 'Do you have', z: '请问有', reg: '日常' },
    { t: 'Let me check', z: '我去核对', reg: '日常' },
    { t: 'I prefer', z: '我更喜欢', reg: '口语' },
    { t: 'Can we arrange', z: '咱们能安排', reg: '礼貌' }
  ],
  tails: [
    { t: 'please', z: '麻烦您' },
    { t: 'today', z: '今天' },
    { t: 'this afternoon', z: '今天下午' },
    { t: 'when you have time', z: '有空时' },
    { t: 'if possible', z: '如果方便' },
    { t: 'downtown', z: '在市中心' },
    { t: 'right now', z: '现在' },
    { t: 'thank you', z: '谢谢' }
  ],
  sceneWords: [
    ['how you are doing','a good morning','a good night','catching up','your help','a quick moment','staying well','a great weekend'],
    ['my name','my job','my hometown','my hobbies','learning English','my contact info','my experience','my goal'],
    ['an iced Americano','a hot latte','fresh orange juice','a croissant','oolong tea','unsweetened coffee','oat milk','cheese bread'],
    ['the chef recommendation','roast chicken','seafood pasta','a fresh salad','hot soup','no onions','the check','a takeout box'],
    ['the order status','the delivery time','the front desk','the pickup code','a missing item','the packaging','the shipping fee','a new address'],
    ['fresh apples','organic milk','local eggs','rice and beans','tomatoes','sliced toast','the special offer','a reusable bag'],
    ['this jacket','a larger size','the fitting room','a discount','tap to pay','a digital receipt','the return policy','gift wrapping'],
    ['eight am','noon','three pm','seven pm','Wednesday','Friday','next weekend','leaving on time'],
    ['a sunny day','light rain','a cool breeze','sunscreen','cloudy skies','a light jacket','an umbrella','humid weather'],
    ['the nearest subway','going straight','turning right','the crosswalk','across the square','the left side','a five-minute walk','the main exit'],
    ['the bus route','the early subway','the transfer stop','reloading the card','the timetable','going downtown','the last train','the ticket price'],
    ['the boarding gate','the check-in desk','checked luggage','security','a flight delay','a window seat','baggage claim','a round trip'],
    ['the reservation','early check-in','late check-out','the wifi password','extra towels','breakfast included','bag storage','the AC control'],
    ['this apartment','furnished rooms','subway access','the deposit','utility bills','building rules','a quiet street','pet friendly'],
    ['the shower heater','the kitchen sink','the front lock','a bedroom outlet','AC leaking','the wifi router','a light bulb','a repair tech'],
    ['the transfer limit','the statement','the credit bill','service fees','freezing the card','the exchange rate','a receipt','mobile pay'],
    ['a headache','a sore throat','cold medicine','allergy relief','a doctor visit','a prescription','insurance details','warm water'],
    ['rescheduling','Thursday morning','online booking','required documents','pickup time','a queue number','text confirmation','status tracking'],
    ['morning breakfast','family pickup','a video call','weekend dinner','living room cleaning','a park walk','calling parents','good rest'],
    ['weak signal','speaking slower','repeating that','a text message','calling back','a brief hold','spelling details','a voice note'],
    ['the project timeline','next steps','screen sharing','the report','client feedback','meeting notes','key goals','wrapping up early'],
    ['pure joy','big relief','good surprise','great pride','staying calm','full understanding','excitement','deep gratitude'],
    ['Friday dinner','a coffee meetup','the live game','an outdoor BBQ','a new restaurant','a good movie','a group photo','next time'],
    ['pop music','English podcasts','photography','home baking','classic movies','short stories','daily slang','easy jogging'],
    ['strength training','a light jog','stretching','a yoga class','core work','staying hydrated','a workout plan','a coach chat'],
    ['a dog walk','a pet bath','pet food','vaccine records','a vet visit','a cute puppy','playtime','pet grooming'],
    ['a trim','a shorter cut','wash and style','a natural look','eyebrow shaping','hair coloring','an appointment','a fresh cut'],
    ['a white shirt','dark laundry','a duvet','cold wash','ironing','stain care','fresh sheets','Friday pickup'],
    ['sending a parcel','fragile items','a tracking number','insurance','moving furniture','boxes and tape','the new address','a signed receipt'],
    ['a full tank','tire pressure','the windshield','an oil change','parking','the highway toll','the fastest route','a car wash'],
    ['coconut water','beach chairs','sunscreen','the sunset','flip-flops','ocean breeze','the boardwalk','a beach picnic'],
    ['olive oil','fresh garlic','black pepper','roasted veggies','fruit cake','warm stew','healthy breakfast','dinner recipes'],
    ['mobile data','a hotspot','low battery','a software update','clearing cache','Bluetooth pairing','cloud backup','a new cable'],
    ['speaking practice','grammar notes','vocab cards','listening tasks','group discussion','exam review','class questions','study goals'],
    ['homework','a bedtime story','brushing teeth','outdoor play','healthy lunch','early sleep','school pickup','positive praise'],
    ['the police','an ambulance','lost passport','getting help','a stolen phone','fire safety','calling family','a first-aid kit'],
    ['a full refund','a ticket number','double billing','a faulty item','cancellation','instant exchange','a supervisor','a quick reply'],
    ['birthday cake','good health','a surprise gift','candles','a group photo','an invitation','a great year','a toast'],
    ['a scenic photo','portrait mode','landscape shot','good lighting','one more photo','a landmark','a big smile','the original file'],
    ['local festivals','traditional food','live music','street markets','etiquette','historic sites','local idioms','culture']
  ],
  dict: EN_DICT,
  calls: EN_CALLS
};

export const PTPT_PACK = {
  id: 'pt-PT', shortLabel: '欧葡', fullLabel: '欧洲葡语', ttsLang: 'pt-PT', badge: 'PT-PT · 葡萄牙日常',
  hintLabel: 'pt-PT 原声发音 · 元音弱化与卷舌 /sh/',
  pastel: { bg: '#FDF4F4', bd: '#F2D0D0', ink: '#7C2B2B', node: '#E5989B', deep: '#C9777B' },
  desc: '40 大生活细场景、20,480 句欧洲葡语实用表达、16 组巴葡×欧葡对照、欧葡字典自动入回炉！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'Queria', z: '我想要', reg: '礼貌' },
    { t: 'Preciso de', z: '我需要', reg: '日常' },
    { t: 'Pode ajudar-me com', z: '能帮我处理', reg: '礼貌' },
    { t: 'Estou à procura de', z: '我在找', reg: '日常' },
    { t: 'Tem', z: '请问有', reg: '日常' },
    { t: 'Vou verificar', z: '我去核对', reg: '日常' },
    { t: 'Prefiro', z: '我更喜欢', reg: '口语' },
    { t: 'Podemos tratar de', z: '咱们安排', reg: '礼貌' }
  ],
  tails: [
    { t: 'se faz favor', z: '劳驾您' },
    { t: 'hoje mesmo', z: '今天' },
    { t: 'esta tarde', z: '今天下午' },
    { t: 'com calma', z: '慢慢来' },
    { t: 'se for possível', z: '如果方便' },
    { t: 'no centro', z: '在市中心' },
    { t: 'agora', z: '现在' },
    { t: 'muito obrigado', z: '非常感谢' }
  ],
  sceneWords: [
    ['como estás','bom dia','boa noite','rever os amigos','a tua ajuda','um momento','cuidar-se bem','bom fim de semana'],
    ['o meu nome','a minha profissão','a minha terra','os meus gostos','aprender português','o meu contacto','a minha experiência','o meu objetivo'],
    ['uma bica','um galão','sumo de laranja','um pastel de nata','chá','café sem açúcar','leite de aveia','pão com queijo'],
    ['o prato do dia','frango assado','massa de marisco','salada fresca','uma sopa quente','sem cebola','a conta','para levar'],
    ['o estado da encomenda','a hora de entrega','a portaria','o código','um artigo em falta','a embalagem','os portes','outra morada'],
    ['maçãs frescas','leite biológico','ovos locais','arroz e feijão','tomates','pão torrado','a promoção','saco reutilizável'],
    ['este casaco','um tamanho maior','os provadores','o desconto','pagar com multibanco','fatura digital','a devolução','embrulho'],
    ['as oito da manhã','o meio-dia','as três da tarde','as sete','quarta-feira','sexta-feira','próximo fim de semana','sair a horas'],
    ['bom sol','chuva ligeira','brisa fresca','protetor solar','nublado','casaco leve','guarda-chuva','humidade'],
    ['o metro mais perto','sempre em frente','à direita no semáforo','a passadeira','em frente à praça','à esquerda','cinco minutos a pé','a saída'],
    ['a paragem de autocarro','o primeiro metro','a correspondência','carregar o passe','os horários','ir ao centro','o último comboio','o bilhete'],
    ['a porta de embarque','o balcão','bagagem de porão','a segurança','voo atrasado','lugar à janela','o tapete','ida e volta'],
    ['a reserva','o check-in','check-out tardio','senha do wi-fi','duas toalhas','pequeno-almoço','guardar malas','ar condicionado'],
    ['este apartamento para arrendar','mobilado','perto do metro','a caução','água e luz','o condomínio','zona calma','aceita animais'],
    ['o esquentador','o lava-loiça','a fechadura','a tomada','o ar condicionado','o router','a lâmpada','um técnico'],
    ['o limite MB Way','o extrato','a fatura com contribuinte','comissões','bloquear cartão','câmbio','comprovativo','pagamento móvel'],
    ['dor de cabeça','dor de garganta','medicamento','alergia','consulta médica','receita','número de utente','água morna'],
    ['remarcar','quinta de manhã','online','os documentos','levantar documento','tirar senha','SMS','o estado'],
    ['o pequeno-almoço','levar a família','videochamada','jantar','arrumar a sala','passeio no parque','os pais','descansar'],
    ['pouca rede','falar mais devagar','repetir','confirmar por mensagem','retornar chamada','aguardar','soletrar','um recado'],
    ['o calendário','próximos passos','partilhar ecrã','o ficheiro','pedido do cliente','a ata','o objetivo','acabar mais cedo'],
    ['alegria','alívio','surpresa','orgulho','calma','compreensão','entusiasmo','gratidão'],
    ['jantar de sexta','um café','o jogo','churrasco','restaurante novo','um filme','fotografia','outra altura'],
    ['música','podcast','fotografia','pastelaria','cinema clássico','contos','expressões','corrida'],
    ['ginásio','corrida','alongamentos','ioga','abdominais','água','plano','instrutor'],
    ['passear o cão','banho','ração','vacinas','veterinário','cachorrinho','brincadeira','tosquia'],
    ['cortar pontas','mais curto','brushing','estilo natural','sobrancelhas','pintar','marcação','corte fresco'],
    ['camisa branca','roupa escura','edredão','água fria','passar a ferro','nódoas','lençóis','recolha sexta'],
    ['enviar encomenda','frágil','código de rastreio','seguro','mudanças','caixas','nova morada','recibo'],
    ['atestar o depósito','pressão dos pneus','para-brisas','óleo','estacionamento','portagem','rota','lavagem'],
    ['água de coco','espreguiçadeira','protetor','pôr do sol','chinelos','brisa','marginal','piquenique'],
    ['azeite','alho fresco','pimenta preta','legumes assados','bolo de fruta','sopa','pequeno-almoço','receita'],
    ['dados móveis','hotspot','pouca bateria','atualização','cache','bluetooth','cópia de segurança','outro cabo'],
    ['oralidade','apontamentos','cartões','audição','grupo','revisão','dúvidas','objetivo'],
    ['trabalhos de casa','história','lavar os dentes','ar livre','almoço','dormir cedo','escola','elogiar'],
    ['polícia 112','ambulância','passaporte perdido','ajuda','telemóvel roubado','bombeiros','família','primeiros socorros'],
    ['reembolso','número de caso','cobrança dupla','defeito','cancelar','troca imediata','supervisor','resposta'],
    ['bolo','saúde','presente','velas','foto de grupo','convite','ótimo ano','brinde'],
    ['paisagem','vertical','horizontal','boa luz','mais uma','monumento','sorriso','original'],
    ['festa tradicional','gastronomia','música ao vivo','feira','costumes','bairro histórico','ditos','cultura']
  ],
  dict: PTPT_DICT,
  calls: PTPT_CALLS
};

export const DE_PACK = {
  id: 'de-DE', shortLabel: '德语', fullLabel: '德语', ttsLang: 'de-DE', badge: 'DE · 德国实用日常',
  hintLabel: 'de-DE 原声发音 · 辅音清晰重音在词首',
  pastel: { bg: '#F4F4F6', bd: '#D8D8DF', ink: '#393944', node: '#7A7A8C', deep: '#5C5C6C' },
  desc: '40 大生活细场景、20,480 句实用德语表达、德语字典自动入回炉、通话与 4 款小游戏全配套！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'Ich möchte', z: '我想要', reg: '礼貌' },
    { t: 'Ich brauche', z: '我需要', reg: '日常' },
    { t: 'Können Sie helfen mit', z: '能帮忙处理', reg: '礼貌' },
    { t: 'Ich suche', z: '我在找', reg: '日常' },
    { t: 'Haben Sie', z: '请问有', reg: '礼貌' },
    { t: 'Ich prüfe', z: '我去核对', reg: '日常' },
    { t: 'Ich bevorzuge', z: '我更喜欢', reg: '日常' },
    { t: 'Wir planen', z: '咱们安排', reg: '日常' }
  ],
  tails: [
    { t: 'bitte', z: '麻烦您' },
    { t: 'heute noch', z: '今天内' },
    { t: 'heute Nachmittag', z: '今天下午' },
    { t: 'ganz in Ruhe', z: '不急慢慢来' },
    { t: 'wenn möglich', z: '如果方便' },
    { t: 'im Zentrum', z: '在市中心' },
    { t: 'sofort', z: '现在' },
    { t: 'vielen Dank', z: '非常感谢' }
  ],
  sceneWords: [
    ['wie es geht','Guten Morgen','Gute Nacht','wiedersehen','Ihre Hilfe','einen Moment','alles Gute','schönes Wochenende'],
    ['meinen Namen','meinen Beruf','meine Stadt','meine Hobbys','Deutsch lernen','meinen Kontakt','meine Erfahrung','mein Ziel'],
    ['einen Kaffee','einen Latte','Orangensaft','ein Croissant','Oolong-Tee','schwarzen Kaffee','Hafermilch','Käsebrot'],
    ['die Empfehlung','Hähnchen','Pasta','frischen Salat','warme Suppe','ohne Zwiebeln','die Rechnung','zum Mitnehmen'],
    ['den Lieferstatus','die Lieferzeit','die Rezeption','den Abholcode','ein fehlendes Teil','die Verpackung','die Liefergebühr','neue Adresse'],
    ['frische Äpfel','Bio-Milch','regionale Eier','Reis und Bohnen','Tomaten','Toastbrot','das Angebot','eine Tasche'],
    ['diese Jacke','eine Größe größer','die Umkleide','einen Rabatt','Kartenzahlung','digitalen Beleg','die Rückgabe','Geschenkpapier'],
    ['acht Uhr','Mittag','fünfzehn Uhr','neunzehn Uhr','Mittwoch','Freitag','nächstes Wochenende','pünktlich'],
    ['Sonnenschein','leichten Regen','frischen Wind','Sonnencreme','Wolken','eine leichte Jacke','einen Regenschirm','Feuchtigkeit'],
    ['die nächste U-Bahn','geradeaus','rechts an der Ampel','den Zebrastreifen','gegenüber vom Platz','links','fünf Minuten zu Fuß','den Ausgang'],
    ['die Buslinie','die erste Bahn','den Umstieg','die Karte aufladen','den Fahrplan','ins Zentrum','die letzte Bahn','das Ticket'],
    ['das Gate','den Check-in','das Gepäck','die Kontrolle','Verspätung','einen Fensterplatz','die Gepäckausgabe','Hin- und Rückflug'],
    ['die Reservierung','den Check-in','späten Check-out','das WLAN-Passwort','zwei Handtücher','Frühstück','Gepäckaufbewahrung','die Klimaanlage'],
    ['diese Wohnung','möbliert','nah an der Bahn','die Kaution','Nebenkosten','Hausordnung','ruhige Lage','Haustiere erlaubt'],
    ['die Dusche','das Waschbecken','das Schloss','die Steckdose','die Klima','den Router','die Glühbirne','einen Techniker'],
    ['das Überweisungslimit','den Kontoauszug','die Rechnung','die Gebühr','Kartensperre','den Wechselkurs','den Beleg','mobiles Zahlen'],
    ['Kopfschmerzen','Halsschmerzen','Medizin','Allergie','einen Arzttermin','ein Rezept','die Krankenkasse','warmes Wasser'],
    ['einen Termin ändern','Donnerstagmorgen','online buchen','die Unterlagen','Abholung','eine Wartenummer','SMS-Bestätigung','den Status'],
    ['das Frühstück','Familie abholen','Videoanruf','Abendessen','Wohnzimmer','Parkspaziergang','die Eltern','Erholung'],
    ['schlechtes Netz','langsamer sprechen','wiederholen','eine Nachricht','Rückruf','kurz warten','buchstabieren','eine Notiz'],
    ['den Zeitplan','nächste Schritte','Bildschirm teilen','den Bericht','Kundenwunsch','Protokoll','Hauptziel','früher schließen'],
    ['Freude','Erleichterung','Überraschung','Stolz','Ruhe','Verständnis','Vorfreude','Dankbarkeit'],
    ['Freitagsessen','Kaffee','das Spiel','Grillen','neues Restaurant','einen Film','Gruppenfoto','nächstes Mal'],
    ['Popmusik','Podcasts','Fotografie','Backen','Klassiker','Kurzgeschichten','Umgangssprache','Joggen'],
    ['Krafttraining','Laufen','Dehnen','Yoga','Core-Training','Wasser','Trainingsplan','Coach'],
    ['Gassi gehen','Bad','Futter','Impfpass','Tierarzt','Welpe','Spielzeit','Pflege'],
    ['Spitzen schneiden','etwas kürzer','Föhnen','natürlicher Stil','Augenbrauen','Färben','Termin','frischer Schnitt'],
    ['weißes Hemd','dunkle Wäsche','Decke','Kaltwäsche','Bügeln','Flecken','Bettwäsche','Abholung Freitag'],
    ['Paket senden','zerbrechlich','Sendungsnummer','Versicherung','Umzug','Kartons','neue Adresse','Quittung'],
    ['volltanken','Reifendruck','Windschutzscheibe','Öl','Parkplatz','Maut','Route','Autowäsche'],
    ['Kokoswasser','Liege','Sonnencreme','Sonnenuntergang','Flip-Flops','Meeresbrise','Promenade','Picknick'],
    ['Olivenöl','Knoblauch','Pfeffer','Ofengemüse','Obstkuchen','Suppe','gesundes Frühstück','Rezept'],
    ['mobile Daten','Hotspot','Akku leer','Update','Cache leeren','Bluetooth','Backup','neues Kabel'],
    ['Sprechen','Notizen','Lernkarten','Hören','Gruppenarbeit','Prüfung','Fragen','Lernziel'],
    ['Hausaufgaben','Gute-Nacht-Geschichte','Zähne putzen','draußen spielen','Mittagessen','früh schlafen','Abholen','Lob'],
    ['Polizei 110','Notruf 112','Pass verloren','Hilfe','Handy gestohlen','Feuerwehr','Familie anrufen','Erste Hilfe'],
    ['Erstattung','Ticketnummer','Doppelbuchung','Defekt','Kündigung','Umtausch','Vorgesetzten','Antwort'],
    ['Geburtstagskuchen','Gesundheit','Geschenk','Kerzen','Foto','Einladung','gutes Jahr','Prost'],
    ['Landschaftsfoto','Hochformat','Querformat','gutes Licht','noch eins','Wahrzeichen','Lächeln','Originaldatei'],
    ['Volksfest','typischem Essen','Livemusik','Straßenmarkt','Bräuchen','Altstadt','Redewendungen','Kultur']
  ],
  dict: [
    { id: 'de_d1', word: 'danke schön', pos: 'interj.', zh: '非常感谢', ipa_hint: 'DAN-ke schön', usage: '日常礼貌必备，回答用 bitte schön（不客气）。', collocations: ['vielen Dank', 'bitte schön'], example_pt: 'Vielen Dank für Ihre Hilfe!', example_zh: '非常感谢您的帮助！' },
    { id: 'de_d2', word: 'genau', pos: 'adv.', zh: '没错；正是', ipa_hint: 'ge-NAU', usage: '德国人日常对话最高频肯定词！', collocations: ['genau so!'], example_pt: 'Genau, wir treffen uns um drei.', example_zh: '没错，咱们三点见。' },
    { id: 'de_d3', word: 'Entschuldigung', pos: 'interj.', zh: '抱歉；打扰一下', ipa_hint: 'ent-SHUL-di-gung', usage: '问路、叫服务员、轻微碰撞通用。', collocations: ['Entschuldigung, eine Frage'], example_pt: 'Entschuldigung, wo ist die U-Bahn?', example_zh: '请问地铁站在哪里？' },
    { id: 'de_d4', word: 'zum Mitnehmen', pos: 'phr.', zh: '打包带走', ipa_hint: 'tsum MIT-ne-men', usage: '咖啡店/快餐点单必背！', collocations: ['Kaffee zum Mitnehmen'], example_pt: 'Einen Latte zum Mitnehmen, bitte.', example_zh: '一杯拿铁打包，谢谢。' },
    { id: 'de_d5', word: 'die Rechnung', pos: 'n.f.', zh: '账单', ipa_hint: 'REKH-nung', usage: '餐厅结账：Die Rechnung, bitte!', collocations: ['zusammen oder getrennt?'], example_pt: 'Die Rechnung, bitte. Mit Karte.', example_zh: '麻烦结账，刷卡。' },
    { id: 'de_d6', word: 'alles klar', pos: 'phr.', zh: '明白；没问题', ipa_hint: 'A-les klar', usage: '轻松确认一切搞定！', collocations: ['alles klar, bis später!'], example_pt: 'Alles klar, ich schicke es heute.', example_zh: '明白了，我今天发出去。' }
  ],
  calls: [
    { id: 'de_c1', year: 1, level: 'A1', duration: '约 1 分钟', icon: '☕', mascot: 'sami', color: '#7A7A8C', deep: '#5C5C6C', sceneTag: '柏林咖啡馆', title: '点咖啡与牛角包', partner: 'Anna (Barista)',
      turns: [
        { partner_pt: 'Hallo! Was darf es heute sein?', partner_zh: '你好！今天想点些什么？',
          replies: [
            { pt: 'Einen Kaffee mit Hafermilch und ein Croissant, bitte.', zh: '一杯燕麦奶咖啡和一个牛角包，谢谢。', hint: '礼貌点单' },
            { pt: 'Hallo, ich möchte einen Tee, bitte.', zh: '你好，我想要一杯茶，谢谢。', hint: 'ich möchte' }
          ]
        },
        { partner_pt: 'Hier trinken oder zum Mitnehmen?', partner_zh: '这里喝还是打包？',
          replies: [
            { pt: 'Zum Mitnehmen, vielen Dank!', zh: '打包带走，非常感谢！', hint: 'zum Mitnehmen' },
            { pt: 'Hier bitte. Kann ich mit Karte zahlen?', zh: '这里喝，可以刷卡吗？', hint: '问刷卡' }
          ]
        }
      ]
    },
    { id: 'de_c2', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🚆', mascot: 'leo', color: '#6AC3F0', deep: '#49A3D4', sceneTag: '德铁问路', title: '询问地铁与站台', partner: 'Jonas (Passant)',
      turns: [
        { partner_pt: 'Ja bitte, wie kann ich helfen?', partner_zh: '请说，有什么可以帮您？',
          replies: [
            { pt: 'Entschuldigung, wo ist die nächste U-Bahn-Station?', zh: '请问最近的地铁站在哪里？', hint: '经典问路' },
            { pt: 'Fährt dieser Bus direkt ins Zentrum?', zh: '这趟公交直达市中心吗？', hint: '问公交路线' }
          ]
        },
        { partner_pt: 'Immer geradeaus, dann rechts an der Ampel.', partner_zh: '一直直走，红绿灯右转就到。',
          replies: [
            { pt: 'Alles klar, vielen Dank!', zh: '明白啦，非常感谢！', hint: 'alles klar' },
            { pt: 'Wie viele Minuten sind es zu Fuß?', zh: '走路过去要几分钟？', hint: '确认时间' }
          ]
        }
      ]
    }
  ]
};

export const MS_PACK = {
  id: 'ms-MY', shortLabel: '马来语', fullLabel: '马来语', ttsLang: 'ms-MY', badge: 'MS · 马来西亚实用',
  hintLabel: 'ms-MY 原声发音 · 拼音规则简单超好读！',
  pastel: { bg: '#FEF5EE', bd: '#F6D8C0', ink: '#854516', node: '#F29F67', deep: '#D47F46' },
  desc: '40 大生活细场景、20,480 句实用马来语（无动词变位超友好！）、马来语字典自动入回炉、通话与小游戏全配套！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'Saya mahu', z: '我想要', reg: '日常' },
    { t: 'Saya perlukan', z: '我需要', reg: '日常' },
    { t: 'Boleh bantu saya dengan', z: '能帮我处理', reg: '礼貌' },
    { t: 'Saya sedang mencari', z: '我在找', reg: '日常' },
    { t: 'Ada tak', z: '请问有吗', reg: '口语' },
    { t: 'Saya nak semak', z: '我想查看', reg: '日常' },
    { t: 'Saya lebih suka', z: '我更喜欢', reg: '口语' },
    { t: 'Boleh kita aturkan', z: '咱们能安排', reg: '礼貌' }
  ],
  tails: [
    { t: 'tolong ya', z: '麻烦啦' },
    { t: 'hari ini', z: '今天' },
    { t: 'petang ini', z: '今天下午' },
    { t: 'perlahan-lahan', z: '不急慢慢来' },
    { t: 'kalau boleh', z: '如果可以' },
    { t: 'di pusat bandar', z: '在市中心' },
    { t: 'sekarang', z: '现在' },
    { t: 'terima kasih banyak', z: '非常感谢' }
  ],
  sceneWords: [
    ['apa khabar hari ini','selamat pagi','selamat malam','berjumpa lagi','bantuan anda','sekejap ya','jaga diri','hujung minggu baik'],
    ['nama saya','kerja saya','kampung saya','hobi saya','belajar bahasa Melayu','nombor telefon','pengalaman saya','matlamat saya'],
    ['kopi O ais','latte panas','jus oren segar','roti croissant','teh oolong','kopi kurang manis','susu oat','roti keju'],
    ['hidangan pilihan','ayam panggang','pasta makanan laut','salad segar','sup panas','tanpa bawang','bil makan','bungkus bawa balik'],
    ['status pesanan','masa penghantaran','pengawal keselamatan','kod pesanan','barang kurang','bungkusan','kos penghantaran','alamat baru'],
    ['epal segar','susu organik','telur tempatan','beras dan kacang','tomato','roti bakar','promosi','beg kitar semula'],
    ['jaket ini','saiz lebih besar','bilik cuba','diskaun','bayar guna kad','resit digital','polisi tukar','balut hadiah'],
    ['lapan pagi','tengah hari','tiga petang','tujuh malam','hari Rabu','hari Jumaat','hujung minggu depan','tepat masa'],
    ['cuaca cerah','hujan ringan','angin sejuk','pelindung matahari','mendung','jaket nipis','payung','cuaca lembap'],
    ['stesen MRT terdekat','jalan terus','belok kanan','lintasan zebra','depan dataran','sebelah kiri','lima minit jalan kaki','pintu keluar utama'],
    ['laluan bas','tren pertama','stesen pertukaran','tambah nilai kad','jadual perjalanan','ke pusat bandar','tren terakhir','harga tiket'],
    ['pintu berlepas','kaunter daftar masuk','bagasi daftar masuk','pemeriksaan keselamatan','penerbangan tertunda','tempat duduk tepi tingkap','tuntutan bagasi','tiket pergi balik'],
    ['tempahan','daftar masuk','daftar keluar lewat','kata laluan wifi','dua tuala','sarapan','simpan beg','penyaman udara'],
    ['pangsapuri ini','berperabot','dekat MRT','deposit','bil air elektrik','peraturan bangunan','kawasan tenang','haiwan dibenarkan'],
    ['pemanas air','sinki dapur','kunci pintu','soket bilik','penyaman udara','penghala wifi','mentol lampu','juruteknik'],
    ['had pemindahan','penyata bank','bil kad kredit','caj servis','bekukan kad','kadar tukaran','bukti bayaran','bayar guna QR'],
    ['sakit kepala','sakit tekak','ubat demam','alahan','temu janji doktor','preskripsi','kad insurans','air suam'],
    ['tukar masa','pagi Khamis','secara dalam talian','dokumen','ambil dokumen','nombor giliran','SMS pengesahan','status'],
    ['sarapan pagi','keluarga','panggilan video','makan malam','kemas rumah','jalan di taman','ibu bapa','rehat'],
    ['isyarat lemah','cakap perlahan','ulang semula','mesej WhatsApp','panggil balik','tunggu sekejap','ejaan','pesanan'],
    ['jadual projek','langkah seterusnya','kongsi skrin','laporan','keperluan pelanggan','nota mesyuarat','sasaran','tamat awal'],
    ['rasa gembira','lega sangat','terkejut','bangga','tenang','faham','teruja','bersyukur'],
    ['makan malam Jumaat','minum kopi','perlawanan','BBQ','restoran baru','wayang','gambar','lain kali'],
    ['muzik pop','podcast','fotografi','memasak','filem klasik','cerita pendek','bahasa santai','joging'],
    ['latihan kekuatan','lari perlahan','regangan','kelas yoga','senaman teras','minum air','pelan latihan','jurulatih'],
    ['jalan anjing','mandi haiwan','makanan kucing','vaksin','veterinar','anak anjing','masa main','penjagaan'],
    ['potong hujung','pendek sedikit','cuci dan sikat','gaya semula jadi','kening','warna rambut','temu janji','potongan kemas'],
    ['baju putih','pakaian gelap','selimut','air sejuk','seterika','hilangkan kotoran','cadar','ambil Jumaat'],
    ['hantar bungkusan','barang mudah pecah','nombor jejak','insurans','pindah rumah','kotak','alamat baru','resit'],
    ['isi penuh minyak','tekanan tayar','cermin depan','minyak hitam','tempat letak kereta','tol','laluan','cuci kereta'],
    ['air kelapa','kerusi pantai','krim matahari','matahari terbenam','selipar','angin laut','pesisir pantai','berkelah'],
    ['minyak zaitun','bawang putih','lada hitam','sayur panggang','kek buah','sup panas','sarapan sihat','resipi'],
    ['data mudah alih','hotspot','bateri lemah','kemas kini','bersihkan cache','bluetooth','sandaran','kabel lain'],
    ['latihan bercakap','nota tatabahasa','kad imbas','latihan mendengar','perbincangan','ulang kaji','soalan','matlamat'],
    ['kerja sekolah','cerita tidur','gosok gigi','main luar','makan tengah hari','tidur awal','jemput anak','pujian'],
    ['polis 999','ambulans','pasport hilang','pertolongan','telefon hilang','bomba','hubungi keluarga','peti kecemasan'],
    ['bayaran balik','nombor kes','caj berganda','rosak','batal langganan','tukar baru','penyelia','balasan'],
    ['kek hari jadi','kesihatan','hadiah kejutan','lilin','gambar ramai','jemputan','tahun hebat','ucapan'],
    ['gambar pemandangan','potret','landskap','cahaya cantik','satu lagi','mercu tanda','senyum','fail asal'],
    ['perayaan','makanan tradisi','muzik langsung','pasar jalanan','adat resam','tempat bersejarah','ungkapan','budaya']
  ],
  dict: [
    { id: 'ms_d1', word: 'terima kasih', pos: 'phr.', zh: '谢谢', ipa_hint: 'te-RI-ma KA-sih', usage: '马来语最常用致谢，回答用 sama-sama（不客气）。', collocations: ['terima kasih banyak', 'sama-sama'], example_pt: 'Terima kasih banyak atas bantuan!', example_zh: '非常感谢你的帮忙！' },
    { id: 'ms_d2', word: 'boleh', pos: 'v.', zh: '可以；行', ipa_hint: 'BO-leh', usage: '万能肯定词：Boleh! = 可以！Tak boleh = 不行。', collocations: ['boleh, tak ada masalah', 'mana boleh'], example_pt: 'Boleh bayar guna kad di sini?', example_zh: '这里可以刷卡支付吗？' },
    { id: 'ms_d3', word: 'apa khabar', pos: 'phr.', zh: '你好吗？', ipa_hint: 'a-pa KHA-bar', usage: '回答常用 Khabar baik!（我很好！）。', collocations: ['khabar baik'], example_pt: 'Apa khabar? Lama tak jumpa!', example_zh: '你好吗？好久不见！' },
    { id: 'ms_d4', word: 'bungkus', pos: 'v.', zh: '打包带走', ipa_hint: 'BUNG-kus', usage: '大马餐厅/茶室必背神词！Makan sini（堂食）vs Bungkus（打包）。', collocations: ['bungkus ya', 'kopi O bungkus'], example_pt: 'Satu kopi O ais, bungkus ya.', example_zh: '一杯冰黑咖啡，打包哦。' },
    { id: 'ms_d5', word: 'kira / bil', pos: 'v./n.', zh: '结账 / 账单', ipa_hint: 'KI-ra', usage: '在马来西亚餐厅挥手说 Kira! 或 Boss, kira! 超地道！', collocations: ['tolong kira'], example_pt: 'Maaf, boleh kira sekali?', example_zh: '不好意思，可以一起结账吗？' },
    { id: 'ms_d6', word: 'jomm / jom', pos: 'interj.', zh: '走吧！一起去！', ipa_hint: 'jom', usage: '相当于巴葡 bora / 英文 let’s go！超热情亲切。', collocations: ['jom makan!', 'jom balik'], example_pt: 'Jom minum kopi petang ini!', example_zh: '今天下午一起去喝咖啡吧！' }
  ],
  calls: [
    { id: 'ms_c1', year: 1, level: 'A1', duration: '约 1 分钟', icon: '☕', mascot: 'arara', color: '#F29F67', deep: '#D47F46', sceneTag: '吉隆坡茶室', title: '点冰黑咖啡打包', partner: 'Aiman (Kopi Shop)',
      turns: [
        { partner_pt: 'Selamat pagi! Hari ini nak minum apa?', partner_zh: '早上好！今天想喝点什么？',
          replies: [
            { pt: 'Selamat pagi, satu kopi O ais kurang manis ya.', zh: '早上好，一杯少糖冰黑咖啡哦。', hint: 'kurang manis = 少糖' },
            { pt: 'Boleh bagi satu teh tarik panas?', zh: '能来一杯热拉茶吗？', hint: 'teh tarik 国民拉茶' }
          ]
        },
        { partner_pt: 'Okey! Makan sini atau bungkus?', partner_zh: '好嘞！这里喝还是打包？',
          replies: [
            { pt: 'Bungkus ya, terima kasih!', zh: '打包哦，谢谢！', hint: 'bungkus 打包' },
            { pt: 'Minum sini saja, ada wifi tak?', zh: '就在这喝，有 Wi-Fi 吗？', hint: '堂食' }
          ]
        }
      ]
    },
    { id: 'ms_c2', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🚗', mascot: 'sami', color: '#64B5F6', deep: '#3E92D6', sceneTag: '网约车沟通', title: '确认上车位置', partner: 'Hafiz (Pemandu)',
      turns: [
        { partner_pt: 'Helo, saya sudah sampai dekat pintu utama.', partner_zh: '你好，我已经到正门附近了。',
          replies: [
            { pt: 'Baik, saya turun sekarang ya!', zh: '好的，我这就下去！', hint: 'saya turun = 我下来' },
            { pt: 'Tunggu satu minit boleh? Terima kasih.', zh: '能等我一分钟吗？谢谢。', hint: '礼貌等待' }
          ]
        },
        { partner_pt: 'Boleh, tak ada masalah. Kita ke KLCC ya?', partner_zh: '没问题，咱们去双子塔对吧？',
          replies: [
            { pt: 'Ya betul! Terima kasih banyak.', zh: '对的！非常感谢。', hint: 'ya betul = 没错' },
            { pt: 'Ya, tolong ikut laluan paling cepat ya.', zh: '对，麻烦走最快路线哦。', hint: '路线沟通' }
          ]
        }
      ]
    }
  ]
};
