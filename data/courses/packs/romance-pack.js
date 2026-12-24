/**
 * Arara V7.0 拉丁语系拓展包：🇪🇸 西班牙语 (es-ES) · 🇫🇷 法语 (fr-FR) · 🇮🇹 意大利语 (it-IT)
 * 每门语言：40 细场景 × (8 × 8 × 8) = 20,480 句 + 高频词典 + 3 套多轮语音通话剧本
 */

export const ES_PACK = {
  id: 'es-ES', shortLabel: '西语', fullLabel: '西班牙语', ttsLang: 'es-ES', badge: 'ES · 西班牙/拉美实用',
  hintLabel: 'es-ES 原声发音 · 轻柔卷舌与元音清晰',
  pastel: { bg: '#FFF7E8', bd: '#F5DCB0', ink: '#85510C', node: '#F2B857', deep: '#D49836' },
  desc: '40 大生活细场景、20,480 句西班牙语实用表达、西语字典自动入回炉、通话与 4 款小游戏全配套！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'Quiero', z: '我想要', reg: '日常' },
    { t: 'Necesito', z: '我需要', reg: '日常' },
    { t: '¿Puede ayudarme con', z: '能帮我处理', reg: '礼貌' },
    { t: 'Me gustaría', z: '我想预订/要', reg: '礼貌' },
    { t: 'Voy a revisar', z: '我打算查看', reg: '日常' },
    { t: 'Busco', z: '我在找', reg: '日常' },
    { t: '¿Tiene', z: '请问有', reg: '日常' },
    { t: 'Prefiero', z: '我更喜欢', reg: '口语' }
  ],
  tails: [
    { t: 'por favor', z: '麻烦您' },
    { t: 'hoy mismo', z: '就在今天' },
    { t: 'esta tarde', z: '今天下午' },
    { t: 'con calma', z: '不急慢慢来' },
    { t: 'si es posible', z: '如果方便' },
    { t: 'en el centro', z: '在市中心' },
    { t: 'ahora', z: '现在' },
    { t: 'muchas gracias', z: '非常感谢' }
  ],
  sceneWords: [
    ['cómo estás hoy','buenos días','buenas noches','ponernos al día','tu ayuda','un momento','cuidarte bien','buen fin de semana'],
    ['mi nombre','mi trabajo','mi ciudad','mis aficiones','estudiar español','mi contacto','mi experiencia','mi meta'],
    ['un café solo','un café con leche','un zumo de naranja','un cruasán','un té oolong','un café sin azúcar','leche de avena','pan con queso'],
    ['el plato recomendado','pollo asado','pasta con mariscos','ensalada fresca','una sopa caliente','sin cebolla','la cuenta','para llevar'],
    ['el estado del pedido','la hora de entrega','la portería','el código de entrega','un artículo que falta','el paquete','el coste de envío','otra dirección'],
    ['manzanas frescas','leche ecológica','huevos locales','arroz y frijoles','tomates y pepinos','pan tostado','la oferta','una bolsa reciclable'],
    ['esta chaqueta','una talla más grande','el probador','el descuento','pagar con tarjeta','el recibo digital','la devolución','papel de regalo'],
    ['las ocho de la mañana','el mediodía','las tres de la tarde','las siete de la noche','el miércoles','el viernes','el próximo finde','salir puntual'],
    ['un día soleado','lluvia ligera','brisa fresca','protector solar','cielo nublado','abrigo ligero','paraguas','mucha humedad'],
    ['el metro más cercano','seguir recto','girar a la derecha','cruzar el paso','frente a la plaza','a la izquierda','cinco minutos a pie','la salida principal'],
    ['la línea de autobús','el primer metro','el transbordo','recargar la tarjeta','el horario','ir al centro','el último tren','el precio del billete'],
    ['la puerta de embarque','el mostrador','facturar maleta','el control','un vuelo retrasado','asiento de ventana','la cinta de equipaje','ida y vuelta'],
    ['la reserva','el check-in','salir más tarde','la clave wifi','dos toallas más','el desayuno incluido','guardar maletas','el aire acondicionado'],
    ['este piso','con muebles','cerca del metro','la fianza','luz y agua','la comunidad','barrio tranquilo','mascotas permitidas'],
    ['la ducha','el fregadero','la cerradura','el enchufe','el aire acondicionado','el router wifi','la bombilla','un técnico'],
    ['el límite de envío','el extracto','la factura','la comisión','bloquear tarjeta','el tipo de cambio','el justificante','pagar por móvil'],
    ['dolor de cabeza','molestia de garganta','medicamento','alergia','cita médica','receta médica','tarjeta sanitaria','agua tibia'],
    ['cambiar la cita','el jueves por la mañana','trámite online','los documentos','recoger el papel','coger turno','el mensaje','el seguimiento'],
    ['el desayuno','llevar a la familia','videollamada','cena familiar','limpiar el salón','pasear por el parque','llamar a mis padres','descansar'],
    ['mala señal','hablar más despacio','repetir otra vez','confirmar por chat','devolver llamada','esperar un momento','deletrear bien','un recado'],
    ['el calendario','próximos pasos','compartir pantalla','el informe','necesidad del cliente','las notas','el objetivo clave','terminar antes'],
    ['mucha alegría','gran alivio','sorpresa','mucho orgullo','estar tranquilo','total comprensión','gran ilusión','sincera gratitud'],
    ['cena del viernes','café juntos','el partido','barbacoa','restaurante nuevo','una película','una foto','quedar otro día'],
    ['música pop','pódcast','fotografía','repostería casera','cine clásico','relatos cortos','jerga diaria','correr despacio'],
    ['fuerza','cardio','estiramientos','clase de yoga','abdominales','beber agua','plan de entreno','un monitor'],
    ['pasear al perro','baño para mascota','comida de perro','vacunas','veterinario','un cachorro','hora de juego','peluquería canina'],
    ['cortar puntas','un poco más corto','lavar y peinar','estilo natural','arreglar cejas','tinte suave','pedir hora','corte fresco'],
    ['camisa blanca','ropa oscura','edredón','en frío','planchado','quitar mancha','sábanas limpias','recoger el viernes'],
    ['enviar paquete','cosa frágil','número de envío','seguro','mover muebles','cajas y cinta','dirección nueva','el comprobante'],
    ['llenar el depósito','revisar neumáticos','el parabrisas','cambio de aceite','aparcamiento','el peaje','la ruta','lavado exterior'],
    ['agua de coco','hamaca y sombrilla','crema solar','la puesta de sol','chanclas','brisa marina','paseo marítimo','pícnic'],
    ['aceite de oliva','ajo fresco','pimienta negra','verduras al horno','pastel de frutas','sopa casera','desayuno sano','receta de cena'],
    ['datos móviles','punto wifi','poca batería','actualización','borrar caché','bluetooth','copia de seguridad','otro cable'],
    ['práctica oral','apuntes','tarjetas de vocabulario','escucha','trabajo en grupo','repaso de examen','dudas en clase','meta de estudio'],
    ['deberes','cuento de noche','lavar dientes','juego al aire libre','almuerzo sano','dormir pronto','recoger al niño','animar mucho'],
    ['llamar a policía','ambulancia','pasaporte perdido','pedir ayuda','móvil robado','bomberos','avisar a familia','botiquín'],
    ['reembolso','número de caso','cargo doble','defecto','cancelar plan','cambio inmediato','supervisor','respuesta'],
    ['tarta de cumpleaños','mucha salud','regalo sorpresa','velas','foto de grupo','invitación','un gran año','un brindis'],
    ['foto del paisaje','vertical','horizontal','buena luz','una más','monumento','una sonrisa','foto original'],
    ['fiesta local','comida típica','música en vivo','mercadillo','costumbres','casco antiguo','expresiones','cultura local']
  ],
  dict: [
    { id: 'es_d1', word: 'vale', pos: 'interj.', zh: '好的；行；没问题', ipa_hint: 'BA-le', usage: '西班牙日常第一高频口语，等同于英文 okay！', collocations: ['vale, perfecto', '¡vale!'], example_pt: 'Vale, nos vemos mañana a las cinco.', example_zh: '好嘞，明天五点见。' },
    { id: 'es_d2', word: 'quedar', pos: 'v.', zh: '约见面；剩下', ipa_hint: 'ke-DAR', usage: 'quedar con amigos = 约朋友见面！', collocations: ['quedar para café', 'quedamos a las seis'], example_pt: '¿Quedamos este sábado por la tarde?', example_zh: '咱们这周六下午约吗？' },
    { id: 'es_d3', word: 'por favor', pos: 'phr.', zh: '请；麻烦您', ipa_hint: 'por fa-BOR', usage: '礼貌请求句必备，放句首或句尾都自然。', collocations: ['la cuenta, por favor'], example_pt: 'Un café con leche, por favor.', example_zh: '麻烦来一杯拿铁。' },
    { id: 'es_d4', word: 'disculpa / perdone', pos: 'interj.', zh: '打扰一下；抱歉', ipa_hint: 'dis-KUL-pa', usage: '平辈/年轻用 disculpa，正式礼貌用 perdone。', collocations: ['perdone, ¿dónde está...?'], example_pt: 'Perdone, ¿dónde está el metro?', example_zh: '请问地铁站在哪里？' },
    { id: 'es_d5', word: 'llevar', pos: 'v.', zh: '打包；带走；穿着', ipa_hint: 'ye-BAR', usage: 'para llevar = 打包带走（西语世界通用）。', collocations: ['para llevar', 'llevar prisa'], example_pt: '¿Es para tomar aquí o para llevar?', example_zh: '堂食还是打包？' },
    { id: 'es_d6', word: 'echar de menos', pos: 'phr.', zh: '想念', ipa_hint: 'e-char de ME-nos', usage: '西班牙最常见“想念”，等同巴葡 sentir saudade。', collocations: ['te echo de menos'], example_pt: 'Echo mucho de menos a mi familia.', example_zh: '我非常想念我的家人。' },
    { id: 'es_d7', word: 'genial', pos: 'adj.', zh: '超棒；太好了', ipa_hint: 'he-NYAL', usage: '朋友聊天赞美万能词。', collocations: ['¡qué genial!', 'suena genial'], example_pt: '¡Suena genial! Cuenta conmigo.', example_zh: '听起来超棒！算我一个。' },
    { id: 'es_d8', word: 'ahora mismo', pos: 'adv.', zh: '就现在；马上', ipa_hint: 'a-O-ra MIS-mo', usage: '表达立刻处理时超级自然。', collocations: ['lo hago ahora mismo'], example_pt: 'Te mando la dirección ahora mismo.', example_zh: '我马上把地址发你。' }
  ],
  calls: [
    { id: 'es_c1', year: 1, level: 'A1', duration: '约 1 分钟', icon: '☕', mascot: 'sami', color: '#F2B857', deep: '#D49836', sceneTag: '马德里咖啡', title: '点咖啡与可颂', partner: 'Lucía (Camarera)',
      turns: [
        { partner_pt: '¡Hola! Buenos días, ¿qué te pongo hoy?', partner_zh: '你好！早上好，今天想点什么？',
          replies: [
            { pt: 'Hola, un café con leche y un cruasán, por favor.', zh: '你好，一杯拿铁和一个可颂，谢谢。', hint: '经典早餐组合' },
            { pt: 'Buenas, ¿tenéis leche de avena?', zh: '你好，请问有燕麦奶吗？', hint: '先问定制选项' }
          ]
        },
        { partner_pt: 'Claro, ¿para tomar aquí o para llevar?', partner_zh: '当然，堂食还是打包？',
          replies: [
            { pt: 'Para llevar, muchas gracias.', zh: '打包带走，非常感谢。', hint: 'para llevar' },
            { pt: 'Para tomar aquí, ¿tenéis wifi?', zh: '堂食，请问有 Wi-Fi 吗？', hint: '堂食' }
          ]
        }
      ]
    },
    { id: 'es_c2', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🧭', mascot: 'leo', color: '#6AC3F0', deep: '#49A3D4', sceneTag: '问路出行', title: '询问地铁与公交', partner: 'Carlos (Local)',
      turns: [
        { partner_pt: 'Dime, ¿en qué puedo ayudarte?', partner_zh: '说吧，有什么能帮你的？',
          replies: [
            { pt: 'Perdone, ¿dónde está la estación de metro más cercana?', zh: '请问最近的地铁站在哪儿？', hint: '礼貌问路' },
            { pt: '¿Este autobús pasa por el centro?', zh: '这趟公交经过市中心吗？', hint: '确认路线' }
          ]
        },
        { partner_pt: 'Sigue todo recto y gira a la derecha en la plaza.', partner_zh: '一直直走，到广场右转就到。',
          replies: [
            { pt: '¡Vale, muchas gracias! Buen día.', zh: '好嘞，非常感谢！祝今天愉快。', hint: '西班牙高频 vale' },
            { pt: '¿Está muy lejos a pie?', zh: '走路过去远吗？', hint: '确认步行距离' }
          ]
        }
      ]
    }
  ]
};

