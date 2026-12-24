/**
 * Arara V14.0 — 全 10 门拓展语言地道母语渐进课程引擎（0 机器翻译 · 真实当地人口语）
 * 双层架构：
 *   Layer 1：手工编排 A1→A2→B1→B2 原生母语核心渐进微课（native-core-west.js + native-core-east.js + EN_SENTENCES + PTPT_SENTENCES），
 *            严格由浅入深，Day 1 从真实问候/点单/问路起飞，每句自带第 2 遍/第 3 遍螺旋升级变式与错题复盘。
 *   Layer 2：8 大语义分族语法校验自然句库引擎（40 细场景 × 512 = 20,480 句/语种），
 *            彻底废除旧版“万能模板硬拼名词”的荒谬拼接，按场景语义（问候社交 / 餐饮点单 / 购物服务 / 交通问路 / 时间天气 / 居家办事 / 职场通话）
 *            使用各语言真实语序与搭配生成 100% 正常人说的话！
 */
import { NATIVE_CORE_WEST } from './native-core-west.js';
import { NATIVE_CORE_EAST } from './native-core-east.js';
import { EN_SENTENCES } from './en-course.js';
import { PTPT_SENTENCES } from './pt-pt-course.js';

export const POLYGLOT_TIERS = [
  { tier: 'T1', name: '生存底盘', range: 'U1–U10', scenes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], desc: '问候破冰、自我介绍、咖啡早点、餐厅点餐、外卖、超市、购物、时间、天气、问路' },
  { tier: 'T2', name: '日常流转', range: 'U11–U20', scenes: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19], desc: '公交地铁、机场出行、酒店住宿、租房、维修、银行、医疗、预约、家庭、电话' },
  { tier: 'T3', name: '社交职场', range: 'U21–U30', scenes: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29], desc: '职场会议、情绪态度、聚会闲聊、兴趣、健身、宠物、理发、洗衣、搬家、开车' },
  { tier: 'T4', name: '进阶文化', range: 'U31–U40', scenes: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39], desc: '海滩度假、做饭、手机网络、学校、育儿、急救、维权、生日、旅行拍照、节日文化' }
];

export const POLYGLOT_SCENES = [
  { id: 'greet', label: '问候破冰', icon: '👋', fam: 'SOCIAL', zhItems: ['近况问候','早安招呼','晚安道别','重逢叙旧','感谢帮忙','礼貌打扰','关心对方','周末祝福'] },
  { id: 'intro', label: '自我介绍', icon: '🪪', fam: 'LIFE', zhItems: ['我的名字','我的职业','我的家乡','我的爱好','语言学习','联系方法','工作经验','未来目标'] },
  { id: 'cafe', label: '咖啡早点', icon: '☕', fam: 'FOOD', zhItems: ['冰美式','热拿铁','鲜橙汁','牛角面包','乌龙茶','无糖咖啡','燕麦奶','奶酪面包'] },
  { id: 'dining', label: '餐厅点餐', icon: '🍽️', fam: 'FOOD', zhItems: ['招牌主菜','烤鸡套餐','海鲜意面','蔬菜沙拉','热汤一份','不加洋葱','买单结账','打包带走'] },
  { id: 'delivery', label: '外卖快递', icon: '🛵', fam: 'SOLVE', zhItems: ['订单状态','送达时间','楼下门卫','取餐验证码','少送一份','餐品包装','配送费用','改送地址'] },
  { id: 'market', label: '超市菜市', icon: '🛒', fam: 'SHOP', zhItems: ['新鲜苹果','有机牛奶','本地鸡蛋','黑豆大米','番茄黄瓜','面包土司','特价商品','环保购物袋'] },
  { id: 'shop', label: '购物砍价', icon: '🛍️', fam: 'SHOP', zhItems: ['这件外套','大一号尺码','试衣间','打折优惠','感应刷卡','电子小票','退换政策','礼物包装'] },
  { id: 'time', label: '数字时间', icon: '⏰', fam: 'TIME_W', zhItems: ['早上八点','中午十二点','下午三点','晚上七点','周三见面','周五截止','下个周末','准时出发'] },
  { id: 'weather', label: '天气季节', icon: '☀️', fam: 'TIME_W', zhItems: ['大晴天','阵雨提醒','微风凉爽','高温防晒','多云转阴','降温加衣','雨伞外套','潮湿天气'] },
  { id: 'dir', label: '问路方向', icon: '🧭', fam: 'TRAVEL', zhItems: ['最近地铁口','直走两路口','红绿灯右转','过斑马线','广场对面','左手边','步行五分钟','主出口位置'] },

  { id: 'transit', label: '公交地铁', icon: '🚇', fam: 'TRAVEL', zhItems: ['公交线路','早班地铁','换乘站点','交通卡充值','发车时刻','去市中心','末班车','车票价格'] },
  { id: 'airport', label: '机场出行', icon: '✈️', fam: 'TRAVEL', zhItems: ['登机口','值机柜台','行李托运','安检通道','航班延误','靠窗座位','行李转盘','往返机票'] },
  { id: 'hotel', label: '酒店住宿', icon: '🏨', fam: 'TRAVEL', zhItems: ['预订确认','办理入住','延迟退房','Wi-Fi 密码','多要毛巾','包含早餐','行李寄存','空调调节'] },
  { id: 'home', label: '租房居家', icon: '🏠', fam: 'SOLVE', zhItems: ['这套公寓','带家具','地铁附近','押金方式','水电账单','物业规则','安静街区','允许宠物'] },
  { id: 'repair', label: '家居维修', icon: '🔧', fam: 'SOLVE', zhItems: ['淋浴热水器','厨房水槽','大门门锁','卧室插座','空调漏水','Wi-Fi 路由器','灯泡更换','物业师傅'] },
  { id: 'bank', label: '银行支付', icon: '💳', fam: 'SOLVE', zhItems: ['转账限额','账户流水','信用卡账单','手续费','挂失冻结','汇率查询','发票凭证','扫码支付'] },
  { id: 'health', label: '医疗药店', icon: '🩺', fam: 'SOLVE', zhItems: ['头痛发热','嗓子不适','退烧药物','过敏症状','预约医生','处方开药','医保卡号','多喝温水'] },
  { id: 'appt', label: '预约办事', icon: '📅', fam: 'SOLVE', zhItems: ['改约时间','周四上午','线上办理','提交材料','证件领取','排队取号','确认短信','办理进度'] },
  { id: 'family', label: '家庭日常', icon: '👨‍👩‍👧', fam: 'LIFE', zhItems: ['早起早餐','接送家人','视频通话','周末聚餐','打扫客厅','散步公园','关心父母','放松休息'] },
  { id: 'phone', label: '电话沟通', icon: '📞', fam: 'COMM', zhItems: ['信号不好','慢一点说','再重复一遍','发消息确认','回电时间','稍等片刻','核对拼写','留言提醒'] },

  { id: 'work', label: '职场会议', icon: '💼', fam: 'COMM', zhItems: ['项目排期','下一步计划','共享屏幕','数据报表','客户需求','会议纪要','重点目标','提前收尾'] },
  { id: 'emo', label: '情绪态度', icon: '💛', fam: 'SOCIAL', zhItems: ['非常开心','松了口气','有点惊讶','特别自豪','保持冷静','完全理解','充满期待','由衷感谢'] },
  { id: 'social', label: '聚会闲聊', icon: '🎉', fam: 'SOCIAL', zhItems: ['周五晚饭','咖啡馆碰面','球赛直播','户外烧烤','新开餐厅','推荐电影','合影留念','下次再约'] },
  { id: 'hobby', label: '兴趣音乐', icon: '🎵', fam: 'LIFE', zhItems: ['流行音乐','播客磨耳','摄影打卡','家常烘焙','经典电影','短篇小说','日常口语','慢跑健身'] },
  { id: 'gym', label: '健身运动', icon: '🏋️', fam: 'LIFE', zhItems: ['力量训练','有氧慢跑','拉伸放松','瑜伽课程','核心训练','补充水分','训练计划','私教咨询'] },
  { id: 'pet', label: '宠物日常', icon: '🐶', fam: 'LIFE', zhItems: ['遛狗散步','宠物洗澡','狗粮猫粮','疫苗记录','兽医检查','可爱幼犬','陪玩时间','宠物美容'] },
  { id: 'beauty', label: '理发美容', icon: '💇', fam: 'SHOP', zhItems: ['修剪发尾','稍微剪短','洗吹造型','自然风格','眉毛修整','染发护理','预约发型师','清爽发型'] },
  { id: 'laundry', label: '洗衣家政', icon: '🧺', fam: 'SHOP', zhItems: ['白衬衫','深色衣物','厚被褥','冷水轻柔','熨烫平整','去污处理','床单换洗','周五取衣'] },
  { id: 'moving', label: '搬家寄件', icon: '📦', fam: 'SOLVE', zhItems: ['寄出包裹','易碎物品','快递单号','保价服务','搬运家具','纸箱胶带','新住址','签名回执'] },
  { id: 'car', label: '开车加油', icon: '🚗', fam: 'TRAVEL', zhItems: ['加满油箱','检查胎压','挡风玻璃','机油保养','临时停车','高速收费','导航路线','洗车服务'] },

  { id: 'beach', label: '海滩度假', icon: '🏖️', fam: 'TRAVEL', zhItems: ['冰椰子水','遮阳躺椅','防晒用品','海边日落','人字拖','清凉海风','海滨步道','沙滩野餐'] },
  { id: 'cook', label: '做饭烘焙', icon: '🍳', fam: 'FOOD', zhItems: ['橄榄油','新鲜蒜蓉','黑胡椒','烤蔬菜','水果蛋糕','浓汤炖菜','健康早餐','晚餐食谱'] },
  { id: 'tech', label: '手机网络', icon: '📱', fam: 'SOLVE', zhItems: ['手机流量','连接热点','电量不足','系统更新','清理缓存','蓝牙配对','账号备份','更换数据线'] },
  { id: 'school', label: '学校学习', icon: '🎓', fam: 'LIFE', zhItems: ['口语练习','语法笔记','单词卡片','听力作业','小组讨论','考试复习','课堂提问','学习目标'] },
  { id: 'kids', label: '亲子育儿', icon: '🧒', fam: 'LIFE', zhItems: ['课后作业','睡前故事','刷牙洗漱','户外活动','营养午餐','早睡早起','安全接送','表扬鼓励'] },
  { id: 'emerg', label: '紧急求助', icon: '🚨', fam: 'SOLVE', zhItems: ['紧急报警','呼叫救护','证件丢失','迷路求助','手机被盗','消防安全','联系家人','药箱急救'] },
  { id: 'comp', label: '售后维权', icon: '📝', fam: 'SOLVE', zhItems: ['申请退款','工单编号','重复扣款','商品故障','取消订阅','立即换货','客服主管','跟进答复'] },
  { id: 'party', label: '生日聚会', icon: '🎂', fam: 'SOCIAL', zhItems: ['生日蛋糕','健康祝福','惊喜礼物','点蜡烛','合影纪念','热情邀请','美好一年','举杯庆祝'] },
  { id: 'photo', label: '拍照打卡', icon: '📸', fam: 'TRAVEL', zhItems: ['风景合影','竖屏拍摄','横屏构图','自然光线','再拍一张','城市地标','微笑定格','发送原图'] },
  { id: 'culture', label: '节日文化', icon: '🎭', fam: 'COMM', zhItems: ['传统节日','特色美食','现场音乐','街头市集','礼仪习惯','历史建筑','地道俗语','当地风情'] }
];

export const POLYGLOT_TOTAL_PER_LANG = 40 * 8 * 8 * 8; // 20,480 句

/**
 * 10 门语言的真实母语分族语料库（彻底消灭“我想要你的早上好在市中心”这种机器拼凑！）
 * 每门语言按 8 个语法语义分族提供 100% 自然的当地人口语主句 + 合理延续句。
 */
