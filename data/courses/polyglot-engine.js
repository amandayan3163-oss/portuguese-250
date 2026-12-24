/**
 * Arara V7.0 多语言统一课程引擎（11 门语言 · 每门 ≥ 20,480 句 · 40 大细分场景 · 三年+微课制）
 * 精确数学容量：
 *   每门拓展语言 = 40 细场景 × (8 动作/句式 × 8 场景核心词 × 8 语境/礼貌尾缀) = 20,480 句！
 *   10 门拓展语言合计 = 204,800 句 + 巴西葡语旗舰 23,333 句 = 228,133 句总容量！
 * 每门语言同样拆分为 4 阶段（T1 生存底盘 / T2 日常流转 / T3 社交职场 / T4 进阶文化），
 * 共 160 节 20 分钟微课（每单元 10 节），完全对齐巴西葡语的节奏与细粒度！
 */

export const POLYGLOT_TIERS = [
  { tier: 'T1', name: '生存底盘', range: 'U1–U10', scenes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], desc: '问候破冰、自我介绍、咖啡早点、餐厅点餐、外卖、超市、购物、时间、天气、问路' },
  { tier: 'T2', name: '日常流转', range: 'U11–U20', scenes: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19], desc: '公交地铁、机场出行、酒店住宿、租房、维修、银行、医疗、预约、家庭、电话' },
  { tier: 'T3', name: '社交职场', range: 'U21–U30', scenes: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29], desc: '职场会议、情绪态度、聚会闲聊、兴趣、健身、宠物、理发、洗衣、搬家、开车' },
  { tier: 'T4', name: '进阶文化', range: 'U31–U40', scenes: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39], desc: '海滩度假、做饭、手机网络、学校、育儿、急救、维权、生日、旅行拍照、节日文化' }
];