export const FR_PACK = {
  id: 'fr-FR', shortLabel: '法语', fullLabel: '法语', ttsLang: 'fr-FR', badge: 'FR · 巴黎日常实用',
  hintLabel: 'fr-FR 原声发音 · 注意鼻化元音与优雅联诵',
  pastel: { bg: '#EEF4FF', bd: '#C9DAFA', ink: '#23447A', node: '#6E9BE8', deep: '#4A77C7' },
  desc: '40 大生活细场景、20,480 句地道法语表达、法语字典自动入回炉、通话与 4 款小游戏全配套！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'Je voudrais', z: '我想要', reg: '礼貌' },
    { t: "J'ai besoin de", z: '我需要', reg: '日常' },
    { t: 'Pouvez-vous aider pour', z: '能帮忙处理', reg: '礼貌' },
    { t: 'Je cherche', z: '我在找', reg: '日常' },
    { t: 'Est-ce que vous avez', z: '请问您有', reg: '礼貌' },
    { t: 'Je vais vérifier', z: '我去核查', reg: '日常' },
    { t: 'Je préfère', z: '我更偏好', reg: '日常' },
    { t: 'On peut voir', z: '咱们能看看', reg: '口语' }
  ],
  tails: [
    { t: "s'il vous plaît", z: '劳驾您' },
    { t: "aujourd'hui", z: '今天' },
    { t: 'cet après-midi', z: '今天下午' },
    { t: 'sans urgence', z: '不着急' },
    { t: 'si possible', z: '如果方便' },
    { t: 'au centre-ville', z: '在市中心' },
    { t: 'maintenant', z: '现在' },
    { t: 'merci beaucoup', z: '非常感谢' }
  ],
  sceneWords: [
    ['comment allez-vous','bonjour','bonsoir','se retrouver','votre aide','un instant','prendre soin','bon week-end'],
    ['mon prénom','mon métier','ma ville','mes loisirs','apprendre le français','mon contact','mon expérience','mon objectif'],
    ['un café allongé','un café crème','un jus d’orange','un croissant','un thé oolong','un café sans sucre','du lait d’avoine','un pain au fromage'],
    ['le plat conseillé','poulet rôti','pâtes aux fruits de mer','salade fraîche','une soupe chaude','sans oignons','l’addition','à emporter'],
    ['le suivi du colis','l’heure de livraison','le gardien','le code de retrait','un article manquant','l’emballage','les frais','une autre adresse'],
    ['des pommes fraîches','du lait bio','des œufs locaux','du riz','tomates et concombres','du pain grillé','la promotion','un sac réutilisable'],
    ['cette veste','une taille au-dessus','la cabine d’essayage','la réduction','payer sans contact','le ticket numérique','le retour','un paquet cadeau'],
    ['huit heures','midi','quinze heures','dix-neuf heures','mercredi','vendredi','le week-end prochain','partir à l’heure'],
    ['un beau soleil','une averse','une brise fraîche','la crème solaire','un ciel nuageux','un manteau léger','un parapluie','un temps humide'],
    ['le métro le plus proche','tout droit','à droite au feu','le passage piéton','en face de la place','à gauche','cinq minutes à pied','la sortie principale'],
    ['la ligne de bus','le premier métro','la correspondance','recharger le pass','les horaires','aller au centre','le dernier train','le prix du ticket'],
    ['la porte d’embarquement','le comptoir','enregistrer la valise','la sécurité','un vol retardé','un siège fenêtre','le tapis bagages','aller-retour'],
    ['la réservation','le check-in','départ tardif','le mot de passe wifi','deux serviettes','le petit-déjeuner','la bagagerie','la climatisation'],
    ['cet appartement','meublé','près du métro','la caution','eau et électricité','les charges','quartier calme','animaux acceptés'],
    ['la douche','l’évier','la serrure','la prise','la clim','le routeur wifi','l’ampoule','un technicien'],
    ['le plafond de virement','le relevé','la facture','les frais','bloquer la carte','le taux de change','le justificatif','payer par mobile'],
    ['un mal de tête','mal à la gorge','un médicament','une allergie','rendez-vous médical','une ordonnance','la carte vitale','de l’eau tiède'],
    ['changer l’heure','jeudi matin','en ligne','les documents','retirer le dossier','un ticket','le SMS','le suivi'],
    ['le petit-déjeuner','emmener la famille','un appel vidéo','le dîner','ranger le salon','marcher au parc','mes parents','se reposer'],
    ['un mauvais réseau','parler plus lentement','répéter','confirmer par message','rappeler plus tard','patienter','épeler le nom','un message'],
    ['le planning','les prochaines étapes','partager l’écran','le rapport','le besoin client','le compte rendu','l’objectif','finir tôt'],
    ['grande joie','soulagement','surprise','fierté','rester calme','compréhension','impatience','gratitude'],
    ['dîner vendredi','un café','le match','barbecue','nouveau resto','un film','une photo','une prochaine fois'],
    ['musique pop','un podcast','la photo','la pâtisserie','cinéma classique','nouvelles','argot courant','jogging'],
    ['musculation','course légère','étirements','cours de yoga','abdos','boire de l’eau','programme','un coach'],
    ['promener le chien','bain du chien','croquettes','vaccins','vétérinaire','un chiot','temps de jeu','toilettage'],
    ['couper les pointes','plus court','shampoing brushing','style naturel','les sourcils','coloration','un rendez-vous','coupe fraîche'],
    ['chemise blanche','linge foncé','couette','à froid','repassage','détacher','draps propres','retrait vendredi'],
    ['envoyer un colis','objet fragile','numéro de suivi','assurance','déménager','cartons','nouvelle adresse','reçu signé'],
    ['faire le plein','pression des pneus','pare-brise','vidange','stationnement','péage','itinéraire','lavage auto'],
    ['eau de coco','transat et parasol','crème solaire','coucher de soleil','tongs','air marin','promenade','pique-nique'],
    ['huile d’olive','ail frais','poivre noir','légumes rôtis','gâteau aux fruits','soupe maison','petit-déj sain','recette du soir'],
    ['forfait mobile','partage de connexion','batterie faible','mise à jour','vider le cache','bluetooth','sauvegarde','autre câble'],
    ['pratique orale','notes de grammaire','cartes mémoire','écoute','travail de groupe','révisions','question en cours','objectif'],
    ['devoirs','histoire du soir','se brosser les dents','jeux dehors','déjeuner sain','dormir tôt','chercher l’enfant','encourager'],
    ['appeler la police','ambulance','papiers perdus','demander l’aide','téléphone volé','pompiers','prévenir la famille','trousse de secours'],
    ['remboursement','numéro de dossier','double débit','produit défectueux','résilier','échange immédiat','responsable','réponse rapide'],
    ['gâteau d’anniversaire','santé','cadeau surprise','bougies','photo de groupe','invitation','belle année','trinquer'],
    ['photo paysage','format vertical','format horizontal','belle lumière','une autre','monument','sourire','photo originale'],
    ['fête locale','cuisine typique','musique live','marché de rue','coutumes','vieux quartier','expressions','culture locale']
  ],
  dict: [
    { id: 'fr_d1', word: 'bonjour', pos: 'interj.', zh: '你好（白天礼貌必说！）', ipa_hint: 'bon-ZHUR', usage: '在法国进店/问路/电梯永远先说 Bonjour！', collocations: ['bonjour madame', 'bonjour monsieur'], example_pt: 'Bonjour ! Je voudrais un croissant.', example_zh: '您好！我想要一个牛角面包。' },
    { id: 'fr_d2', word: "s'il vous plaît", pos: 'phr.', zh: '请；劳驾您', ipa_hint: 'sil vu PLE', usage: '礼貌灵魂短语；对朋友亲近可用 s’il te plaît。', collocations: ["l'addition, s'il vous plaît"], example_pt: 'Un café allongé, s’il vous plaît.', example_zh: '麻烦一杯美式咖啡。' },
    { id: 'fr_d3', word: 'd’accord', pos: 'interj.', zh: '好的；同意', ipa_hint: 'da-KOR', usage: '法语日常最常用的“好/行”。', collocations: ["c'est d'accord", 'd’accord, merci'], example_pt: 'D’accord, on se retrouve à midi.', example_zh: '好的，咱们中午见。' },
    { id: 'fr_d4', word: 'excusez-moi', pos: 'interj.', zh: '打扰一下；抱歉', ipa_hint: 'ek-skü-ze MWA', usage: '问路或借过必备。', collocations: ['excusez-moi, où est...?'], example_pt: 'Excusez-moi, où est le métro ?', example_zh: '打扰一下，地铁站在哪？' },
    { id: 'fr_d5', word: 'à emporter', pos: 'phr.', zh: '打包带走', ipa_hint: 'a an-por-TE', usage: '对应 sur place（堂食）。', collocations: ['sur place ou à emporter'], example_pt: 'C’est à emporter, merci beaucoup.', example_zh: '打包带走，非常感谢。' },
    { id: 'fr_d6', word: 'tu me manques', pos: 'phr.', zh: '我想你了', ipa_hint: 'tü me MANK', usage: '注意法语主宾语顺序与中文相反！', collocations: ['vous me manquez'], example_pt: 'Ma famille me manque beaucoup.', example_zh: '我非常想念家人。' }
  ],
  calls: [
    { id: 'fr_c1', year: 1, level: 'A1', duration: '约 1 分钟', icon: '🥐', mascot: 'arara', color: '#6E9BE8', deep: '#4A77C7', sceneTag: '巴黎面包店', title: '点可颂与咖啡', partner: 'Claire (Boulangère)',
      turns: [
        { partner_pt: 'Bonjour ! Que puis-je vous servir aujourd’hui ?', partner_zh: '您好！今天想点些什么？',
          replies: [
            { pt: 'Bonjour ! Je voudrais un croissant et un café crème, s’il vous plaît.', zh: '您好！请给我一个可颂和一杯奶咖。', hint: '先说 Bonjour 超加分！' },
            { pt: 'Bonjour, est-ce que vous avez du thé ?', zh: '您好，请问有茶吗？', hint: '礼貌询问' }
          ]
        },
        { partner_pt: 'Très bien, sur place ou à emporter ?', partner_zh: '好的，这里吃还是打包？',
          replies: [
            { pt: 'À emporter, merci beaucoup !', zh: '打包带走，非常感谢！', hint: 'à emporter' },
            { pt: 'Sur place, s’il vous plaît.', zh: '堂食，谢谢。', hint: 'sur place' }
          ]
        }
      ]
    },
    { id: 'fr_c2', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🚇', mascot: 'leo', color: '#72D1BE', deep: '#4DB19D', sceneTag: '地铁问路', title: '询问地铁站方向', partner: 'Lucas (Passant)',
      turns: [
        { partner_pt: 'Oui, bonjour ! Je vous écoute.', partner_zh: '您好，请讲！',
          replies: [
            { pt: 'Excusez-moi, où est la station de métro la plus proche ?', zh: '打扰一下，最近的地铁站在哪？', hint: '经典问路' },
            { pt: 'Est-ce que ce bus va au centre-ville ?', zh: '这趟公交去市中心吗？', hint: '确认路线' }
          ]
        },
        { partner_pt: 'C’est tout droit, puis tournez à droite au feu.', partner_zh: '一直直走，红绿灯右转就到。',
          replies: [
            { pt: 'D’accord, merci beaucoup ! Bonne journée.', zh: '好的，非常感谢！祝今天愉快。', hint: '礼貌告别' },
            { pt: 'C’est à combien de minutes à pied ?', zh: '走路大概要几分钟？', hint: '确认时间' }
          ]
        }
      ]
    }
  ]
};