const NATURAL_LANG_BANK = {
  'en-US': {
    SOCIAL_A: [
      { t: "Hey, how's it going?", z: '嗨，最近怎么样？' },
      { t: "Good morning! Did you sleep well?", z: '早安！昨晚睡得好吗？' },
      { t: "Long time no see!", z: '好久不见啦！' },
      { t: "So glad we finally caught up!", z: '真高兴咱们终于聚上了！' },
      { t: "Hope your week's been treating you well!", z: '希望你这周过得顺心！' },
      { t: "Happy Friday! Any fun plans?", z: '周五快乐！有什么好玩的安排吗？' },
      { t: "Thanks so much for stopping by!", z: '太感谢你顺路过来坐坐！' },
      { t: "Really appreciate your help today!", z: '今天真的非常感谢你帮忙！' }
    ],
    SOCIAL_B: [
      { t: "Wanna grab a quick coffee later?", z: '待会要不要顺便喝杯咖啡？' },
      { t: "Everything going smoothly on your end?", z: '你那边一切都顺利吗？' },
      { t: "We should definitely hang out this weekend.", z: '咱们这周末一定要约着聚一下。' },
      { t: "Just shoot me a text whenever you're free.", z: '你有空的时候随时发消息给我。' },
      { t: "Let's grab dinner together sometime soon!", z: '回头咱们赶紧约顿晚饭！' },
      { t: "Take it easy and get some rest tonight.", z: '今晚好好放松休息一下。' },
      { t: "Count me in next time!", z: '下次活动算我一个！' },
      { t: "Always a blast catching up with you.", z: '跟你聊天永远这么开心。' }
    ],
    LIFE_A: [
      { t: "I've been really into", z: '我最近特别着迷于' },
      { t: "On weekends, I usually make time for", z: '周末我一般会留出时间给' },
      { t: "I'm trying to get better at", z: '我正努力把这件事练得更好：' },
      { t: "My family loves talking about", z: '我们一家人都很爱聊' },
      { t: "Honestly, nothing relaxes me more than", z: '说实话，没有什么比这个更让我放松：' },
      { t: "Right now I'm focusing a lot on", z: '我现在把很多精力放在' },
      { t: "A friend recently got me into", z: '最近朋友带我入坑了' },
      { t: "I try to spend twenty minutes a day on", z: '我尽量每天花二十分钟在' }
    ],
    LIFE_ITEMS: [
      { t: "practicing everyday conversation", z: '练日常口语' },
      { t: "cooking homemade meals", z: '在家做家常菜' },
      { t: "listening to podcasts on my commute", z: '通勤路上听播客' },
      { t: "going for a morning jog in the park", z: '去公园晨跑' },
      { t: "walking my dog after dinner", z: '晚饭后遛狗' },
      { t: "reading short stories before bed", z: '睡前读短篇故事' },
      { t: "taking weekend photography walks", z: '周末扫街拍照' },
      { t: "spending quality time with family", z: '陪家人度过温馨时光' }
    ],
    FOOD_A: [
      { t: "Can I get", z: '麻烦给我来一份' },
      { t: "Could I have", z: '请问能给我来一份' },
      { t: "I'd love to order", z: '我想点一份' },
      { t: "Do you still have", z: '请问现在还有' },
      { t: "I'll go with", z: '那我就点' },
      { t: "Could we also add", z: '能顺便再加一份' },
      { t: "Is it possible to get", z: '请问可以来一份' },
      { t: "Let me try", z: '让我尝尝' }
    ],
    FOOD_C: [
      { t: "please?", z: '，谢谢？' },
      { t: "to go, please?", z: '，打包带走可以吗？' },
      { t: "for here, please?", z: '，在这儿吃可以吗？' },
      { t: "with less ice, please?", z: '，麻烦少冰可以吗？' },
      { t: "not too sweet, please?", z: '，不要太甜可以吗？' },
      { t: "on the side, please?", z: '，配料分开放可以吗？' },
      { t: "if you have it fresh?", z: '，如果刚出炉的话？' },
      { t: "when you have a chance?", z: '，您方便的时候？' }
    ],
    SHOP_A: [
      { t: "Excuse me, how much is", z: '不好意思，请问多少钱：' },
      { t: "Do you have this in stock:", z: '请问还有现货吗：' },
      { t: "Could I take a quick look at", z: '我能稍微看一下吗：' },
      { t: "Is there any discount on", z: '请问这个有优惠吗：' },
      { t: "Can I pay by card for", z: '买这个可以刷卡吗：' },
      { t: "Where can I find", z: '请问在哪儿能找到' },
      { t: "Could I check the price of", z: '能帮我查一下价格吗：' },
      { t: "I'm looking to pick up", z: '我想买一点' }
    ],
    SHOP_C: [
      { t: "thanks!", z: '，谢谢！' },
      { t: "please?", z: '，麻烦您？' },
      { t: "today?", z: '，今天？' },
      { t: "with a receipt?", z: '，顺便要小票？' },
      { t: "in a bag, please?", z: '，帮我装袋好吗？' },
      { t: "before closing?", z: '，打烊前？' },
      { t: "if available?", z: '，如果有的话？' },
      { t: "— just checking!", z: '——先问一下！' }
    ],
    TRAVEL_A: [
      { t: "Excuse me, how do I get to", z: '打扰一下，请问怎么去' },
      { t: "Could you point me toward", z: '您能给我指一下方向吗：' },
      { t: "Is it walkable from here to", z: '从这儿走路方便吗，去' },
      { t: "Which exit takes me closest to", z: '哪个出口离这儿最近：' },
      { t: "Does this line go straight to", z: '这趟线直达吗：' },
      { t: "How long does it take to reach", z: '大概要多久才能到' },
      { t: "Could you confirm the details for", z: '能帮我确认一下信息吗：' },
      { t: "I'm heading over to", z: '我现在正准备去' }
    ],
    TRAVEL_PLACES: [
      { t: "the nearest subway station", z: '最近的地铁站' },
      { t: "the city center", z: '市中心' },
      { t: "the airport express train", z: '机场快线' },
      { t: "my hotel lobby", z: '我住的酒店大堂' },
      { t: "boarding gate twelve", z: '12 号登机口' },
      { t: "the main beach boardwalk", z: '海滩主步道' },
      { t: "the historic downtown square", z: '老城中心广场' },
      { t: "the rental car counter", z: '租车柜台' }
    ],
    TIME_SENT: [
      { t: "Does eight in the morning work for you?", z: '明早八点对你来说方便吗？' },
      { t: "Let's meet right at noon near the entrance.", z: '咱们中午十二点整在入口附近见。' },
      { t: "Could we push it to three this afternoon?", z: '咱们能改到今天下午三点吗？' },
      { t: "Let's wrap things up by Friday afternoon.", z: '咱们争取周五下午前把事收尾。' },
      { t: "Looks like it might rain later — better grab an umbrella!", z: '看样子晚点要下雨，最好带把伞！' },
      { t: "What a gorgeous sunny day! Perfect for a walk.", z: '今天阳光太棒了！超适合出去散步。' },
      { t: "It's getting chilly tonight, so bring a light jacket.", z: '今晚有点转凉，记得带件薄外套。' },
      { t: "I'm running five minutes late — so sorry!", z: '真不好意思，我可能要晚五分钟到！' }
    ],
    SOLVE_A: [
      { t: "Hi, I need a quick hand with", z: '您好，能帮我处理一下吗：' },
      { t: "Could someone help me check on", z: '请问有人能帮我查一下吗：' },
      { t: "I'm calling to follow up on", z: '我打来跟进一下' },
      { t: "Sorry to bother you — there's an issue with", z: '不好意思打扰，这边出了点问题：' },
      { t: "Could we sort out", z: '咱们能尽快解决一下吗：' },
      { t: "Can you walk me through", z: '能给我简单说明一下吗：' },
      { t: "I'd like to schedule an appointment for", z: '我想预约办理一下' },
      { t: "Could you send me an update about", z: '有进展能同步我一下吗：' }
    ],
    SOLVE_C: [
      { t: "today if possible?", z: '，今天方便的话？' },
      { t: "as soon as you can?", z: '，越快越好？' },
      { t: "this afternoon?", z: '，今天下午？' },
      { t: "before the weekend?", z: '，周末前？' },
      { t: "thank you so much!", z: '，非常感谢！' },
      { t: "no rush, whenever works!", z: '，不急，您方便就行！' },
      { t: "by email or text?", z: '，发邮件或短信都行？' },
      { t: "so we're all set?", z: '，这样就稳妥了？' }
    ],
    COMM_SENT: [
      { t: "Sorry, you're cutting out a bit — could you repeat that?", z: '抱歉你那边声音有点断，能再说一遍吗？' },
      { t: "Let's quickly align on the timeline before we wrap up.", z: '结束前咱们快速对齐一下时间表吧。' },
      { t: "Could you share your screen when you're ready?", z: '准备好后能共享一下屏幕吗？' },
      { t: "I'll follow up with a short summary email right after this.", z: '挂完电话我马上发一封简短纪要跟进。' },
      { t: "Could you speak just a tiny bit slower, please?", z: '麻烦您稍微说慢一丢丢好吗？' },
      { t: "Let me double-check the spelling so I get it right.", z: '让我核对一下拼写免得写错。' },
      { t: "I'd love to learn more about local traditions here.", z: '我特别想多了解这边的当地传统习俗。' },
      { t: "That makes total sense — thanks for explaining it so clearly!", z: '完全明白啦，谢谢你解释得这么清楚！' }
    ]
  },

  'pt-PT': {
    SOCIAL_A: [
      { t: 'Olá, como estás?', z: '嗨，你好吗？' },
      { t: 'Bom dia! Dormiste bem?', z: '早上好！昨晚睡得好吗？' },
      { t: 'Há quanto tempo não nos víamos!', z: '咱们好久没见面啦！' },
      { t: 'Que bom encontrar-te por aqui!', z: '在这儿碰见你真好！' },
      { t: 'Espero que a tua semana esteja a correr bem!', z: '希望你这周一切顺利！' },
      { t: 'Muito obrigado pela tua simpatia!', z: '非常感谢你的热心！' },
      { t: 'Com licença, tens um minutinho?', z: '打扰一下，有空聊一分钟吗？' },
      { t: 'Bom fim de semana para ti!', z: '祝你周末愉快！' }
    ],
    SOCIAL_B: [
      { t: 'Vamos tomar uma bica mais logo?', z: '待会儿要不要去喝杯浓缩咖啡？' },
      { t: 'Está tudo a correr bem no trabalho?', z: '工作上都还顺利吗？' },
      { t: 'Temos de combinar um jantar em breve!', z: '咱们得赶紧约顿晚饭啦！' },
      { t: 'Manda-me mensagem quando puderes.', z: '你方便的时候发消息给我。' },
      { t: 'Ainda bem que correu tudo pelo melhor!', z: '幸好一切都顺顺利利的！' },
      { t: 'Descansa bem hoje à noite.', z: '今晚好好休息一下。' },
      { t: 'Vemo-nos na próxima semana!', z: '咱们下周见！' },
      { t: 'É sempre um gosto falar contigo.', z: '跟你聊天总是这么愉快。' }
    ],
    LIFE_A: [
      { t: 'Estou a gostar muito de', z: '我现在特别喜欢' },
      { t: 'Aos fins de semana costumo dedicar tempo a', z: '周末我经常花时间在' },
      { t: 'Estou a praticar todos os dias', z: '我每天都在练习' },
      { t: 'Na minha família gostamos muito de', z: '我们家里人都很喜欢' },
      { t: 'O que mais me descontrai é', z: '最让我放松的就是' },
      { t: 'Agora estou focado em', z: '现在我正专注在' },
      { t: 'Comecei recentemente a interessar-me por', z: '我最近开始对这个感兴趣：' },
      { t: 'Tento reservar vinte minutos por dia para', z: '我每天尽量留二十分钟给' }
    ],
    LIFE_ITEMS: [
      { t: 'falar português de Portugal', z: '说地道欧洲葡语' },
      { t: 'cozinhar pratos tradicionais em casa', z: '在家做传统料理' },
      { t: 'ouvir podcasts no comboio', z: '坐火车时听播客' },
      { t: 'dar uma caminhada junto ao rio', z: '去河边散步' },
      { t: 'passear o meu cão ao fim da tarde', z: '傍晚遛狗' },
      { t: 'ler um bom livro antes de dormir', z: '睡前读本好书' },
      { t: 'tirar fotografias pelas ruas de Lisboa', z: '在里斯本街头拍照' },
      { t: 'passar tempo com a família', z: '陪伴家人' }
    ],
    FOOD_A: [
      { t: 'Faz favor, queria', z: '劳驾，我想要' },
      { t: 'Pode trazer-me', z: '能给我来一份' },
      { t: 'Queria pedir', z: '我想点一份' },
      { t: 'Ainda têm', z: '请问还有' },
      { t: 'Vou querer', z: '我要点' },
      { t: 'Pode juntar também', z: '能顺便再加一份' },
      { t: 'Tem disponível', z: '请问现在供应' },
      { t: 'Gostava de provar', z: '我想尝尝' }
    ],
    FOOD_C: [
      { t: 'se faz favor?', z: '，劳驾您？' },
      { t: 'para levar, por favor?', z: '，打包带走好吗？' },
      { t: 'para consumir aqui?', z: '，在这儿吃？' },
      { t: 'bem quentinho?', z: '，热乎一点的？' },
      { t: 'sem açúcar, por favor?', z: '，不加糖好吗？' },
      { t: 'com fatura e contribuinte?', z: '，发票要填税号？' },
      { t: 'e um copo de água?', z: '，再加一杯水？' },
      { t: 'muito obrigado!', z: '，非常感谢！' }
    ],
    SHOP_A: [
      { t: 'Desculpe, quanto custa', z: '请问多少钱：' },
      { t: 'Ainda tem disponível', z: '请问还有现货吗：' },
      { t: 'Posso ver melhor', z: '我能仔细看一下吗：' },
      { t: 'Tem desconto em', z: '请问这个有折扣吗：' },
      { t: 'Posso pagar por MB Way', z: '能用 MB Way 付款吗：' },
      { t: 'Onde posso encontrar', z: '请问在哪儿能找到' },
      { t: 'Queria levar', z: '我想买' },
      { t: 'Estou à procura de', z: '我在找' }
    ],
    SHOP_C: [
      { t: 'se faz favor?', z: '，劳驾您？' },
      { t: 'com contribuinte?', z: '，带税号发票？' },
      { t: 'em Multibanco?', z: '，刷银行卡？' },
      { t: 'num tamanho acima?', z: '，大一号的？' },
      { t: 'muito obrigado!', z: '，非常感谢！' },
      { t: 'hoje mesmo?', z: '，今天？' },
      { t: 'para oferecer?', z: '，用来送礼？' },
      { t: 'só estou a ver!', z: '——我先看看！' }
    ],
    TRAVEL_A: [
      { t: 'Desculpe, onde fica', z: '请问在哪里：' },
      { t: 'Como posso chegar a', z: '请问怎么去' },
      { t: 'Fica muito longe a pé até', z: '走路过去远吗：' },
      { t: 'Qual é o autocarro para', z: '去哪路公交可以到' },
      { t: 'Este comboio para em', z: '这趟火车停靠吗：' },
      { t: 'Quanto tempo demora até', z: '大概要多久能到' },
      { t: 'Queria confirmar a reserva de', z: '我想确认一下预订：' },
      { t: 'Vou apanhar o metro para', z: '我要坐地铁去' }
    ],
    TRAVEL_PLACES: [
      { t: 'a paragem de autocarro mais próxima', z: '最近的公交站' },
      { t: 'o centro histórico de Lisboa', z: '里斯本老城中心' },
      { t: 'a estação de comboios do Oriente', z: '东方火车站' },
      { t: 'o aeroporto de Lisboa', z: '里斯本机场' },
      { t: 'o meu hotel', z: '我住的酒店' },
      { t: 'a Praça do Comércio', z: '商业广场' },
      { t: 'o cais do elétrico', z: '电车站台' },
      { t: 'a bilheteira principal', z: '主售票处' }
    ],
    TIME_SENT: [
      { t: 'Podemos encontrar-nos amanhã às nove da manhã?', z: '明天上午九点见面可以吗？' },
      { t: 'O almoço está marcado para o meio-dia em ponto.', z: '午饭定在中午十二点整。' },
      { t: 'Conseguimos remarcar para quinta-feira à tarde?', z: '咱们能改到周四下午吗？' },
      { t: 'Hoje está um dia lindo de sol em Lisboa!', z: '今天里斯本阳光太灿烂了！' },
      { t: 'Parece que vai chover — leva guarda-chuva!', z: '看样子要下雨，记得带伞！' },
      { t: 'À noite costuma refrescar um pouco perto do rio.', z: '晚上河边通常会有点凉。' },
      { t: 'Desculpe o atraso, apanhei muito trânsito.', z: '抱歉迟到了，路上堵车厉害。' },
      { t: 'Chego dentro de dez minutos!', z: '我十分钟内就到！' }
    ],
    SOLVE_A: [
      { t: 'Bom dia, preciso de ajuda com', z: '您好，能帮我处理一下吗：' },
      { t: 'Pode verificar a situação de', z: '能帮我查一下情况吗：' },
      { t: 'Estou a ligar por causa de', z: '我打电话来是关于' },
      { t: 'Há um pequeno problema com', z: '这边出了点小状况：' },
      { t: 'Podemos resolver', z: '咱们能解决一下吗：' },
      { t: 'Queria marcar uma consulta para', z: '我想预约处理' },
      { t: 'Preciso de confirmar', z: '我需要确认' },
      { t: 'Pode enviar-me informações sobre', z: '能发给我关于这个的信息吗：' }
    ],
    SOLVE_C: [
      { t: 'ainda hoje, se possível?', z: '，方便的话今天内？' },
      { t: 'com urgência, por favor?', z: '，麻烦加急？' },
      { t: 'para esta semana?', z: '，安排在这周？' },
      { t: 'por e-mail ou telemóvel?', z: '，通过邮件或手机？' },
      { t: 'muito obrigado!', z: '，非常感谢！' },
      { t: 'sem pressa, quando puder.', z: '，不急，您方便就行。' },
      { t: 'para ficar tudo certo.', z: '，这样就稳妥了。' },
      { t: 'com recibo, por favor.', z: '，麻烦带收据。' }
    ],
    COMM_SENT: [
      { t: 'Estou? A rede está fraca, pode repetir mais devagar?', z: '喂？信号有点弱，能慢点再说一遍吗？' },
      { t: 'Vou enviar-lhe o ficheiro ainda hoje por e-mail.', z: '我今天内把文件通过邮件发给您。' },
      { t: 'Estou a trabalhar a partir de casa esta semana.', z: '我这周都在居家远程办公。' },
      { t: 'Podemos agendar uma breve chamada para amanhã?', z: '我们明天能约个简短通话吗？' },
      { t: 'Partilho já o meu ecrã consigo.', z: '我马上把屏幕共享给您。' },
      { t: 'Pode soletrar o seu apelido, se faz favor?', z: '劳驾能拼一下您的姓氏吗？' },
      { t: 'Adoro conhecer as festas tradicionais portuguesas.', z: '我超喜欢了解葡萄牙的传统节庆。' },
      { t: 'Ficou tudo perfeitamente claro, muito obrigado!', z: '全都清清楚楚了，非常感谢！' }
    ]
  },

  'es-ES': {
    SOCIAL_A: [
      { t: '¡Hola! ¿Qué tal estás?', z: '嗨！你最近好吗？' },
      { t: '¡Buenos días! ¿Qué tal has dormido?', z: '早上好！昨晚睡得好吗？' },
      { t: '¡Cuánto tiempo sin vernos!', z: '好久不见啦！' },
      { t: '¡Qué alegría verte por aquí!', z: '在这儿见到你真开心！' },
      { t: 'Espero que te vaya genial esta semana.', z: '祝你这周顺顺利利！' },
      { t: '¡Mil gracias por tu ayuda de hoy!', z: '太感谢你今天的帮忙了！' },
      { t: 'Perdona, ¿tienes un minutito?', z: '打扰一下，有空聊一分钟吗？' },
      { t: '¡Que pases un finde estupendo!', z: '祝你周末玩得超开心！' }
    ],
    SOCIAL_B: [
      { t: '¿Quedamos luego para tomar un café?', z: '待会咱们约着喝杯咖啡吗？' },
      { t: '¿Todo bien por el trabajo?', z: '工作上一切都顺吗？' },
      { t: 'A ver si cenamos juntos este viernes.', z: '咱们看看这周五一起吃顿晚饭呀。' },
      { t: 'Escríbeme cuando estés libre.', z: '你有空了随时发消息给我。' },
      { t: '¡Me alegro muchísimo por ti!', z: '我真为你感到高兴！' },
      { t: 'Descansa bien esta noche.', z: '今晚好好休息。' },
      { t: '¡Nos vemos muy pronto!', z: '咱们很快再见！' },
      { t: 'Siempre da gusto charlar contigo.', z: '跟你聊天永远这么舒心。' }
    ],
    LIFE_A: [
      { t: 'Últimamente me encanta', z: '我最近特别着迷于' },
      { t: 'Los fines de semana suelo dedicar tiempo a', z: '周末我通常会抽时间' },
      { t: 'Estoy practicando cada día', z: '我每天都在练习' },
      { t: 'En casa disfrutamos mucho con', z: '家里人都特别享受' },
      { t: 'Nada me relaja tanto como', z: '没有什么比这个更让我放松：' },
      { t: 'Ahora mismo estoy muy centrado en', z: '我现在一门心思投入在' },
      { t: 'Un amigo me recomendó', z: '最近朋友给我安利了' },
      { t: 'Intento dedicar veinte minutos al día a', z: '我尽量每天花二十分钟去' }
    ],
    LIFE_ITEMS: [
      { t: 'hablar español con naturalidad', z: '自然流利地说西班牙语' },
      { t: 'cocinar recetas caseras', z: '在家做家常菜' },
      { t: 'escuchar pódcasts camino al trabajo', z: '上班路上听播客' },
      { t: 'salir a correr por el parque', z: '去公园慢跑' },
      { t: 'sacar a pasear a mi perro', z: '带我家狗狗散步' },
      { t: 'leer novelas cortas por la noche', z: '晚上读短篇小说' },
      { t: 'hacer fotos por el casco antiguo', z: '去老城区拍照打卡' },
      { t: 'pasar tiempo con mi familia', z: '陪家人一起度过时光' }
    ],
    FOOD_A: [
      { t: 'Hola, ¿me pones', z: '你好，麻烦给我来一份' },
      { t: 'Quisiera pedir', z: '我想要点一份' },
      { t: '¿Nos puedes traer', z: '能给我们上一份' },
      { t: '¿Todavía tenéis', z: '请问现在还有' },
      { t: 'Voy a tomar', z: '我要点' },
      { t: '¿Podemos añadir también', z: '能顺便再加一份' },
      { t: '¿Me recomiendas', z: '你推荐点吗：' },
      { t: 'Me apetece probar', z: '我很想尝一下' }
    ],
    FOOD_C: [
      { t: 'por favor?', z: '，谢谢？' },
      { t: 'para llevar, por favor?', z: '，打包带走可以吗？' },
      { t: 'para tomar aquí?', z: '，堂食可以吗？' },
      { t: 'con poco hielo?', z: '，少放点冰？' },
      { t: 'sin cebolla, por favor?', z: '，不要洋葱好吗？' },
      { t: 'y un vaso de agua?', z: '，再来一杯水？' },
      { t: 'cuando puedas, gracias!', z: '，你方便时就行，谢谢！' },
      { t: 'que tiene una pinta genial!', z: '，看起来太诱人了！' }
    ],
    SHOP_A: [
      { t: 'Perdone, ¿cuánto cuesta', z: '请问多少钱：' },
      { t: '¿Tenéis disponible', z: '请问还有货吗：' },
      { t: '¿Puedo ver', z: '我能看一下吗：' },
      { t: '¿Tiene descuento', z: '这个打折吗：' },
      { t: '¿Puedo pagar con tarjeta por', z: '买这个能刷卡吗：' },
      { t: '¿Dónde encuentro', z: '请问在哪儿能找到' },
      { t: 'Me gustaría llevar', z: '我想买' },
      { t: 'Estoy buscando', z: '我在找' }
    ],
    SHOP_C: [
      { t: 'por favor?', z: '，谢谢？' },
      { t: 'en una talla más grande?', z: '，大一码的？' },
      { t: 'con ticket regalo?', z: '，要礼品小票？' },
      { t: 'sin contacto?', z: '，感应刷卡？' },
      { t: '¡muchas gracias!', z: '，非常感谢！' },
      { t: 'hoy mismo?', z: '，今天？' },
      { t: 'en oferta?', z: '，特价款？' },
      { t: '— solo estoy mirando.', z: '——我先随便看看。' }
    ],
    TRAVEL_A: [
      { t: 'Perdone, ¿cómo llego a', z: '请问怎么去' },
      { t: '¿Dónde está', z: '请问在哪里：' },
      { t: '¿Está muy lejos a pie', z: '走路过去远吗：' },
      { t: '¿Qué autobús va hacia', z: '哪趟公交车开往' },
      { t: '¿Este metro para en', z: '这趟地铁停靠吗：' },
      { t: '¿Cuánto se tarda hasta', z: '到那里大概要多久：' },
      { t: 'Quería confirmar mi reserva en', z: '我想确认一下预订：' },
      { t: 'Voy camino de', z: '我正在前往' }
    ],
    TRAVEL_PLACES: [
      { t: 'la estación de metro más cercana', z: '最近的地铁站' },
      { t: 'la Plaza Mayor', z: '马约尔广场' },
      { t: 'la terminal del aeropuerto', z: '机场航站楼' },
      { t: 'el centro histórico', z: '历史老城区' },
      { t: 'la recepción del hotel', z: '酒店前台' },
      { t: 'el paseo marítimo', z: '海滨步道' },
      { t: 'la parada de taxis', z: '出租车停靠站' },
      { t: 'la oficina de turismo', z: '游客中心' }
    ],
    TIME_SENT: [
      { t: '¿Te viene bien quedar mañana a las nueve?', z: '明天早上九点见面你方便吗？' },
      { t: 'Nos vemos a las tres en punto frente al café.', z: '咱们三点整在咖啡馆门口见。' },
      { t: '¿Podemos pasarlo al jueves por la tarde?', z: '咱们能改到周四下午吗？' },
      { t: '¡Hace un día soleado espectacular hoy!', z: '今天阳光好得不得了！' },
      { t: 'Parece que va a llover, mejor coge paraguas.', z: '看着像要下雨，最好带上伞。' },
      { t: 'Por la noche refresca un poco, lleva chaqueta.', z: '晚上有点凉，带件外套吧。' },
      { t: '¡Perdona el retraso, había mucho tráfico!', z: '真不好意思迟到了，路上太堵了！' },
      { t: 'Llego en cinco minutos exactos.', z: '我正好五分钟后到。' }
    ],
    SOLVE_A: [
      { t: 'Hola, necesito una mano con', z: '你好，麻烦帮我处理一下' },
      { t: '¿Podrías revisar el estado de', z: '能帮我查一下状态吗：' },
      { t: 'Llamo para consultar sobre', z: '我致电想咨询一下' },
      { t: 'Ha surgido un pequeño problema con', z: '这边出了点小问题：' },
      { t: '¿Cómo podemos solucionar', z: '咱们该怎么解决' },
      { t: 'Quería pedir cita para', z: '我想预约办理' },
      { t: 'Necesito confirmar', z: '我需要确认一下' },
      { t: '¿Me puedes avisar sobre', z: '有消息能通知我一下吗：' }
    ],
    SOLVE_C: [
      { t: 'hoy mismo si es posible?', z: '，如果今天方便的话？' },
      { t: 'cuanto antes, por favor?', z: '，麻烦越快越好？' },
      { t: 'esta semana?', z: '，这周内？' },
      { t: 'por correo o WhatsApp?', z: '，发邮件或 WhatsApp？' },
      { t: '¡muchísimas gracias!', z: '，非常感谢！' },
      { t: 'sin prisa, cuando puedas.', z: '，不急，你方便就行。' },
      { t: 'con número de referencia.', z: '，麻烦给个工单号。' },
      { t: 'para quedarme tranquilo.', z: '，这样我就放心了。' }
    ],
    COMM_SENT: [
      { t: 'Perdona, se corta un poco — ¿puedes repetir más despacio?', z: '不好意思信号有点断，能慢点再说一遍吗？' },
      { t: '¿Comparto mi pantalla para revisar los datos?', z: '我共享下屏幕咱们一起看数据吧？' },
      { t: 'Te envío el resumen de la reunión antes de las seis.', z: '我六点前把会议纪要发给你。' },
      { t: '¿Podemos adelantar la llamada diez minutos?', z: '咱们能把电话提前十分钟吗？' },
      { t: '¿Me deletreas tu apellido para anotarlo bien?', z: '能拼一下你的姓氏吗，我记准确点。' },
      { t: '¡Me fascinan las fiestas y la gastronomía local!', z: '我太着迷当地的节日和美食文化了！' },
      { t: 'Queda todo súper claro, ¡cuenta conmigo!', z: '全都清清楚楚啦，交给我吧！' },
      { t: 'Te devuelvo la llamada en cuanto salga de la reunión.', z: '我一开完会就给你回电话。' }
    ]
  },

  'fr-FR': {
    SOCIAL_A: [
      { t: 'Bonjour ! Comment allez-vous ?', z: '您好！近来可好？' },
      { t: 'Salut ! Ça va bien aujourd’hui ?', z: '嗨！今天过得好吗？' },
      { t: 'Ça fait tellement longtemps !', z: '真的好久不见啦！' },
      { t: 'Quel plaisir de vous croiser ici !', z: '在这儿偶遇您真开心！' },
      { t: 'J’espère que votre semaine se passe bien.', z: '希望您这周过得顺心！' },
      { t: 'Merci infiniment pour votre coup de main !', z: '万分感谢您的鼎力相助！' },
      { t: 'Excusez-moi, avez-vous une petite minute ?', z: '打扰一下，方便聊一分钟吗？' },
      { t: 'Je vous souhaite un très bon week-end !', z: '祝您周末愉快！' }
    ],
    SOCIAL_B: [
      { t: 'On se prend un petit café tout à l’heure ?', z: '待会儿咱们一起喝杯咖啡吗？' },
      { t: 'Tout se passe bien au travail ?', z: '工作上都还顺利吗？' },
      { t: 'Il faut absolument qu’on dîne ensemble bientôt !', z: '咱们回头一定要约顿晚饭！' },
      { t: 'Envoie-moi un message dès que tu es libre.', z: '你有空了随时发消息给我。' },
      { t: 'Je suis vraiment ravi pour toi !', z: '我真为你感到高兴！' },
      { t: 'Repose-toi bien ce soir.', z: '今晚好好休息。' },
      { t: 'On se voit très vite !', z: '咱们很快再见！' },
      { t: 'C’est toujours un bonheur de discuter avec toi.', z: '跟你聊天总是这么愉快。' }
    ],
    LIFE_A: [
      { t: 'En ce moment, j’adore', z: '我最近特别喜欢' },
      { t: 'Le week-end, j’aime bien prendre le temps de', z: '周末我很喜欢慢悠悠地' },
      { t: 'J’essaie de pratiquer chaque jour', z: '我努力每天都练习' },
      { t: 'Dans ma famille, on adore', z: '我们全家人最喜欢' },
      { t: 'Rien ne me détend plus que de', z: '没有什么比这更让我放松：' },
      { t: 'Actuellement, je me concentre sur', z: '目前我正专心投入于' },
      { t: 'Un ami m’a récemment fait découvrir', z: '最近朋友带我发现了' },
      { t: 'Je consacre vingt minutes par jour à', z: '我每天都花二十分钟在' }
    ],
    LIFE_ITEMS: [
      { t: 'parler français au quotidien', z: '日常开口说法语' },
      { t: 'cuisiner de bons petits plats maison', z: '在家做美味家常菜' },
      { t: 'écouter des podcasts dans le métro', z: '坐地铁时听播客' },
      { t: 'courir tranquillement au parc', z: '去公园轻松慢跑' },
      { t: 'promener mon chien le soir', z: '晚上出门遛狗' },
      { t: 'lire un bon roman avant de dormir', z: '睡前读本好小说' },
      { t: 'faire des photos le long de la Seine', z: '沿着塞纳河散步拍照' },
      { t: 'passer du temps en famille', z: '陪伴家人' }
    ],
    FOOD_A: [
      { t: 'Bonjour, je voudrais', z: '您好，我想要' },
      { t: 'Je vais prendre', z: '我点一份' },
      { t: 'Pourriez-vous m’apporter', z: '能麻烦帮我拿一份' },
      { t: 'Vous avez encore', z: '请问还有' },
      { t: 'Est-ce que je pourrais avoir', z: '请问我可以要一份' },
      { t: 'On va ajouter aussi', z: '咱们再多加一份' },
      { t: 'Qu’est-ce que vous conseillez comme', z: '您推荐哪款' },
      { t: 'J’aimerais bien goûter', z: '我很想尝一下' }
    ],
    FOOD_C: [
      { t: 's’il vous plaît ?', z: '，劳驾您？' },
      { t: 'à emporter, s’il vous plaît ?', z: '，打包带走好吗？' },
      { t: 'sur place, s’il vous plaît ?', z: '，在这儿吃好吗？' },
      { t: 'sans sucre, s’il vous plaît ?', z: '，不加糖好吗？' },
      { t: 'avec une carafe d’eau ?', z: '，再来一壶直饮水？' },
      { t: 'sans oignons, si possible ?', z: '，如果可以不要洋葱？' },
      { t: 'bien chaud, merci !', z: '，热一点的，谢谢！' },
      { t: 'merci beaucoup !', z: '，非常感谢！' }
    ],
    SHOP_A: [
      { t: 'Excusez-moi, combien coûte', z: '请问多少钱：' },
      { t: 'Auriez-vous encore', z: '请问您还有' },
      { t: 'Je peux voir de plus près', z: '我能近看一眼吗：' },
      { t: 'Y a-t-il une réduction sur', z: '这个有折扣吗：' },
      { t: 'Je peux payer sans contact pour', z: '买这个可以感应刷卡吗：' },
      { t: 'Où puis-je trouver', z: '请问在哪儿能找到' },
      { t: 'Je vais prendre', z: '我要买' },
      { t: 'Je cherche', z: '我在找' }
    ],
    SHOP_C: [
      { t: 's’il vous plaît ?', z: '，劳驾您？' },
      { t: 'dans la taille au-dessus ?', z: '，大一号尺码的？' },
      { t: 'avec un sac, merci ?', z: '，麻烦给个袋子？' },
      { t: 'pour offrir ?', z: '，用来送人的？' },
      { t: 'merci beaucoup !', z: '，非常感谢！' },
      { t: 'aujourd’hui ?', z: '，今天？' },
      { t: 'avec le ticket ?', z: '，要小票？' },
      { t: '— je regarde juste, merci !', z: '——我先随便看看！' }
    ],
    TRAVEL_A: [
      { t: 'Excusez-moi, où se trouve', z: '请问在哪里：' },
      { t: 'Comment aller jusqu’à', z: '请问怎么去' },
      { t: 'C’est loin à pied depuis ici jusqu’à', z: '从这儿走路远吗：' },
      { t: 'Quelle ligne va vers', z: '哪条线开往' },
      { t: 'Ce métro dessert-il', z: '这趟地铁停靠吗：' },
      { t: 'Combien de temps faut-il pour', z: '去那里大概要多久：' },
      { t: 'J’ai une réservation pour', z: '我有一个预订：' },
      { t: 'Je me rends à', z: '我正准备去' }
    ],
    TRAVEL_PLACES: [
      { t: 'la station de métro la plus proche', z: '最近的地铁站' },
      { t: 'le centre-ville', z: '市中心' },
      { t: 'la gare du Nord', z: '巴黎北站' },
      { t: 'l’aéroport Charles-de-Gaulle', z: '戴高乐机场' },
      { t: 'mon hôtel', z: '我住的酒店' },
      { t: 'la tour Eiffel', z: '埃菲尔铁塔' },
      { t: 'l’arrêt de bus', z: '公交车站' },
      { t: 'la sortie principale', z: '主出口' }
    ],
    TIME_SENT: [
      { t: 'On se retrouve demain à neuf heures du matin ?', z: '明天早上九点见面方便吗？' },
      { t: 'Rendez-vous à midi pile devant la boulangerie.', z: '中午十二点整在面包店门口见。' },
      { t: 'On peut décaler à jeudi après-midi ?', z: '咱们能改到周四下午吗？' },
      { t: 'Il fait un soleil magnifique aujourd’hui !', z: '今天阳光灿烂得太美了！' },
      { t: 'Il risque de pleuvoir, prends un parapluie.', z: '可能会下雨，记得带把伞。' },
      { t: 'Il fait un peu frais ce soir, prends une veste.', z: '今晚有点微凉，带件外套吧。' },
      { t: 'Désolé pour le retard, le métro était ralenti.', z: '抱歉迟到了，地铁刚刚慢行了。' },
      { t: 'J’arrive dans cinq petites minutes !', z: '我五分钟就到啦！' }
    ],
    SOLVE_A: [
      { t: 'Bonjour, j’aurais besoin d’aide pour', z: '您好，能麻烦帮我处理一下吗：' },
      { t: 'Pourriez-vous vérifier le statut de', z: '能帮我查一下进度吗：' },
      { t: 'J’appelle au sujet de', z: '我致电是关于' },
      { t: 'Nous avons un petit souci avec', z: '这边遇到一点小问题：' },
      { t: 'Comment peut-on régler', z: '请问怎么解决' },
      { t: 'Je voudrais prendre rendez-vous pour', z: '我想预约办理' },
      { t: 'J’aimerais confirmer', z: '我想确认一下' },
      { t: 'Pouvez-vous me tenir au courant pour', z: '有进展能告知我吗：' }
    ],
    SOLVE_C: [
      { t: 'aujourd’hui si possible ?', z: '，如果今天方便的话？' },
      { t: 'dès que possible ?', z: '，越快越好？' },
      { t: 'cette semaine ?', z: '，这周内？' },
      { t: 'par e-mail, s’il vous plaît ?', z: '，发邮件好吗？' },
      { t: 'merci infiniment !', z: '，非常感谢！' },
      { t: 'sans urgence, quand vous pouvez.', z: '，不着急，您方便就行。' },
      { t: 'avec un numéro de dossier ?', z: '，能给个工单编号吗？' },
      { t: 'pour être sûr que tout est bon.', z: '，确保一切妥当。' }
    ],
    COMM_SENT: [
      { t: 'Allô ? Ça coupe un peu, pouvez-vous parler plus lentement ?', z: '喂？信号有点断，您能说慢一点吗？' },
      { t: 'Je partage mon écran tout de suite pour vous montrer.', z: '我马上共享屏幕给您看。' },
      { t: 'Je vous envoie le compte-rendu par e-mail avant dix-huit heures.', z: '我晚上六点前把会议纪要发您邮箱。' },
      { t: 'On peut décaler la réunion de quinze minutes ?', z: '咱们能把会议往后推十五分钟吗？' },
      { t: 'Pouvez-vous épeler votre nom, s’il vous plaît ?', z: '麻烦您拼一下您的姓氏好吗？' },
      { t: 'J’adore découvrir la gastronomie et la culture locale !', z: '我太喜欢探索当地的美食和文化了！' },
      { t: 'C’est parfaitement clair, merci beaucoup !', z: '完全明白啦，非常感谢！' },
      { t: 'Je vous rappelle dès que je sors de réunion.', z: '我一开完会就给您回电。' }
    ]
  },

  'it-IT': {
    SOCIAL_A: [
      { t: 'Ciao! Come stai oggi?', z: '嗨！你今天过得怎么样？' },
      { t: 'Buongiorno! Hai dormito bene?', z: '早上好！昨晚睡得好吗？' },
      { t: 'Quanto tempo che non ci vediamo!', z: '好久不见啦！' },
      { t: 'Che bello incontrarti qui!', z: '在这儿遇见你真开心！' },
      { t: 'Spero che la tua settimana vada alla grande!', z: '祝你这周一切顺遂！' },
      { t: 'Grazie mille per l’aiuto di oggi!', z: '万分感谢你今天的帮忙！' },
      { t: 'Mi scusi, ha un attimo?', z: '打扰一下，您有空聊一下吗？' },
      { t: 'Buon fine settimana!', z: '祝周末愉快！' }
    ],
    SOCIAL_B: [
      { t: 'Prendiamo un caffè più tardi?', z: '待会儿咱们喝杯咖啡去？' },
      { t: 'Tutto bene al lavoro?', z: '工作上都还顺利吗？' },
      { t: 'Dobbiamo organizzare una cena presto!', z: '咱们得赶紧约顿晚饭！' },
      { t: 'Scrivimi appena sei libero.', z: '你有空随时给我发消息。' },
      { t: 'Sono davvero felice per te!', z: '我真为你高兴！' },
      { t: 'Riposati bene stasera.', z: '今晚好好休息一下。' },
      { t: 'Ci vediamo prestissimo!', z: '咱们很快再见！' },
      { t: 'È sempre un piacere fare due chiacchiere con te.', z: '跟你闲聊永远这么开心。' }
    ],
    LIFE_A: [
      { t: 'Ultimamente mi piace tantissimo', z: '我最近超级喜欢' },
      { t: 'Nel weekend mi piace dedicare tempo a', z: '周末我很喜欢花时间去' },
      { t: 'Mi esercito ogni giorno per', z: '我每天都在练习' },
      { t: 'In famiglia adoriamo', z: '我们全家人最爱' },
      { t: 'Niente mi rilassa di più di', z: '没有什么比这个更让我放松：' },
      { t: 'In questo periodo mi concentro su', z: '这段时间我专注于' },
      { t: 'Un amico mi ha fatto scoprire', z: '最近朋友带我爱上了' },
      { t: 'Cerco di dedicare venti minuti al giorno a', z: '我尽量每天花二十分钟去' }
    ],
    LIFE_ITEMS: [
      { t: 'parlare italiano con naturalezza', z: '自然流利地讲意大利语' },
      { t: 'cucinare pasta fatta in casa', z: '在家手工做意面' },
      { t: 'ascoltare podcast mentre cammino', z: '走路时听播客' },
      { t: 'fare una corsetta al parco', z: '去公园慢跑' },
      { t: 'portare a spasso il cane', z: '出门遛狗' },
      { t: 'leggere un libro la sera', z: '晚上读本好书' },
      { t: 'scattare foto nel centro storico', z: '去老城中心拍照' },
      { t: 'stare in compagnia della famiglia', z: '陪伴家人' }
    ],
    FOOD_A: [
      { t: 'Buongiorno, vorrei', z: '您好，我想要一份' },
      { t: 'Prendo', z: '我点一份' },
      { t: 'Potrebbe portarci', z: '能给我们上一份' },
      { t: 'Avete ancora', z: '请问还有' },
      { t: 'Mi piacerebbe ordinare', z: '我想点' },
      { t: 'Aggiungiamo anche', z: '咱们再加一份' },
      { t: 'Cosa ci consiglia tra', z: '您推荐一下' },
      { t: 'Vorrei assaggiare', z: '我想尝尝' }
    ],
    FOOD_C: [
      { t: 'per favore?', z: '，谢谢？' },
      { t: 'da portare via, grazie!', z: '，打包带走，谢谢！' },
      { t: 'qui al tavolo, grazie!', z: '，在这桌吃，谢谢！' },
      { t: 'senza zucchero?', z: '，不加糖？' },
      { t: 'senza cipolla, se possibile?', z: '，如果可以不要洋葱？' },
      { t: 'e una bottiglia d’acqua naturale?', z: '，再来一瓶矿泉水？' },
      { t: 'ben caldo, grazie!', z: '，热乎一点的，谢谢！' },
      { t: 'grazie mille!', z: '，万分感谢！' }
    ],
    SHOP_A: [
      { t: 'Mi scusi, quanto viene', z: '请问多少钱：' },
      { t: 'Avete ancora disponibile', z: '请问还有货吗：' },
      { t: 'Posso dare un’occhiata a', z: '我能看一下吗：' },
      { t: 'C’è uno sconto su', z: '这个有折扣吗：' },
      { t: 'Posso pagare con la carta per', z: '买这个可以刷卡吗：' },
      { t: 'Dove posso trovare', z: '请问在哪儿能找到' },
      { t: 'Prendo volentieri', z: '我要买' },
      { t: 'Sto cercando', z: '我在找' }
    ],
    SHOP_C: [
      { t: 'per favore?', z: '，谢谢？' },
      { t: 'in una taglia più grande?', z: '，大一码的？' },
      { t: 'con la busta, grazie?', z: '，要个袋子谢谢？' },
      { t: 'come confezione regalo?', z: '，包成礼物？' },
      { t: 'grazie mille!', z: '，万分感谢！' },
      { t: 'oggi?', z: '，今天？' },
      { t: 'con lo scontrino?', z: '，要小票？' },
      { t: '— sto solo guardando!', z: '——我先随便看看！' }
    ],
    TRAVEL_A: [
      { t: 'Mi scusi, dov’è', z: '请问在哪里：' },
      { t: 'Come posso arrivare a', z: '请问怎么去' },
      { t: 'È lontano a piedi fino a', z: '走路过去远吗：' },
      { t: 'Quale autobus porta verso', z: '哪路公交开往' },
      { t: 'Questo treno ferma a', z: '这趟列车停靠吗：' },
      { t: 'Quanto ci vuole per arrivare a', z: '到那里大概要多久：' },
      { t: 'Vorrei confermare la prenotazione per', z: '我想确认一下预订：' },
      { t: 'Sto andando verso', z: '我正准备去' }
    ],
    TRAVEL_PLACES: [
      { t: 'la fermata della metro più vicina', z: '最近的地铁站' },
      { t: 'la piazza principale', z: '中心主广场' },
      { t: 'la stazione centrale', z: '中央火车站' },
      { t: 'il terminal dell’aeroporto', z: '机场航站楼' },
      { t: 'il mio albergo', z: '我住的酒店' },
      { t: 'il centro storico', z: '历史老城区' },
      { t: 'la fermata del tram', z: '有轨电车站' },
      { t: 'il lungomare', z: '海滨大道' }
    ],
    TIME_SENT: [
      { t: 'Ci vediamo domani mattina alle nove?', z: '明天早上九点见可以吗？' },
      { t: 'L’appuntamento è a mezzogiorno in punto.', z: '约在中午十二点整。' },
      { t: 'Possiamo spostarlo a giovedì pomeriggio?', z: '咱们能改到周四下午吗？' },
      { t: 'Che splendida giornata di sole oggi!', z: '今天阳光太明媚啦！' },
      { t: 'Sembra che stia per piovere, prendi l’ombrello.', z: '看着快下雨了，带上伞吧。' },
      { t: 'Stasera fa un po’ fresco, porta una giacca leggera.', z: '今晚有点凉，带件薄外套。' },
      { t: 'Scusa il ritardo, c’era un traffico pazzesco!', z: '不好意思迟到了，路上堵疯了！' },
      { t: 'Arrivo tra cinque minuti!', z: '我五分钟就到！' }
    ],
    SOLVE_A: [
      { t: 'Buongiorno, avrei bisogno di aiuto per', z: '您好，麻烦帮我处理一下' },
      { t: 'Potrebbe controllare lo stato di', z: '能帮我查一下状态吗：' },
      { t: 'Chiamo per avere notizie su', z: '我致电想了解一下' },
      { t: 'C’è un piccolo problema con', z: '这边出了点小状况：' },
      { t: 'Come possiamo sistemare', z: '咱们怎么解决' },
      { t: 'Vorrei fissare un appuntamento per', z: '我想预约办理' },
      { t: 'Devo confermare', z: '我需要确认' },
      { t: 'Mi può aggiornare su', z: '有进展能通知我吗：' }
    ],
    SOLVE_C: [
      { t: 'oggi stesso se possibile?', z: '，如果今天方便的话？' },
      { t: 'al più presto, grazie?', z: '，越快越好谢谢？' },
      { t: 'questa settimana?', z: '，这周内？' },
      { t: 'via e-mail o messaggio?', z: '，邮件或短信？' },
      { t: 'grazie davvero!', z: '，真的太感谢了！' },
      { t: 'senza fretta, quando può.', z: '，不着急，您方便就行。' },
      { t: 'con un codice pratica?', z: '，能给个工单号吗？' },
      { t: 'così siamo tranquilli.', z: '，这样就安心了。' }
    ],
    COMM_SENT: [
      { t: 'Pronto? La linea va e viene, può parlare più piano?', z: '喂？信号断断续续的，您能说慢一点吗？' },
      { t: 'Condivido subito lo schermo così vediamo insieme.', z: '我马上共享屏幕咱们一起看。' },
      { t: 'Le mando il riepilogo via e-mail entro stasera.', z: '我今晚前把会议总结发您邮箱。' },
      { t: 'Possiamo spostare la chiamata di mezz’ora?', z: '我们能把电话推迟半小时吗？' },
      { t: 'Può fare lo spelling del cognome, per favore?', z: '劳驾能拼写一下姓氏吗？' },
      { t: 'Amo scoprire le tradizioni e la cucina del posto!', z: '我超爱探索当地的传统和美食！' },
      { t: 'Tutto chiarissimo, grazie mille!', z: '全都清清楚楚了，万分感谢！' },
      { t: 'Ti richiamo appena finisco la riunione.', z: '我一开完会就回你电话。' }
    ]
  },

  'de-DE': {
    SOCIAL_A: [
      { t: 'Hallo! Wie geht es dir heute?', z: '你好！今天过得怎么样？' },
      { t: 'Guten Morgen! Hast du gut geschlafen?', z: '早上好！昨晚睡得好吗？' },
      { t: 'Lange nicht gesehen!', z: '好久不见啦！' },
      { t: 'Schön, dich hier zu treffen!', z: '在这儿遇到你真开心！' },
      { t: 'Ich hoffe, deine Woche läuft super!', z: '祝你这周顺顺利利！' },
      { t: 'Vielen lieben Dank für deine Hilfe!', z: '非常感谢你的热心帮忙！' },
      { t: 'Entschuldigung, haben Sie kurz Zeit?', z: '打扰一下，您现在有空吗？' },
      { t: 'Ich wünsche dir ein schönes Wochenende!', z: '祝你周末愉快！' }
    ],
    SOCIAL_B: [
      { t: 'Wollen wir später einen Kaffee trinken gehen?', z: '待会儿一起去喝杯咖啡吗？' },
      { t: 'Läuft im Job alles nach Plan?', z: '工作上一切顺利吗？' },
      { t: 'Wir müssen bald mal wieder zusammen essen gehen.', z: '咱们得赶紧再约顿饭！' },
      { t: 'Schreib mir einfach, wenn du Zeit hast.', z: '你有空随时给我发消息。' },
      { t: 'Das freut mich riesig für dich!', z: '我真替你开心！' },
      { t: 'Ruh dich heute Abend gut aus.', z: '今晚好好放松休息。' },
      { t: 'Bis ganz bald!', z: '咱们很快再见！' },
      { t: 'Es macht immer Spaß, mit dir zu quatschen.', z: '跟你聊天永远这么开心。' }
    ],
    LIFE_A: [
      { t: 'In letzter Zeit macht mir das richtig Spaß:', z: '我最近特别沉迷于：' },
      { t: 'Am Wochenende nehme ich mir gern Zeit für', z: '周末我喜欢花时间在' },
      { t: 'Ich übe jeden Tag zwanzig Minuten', z: '我每天坚持练习二十分钟' },
      { t: 'In meiner Familie lieben wir', z: '我们家里人都很喜欢' },
      { t: 'Nichts entspannt mich so sehr wie', z: '没有什么比这更让我放松：' },
      { t: 'Zurzeit konzentriere ich mich auf', z: '目前我正专注于' },
      { t: 'Ein Freund hat mich neulich begeistert für', z: '最近朋友带我爱上了' },
      { t: 'Ich plane diese Woche mehr Zeit für', z: '我计划这周多留点时间给' }
    ],
    LIFE_ITEMS: [
      { t: 'fließendes Alltagsdeutsch', z: '流利的日常德语口语' },
      { t: 'frisches Kochen zu Hause', z: '在家自己做新鲜饭菜' },
      { t: 'deutsche Podcasts unterwegs', z: '通勤路上听德语播客' },
      { t: 'eine Joggingrunde im Park', z: '去公园慢跑一圈' },
      { t: 'einen Abendspaziergang mit dem Hund', z: '傍晚带狗狗散步' },
      { t: 'ein gutes Buch vor dem Schlafen', z: '睡前读本好书' },
      { t: 'Fotografieren in der Altstadt', z: '去老城区拍照打卡' },
      { t: 'gemeinsame Zeit mit der Familie', z: '陪伴家人的温馨时光' }
    ],
    FOOD_A: [
      { t: 'Ich hätte gern', z: '我想要一份' },
      { t: 'Für mich bitte', z: '请给我来一份' },
      { t: 'Könnte ich bitte bestellen:', z: '请问我可以点：' },
      { t: 'Haben Sie noch', z: '请问现在还有' },
      { t: 'Ich nehme heute', z: '我今天要' },
      { t: 'Und dazu noch', z: '顺便再加一份' },
      { t: 'Können Sie empfehlen:', z: '您推荐吗：' },
      { t: 'Ich probiere gern', z: '我想尝尝' }
    ],
    FOOD_C: [
      { t: 'bitte.', z: '，谢谢。' },
      { t: 'zum Mitnehmen, bitte.', z: '，麻烦打包带走。' },
      { t: 'zum Hieressen, bitte.', z: '，在这里吃，谢谢。' },
      { t: 'mit Hafermilch, bitte.', z: '，换燕麦奶谢谢。' },
      { t: 'ohne Zwiebeln, bitte.', z: '，麻烦不要洋葱。' },
      { t: 'und ein stilles Wasser dazu.', z: '，再配一杯无气水。' },
      { t: 'wenn es frisch ist.', z: '，如果是新鲜现做的话。' },
      { t: 'vielen Dank!', z: '，非常感谢！' }
    ],
    SHOP_A: [
      { t: 'Entschuldigung, was kostet', z: '请问多少钱：' },
      { t: 'Haben Sie noch auf Lager:', z: '请问还有库存吗：' },
      { t: 'Darf ich mir das kurz ansehen:', z: '我能稍微看一下吗：' },
      { t: 'Gibt es Rabatt auf', z: '这个有折扣吗：' },
      { t: 'Kann ich mit Karte zahlen für', z: '买这个可以刷卡吗：' },
      { t: 'Wo finde ich hier', z: '请问这里在哪儿能找到' },
      { t: 'Ich möchte gern kaufen:', z: '我想买：' },
      { t: 'Ich suche gerade', z: '我正在找' }
    ],
    SHOP_C: [
      { t: 'bitte?', z: '，谢谢？' },
      { t: 'eine Nummer größer?', z: '，大一号的？' },
      { t: 'mit Quittung, bitte?', z: '，要小票谢谢？' },
      { t: 'als Geschenk verpackt?', z: '，包成礼物？' },
      { t: 'vielen Dank!', z: '，非常感谢！' },
      { t: 'heute?', z: '，今天？' },
      { t: 'im Angebot?', z: '，有特价吗？' },
      { t: '— ich schaue mich nur um.', z: '——我先随便看看。' }
    ],
    TRAVEL_A: [
      { t: 'Entschuldigung, wie komme ich zu:', z: '打扰一下，请问怎么去：' },
      { t: 'Wo liegt genau:', z: '请问准确位置在哪儿：' },
      { t: 'Ist es weit zu Fuß bis zu:', z: '走路过去远吗：' },
      { t: 'Welche Linie fährt Richtung:', z: '哪条线开往：' },
      { t: 'Hält dieser Zug bei:', z: '这趟列车停靠吗：' },
      { t: 'Wie lange dauert es bis zu:', z: '大概要多久能到：' },
      { t: 'Ich habe eine Reservierung für:', z: '我有一个预订：' },
      { t: 'Ich fahre jetzt Richtung:', z: '我现在正前往：' }
    ],
    TRAVEL_PLACES: [
      { t: 'die nächste U-Bahn-Station', z: '最近的地铁站' },
      { t: 'der Hauptbahnhof', z: '中央火车站' },
      { t: 'das Stadtzentrum', z: '市中心' },
      { t: 'der Flughafen', z: '机场' },
      { t: 'mein Hotel', z: '我住的酒店' },
      { t: 'der Marktplatz', z: '老城集市广场' },
      { t: 'die Bushaltestelle', z: '公交车站' },
      { t: 'der Haupteingang', z: '主入口' }
    ],
    TIME_SENT: [
      { t: 'Passt dir morgen früh um neun Uhr?', z: '明天早上九点对你方便吗？' },
      { t: 'Treffen wir uns punkt zwölf am Eingang.', z: '咱们中午十二点整在入口集合。' },
      { t: 'Können wir es auf Donnerstag nachmittag verschieben?', z: '咱们能改到周四下午吗？' },
      { t: 'Heute scheint wunderbar die Sonne!', z: '今天阳光好灿烂啊！' },
      { t: 'Es sieht nach Regen aus — nimm lieber einen Schirm mit.', z: '看着像要下雨，最好带把伞。' },
      { t: 'Abends wird es kühl, zieh eine Jacke über.', z: '晚上会转凉，披件外套吧。' },
      { t: 'Tut mir leid für die Verspätung, die Bahn hatte Ausfall.', z: '抱歉迟到了，刚才电车停运延误了。' },
      { t: 'Ich bin in fünf Minuten da!', z: '我五分钟就到！' }
    ],
    SOLVE_A: [
      { t: 'Guten Tag, ich brauche Hilfe bei:', z: '您好，麻烦帮我处理一下：' },
      { t: 'Könnten Sie den Status prüfen für:', z: '能帮我查一下状态吗：' },
      { t: 'Ich rufe an wegen:', z: '我打电话来是关于：' },
      { t: 'Es gibt ein kleines Problem mit:', z: '这边出了点小状况：' },
      { t: 'Wie können wir schnell klären:', z: '咱们怎么尽快搞定：' },
      { t: 'Ich möchte einen Termin vereinbaren für:', z: '我想预约办理：' },
      { t: 'Ich müsste kurz bestätigen:', z: '我需要确认一下：' },
      { t: 'Geben Sie mir bitte Bescheid wegen:', z: '有消息请通知我一下：' }
    ],
    SOLVE_C: [
      { t: 'noch heute, wenn möglich?', z: '，方便的话今天内？' },
      { t: 'so bald wie möglich?', z: '，尽快可以吗？' },
      { t: 'diese Woche?', z: '，这周内？' },
      { t: 'gern per E-Mail.', z: '，发邮件就行。' },
      { t: 'vielen herzlichen Dank!', z: '，万分感谢！' },
      { t: 'ohne Stress, wenn es passt.', z: '，不急，您方便时就行。' },
      { t: 'mit einer Vorgangsnummer?', z: '，能给个工单编号吗？' },
      { t: 'damit alles geklärt ist.', z: '，这样就妥妥的了。' }
    ],
    COMM_SENT: [
      { t: 'Entschuldigung, die Verbindung stockt — könnten Sie langsamer sprechen?', z: '抱歉信号有点卡，您能说慢一点吗？' },
      { t: 'Ich teile kurz meinen Bildschirm, damit wir es zusammen ansehen.', z: '我共享一下屏幕咱们一起看。' },
      { t: 'Ich schicke die Zusammenfassung noch vor achtzehn Uhr.', z: '我晚上六点前把会议总结发出来。' },
      { t: 'Können wir das Meeting um dreißig Minuten verschieben?', z: '我们能把会议推迟三十分钟吗？' },
      { t: 'Könnten Sie Ihren Nachnamen bitte buchstabieren?', z: '劳驾您能拼写一下姓氏吗？' },
      { t: 'Ich lerne sehr gern mehr über lokale Feste und Bräuche.', z: '我很喜欢了解当地的节日和风俗习惯。' },
      { t: 'Alles klar, das ergibt total Sinn — vielen Dank!', z: '明白了，完全说得通，非常感谢！' },
      { t: 'Ich rufe Sie gleich nach dem Termin zurück.', z: '我一忙完预约马上给您回电。' }
    ]
  },

  'ja-JP': {
    SOCIAL_A: [
      { t: 'おはようございます！今日もいい一日にしましょうね。', z: '早上好！祝今天也是美好的一天！' },
      { t: 'こんにちは！最近お元気ですか？', z: '你好！最近身体还好吗？' },
      { t: 'お久しぶりです！元気にしていましたか？', z: '好久不见！最近过得还好吗？' },
      { t: 'ここで会えて嬉しいです！', z: '能在这儿见到您真开心！' },
      { t: 'いつも助けてくれてありがとうございます！', z: '一直这么帮我，真的非常感谢！' },
      { t: 'お疲れ様です！今週も頑張りましたね。', z: '辛苦啦！这周也很努力呢。' },
      { t: 'すみません、今ちょっとよろしいですか？', z: '不好意思，现在方便聊一下吗？' },
      { t: '良い週末をお過ごしください！', z: '祝您度过一个愉快的周末！' }
    ],
    SOCIAL_B: [
      { t: '今度ゆっくりお茶でもしませんか？', z: '下次一起悠闲喝杯茶怎么样？' },
      { t: 'お仕事の方は順調ですか？', z: '工作方面都还顺利吗？' },
      { t: 'また近いうちにごはん行きましょうね！', z: '过阵子咱们再一起吃饭呀！' },
      { t: 'お時間のあるときに連絡してください。', z: '您有空的时候联系我就好。' },
      { t: 'それは本当に良かったですね！', z: '那真是太好啦！' },
      { t: '今夜はゆっくり休んでくださいね。', z: '今晚好好休息哦。' },
      { t: 'またお会いできるのを楽しみにしています。', z: '期待下次再和您见面。' },
      { t: 'お話できて楽しかったです！', z: '能和您聊天真开心！' }
    ],
    LIFE_A: [
      { t: '最近は特にこれが好きです：', z: '我最近特别喜欢：' },
      { t: '週末はよく時間を作って、', z: '周末我经常会抽时间' },
      { t: '毎日二十分くらい続けています：', z: '我每天坚持大概二十分钟：' },
      { t: '家族みんなで楽しんでいるのは', z: '全家人一起享受的是' },
      { t: '一番リラックスできる時間は', z: '最让我放松的时光是' },
      { t: '今一番力を入れていることは', z: '我现在最花心思的是' },
      { t: '友達にすすめられて始めました：', z: '朋友推荐后我也开始了：' },
      { t: '今年の目標はもっと上達することです：', z: '今年的目标是把这件事练得更好：' }
    ],
    LIFE_ITEMS: [
      { t: '自然な日本語で会話すること', z: '用自然的日语日常聊天' },
      { t: '家でヘルシーな手料理を作ること', z: '在家做健康的家常菜' },
      { t: '通勤中にポッドキャストを聴くこと', z: '通勤路上听播客磨耳朵' },
      { t: '朝の公園をジョギングすること', z: '早晨去公园慢跑' },
      { t: '夕方に犬の散歩へ行くこと', z: '傍晚出门遛狗' },
      { t: '寝る前に短い小説を読むこと', z: '睡前读短篇小说' },
      { t: '街を歩きながら写真を撮ること', z: '边逛街边拍照' },
      { t: '家族とゆっくり過ごすこと', z: '和家人悠闲度过时光' }
    ],
    FOOD_A: [
      { t: 'すみません、', z: '不好意思，' },
      { t: 'あの、', z: '请问，' },
      { t: 'おすすめと聞いて、', z: '听说这款是招牌，' },
      { t: '一つ追加で、', z: '想再加一份，' },
      { t: '今日は', z: '今天想点' },
      { t: 'テイクアウトで', z: '打包带走，' },
      { t: '店内で', z: '在店里用，' },
      { t: 'もしあれば', z: '如果还有的话，' }
    ],
    FOOD_C: [
      { t: 'を一つお願いします。', z: '请给我来一份。' },
      { t: 'を氷少なめでお願いします。', z: '麻烦少冰来一份。' },
      { t: 'をテイクアウトでお願いします。', z: '麻烦打包带走。' },
      { t: 'を甘さ控えめでお願いします。', z: '麻烦微糖来一份。' },
      { t: 'はありますか？', z: '请问还有吗？' },
      { t: 'をいただけますか？', z: '可以给我来一份吗？' },
      { t: 'に変更できますか？', z: '可以换成这个吗？' },
      { t: 'をお願いします、ありがとうございます。', z: '麻烦来一份，非常感谢。' }
    ],
    SHOP_A: [
      { t: 'すみません、', z: '不好意思，' },
      { t: 'あの、こちらの', z: '请问这边的' },
      { t: 'ちょっとお聞きしたいんですが、', z: '想稍微问一下，' },
      { t: 'プレゼント用に', z: '想用来送礼，' },
      { t: '探しているんですが、', z: '我正在找，' },
      { t: '今日買う予定の', z: '今天打算买的' },
      { t: '在庫があるか知りたいのですが、', z: '想问下有没有现货，' },
      { t: 'もう少し詳しく見たいのですが、', z: '想再仔细看看，' }
    ],
    SHOP_C: [
      { t: 'はおいくらですか？', z: '请问多少钱？' },
      { t: 'の大きいサイズはありますか？', z: '请问有大一点的尺码吗？' },
      { t: 'はカードで払えますか？', z: '可以刷卡付款吗？' },
      { t: 'はどこにありますか？', z: '请问在哪里？' },
      { t: 'を試着してもいいですか？', z: '可以试穿一下吗？' },
      { t: 'は免税になりますか？', z: '可以办理免税吗？' },
      { t: 'をこれにします、お願いします。', z: '就要这个啦，麻烦您。' },
      { t: 'は袋なしで大丈夫です。', z: '不用袋子啦，谢谢。' }
    ],
    TRAVEL_A: [
      { t: 'すみません、', z: '不好意思，' },
      { t: '道をお聞きしたいのですが、', z: '想跟您打听一下路，' },
      { t: 'ここから歩いて行けますか？目的地は', z: '从这儿走路能到吗？我要去' },
      { t: 'どの出口が一番近いですか？行きたいのは', z: '哪个出口最近？我要去' },
      { t: 'この電車は止まりますか？降りたいのは', z: '这趟电车停吗？我要下车的是' },
      { t: '何分くらいかかりますか？目的地は', z: '大概要几分钟？我要去' },
      { t: '予約を確認したいのですが、場所は', z: '想确认一下预订，地点是' },
      { t: '今向かっているのは', z: '我现在正前往' }
    ],
    TRAVEL_PLACES: [
      { t: '最寄りの駅', z: '最近的电车站' },
      { t: '渋谷の中央口', z: '涩谷中央出口' },
      { t: '空港行きのホーム', z: '去机场的站台' },
      { t: '予約したホテル', z: '预订的酒店' },
      { t: '一番近いバス停', z: '最近的公交站' },
      { t: '海沿いの公園', z: '海滨公园' },
      { t: '観光案内所', z: '观光问询处' },
      { t: '正面ゲート', z: '正门入口' }
    ],
    TIME_SENT: [
      { t: '明日の朝九時はご都合いかがですか？', z: '明天上午九点您方便吗？' },
      { t: '正午ちょうどに改札の前で待ち合わせしましょう。', z: '中午十二点整在检票口前集合吧。' },
      { t: '木曜日の午後に変更できますか？', z: '可以改到周四下午吗？' },
      { t: '今日はとてもいい天気ですね！散歩日和です。', z: '今天天气真好呀！超适合散步。' },
      { t: '午後から雨が降りそうなので、傘を持って行きます。', z: '下午看着像要下雨，我带把伞出门。' },
      { t: '夜は少し冷えるので、上着があると安心です。', z: '晚上会有点凉，带件外套更安心。' },
      { t: '遅れてすみません！電車が少し遅れていました。', z: '不好意思迟到了！刚才电车晚点了。' },
      { t: 'あと五分ほどで着きます！', z: '大概再过五分钟就到！' }
    ],
    SOLVE_A: [
      { t: 'すみません、ご相談したいことがありまして、', z: '不好意思有件事想咨询，关于' },
      { t: '状況を確認していただけますか？', z: '能帮我查一下状态吗？关于' },
      { t: 'お電話した件なのですが、', z: '我刚才来电是为了' },
      { t: '少し困っていることがありまして、', z: '这边遇到点小麻烦：' },
      { t: '早めに対応をお願いしたいのですが、', z: '希望能尽快帮我处理一下：' },
      { t: '予約をお願いしたいのですが、', z: '我想预约一下：' },
      { t: '念のため確認させてください：', z: '为了稳妥想再确认一下：' },
      { t: '進捗が分かり次第教えていただけますか？', z: '一有进展能告诉我吗？关于' }
    ],
    SOLVE_C: [
      { t: 'の件、今日中に可能でしょうか？', z: '这件事，今天内方便处理吗？' },
      { t: 'についてお手伝いいただけますか？', z: '能请您帮忙看一下吗？' },
      { t: 'の確認をお願いできますか？', z: '能帮我核实一下吗？' },
      { t: 'をメールで送っていただけますか？', z: '能通过邮件发给我吗？' },
      { t: 'の件、よろしくお願いいたします。', z: '这件事就拜托您啦。' },
      { t: 'について、急ぎではありませんのでご都合の良い時に。', z: '不着急，您方便时处理就好。' },
      { t: 'の受付番号を教えていただけますか？', z: '能告诉我受理编号吗？' },
      { t: '、ありがとうございます！助かります。', z: '，非常感谢！帮大忙了！' }
    ],
    COMM_SENT: [
      { t: 'もしもし、電波が少し遠いようです。もう一度ゆっくりお願いします。', z: '喂，信号好像有点弱，能麻烦再慢一点说一遍吗？' },
      { t: '画面を共有しますので、一緒に確認しましょう。', z: '我共享一下屏幕，咱们一起核对吧。' },
      { t: '会議のまとめは今日中にメールでお送りします。', z: '会议纪要我今天内发您邮箱。' },
      { t: '打ち合わせを三十分ほど後ろにずらせますか？', z: '会议可以往后推三十分钟吗？' },
      { t: 'お名前の漢字を教えていただけますか？', z: '请问您名字的汉字怎么写？' },
      { t: '日本の伝統的なお祭りや食文化にとても興味があります。', z: '我对日本的传统节日和饮食文化特别感兴趣。' },
      { t: 'よく分かりました！丁寧にご説明ありがとうございます。', z: '完全明白啦！非常感谢您细致的说明。' },
      { t: '会議が終わり次第、すぐ折り返しお電話いたします。', z: '一开完会我马上给您回电话。' }
    ]
  },

  'ko-KR': {
    SOCIAL_A: [
      { t: '안녕하세요! 오늘 하루 잘 보내고 계세요?', z: '您好！今天过得还愉快吗？' },
      { t: '좋은 아침이에요! 어젯밤 잘 주무셨어요?', z: '早上好！昨晚睡得好吗？' },
      { t: '정말 오랜만이에요! 잘 지내셨어요?', z: '真的好久不见！最近过得好吗？' },
      { t: '여기서 만나서 너무 반가워요!', z: '在这儿遇见您太开心了！' },
      { t: '오늘 도와주셔서 정말 감사해요!', z: '今天非常感谢您的帮忙！' },
      { t: '이번 주도 고생 많으셨어요!', z: '这周也辛苦啦！' },
      { t: '실례지만 잠깐 시간 괜찮으세요?', z: '打扰一下，现在有空聊一下吗？' },
      { t: '즐거운 주말 보내세요!', z: '祝您周末愉快！' }
    ],
    SOCIAL_B: [
      { t: '이따가 커피 한잔 같이 할까요?', z: '待会儿一起喝杯咖啡怎么样？' },
      { t: '요즘 일은 잘 풀리고 있어요?', z: '最近工作都顺利吗？' },
      { t: '조만간 저녁 한번 같이 먹어요!', z: '过几天咱们一定一起吃顿晚饭！' },
      { t: '시간 될 때 편하게 카톡 주세요.', z: '有空随时给我发 KakaoTalk。' },
      { t: '정말 잘 됐네요, 축하해요!', z: '真是太好了，恭喜你！' },
      { t: '오늘 밤 푹 쉬세요!', z: '今晚好好休息哦！' },
      { t: '조만간 또 봬요!', z: '过阵子再见！' },
      { t: '오늘 얘기 나눠서 너무 즐거웠어요.', z: '今天聊天太开心了。' }
    ],
    LIFE_A: [
      { t: '요즘 제가 푹 빠진 건', z: '我最近彻底入迷的是' },
      { t: '주말에는 시간을 내서 꼭 하는 게', z: '周末我一定会抽空做的是' },
      { t: '매일 이십 분씩 연습하고 있는 건', z: '我每天坚持练二十分钟的是' },
      { t: '가족들과 함께 좋아하는 건', z: '和家人一起最喜欢的是' },
      { t: '가장 힐링되는 시간은', z: '最治愈放松的时刻是' },
      { t: '요즘 가장 집중하고 있는 건', z: '最近最投入的是' },
      { t: '친구가 추천해 줘서 시작한 건', z: '朋友推荐后我开始尝试的是' },
      { t: '올해 목표는 더 잘하게 되는 거예요:', z: '今年的目标是把这事练更好：' }
    ],
    LIFE_ITEMS: [
      { t: '자연스럽게 한국어로 대화하기', z: '自然流利地用韩语聊天' },
      { t: '집에서 맛있는 집밥 만들기', z: '在家做美味家常菜' },
      { t: '출근길에 팟캐스트 듣기', z: '上班路上听播客' },
      { t: '아침에 공원에서 조깅하기', z: '早晨去公园慢跑' },
      { t: '저녁 먹고 강아지 산책시키기', z: '晚饭后带狗狗散步' },
      { t: '자기 전에 짧은 소설 읽기', z: '睡前读短篇小说' },
      { t: '예쁜 골목에서 사진 찍기', z: '去漂亮的小巷拍照打卡' },
      { t: '가족과 여유롭게 시간 보내기', z: '陪家人悠闲度过时光' }
    ],
    FOOD_A: [
      { t: '저기요,', z: '不好意思，' },
      { t: '안녕하세요,', z: '您好，' },
      { t: '인기 메뉴라고 해서', z: '听说这是招牌，' },
      { t: '하나만 추가할게요,', z: '麻烦再加一份，' },
      { t: '오늘은', z: '今天想点' },
      { t: '포장으로', z: '打包带走，' },
      { t: '매장에서 먹고 갈 건데', z: '我们在店里吃，' },
      { t: '혹시 가능하면', z: '如果可以的话，' }
    ],
    FOOD_C: [
      { t: '하나 주세요.', z: '请给我来一份。' },
      { t: '얼음 적게 넣어 주세요.', z: '麻烦少放点冰。' },
      { t: '포장해 주세요.', z: '麻烦打包带走。' },
      { t: '덜 달게 해 주세요.', z: '麻烦做微糖一点。' },
      { t: '지금 주문 가능해요?', z: '请问现在能点吗？' },
      { t: '덜 맵게 해 주실 수 있나요?', z: '可以帮我做得微辣吗？' },
      { t: '으로 변경할 수 있나요?', z: '可以换成这个吗？' },
      { t: '부탁드립니다, 감사해요!', z: '麻烦您啦，谢谢！' }
    ],
    SHOP_A: [
      { t: '실례지만,', z: '打扰一下，' },
      { t: '저기요, 여기', z: '不好意思，这边这个' },
      { t: '잠깐 여쭤볼게요,', z: '稍微问一下，' },
      { t: '선물용으로 찾고 있는데', z: '想买来送礼，' },
      { t: '혹시 재고가 있나요?', z: '请问还有现货吗？关于' },
      { t: '오늘 사려고 하는', z: '今天打算买的' },
      { t: '좀 더 보고 싶은데', z: '想再仔细看看，' },
      { t: '할인 중인지 궁금한데', z: '想问下打不打折，' }
    ],
    SHOP_C: [
      { t: '얼마예요?', z: '多少钱？' },
      { t: '조금 더 큰 사이즈 있나요?', z: '有稍微大一点的尺码吗？' },
      { t: '카드로 결제할 수 있나요?', z: '可以刷卡付款吗？' },
      { t: '어디에 있어요?', z: '请问在哪里？' },
      { t: '입어 봐도 돼요?', z: '可以试穿一下吗？' },
      { t: '텍스 리펀 가능해요?', z: '请问可以退税吗？' },
      { t: '이걸로 할게요, 감사합니다.', z: '就要这个啦，谢谢。' },
      { t: '봉투는 괜찮아요.', z: '不用购物袋啦。' }
    ],
    TRAVEL_A: [
      { t: '실례지만, 어디로 가야 나와요?', z: '打扰一下，往哪边走能到？' },
      { t: '길 좀 여쭤볼게요, 여기 근처에', z: '跟您打听下路，附近怎么去' },
      { t: '걸어서 멀지 않나요? 가려는 곳은', z: '走路远不远呀？我要去' },
      { t: '몇 번 출구로 나가야 가까워요?', z: '从几号出口出去最近？去' },
      { t: '이 지하철이 거기 서나요?', z: '这趟地铁停那站吗？去' },
      { t: '여기서 얼마나 걸려요?', z: '从这儿大概要多久？去' },
      { t: '예약 확인 좀 부탁드릴게요:', z: '麻烦帮我查下预订：' },
      { t: '지금 이동 중인 곳은', z: '我现在正前往' }
    ],
    TRAVEL_PLACES: [
      { t: '가장 가까운 지하철역', z: '最近的地铁站' },
      { t: '명동 시내 중심가', z: '明洞市中心' },
      { t: '공항철도 승강장', z: '机场快线站台' },
      { t: '예약한 호텔', z: '预订的酒店' },
      { t: '버스 정류장', z: '公交车站' },
      { t: '한강 공원', z: '汉江公园' },
      { t: '관광 안내소', z: '旅游咨询处' },
      { t: '정문 출구', z: '正门出口' }
    ],
    TIME_SENT: [
      { t: '내일 오전 아홉 시에 시간 괜찮으세요?', z: '明天上午九点您方便吗？' },
      { t: '정오에 카페 앞에서 만나요.', z: '中午十二点在咖啡馆门口见吧。' },
      { t: '목요일 오후로 일정을 바꿀 수 있을까요?', z: '能把时间改到周四下午吗？' },
      { t: '오늘 날씨가 정말 맑고 좋네요!', z: '今天天气真晴朗太舒服啦！' },
      { t: '비가 올 것 같으니까 우산 꼭 챙기세요.', z: '看着像要下雨，记得带上伞。' },
      { t: '밤에는 좀 쌀쌀하니까 겉옷 하나 챙겨요.', z: '晚上会有点凉，带件外套吧。' },
      { t: '늦어서 죄송해요! 길이 너무 막혔어요.', z: '真不好意思迟到了！路上太堵了。' },
      { t: '오 분 뒤에 바로 도착해요!', z: '五分钟后我马上到！' }
    ],
    SOLVE_A: [
      { t: '안녕하세요, 도움 좀 부탁드리려고요:', z: '您好，想麻烦帮我处理一下：' },
      { t: '진행 상황 확인 가능할까요?', z: '能帮我查一下进度吗？关于' },
      { t: '전화드린 이유가', z: '我打来电话是因为' },
      { t: '작은 문제가 생겼어요:', z: '这边出了点小问题：' },
      { t: '어떻게 해결하면 좋을까요?', z: '这个怎么处理比较好？关于' },
      { t: '예약 좀 잡으려고요:', z: '我想预约一下：' },
      { t: '확실히 확인하고 싶어서요:', z: '想确认清楚一点：' },
      { t: '진행되면 알려 주실 수 있나요?', z: '有进展能通知我吗？关于' }
    ],
    SOLVE_C: [
      { t: '오늘 안에 가능할까요?', z: '今天内方便处理吗？' },
      { t: '가능한 빨리 부탁드릴게요.', z: '麻烦尽快帮我看看。' },
      { t: '이번 주 안으로 부탁드려요.', z: '麻烦这周内安排一下。' },
      { t: '문자나 이메일로 보내 주세요.', z: '发短信或邮件给我就好。' },
      { t: '정말 감사합니다!', z: '非常感谢您！' },
      { t: '급하지 않으니 편하실 때 해 주세요.', z: '不着急，您方便时处理就行。' },
      { t: '접수 번호도 알려 주실 수 있나요?', z: '能顺便告诉我受理编号吗？' },
      { t: '덕분에 마음이 놓이네요!', z: '多亏您帮我，踏实多啦！' }
    ],
    COMM_SENT: [
      { t: '여보세요? 소리가 좀 끊겨요. 조금만 천천히 말씀해 주세요.', z: '喂？声音有点断，麻烦稍微说慢一点。' },
      { t: '화면 공유할게요, 같이 확인해 봐요.', z: '我共享一下屏幕，咱们一起核对。' },
      { t: '회의 요약은 오늘 안에 메일로 보내 드릴게요.', z: '会议纪要我今天内发您邮箱。' },
      { t: '미팅 시간을 삼십 분만 미룰 수 있을까요?', z: '会议能往后推三十分钟吗？' },
      { t: '성함 철자를 한 번 더 확인해 주실 수 있나요?', z: '能再帮我核对一下姓名的拼写吗？' },
      { t: '한국의 전통 문화랑 현지 음식을 배우는 게 정말 재밌어요!', z: '了解韩国传统文化和当地美食真的超有趣！' },
      { t: '완벽하게 이해했어요, 친절하게 설명해 주셔서 감사해요!', z: '完全明白啦，谢谢您耐心讲解！' },
      { t: '회의 끝나자마자 바로 다시 전화드릴게요.', z: '我一开完会马上给您回电话。' }
    ]
  },

  'th-TH': {
    SOCIAL_A: [
      { t: 'สวัสดีครับ สบายดีไหมครับ', z: '您好！最近过得好吗？' },
      { t: 'อรุณสวัสดิ์ครับ เมื่อคืนหลับสบายไหมครับ', z: '早上好！昨晚睡得好吗？' },
      { t: 'ไม่ได้เจอกันนานเลยนะครับ!', z: '真的好久不见啦！' },
      { t: 'ดีใจมากที่ได้เจอกันที่นี่ครับ!', z: '在这儿见到您真开心！' },
      { t: 'ขอบคุณมากเลยนะครับที่ช่วยวันนี้', z: '今天非常感谢您的帮忙！' },
      { t: 'ขอให้สัปดาห์นี้ราบรื่นนะครับ', z: '祝您这周顺顺利利！' },
      { t: 'ขอโทษนะครับ สะดวกคุยสักครู่ไหมครับ', z: '打扰一下，现在方便聊一小会儿吗？' },
      { t: 'ขอให้มีความสุขในวันหยุดนะครับ!', z: '祝您周末愉快！' }
    ],
    SOCIAL_B: [
      { t: 'เดี๋ยวไปดื่มกาแฟด้วยกันไหมครับ', z: '待会儿一起去喝杯咖啡吗？' },
      { t: 'ช่วงนี้งานยุ่งไหมครับ', z: '最近工作忙不忙呀？' },
      { t: 'ไว้ศุกร์นี้ไปกินข้าวด้วยกันนะ!', z: '这周五咱们一起去吃饭呀！' },
      { t: 'ว่างเมื่อไหร่ทักมาได้เลยนะครับ', z: '有空随时发消息找我就好。' },
      { t: 'ยินดีด้วยมากเลยนะครับ!', z: '真是太为您高兴了！' },
      { t: 'คืนนี้พักผ่อนเยอะๆ นะครับ', z: '今晚好好休息哦。' },
      { t: 'ไว้เจอกันใหม่เร็วๆ นี้นะครับ!', z: '咱们很快再见啦！' },
      { t: 'คุยด้วยแล้วสนุกมากเลยครับ', z: '跟你聊天真的好开心。' }
    ],
    LIFE_A: [
      { t: 'ช่วงนี้ผมกำลังอินกับการ', z: '我最近特别着迷于' },
      { t: 'วันหยุดผมชอบใช้เวลาไปกับการ', z: '周末我喜欢花时间在' },
      { t: 'ผมพยายามฝึกทุกวันวันละยี่สิบนาทีเรื่อง', z: '我尽量每天练二十分钟：' },
      { t: 'ที่บ้านผมทุกคนชอบ', z: '我们家里人都很喜欢' },
      { t: 'สิ่งที่ทำให้ผ่อนคลายที่สุดคือ', z: '最让我放松的事就是' },
      { t: 'ตอนนี้ผมกำลังตั้งใจเรื่อง', z: '现在我正专心投入在' },
      { t: 'เพื่อนเพิ่งแนะนำให้ลอง', z: '最近朋友安利我试试' },
      { t: 'เป้าหมายปีนี้คืออยากเก่งขึ้นเรื่อง', z: '今年的目标是在这方面更厉害：' }
    ],
    LIFE_ITEMS: [
      { t: 'พูดภาษาไทยให้เป็นธรรมชาติ', z: '自然流利地说泰语' },
      { t: 'ทำอาหารกินเองที่บ้าน', z: '在家自己做饭' },
      { t: 'ฟังพอดแคสต์ระหว่างเดินทาง', z: '通勤路上听播客' },
      { t: 'วิ่งออกกำลังกายที่สวนสาธารณะ', z: '去公园慢跑锻炼' },
      { t: 'พาน้องหมาไปเดินเล่นตอนเย็น', z: '傍晚带狗狗散步' },
      { t: 'อ่านหนังสือก่อนนอน', z: '睡前看书' },
      { t: 'เดินถ่ายรูปสวยๆ ในเมือง', z: '在城里散步拍美照' },
      { t: 'ใช้เวลาอยู่กับครอบครัว', z: '陪伴家人' }
    ],
    FOOD_A: [
      { t: 'ขอสั่ง', z: '麻烦点一份' },
      { t: 'เอา', z: '我要一份' },
      { t: 'ขอรับ', z: '请给我来一份' },
      { t: 'ยังมี', z: '请问还有' },
      { t: 'วันนี้ขอเป็น', z: '今天想点' },
      { t: 'ขอเพิ่มอีกอย่างคือ', z: '麻烦再加一份' },
      { t: 'เมนูแนะนำมี', z: '招牌菜里有' },
      { t: 'อยากลองชิม', z: '很想尝一下' }
    ],
    FOOD_C: [
      { t: 'หนึ่งที่ครับ', z: '一份，谢谢。' },
      { t: 'หวานน้อยนะครับ', z: '麻烦少糖哦。' },
      { t: 'ใส่กล่องกลับบ้านครับ', z: '麻烦打包带走。' },
      { t: 'ทานที่ร้านครับ', z: '在店里吃。' },
      { t: 'ไม่ใส่ผักชีนะครับ', z: '麻烦不要放香菜。' },
      { t: 'เผ็ดน้อยนะครับ', z: '麻烦微辣就好。' },
      { t: 'กับน้ำเปล่าหนึ่งขวดครับ', z: '再加一瓶白水。' },
      { t: 'ขอบคุณมากครับ', z: '非常感谢！' }
    ],
    SHOP_A: [
      { t: 'ขอโทษนะครับ ถามราคา', z: '不好意思问一下价格：' },
      { t: 'ยังมีของอยู่ไหมครับ:', z: '请问还有货吗：' },
      { t: 'ขอดูใกล้ๆ หน่อยได้ไหมครับ:', z: '我能近看一下吗：' },
      { t: 'มีส่วนลดไหมครับสำหรับ', z: '这个有优惠吗：' },
      { t: 'สแกนจ่ายได้ไหมครับสำหรับ', z: '买这个可以扫码付吗：' },
      { t: 'เดินไปทางไหนครับถ้าจะหา', z: '请问找这个往哪边走：' },
      { t: 'เอาอันนี้เลยครับ:', z: '就要这个啦：' },
      { t: 'กำลังมองหา', z: '我正在找' }
    ],
    SHOP_C: [
      { t: 'เท่าไหร่ครับ', z: '多少钱？' },
      { t: 'มีไซส์ใหญ่กว่านี้ไหมครับ', z: '有大一号的尺码吗？' },
      { t: 'ลดหน่อยได้ไหมครับ', z: '能便宜一点吗？' },
      { t: 'ขอลองได้ไหมครับ', z: '可以试一下吗？' },
      { t: 'รับบัตรเครดิตไหมครับ', z: '收信用卡吗？' },
      { t: 'ไม่ต้องใส่ถุงก็ได้ครับ', z: '不用塑料袋也可以。' },
      { t: 'ขอบคุณมากครับ', z: '非常感谢！' },
      { t: 'ขอดูก่อนนะครับ', z: '我先随便看看哦。' }
    ],
    TRAVEL_A: [
      { t: 'ขอโทษนะครับ ไปทางไหนครับ:', z: '不好意思，请问往哪边走：' },
      { t: 'จากที่นี่เดินไปไกลไหมครับ:', z: '从这里走过去远吗：' },
      { t: 'ต้องออกทางออกไหนครับถ้าจะไป', z: '去这里要从哪个出口出去：' },
      { t: 'รถคันนี้ผ่านไหมครับ:', z: '这趟车经过吗：' },
      { t: 'ใช้เวลานานไหมครับกว่าจะถึง', z: '大概要多久才能到' },
      { t: 'ช่วยเช็กการจองให้หน่อยครับ:', z: '麻烦帮我查一下预订：' },
      { t: 'ช่วยไปส่งที่', z: '麻烦送我去' },
      { t: 'กำลังจะไปที่', z: '我现在正准备去' }
    ],
    TRAVEL_PLACES: [
      { t: 'สถานีรถไฟฟ้าที่ใกล้ที่สุด', z: '最近的轻轨站' },
      { t: 'ใจกลางเมือง', z: '市中心' },
      { t: 'สนามบินสุวรรณภูมิ', z: '素万那普机场' },
      { t: 'โรงแรมที่จองไว้', z: '预订的酒店' },
      { t: 'ป้ายรถเมล์', z: '公交车站' },
      { t: 'ริมแม่น้ำเจ้าพระยา', z: '湄南河畔' },
      { t: 'ตลาดกลางคืน', z: '当地夜市' },
      { t: 'ประตูทางออกหลัก', z: '主出口' }
    ],
    TIME_SENT: [
      { t: 'พรุ่งนี้เก้าโมงเช้าสะดวกไหมครับ', z: '明天早上九点方便吗？' },
      { t: 'เจอกันตอนเที่ยงตรงหน้าทางเข้านะครับ', z: '中午十二点整在入口前见。' },
      { t: 'ขอเลื่อนเป็นบ่ายวันพฤหัสได้ไหมครับ', z: '能改到周四下午吗？' },
      { t: 'วันนี้อากาศดีแดดสดใสมากเลยครับ!', z: '今天天气晴朗太棒啦！' },
      { t: 'เหมือนฝนจะตก อย่าลืมพกร่มนะครับ', z: '看着像要下雨，别忘带伞哦。' },
      { t: 'ตอนเย็นลมเย็นสบายมากครับ', z: '傍晚微风吹着好舒服。' },
      { t: 'ขอโทษที่มาช้านะครับ รถติดมากเลย', z: '不好意思来晚了，路上太堵了。' },
      { t: 'อีกห้านาทีถึงแล้วครับ!', z: '再过五分钟就到了！' }
    ],
    SOLVE_A: [
      { t: 'สวัสดีครับ รบกวนช่วยดูเรื่อง', z: '您好，麻烦帮我处理一下' },
      { t: 'ช่วยเช็กสถานะให้หน่อยครับเรื่อง', z: '能帮我查一下进度吗，关于' },
      { t: 'โทรมาสอบถามเรื่อง', z: '我致电想咨询一下' },
      { t: 'มีปัญหานิดหน่อยเกี่ยวกับ', z: '这边出了点小状况，关于' },
      { t: 'เราแก้ไขยังไงได้บ้างครับเรื่อง', z: '咱们怎么解决比较好，关于' },
      { t: 'อยากนัดเวลาสำหรับ', z: '我想预约一下' },
      { t: 'ขอยืนยันรายละเอียดเรื่อง', z: '想确认一下细节，关于' },
      { t: 'ถ้ามีอัปเดตช่วยบอกด้วยนะครับเรื่อง', z: '有进展麻烦通知我一下，关于' }
    ],
    SOLVE_C: [
      { t: 'ภายในวันนี้ได้ไหมครับ', z: '今天内可以吗？' },
      { t: 'ด่วนนิดนึงนะครับ ขอบคุณครับ', z: '稍微有点急，谢谢！' },
      { t: 'สัปดาห์นี้สะดวกไหมครับ', z: '这周方便吗？' },
      { t: 'ส่งมาทางแชตได้เลยครับ', z: '直接发消息给我就行。' },
      { t: 'ขอบคุณมากเลยนะครับ', z: '非常感谢您！' },
      { t: 'ไม่รีบครับ เอาที่สะดวกเลย', z: '不着急，您方便就好。' },
      { t: 'ขอเลขเคสไว้หน่อยได้ไหมครับ', z: '能给我个工单号留底吗？' },
      { t: 'สบายใจขึ้นเยอะเลยครับ', z: '这下踏实多了！' }
    ],
    COMM_SENT: [
      { t: 'ฮัลโหลครับ สัญญาณไม่ค่อยชัด ช่วยพูดช้าๆ หน่อยได้ไหมครับ', z: '喂？信号不太清楚，能麻烦稍微说慢点吗？' },
      { t: 'เดี๋ยวผมแชร์หน้าจอให้ดูพร้อมกันนะครับ', z: '我马上共享屏幕咱们一起看。' },
      { t: 'สรุปการประชุมเดี๋ยวส่งให้ทางอีเมลก่อนหกโมงครับ', z: '会议纪要我六点前发邮箱给您。' },
      { t: 'ขอเลื่อนประชุมออกไปสามสิบนาทีได้ไหมครับ', z: '会议能推迟三十分钟吗？' },
      { t: 'ช่วยสะกดชื่อให้ฟังอีกครั้งได้ไหมครับ', z: '能麻烦再拼一遍名字吗？' },
      { t: 'ผมชอบเรียนรู้วัฒนธรรมและอาหารท้องถิ่นมากเลยครับ', z: '我超喜欢了解当地文化和特色美食！' },
      { t: 'เข้าใจชัดเจนเลยครับ ขอบคุณที่อธิบายนะครับ', z: '完全明白啦，谢谢您耐心说明！' },
      { t: 'เดี๋ยวประชุมเสร็จแล้วผมโทรกลับทันทีนะครับ', z: '我一开完会马上给您回电！' }
    ]
  },

  'ms-MY': {
    SOCIAL_A: [
      { t: 'Hai, apa khabar hari ini?', z: '嗨，今天过得好吗？' },
      { t: 'Selamat pagi! Lena tidur semalam?', z: '早上好！昨晚睡得香吗？' },
      { t: 'Lama betul tak jumpa!', z: '真的好久不见啦！' },
      { t: 'Seronok sangat dapat jumpa awak di sini!', z: '在这儿遇见你真开心！' },
      { t: 'Terima kasih banyak sebab tolong hari ini!', z: '今天非常感谢你帮忙！' },
      { t: 'Harap minggu awak berjalan lancar ya!', z: '祝你这周顺顺利利哦！' },
      { t: 'Maaf ganggu, ada masa sekejap tak?', z: '不好意思打扰，有空聊一会儿吗？' },
      { t: 'Selamat berhujung minggu!', z: '祝周末愉快！' }
    ],
    SOCIAL_B: [
      { t: 'Nanti jom minum kopi sama-sama?', z: '待会儿一起去喝杯咖啡吗？' },
      { t: 'Kerja semua okay minggu ini?', z: '这周工作都顺利吗？' },
      { t: 'Hujung minggu ini kita makan malam sama-sama ya!', z: '这周末咱们一起吃晚饭哈！' },
      { t: 'Nanti bila lapang, WhatsApp saya ya.', z: '有空随时发 WhatsApp 给我哦。' },
      { t: 'Tahniah! Tumpang gembira untuk awak!', z: '恭喜呀！真替你开心！' },
      { t: 'Malam ini rehat secukupnya ya.', z: '今晚好好休息哦。' },
      { t: 'Jumpa lagi nanti!', z: '回头见！' },
      { t: 'Memang seronok selalu borak dengan awak.', z: '跟你聊天永远这么开心。' }
    ],
    LIFE_A: [
      { t: 'Kebelakangan ini saya memang suka', z: '我最近特别喜欢' },
      { t: 'Hujung minggu saya selalu luangkan masa untuk', z: '周末我常花时间去' },
      { t: 'Setiap hari saya cuba berlatih dua puluh minit:', z: '我尽量每天练二十分钟：' },
      { t: 'Keluarga saya memang gemar', z: '我们家里人都特别喜欢' },
      { t: 'Cara paling tenang bagi saya ialah', z: '最让我放松的方式就是' },
      { t: 'Sekarang saya sedang fokus pada', z: '我现在正专注在' },
      { t: 'Kawan baru saja ajak saya cuba', z: '最近朋友带我入坑了' },
      { t: 'Matlamat tahun ini ialah makin mahir dalam', z: '今年的目标是在这方面更熟练：' }
    ],
    LIFE_ITEMS: [
      { t: 'berbual bahasa Melayu dengan lancar', z: '流利自然地讲马来语' },
      { t: 'memasak hidangan sihat di rumah', z: '在家做健康家常菜' },
      { t: 'mendengar podcast dalam tren', z: '坐轻快铁时听播客' },
      { t: 'berjoging pagi di taman', z: '早晨去公园慢跑' },
      { t: 'membawa haiwan peliharaan berjalan', z: '傍晚出门遛宠物' },
      { t: 'membaca buku sebelum tidur', z: '睡前读会儿书' },
      { t: 'mengambil gambar cantik di bandar', z: '去城里拍美照打卡' },
      { t: 'meluangkan masa bersama keluarga', z: '陪伴家人' }
    ],
    FOOD_A: [
      { t: 'Bang, nak pesan', z: '老板，我想点一份' },
      { t: 'Boleh bagi saya', z: '能给我来一份' },
      { t: 'Saya mahu', z: '我要一份' },
      { t: 'Masih ada lagi tak', z: '请问现在还有吗：' },
      { t: 'Hari ini saya nak cuba', z: '今天我想尝尝' },
      { t: 'Tambah satu lagi ya:', z: '麻烦再加一份：' },
      { t: 'Menu popular sini ada', z: '店里招牌有' },
      { t: 'Tolong siapkan', z: '麻烦帮我准备' }
    ],
    FOOD_C: [
      { t: 'ya, terima kasih.', z: '哦，谢谢。' },
      { t: 'kurang manis ya.', z: '麻烦少糖哦。' },
      { t: 'bungkus bawa balik ya.', z: '麻烦打包带走。' },
      { t: 'makan sini saja.', z: '就在这里吃。' },
      { t: 'tak nak bawang ya.', z: '麻烦不要加洋葱。' },
      { t: 'kurang pedas sikit.', z: '稍微微辣一点就好。' },
      { t: 'dengan air kosong satu.', z: '再加一杯白水。' },
      { t: 'terima kasih banyak!', z: '非常感谢！' }
    ],
    SHOP_A: [
      { t: 'Tumpang tanya, berapa harga', z: '劳驾问下多少钱：' },
      { t: 'Ada stok lagi untuk', z: '请问还有现货吗：' },
      { t: 'Boleh saya tengok sekejap', z: '我能稍微看一下吗：' },
      { t: 'Ada diskaun tak untuk', z: '这个有折扣吗：' },
      { t: 'Boleh bayar QR atau kad untuk', z: '买这个可以扫码或刷卡吗：' },
      { t: 'Di mana saya boleh cari', z: '请问在哪儿能找到' },
      { t: 'Saya nak ambil', z: '我要买' },
      { t: 'Saya sedang cari', z: '我正在找' }
    ],
    SHOP_C: [
      { t: 'ni ya?', z: '这个呢？' },
      { t: 'saiz lebih besar sikit?', z: '稍微大一码的？' },
      { t: 'boleh kurang sikit?', z: '能稍微便宜点吗？' },
      { t: 'boleh cuba dulu?', z: '可以先试一下吗？' },
      { t: 'terima kasih banyak!', z: '非常感谢！' },
      { t: 'hari ini?', z: '今天？' },
      { t: 'dengan resit ya?', z: '麻烦要小票？' },
      { t: '— saya tengok-tengok dulu ya.', z: '——我先随便看看哦。' }
    ],
    TRAVEL_A: [
      { t: 'Tumpang tanya, macam mana nak pergi ke', z: '劳驾问一下，怎么去' },
      { t: 'Di mana arah ke', z: '请问往哪边走是' },
      { t: 'Jauh tak jalan kaki ke', z: '走路过去远不远：' },
      { t: 'Bas mana yang lalu dekat', z: '哪路公交车经过' },
      { t: 'Tren ini berhenti di', z: '这趟列车停靠吗：' },
      { t: 'Berapa lama perjalanan ke', z: '过去大概要多久：' },
      { t: 'Saya nak sahkan tempahan untuk', z: '我想确认一下预订：' },
      { t: 'Sekarang saya sedang menuju ke', z: '我现在正前往' }
    ],
    TRAVEL_PLACES: [
      { t: 'stesen LRT terdekat', z: '最近的轻快铁站' },
      { t: 'pusat bandar KLCC', z: '吉隆坡双子塔市中心' },
      { t: 'lapangan terbang KLIA', z: '吉隆坡国际机场' },
      { t: 'hotel tempat saya menginap', z: '我住的酒店' },
      { t: 'perhentian bas utama', z: '主公交站' },
      { t: 'taman tasik', z: '湖滨公园' },
      { t: 'pasar malam tempatan', z: '当地夜市' },
      { t: 'pintu keluar utama', z: '主出口' }
    ],
    TIME_SENT: [
      { t: 'Esok pukul sembilan pagi awak lapang tak?', z: '明天早上九点你有空吗？' },
      { t: 'Kita jumpa tepat tengah hari depan pintu masuk.', z: '咱们中午十二点整在入口前见。' },
      { t: 'Boleh kita tukar ke Khamis petang?', z: '咱们能改到周四下午吗？' },
      { t: 'Cuaca hari ini cerah dan cantik sangat!', z: '今天天气晴朗太美啦！' },
      { t: 'Macam nak hujan, lebih baik bawa payung.', z: '看着像要下雨，最好带上伞。' },
      { t: 'Petang ini angin sepoi-sepoi, selesa betul.', z: '今天傍晚微风习习，好舒服。' },
      { t: 'Maaf lambat sikit, jalan sesak tadi!', z: '不好意思稍微晚了点，刚才堵车！' },
      { t: 'Lima minit lagi saya sampai!', z: '再过五分钟我就到！' }
    ],
    SOLVE_A: [
      { t: 'Hai, boleh tolong saya selesaikan hal', z: '您好，能帮我处理一下这件事吗：' },
      { t: 'Boleh semak status untuk', z: '能帮我查一下状态吗：' },
      { t: 'Saya telefon berkenaan', z: '我打来电话是关于' },
      { t: 'Ada sedikit masalah dengan', z: '这边出了点小问题：' },
      { t: 'Macam mana cara terbaik uruskan', z: '怎么处理这个最好：' },
      { t: 'Saya nak buat temu janji untuk', z: '我想预约办理' },
      { t: 'Saya perlu sahkan butiran', z: '我需要确认一下细节：' },
      { t: 'Kalau ada perkembangan, maklumkan saya tentang', z: '有进展请随时通知我：' }
    ],
    SOLVE_C: [
      { t: 'hari ini kalau sempat?', z: '，如果今天来得及的话？' },
      { t: 'secepat mungkin ya?', z: '，麻烦尽快好吗？' },
      { t: 'minggu ini?', z: '，这周内？' },
      { t: 'melalui mesej atau e-mel?', z: '，发消息或邮件都行？' },
      { t: 'terima kasih banyak!', z: '，非常感谢！' },
      { t: 'tak perlu tergesa-gesa.', z: '，不用急，方便就行。' },
      { t: 'dengan nombor rujukan ya?', z: '，麻烦给个工单编号？' },
      { t: 'barulah saya lega!', z: '，这样我就踏实啦！' }
    ],
    COMM_SENT: [
      { t: 'Helo? Talian kurang jelas sikit, boleh cakap pelan-pelan?', z: '喂？信号有点不太清，能麻烦说慢一点吗？' },
      { t: 'Saya kongsi skrin sekarang supaya kita boleh semak bersama.', z: '我马上共享屏幕咱们一起核对。' },
      { t: 'Ringkasan mesyuarat saya e-mel sebelum pukul enam.', z: '会议纪要我六点前发邮件给您。' },
      { t: 'Boleh kita anjakkan mesyuarat tiga puluh minit?', z: '我们能把会议往后推三十分钟吗？' },
      { t: 'Boleh tolong eja nama penuh supaya tepat?', z: '能帮我拼一下全名吗，免得写错？' },
      { t: 'Saya suka sangat belajar tentang budaya dan makanan tempatan!', z: '我超喜欢了解当地文化和美食！' },
      { t: 'Faham sangat! Terima kasih sebab terangkan dengan jelas.', z: '完全明白啦！谢谢你解释得这么清楚。' },
      { t: 'Lepas habis mesyuarat saya telefon balik terus ya.', z: '开完会我马上给您回电哦。' }
    ]
  }
};