// 40 个标准化细分场景（每语言均提供 8 组地道本地高频名词/短语，与 8 动词 × 8 尾缀构成 512 句/场景）
export const POLYGLOT_SCENES = [
  { id: 'greet', label: '问候破冰', icon: '👋', zhItems: ['问候近况','早安招呼','晚安道别','重逢叙旧','感谢帮忙','礼貌打扰','自我关怀','周末祝福'] },
  { id: 'intro', label: '自我介绍', icon: '🪪', zhItems: ['我的名字','我的职业','我的家乡','我的爱好','语言学习','联系方法','工作经验','未来目标'] },
  { id: 'cafe', label: '咖啡早点', icon: '☕', zhItems: ['冰美式','热拿铁','鲜橙汁','牛角面包','乌龙茶','无糖咖啡','燕麦奶','奶酪面包'] },
  { id: 'dining', label: '餐厅点餐', icon: '🍽️', zhItems: ['推荐主菜','烤鸡套餐','海鲜意面','蔬菜沙拉','热汤一份','不加洋葱','账单买单','打包带走'] },
  { id: 'delivery', label: '外卖快递', icon: '🛵', zhItems: ['订单状态','送达时间','楼下门卫','取餐验证码','少送一份','餐品包装','配送费用','改送地址'] },
  { id: 'market', label: '超市菜市', icon: '🛒', zhItems: ['新鲜苹果','有机牛奶','本地鸡蛋','黑豆大米','番茄黄瓜','面包土司','特价专区','环保购物袋'] },
  { id: 'shop', label: '购物砍价', icon: '🛍️', zhItems: ['这件外套','大一号尺码','试衣间位置','打折促销','感应刷卡','电子小票','退换政策','礼物包装'] },
  { id: 'time', label: '数字时间', icon: '⏰', zhItems: ['早上八点','中午十二点','下午三点','晚上七点','周三见面','周五截止','下个周末','准时出发'] },
  { id: 'weather', label: '天气季节', icon: '☀️', zhItems: ['大晴天','阵雨提醒','微风凉爽','高温防晒','多云转阴','降温加衣','雨伞外套','潮湿天气'] },
  { id: 'dir', label: '问路方向', icon: '🧭', zhItems: ['最近地铁口','直走两路口','红绿灯右转','过斑马线','广场对面','左手边','步行五分钟','主出口位置'] },

  { id: 'transit', label: '公交地铁', icon: '🚇', zhItems: ['公交线路','早班地铁','换乘站点','交通卡充值','发车时刻','去市中心','末班车','车票价格'] },
  { id: 'airport', label: '机场出行', icon: '✈️', zhItems: ['登机口号','值机柜台','行李托运','安检通道','航班延误','靠窗座位','转盘提行李','往返机票'] },
  { id: 'hotel', label: '酒店住宿', icon: '🏨', zhItems: ['预订确认','办理入住','延迟退房','房卡密码','多要毛巾','包含早餐','行李寄存','空调调节'] },
  { id: 'home', label: '租房居家', icon: '🏠', zhItems: ['这套公寓','带家具','地铁步行','押金方式','水电账单','物业管理','安静街区','允许宠物'] },
  { id: 'repair', label: '家居维修', icon: '🔧', zhItems: ['淋浴热水器','厨房水槽','大门门锁','卧室插座','空调漏水','Wi-Fi 路由器','灯泡更换','物业师傅'] },
  { id: 'bank', label: '银行支付', icon: '💳', zhItems: ['转账限额','账户流水','信用卡账单','手续费','挂失冻结','汇率查询','发票凭证','扫码支付'] },
  { id: 'health', label: '医疗药店', icon: '🩺', zhItems: ['头痛发热','嗓子不适','退烧药物','过敏症状','预约医生','处方开药','医保卡号','多喝温水'] },
  { id: 'appt', label: '预约办事', icon: '📅', zhItems: ['改约时间','周四上午','线上办理','提交材料','证件领取','排队取号','确认短信','办理进度'] },
  { id: 'family', label: '家庭日常', icon: '👨‍👩‍👧', zhItems: ['早起早餐','接送家人','视频通话','周末聚餐','打扫客厅','散步公园','关心父母','放松休息'] },
  { id: 'phone', label: '电话沟通', icon: '📞', zhItems: ['信号不好','慢一点说','再重复一遍','发消息确认','回电时间','稍等片刻','核对拼写','留言提醒'] },

  { id: 'work', label: '职场会议', icon: '💼', zhItems: ['项目排期','下一步计划','共享屏幕','数据报表','客户需求','会议纪要','重点目标','提前收尾'] },
  { id: 'emo', label: '情绪态度', icon: '💛', zhItems: ['非常开心','松了口气','有点惊讶','特别自豪','保持冷静','完全理解','充满期待','由衷感谢'] },
  { id: 'social', label: '聚会闲聊', icon: '🎉', zhItems: ['周五晚饭','咖啡馆碰面','球赛直播','户外烧烤','新开餐厅','推荐电影','合影留念','下次再约'] },
  { id: 'hobby', label: '兴趣音乐', icon: '🎵', zhItems: ['流行音乐','播客磨耳','摄影打卡','家常烘焙','经典电影','短篇小说','日常口语','慢跑健身'] },
  { id: 'gym', label: '健身运动', icon: '🏋️', zhItems: ['力量训练','有氧慢跑','拉伸放松','瑜伽课程','核心训练','补充水分','训练计划','私教咨询'] },
  { id: 'pet', label: '宠物日常', icon: '🐶', zhItems: ['遛狗散步','宠物洗澡','狗粮猫粮','疫苗记录','兽医检查','可爱幼犬','陪玩时间','宠物美容'] },
  { id: 'beauty', label: '理发美容', icon: '💇', zhItems: ['修剪发尾','稍微剪短','洗吹造型','自然风格','眉毛修整','染发护理','预约发型师','清爽发型'] },
  { id: 'laundry', label: '洗衣家政', icon: '🧺', zhItems: ['白衬衫','深色衣物','厚被褥','冷水轻柔','熨烫平整','去污处理','床单换洗','周五取衣'] },
  { id: 'moving', label: '搬家寄件', icon: '📦', zhItems: ['寄出包裹','易碎物品','快递单号','保价服务','搬运家具','纸箱胶带','新住址','签名回执'] },
  { id: 'car', label: '开车加油', icon: '🚗', zhItems: ['加满油箱','检查胎压','挡风玻璃','机油保养','临时停车','高速收费','导航路线','洗车服务'] },

  { id: 'beach', label: '海滩度假', icon: '🏖️', zhItems: ['冰椰子水','遮阳躺椅','防晒用品','海边日落','人字拖','清凉海风','海滨步道','沙滩野餐'] },
  { id: 'cook', label: '做饭烘焙', icon: '🍳', zhItems: ['橄榄油','新鲜蒜蓉','黑胡椒','烤蔬菜','水果蛋糕','浓汤炖菜','健康早餐','晚餐食谱'] },
  { id: 'tech', label: '手机网络', icon: '📱', zhItems: ['手机流量','连接热点','电量不足','系统更新','清理缓存','蓝牙配对','账号备份','更换数据线'] },
  { id: 'school', label: '学校学习', icon: '🎓', zhItems: ['口语练习','语法笔记','单词卡片','听力作业','小组讨论','考试复习','课堂提问','学习目标'] },
  { id: 'kids', label: '亲子育儿', icon: '🧒', zhItems: ['课后作业','睡前故事','刷牙洗漱','户外活动','营养午餐','早睡早起','安全接送','表扬鼓励'] },
  { id: 'emerg', label: '紧急求助', icon: '🚨', zhItems: ['紧急报警','呼叫救护','证件丢失','迷路求助','手机被盗','消防安全','联系家人','药箱急救'] },
  { id: 'comp', label: '售后维权', icon: '📝', zhItems: ['申请退款','工单编号','重复扣款','商品故障','取消订阅','立即换货','客服主管','跟进答复'] },
  { id: 'party', label: '生日聚会', icon: '🎂', zhItems: ['生日蛋糕','健康祝福','惊喜礼物','点蜡烛','合影纪念','热情邀请','美好一年','举杯庆祝'] },
  { id: 'photo', label: '拍照打卡', icon: '📸', zhItems: ['风景合影','竖屏拍摄','横屏构图','自然光线','再拍一张','城市地标','微笑定格','发送原图'] },
  { id: 'culture', label: '节日文化', icon: '🎭', zhItems: ['传统节日','特色美食','现场音乐','街头市集','礼仪习惯','历史建筑','地道俗语','当地风情'] }
];