export const IT_PACK = {
  id: 'it-IT', shortLabel: '意语', fullLabel: '意大利语', ttsLang: 'it-IT', badge: 'IT · 意式生活实用',
  hintLabel: 'it-IT 原声发音 · 元音饱满旋律感十足',
  pastel: { bg: '#EFF9F1', bd: '#C4E8CB', ink: '#225E32', node: '#67BE7C', deep: '#459B5A' },
  desc: '40 大生活细场景、20,480 句旋律优美的意大利语、意语字典自动入回炉、通话与 4 款小游戏全配套！',
  compose: (a, b, c) => `${a} ${b}, ${c}.`,
  composeZh: (a, b, c) => `${c}，${a}${b}。`,
  intents: [
    { t: 'Vorrei', z: '我想要', reg: '礼貌' },
    { t: 'Ho bisogno di', z: '我需要', reg: '日常' },
    { t: 'Può aiutarmi con', z: '能帮我处理', reg: '礼貌' },
    { t: 'Sto cercando', z: '我在找', reg: '日常' },
    { t: 'Avete', z: '请问有', reg: '日常' },
    { t: 'Controllo', z: '我去核对', reg: '日常' },
    { t: 'Preferisco', z: '我更喜欢', reg: '口语' },
    { t: 'Possiamo vedere', z: '咱们看看', reg: '日常' }
  ],
  tails: [
    { t: 'per favore', z: '麻烦您' },
    { t: 'oggi stesso', z: '就在今天' },
    { t: 'questo pomeriggio', z: '今天下午' },
    { t: 'con calma', z: '不急慢慢来' },
    { t: 'se possibile', z: '如果方便' },
    { t: 'in centro', z: '在市中心' },
    { t: 'adesso', z: '现在' },
    { t: 'grazie mille', z: '非常感谢' }
  ],
  sceneWords: [
    ['come stai oggi','buongiorno','buonasera','rivederci','il tuo aiuto','un attimo','stare bene','buon fine settimana'],
    ['il mio nome','il mio lavoro','la mia città','i miei hobby','imparare l’italiano','il mio contatto','la mia esperienza','il mio obiettivo'],
    ['un caffè espresso','un cappuccino','un succo d’arancia','un cornetto','un tè','caffè senza zucchero','latte d’avena','pane al formaggio'],
    ['il piatto del giorno','pollo arrosto','pasta ai frutti di mare','insalata fresca','una zuppa calda','senza cipolla','il conto','da portar via'],
    ['lo stato dell’ordine','l’orario di consegna','la portineria','il codice di ritiro','un articolo mancante','la confezione','la spedizione','un altro indirizzo'],
    ['mele fresche','latte bio','uova locali','riso e fagioli','pomodori','pane tostato','l’offerta','una borsa'],
    ['questa giacca','una taglia più grande','il camerino','lo sconto','pagare con carta','la ricevuta digitale','il reso','confezione regalo'],
    ['le otto','mezzogiorno','le tre del pomeriggio','le sette di sera','mercoledì','venerdì','prossimo weekend','in orario'],
    ['bel sole','pioggia','brezza fresca','crema solare','nuvoloso','giacca leggera','ombrello','umidità'],
    ['la metro vicina','sempre dritto','a destra al semaforo','le strisce','di fronte alla piazza','a sinistra','cinque minuti','l’uscita principale'],
    ['la linea bus','la prima metro','il cambio','ricarica tessera','gli orari','verso il centro','l’ultimo treno','il biglietto'],
    ['il gate','il check-in','imbarco bagaglio','i controlli','volo in ritardo','posto finestrino','nastro bagagli','andata e ritorno'],
    ['la prenotazione','il check-in','check-out tardi','password wifi','due asciugamani','la colazione','deposito bagagli','aria condizionata'],
    ['questo appartamento','arredato','vicino alla metro','la cauzione','bollette','condominio','quartiere tranquillo','animali ammessi'],
    ['la doccia','il lavandino','la serratura','la presa','il condizionatore','il router','la lampadina','un tecnico'],
    ['il limite bonifico','l’estratto conto','la fattura','commissioni','bloccare la carta','tasso di cambio','ricevuta','pagamento mobile'],
    ['mal di testa','mal di gola','medicina','allergia','visita medica','ricetta','tessera sanitaria','acqua tiepida'],
    ['spostare visita','giovedì mattina','online','i documenti','ritiro documento','prendere il numero','conferma SMS','lo stato'],
    ['la colazione','accompagnare la famiglia','videochiamata','cena insieme','pulire il soggiorno','passeggiata al parco','i genitori','riposare'],
    ['poco segnale','parlare più piano','ripetere','confermare in chat','richiamare','aspettare','compitare','un messaggio'],
    ['il calendario','prossimi passi','condividere schermo','il report','richiesta cliente','il verbale','l’obiettivo','chiudere prima'],
    ['gioia','sollievo','sorpresa','orgoglio','calma','comprensione','entusiasmo','gratitudine'],
    ['cena di venerdì','un caffè','la partita','grigliata','nuovo locale','un film','una foto','alla prossima'],
    ['musica pop','podcast','fotografia','dolci fatti in casa','cinema classico','racconti','modi di dire','corsa lenta'],
    ['palestra','corsa','stretching','yoga','addominali','acqua','scheda','personal trainer'],
    ['passeggiata cane','bagnetto','crocchette','vaccini','veterinario','cucciolo','gioco','toelettatura'],
    ['spuntare i capelli','più corto','piega','stile naturale','sopracciglia','tinta','appuntamento','taglio fresco'],
    ['camicia bianca','capi scuri','piumone','acqua fredda','stiratura','macchie','lenzuola','ritiro venerdì'],
    ['spedire pacco','fragile','codice tracking','assicurazione','trasloco','scatole','nuovo indirizzo','ricevuta firmata'],
    ['fare il pieno','pressione gomme','parabrezza','olio','parcheggio','pedaggio','percorso','autolavaggio'],
    ['acqua di cocco','lettino e ombrellone','crema solare','tramonto','ciabatte','brezza marina','lungomare','picnic'],
    ['olio d’oliva','aglio fresco','pepe nero','verdure arrosto','torta alla frutta','zuppa calda','colazione sana','ricetta'],
    ['dati mobili','hotspot','batteria scarica','aggiornamento','cache','bluetooth','backup','altro cavo'],
    ['pratica orale','appunti','flashcard','ascolto','gruppo','ripasso','domande','obiettivo'],
    ['compiti','storia della buonanotte','lavare i denti','aria aperta','pranzo sano','dormire presto','prendere i bimbi','complimenti'],
    ['polizia','ambulanza','documenti persi','aiuto','telefono rubato','vigili del fuoco','chiamare famiglia','primo soccorso'],
    ['rimborso','numero pratica','doppio addebito','prodotto rotto','disdire','cambio rapido','responsabile','risposta'],
    ['torta','salute','regalo','candele','foto di gruppo','invito','buon anno','brindisi'],
    ['panorama','verticale','orizzontale','buona luce','un’altra','monumento','sorriso','originale'],
    ['festa locale','piatti tipici','musica dal vivo','mercatino','usanze','centro storico','detti locali','cultura']
  ],
  dict: [
    { id: 'it_d1', word: 'perfetto', pos: 'adj./interj.', zh: '完美；太好了', ipa_hint: 'per-FET-to', usage: '同意安排或夸奖时的超高频口头禅。', collocations: ['perfetto, grazie!'], example_pt: 'Perfetto, ci vediamo alle sette!', example_zh: '完美，咱们七点见！' },
    { id: 'it_d2', word: 'prego', pos: 'interj.', zh: '不客气；请；您说', ipa_hint: 'PRE-go', usage: '意大利语最万能的礼貌词：回谢谢、请进、您点什么都用它！', collocations: ['prego, si accomodi'], example_pt: '— Grazie mille! — Prego!', example_zh: '— 非常感谢！— 不客气！' },
    { id: 'it_d3', word: 'il conto', pos: 'n.m.', zh: '账单', ipa_hint: 'il KON-to', usage: '餐厅结账：Il conto, per favore.', collocations: ['pagare il conto'], example_pt: 'Scusi, il conto per favore.', example_zh: '打扰一下，麻烦结账。' },
    { id: 'it_d4', word: 'allora', pos: 'adv.', zh: '那么；话说', ipa_hint: 'al-LO-ra', usage: '意大利人讲话最爱用的连接词，用来开启或转场！', collocations: ['allora, andiamo'], example_pt: 'Allora, che cosa prendi?', example_zh: '那么，你要点什么？' },
    { id: 'it_d5', word: 'da portar via', pos: 'phr.', zh: '打包带走', ipa_hint: 'da por-tar VI-a', usage: '咖啡馆/披萨店打包常用。', collocations: ['pizza da portar via'], example_pt: 'Due cornetti da portar via, grazie.', example_zh: '两个可颂打包，谢谢。' },
    { id: 'it_d6', word: 'magari', pos: 'interj.', zh: '要是能那样就好了！', ipa_hint: 'ma-GA-ri', usage: '充满情绪与期待的地道表达。', collocations: ['magari!'], example_pt: '— Andiamo al mare? — Magari!', example_zh: '— 去海边玩？— 那敢情好啊！' }
  ],
  calls: [
    { id: 'it_c1', year: 1, level: 'A1', duration: '约 1 分钟', icon: '☕', mascot: 'mia', color: '#67BE7C', deep: '#459B5A', sceneTag: '罗马咖啡吧', title: '点卡布奇诺与可颂', partner: 'Giulia (Barista)',
      turns: [
        { partner_pt: 'Buongiorno! Prego, cosa desidera?', partner_zh: '早上好！请说，您想要什么？',
          replies: [
            { pt: 'Buongiorno, vorrei un cappuccino e un cornetto, per favore.', zh: '早！我要一杯卡布奇诺和一个可颂，谢谢。', hint: 'vorrei 礼貌想要' },
            { pt: 'Un caffè espresso al banco, grazie.', zh: '吧台来一杯浓缩咖啡，谢谢。', hint: '意式站吧喝更便宜！' }
          ]
        },
        { partner_pt: 'Subito! Qui o da portar via?', partner_zh: '马上就好！这里喝还是打包？',
          replies: [
            { pt: 'Da portar via, grazie mille!', zh: '打包带走，非常感谢！', hint: 'da portar via' },
            { pt: 'Qui, grazie! Dove è la cassa?', zh: '这里喝谢谢！收银台在哪里？', hint: '问买单处' }
          ]
        }
      ]
    },
    { id: 'it_c2', year: 1, level: 'A2', duration: '约 1.5 分钟', icon: '🍝', mascot: 'leo', color: '#F5B567', deep: '#D89646', sceneTag: '餐厅订位', title: '预约今晚双人桌', partner: 'Marco (Ristorante)',
      turns: [
        { partner_pt: 'Pronto, Trattoria Bella Roma, buonasera!', partner_zh: '喂，Bella Roma 餐厅，晚上好！',
          replies: [
            { pt: 'Buonasera, vorrei prenotare un tavolo per due alle otto.', zh: '晚上好，我想订今晚八点两人桌。', hint: 'tavolo per due' },
            { pt: 'Avete posto questa sera sul tardi?', zh: '今晚晚点还有位置吗？', hint: '询问空位' }
          ]
        },
        { partner_pt: 'Perfetto, a che nome?', partner_zh: '完美，请问留哪个名字？',
          replies: [
            { pt: 'A nome Yan, grazie mille!', zh: '留 Yan 就好，非常感谢！', hint: 'a nome + 名字' },
            { pt: 'Yan. Accettate carte di credito?', zh: 'Yan。请问收信用卡吗？', hint: '顺便问支付' }
          ]
        }
      ]
    }
  ]
};