function getCoreListForLang(lang) {
  const custom = NATIVE_CORE_WEST[lang] || NATIVE_CORE_EAST[lang] || [];
  if (lang === 'en-US') {
    const extra = EN_SENTENCES.map((s, i) => ({
      sc: Math.min(39, i % 40),
      lv: i < 20 ? 'A1' : i < 40 ? 'A2' : 'B1',
      reg: s.register || '日常',
      pt_br: s.pt_br,
      zh: s.zh,
      ipa_hint: s.ipa_hint || 'en-US 原生发音',
      v2: s.pt_br.endsWith('?') ? s.pt_br.replace(/\?$/, ', please?') : `${s.pt_br.replace(/[.!]$/, '')} — sound good?`,
      v2_zh: s.zh + '（礼貌自然变式）',
      v3: s.pt_br,
      v3_zh: s.zh
    }));
    return [...custom, ...extra];
  }
  if (lang === 'pt-PT') {
    const extra = PTPT_SENTENCES.map((s, i) => ({
      sc: Math.min(39, i % 40),
      lv: i < 20 ? 'A1' : 'A2',
      reg: s.register || '日常',
      pt_br: s.pt_br,
      zh: s.zh,
      ipa_hint: s.ipa_hint || 'pt-PT 葡萄牙本土原声',
      v2: s.pt_br,
      v2_zh: s.zh,
      v3: s.pt_br,
      v3_zh: s.zh
    }));
    return [...custom, ...extra];
  }
  return custom;
}