export const POLYGLOT_TOTAL_PER_LANG = 40 * 8 * 8 * 8; // 20,480 句

/**
 * 确定性单句生成器（零重复 · 支持按场景/单元/微课切片精确抽取）
 */
export function getPolyglotSentenceAt(pack, sceneIdx, localIdx) {
  const scIdx = ((sceneIdx % 40) + 40) % 40;
  const scMeta = POLYGLOT_SCENES[scIdx];
  const l = ((localIdx % 512) + 512) % 512;
  const aIdx = Math.floor(l / 64) % 8;
  const bIdx = Math.floor(l / 8) % 8;
  const cIdx = l % 8;

  const a = pack.intents[aIdx] || pack.intents[0];
  const bArr = pack.sceneWords[scIdx] || pack.sceneWords[0];
  const bText = bArr[bIdx] || bArr[0];
  const bZh = scMeta.zhItems[bIdx] || scMeta.zhItems[0];
  const c = pack.tails[cIdx] || pack.tails[0];

  const text = pack.compose(a.t, bText, c.t);
  const zh = pack.composeZh ? pack.composeZh(a.z, bZh, c.z) : `${c.z}${a.z}${bZh}。`;
  return {
    id: `${pack.id}_${String(scIdx).padStart(2, '0')}_${String(l).padStart(3, '0')}`,
    tier: `T${Math.floor(scIdx / 10) + 1}`,
    sceneIdx: scIdx,
    scene: scMeta.label,
    sceneId: scMeta.id,
    sceneIcon: scMeta.icon,
    register: a.reg || '日常',
    pt_br: text, // 通用字段名，兼容全部练习/小游戏/朗读引擎
    zh,
    ipa_hint: pack.hintLabel || `${pack.ttsLang} 原生发音`
  };
}

/**
 * 按指定 Tier（T1..T4）与微课序号生成 5 句切片（40 场景 × 4 课 = 160 节微课！）
 */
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

/**
 * 抽取某语言批量预览/游戏句子（保证覆盖多场景且零重复）
 */
export function getPolyglotBatch(pack, count = 40, seed = 0, sceneIdx = -1) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const sc = sceneIdx >= 0 ? sceneIdx : (seed + i * 3) % 40;
    const local = ((seed * 37 + i * 73) % 512);
    out.push(getPolyglotSentenceAt(pack, sc, local));
  }
  return out;
}