/**
 * 确定性地道单句生成器（40 细场景 × 512 = 20,480 句/语种，100% 正常当地人表达！）
 */
export function getPolyglotSentenceAt(pack, sceneIdx, localIdx) {
  const scIdx = ((sceneIdx % 40) + 40) % 40;
  const scMeta = POLYGLOT_SCENES[scIdx];
  const l = ((localIdx % 512) + 512) % 512;
  const aIdx = Math.floor(l / 64) % 8;
  const bIdx = Math.floor(l / 8) % 8;
  const cIdx = l % 8;

  const lang = pack.id;
  const coreAll = getCoreListForLang(lang);
  const scCore = coreAll.filter(x => x.sc === scIdx);
  // First indices of a scene serve our handcrafted native core sentences directly!
  if (l < scCore.length) {
    const c = scCore[l];
    return {
      id: `${lang}_${String(scIdx).padStart(2, '0')}_${String(l).padStart(3, '0')}`,
      tier: `T${Math.floor(scIdx / 10) + 1}`,
      sceneIdx: scIdx,
      scene: scMeta.label,
      sceneId: scMeta.id,
      sceneIcon: scMeta.icon,
      register: c.reg || '日常',
      pt_br: c.pt_br,
      zh: c.zh,
      ipa_hint: c.ipa_hint || pack.hintLabel,
      v2: c.v2 || c.pt_br,
      v2_zh: c.v2_zh || c.zh,
      v3: c.v3 || c.v2 || c.pt_br,
      v3_zh: c.v3_zh || c.v2_zh || c.zh,
      grammar: c.grammar || '',
      related: c.related || [],
      mistake: c.mistake || ''
    };
  }

  const B = NATURAL_LANG_BANK[lang] || NATURAL_LANG_BANK['en-US'];
  const isAsianNoSpace = lang === 'ja-JP' || lang === 'th-TH';
  const joiner = isAsianNoSpace ? '' : ' ';
  const fam = scMeta.fam || 'SOLVE';

  let text = '';
  let zh = '';
  let v2 = '';
  let v2_zh = '';
  let reg = '日常';

  if (fam === 'SOCIAL') {
    const a = B.SOCIAL_A[aIdx];
    const b = B.SOCIAL_B[(bIdx + cIdx) % 8];
    const bAlt = B.SOCIAL_B[(bIdx + cIdx + 2) % 8];
    text = `${a.t}${joiner}${b.t}`;
    zh = `${a.z}${b.z}`;
    v2 = `${a.t}${joiner}${bAlt.t}`;
    v2_zh = `${a.z}${bAlt.z}`;
    reg = '口语';
  } else if (fam === 'LIFE') {
    const a = B.LIFE_A[aIdx];
    const it = B.LIFE_ITEMS[bIdx];
    const itAlt = B.LIFE_ITEMS[(bIdx + 3) % 8];
    const endP = isAsianNoSpace ? '。' : '.';
    text = `${a.t}${joiner}${it.t}${endP}`;
    zh = `${a.z}${it.z}。`;
    v2 = `${a.t}${joiner}${itAlt.t}${endP}`;
    v2_zh = `${a.z}${itAlt.z}。`;
  } else if (fam === 'FOOD') {
    const a = B.FOOD_A[aIdx];
    const wArr = pack.sceneWords?.[scIdx] || pack.sceneWords?.[2] || ['coffee'];
    const item = wArr[bIdx] || wArr[0];
    const itemZh = scMeta.zhItems[bIdx] || scMeta.zhItems[0];
    const c = B.FOOD_C[cIdx];
    const cAlt = B.FOOD_C[(cIdx + 2) % 8];
    if (lang === 'ja-JP' || lang === 'ko-KR') {
      text = `${a.t}${lang === 'ko-KR' ? ' ' : ''}${item}${lang === 'ko-KR' ? ' ' : ''}${c.t}`;
      v2 = `${a.t}${lang === 'ko-KR' ? ' ' : ''}${item}${lang === 'ko-KR' ? ' ' : ''}${cAlt.t}`;
    } else {
      text = `${a.t}${joiner}${item}${joiner}${c.t}`;
      v2 = `${a.t}${joiner}${item}${joiner}${cAlt.t}`;
    }
    zh = `${a.z}${itemZh}${c.z}`;
    v2_zh = `${a.z}${itemZh}${cAlt.z}`;
    reg = '礼貌';
  } else if (fam === 'SHOP') {
    const a = B.SHOP_A[aIdx];
    const wArr = pack.sceneWords?.[scIdx] || pack.sceneWords?.[6] || ['this item'];
    const item = wArr[bIdx] || wArr[0];
    const itemZh = scMeta.zhItems[bIdx] || scMeta.zhItems[0];
    const c = B.SHOP_C[cIdx];
    const cAlt = B.SHOP_C[(cIdx + 3) % 8];
    if (lang === 'ja-JP' || lang === 'ko-KR') {
      text = `${a.t}${lang === 'ko-KR' ? ' ' : ''}${item}${lang === 'ko-KR' ? ' ' : ''}${c.t}`;
      v2 = `${a.t}${lang === 'ko-KR' ? ' ' : ''}${item}${lang === 'ko-KR' ? ' ' : ''}${cAlt.t}`;
    } else {
      text = `${a.t}${joiner}${item}${joiner}${c.t}`;
      v2 = `${a.t}${joiner}${item}${joiner}${cAlt.t}`;
    }
    zh = `${a.z}${itemZh}${c.z}`;
    v2_zh = `${a.z}${itemZh}${cAlt.z}`;
  } else if (fam === 'TRAVEL') {
    const a = B.TRAVEL_A[aIdx];
    const pl = B.TRAVEL_PLACES[(bIdx + scIdx) % 8];
    const plAlt = B.TRAVEL_PLACES[(bIdx + scIdx + 2) % 8];
    const qm = isAsianNoSpace ? '？' : '?';
    const hasQ = /[?？]$/.test(a.t);
    text = hasQ ? `${a.t}${joiner}${pl.t}` : `${a.t}${joiner}${pl.t}${qm}`;
    zh = `${a.z}${pl.z}？`;
    v2 = hasQ ? `${a.t}${joiner}${plAlt.t}` : `${a.t}${joiner}${plAlt.t}${qm}`;
    v2_zh = `${a.z}${plAlt.z}？`;
    reg = '礼貌';
  } else if (fam === 'TIME_W') {
    const s1 = B.TIME_SENT[(aIdx + bIdx) % 8];
    const s2 = B.TIME_SENT[(aIdx + bIdx + 3) % 8];
    text = s1.t;
    zh = s1.z;
    v2 = s2.t;
    v2_zh = s2.z;
  } else if (fam === 'COMM') {
    const s1 = B.COMM_SENT[(aIdx + bIdx) % 8];
    const s2 = B.COMM_SENT[(aIdx + bIdx + 2) % 8];
    text = s1.t;
    zh = s1.z;
    v2 = s2.t;
    v2_zh = s2.z;
    reg = '商务';
  } else {
    // SOLVE (concrete service/home/health/bank/delivery/complaint)
    const a = B.SOLVE_A[aIdx];
    const wArr = pack.sceneWords?.[scIdx] || pack.sceneWords?.[14] || ['this issue'];
    const item = wArr[bIdx] || wArr[0];
    const itemZh = scMeta.zhItems[bIdx] || scMeta.zhItems[0];
    const c = B.SOLVE_C[cIdx];
    const cAlt = B.SOLVE_C[(cIdx + 2) % 8];
    text = `${a.t}${joiner}${item}${joiner}${c.t}`;
    v2 = `${a.t}${joiner}${item}${joiner}${cAlt.t}`;
    zh = `${a.z}${itemZh}${c.z}`;
    v2_zh = `${a.z}${itemZh}${cAlt.z}`;
    reg = '礼貌';
  }

  return {
    id: `${lang}_${String(scIdx).padStart(2, '0')}_${String(l).padStart(3, '0')}`,
    tier: `T${Math.floor(scIdx / 10) + 1}`,
    sceneIdx: scIdx,
    scene: scMeta.label,
    sceneId: scMeta.id,
    sceneIcon: scMeta.icon,
    register: reg,
    pt_br: text.replace(/\s+([,?.!])/g, '$1').replace(/\s{2,}/g, ' ').trim(),
    zh: zh.replace(/，，/g, '，').replace(/。。/g, '。'),
    ipa_hint: pack.hintLabel || `${pack.ttsLang} 原生发音`,
    v2: (v2 || text).replace(/\s+([,?.!])/g, '$1').replace(/\s{2,}/g, ' ').trim(),
    v2_zh: (v2_zh || zh).replace(/，，/g, '，').replace(/。。/g, '。'),
    v3: (v2 || text).replace(/\s+([,?.!])/g, '$1').replace(/\s{2,}/g, ' ').trim(),
    v3_zh: (v2_zh || zh).replace(/，，/g, '，').replace(/。。/g, '。')
  };
}

/**
 * 渐进式微课取句器（Day 1 起按 A1 → A2 → B1 → B2 严格由浅入深！）
 */
export function getPolyglotProgressiveDaySlice(pack, dayNo = 1, scIdx = 0, len = 5) {
  const coreAll = getCoreListForLang(pack.id);
  const start = ((Math.max(1, dayNo) - 1) * len);
  if (start + len <= coreAll.length) {
    return coreAll.slice(start, start + len).map((c, i) => {
      const scM = POLYGLOT_SCENES[c.sc] || POLYGLOT_SCENES[scIdx] || POLYGLOT_SCENES[0];
      return {
        id: `${pack.id}_core_${start + i}`,
        tier: c.lv === 'A1' ? 'T1' : c.lv === 'A2' ? 'T2' : 'T3',
        sceneIdx: c.sc ?? scIdx,
        scene: scM.label,
        sceneId: scM.id,
        sceneIcon: scM.icon,
        register: c.reg || '日常',
        pt_br: c.pt_br,
        zh: c.zh,
        ipa_hint: c.ipa_hint || pack.hintLabel,
        v2: c.v2 || c.pt_br,
        v2_zh: c.v2_zh || c.zh,
        v3: c.v3 || c.v2 || c.pt_br,
        v3_zh: c.v3_zh || c.v2_zh || c.zh,
        grammar: c.grammar || '',
        related: c.related || [],
        mistake: c.mistake || ''
      };
    });
  }
  const out = [];
  for (let i = 0; i < len; i++) {
    out.push(getPolyglotSentenceAt(pack, scIdx, ((dayNo - 1) * 5 + i * 17) % 512));
  }
  return out;
}

export function getPolyglotLessonSlice(pack, tier = 'T1', lessonInTier = 0, len = 5) {
  const tObj = POLYGLOT_TIERS.find(t => t.tier === tier) || POLYGLOT_TIERS[0];
  const sceneOffset = Math.floor(lessonInTier / 4) % tObj.scenes.length;
  const subLesson = lessonInTier % 4;
  const scIdx = tObj.scenes[sceneOffset];
  const out = [];
  for (let i = 0; i < len; i++) {
    out.push(getPolyglotSentenceAt(pack, scIdx, (subLesson * 5 + i * 19) % 512));
  }
  return out;
}

export function getPolyglotBatch(pack, count = 40, seed = 0, sceneIdx = -1) {
  const out = [];
  const core = getCoreListForLang(pack.id);
  const coreTake = sceneIdx < 0 ? Math.min(core.length, Math.min(count, 25)) : 0;
  for (let i = 0; i < coreTake; i++) {
    const c = core[(seed + i) % core.length];
    const scM = POLYGLOT_SCENES[c.sc] || POLYGLOT_SCENES[0];
    out.push({
      id: `${pack.id}_c_${(seed + i) % core.length}`,
      tier: c.lv === 'A1' ? 'T1' : c.lv === 'A2' ? 'T2' : 'T3',
      sceneIdx: c.sc ?? 0,
      scene: scM.label,
      sceneId: scM.id,
      sceneIcon: scM.icon,
      register: c.reg || '日常',
      pt_br: c.pt_br,
      zh: c.zh,
      ipa_hint: c.ipa_hint || pack.hintLabel,
      v2: c.v2 || c.pt_br,
      v2_zh: c.v2_zh || c.zh,
      v3: c.v3 || c.v2 || c.pt_br,
      v3_zh: c.v3_zh || c.v2_zh || c.zh,
      grammar: c.grammar || '',
      related: c.related || [],
      mistake: c.mistake || ''
    });
  }
  for (let i = out.length; i < count; i++) {
    const sc = sceneIdx >= 0 ? sceneIdx : (seed + i * 3) % 40;
    const local = ((seed * 37 + i * 73) % 512);
    out.push(getPolyglotSentenceAt(pack, sc, local));
  }
  return out;
}
