/**
 * Mock data for the 《认识中国》 series reading app.
 *
 * Each book contains:
 *  - id / title / subtitle / description / cover gradient
 *  - chapters: 3-4 chapters, each with its own video url + intro + poster
 *  - quiz: 5 single-choice questions with answer + explanation (shared per book)
 *  - baseProgress: fake seed progress used before any localStorage record exists
 */

const VIDEO_URLS = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://www.w3schools.com/html/mov_bbb.mp4',
]

// Deterministically assign a video url per chapter (cycles through the test urls).
function videoFor(index) {
  return VIDEO_URLS[index % VIDEO_URLS.length]
}

export const books = [
  {
    id: 'geo',
    title: '认识中国·地理篇',
    subtitle: '山川湖海与大地格局',
    description:
      '从青藏高原到东海之滨，本书带孩子认识中国的地形地貌、大江大河与气候风貌，理解"一方水土养一方人"的地理底色。',
    cover: { from: '#2b6cb0', to: '#63b3ed', emoji: '🏔️' },
    chapters: [
      { id: 'geo-c1', title: '第1章 三级阶梯：中国的地势', duration: '8 分钟', videoUrl: videoFor(0), intro: '从青藏高原到东部平原，带你看懂中国西高东低的三级阶梯地势，理解大江大河为何自西向东奔流。' },
      { id: 'geo-c2', title: '第2章 长江与黄河：母亲河的故事', duration: '10 分钟', videoUrl: videoFor(1), intro: '从源头到入海口，讲述长江与黄河如何哺育中华文明，成为中华民族的母亲河。' },
      { id: 'geo-c3', title: '第3章 五湖四海：疆域与海岸线', duration: '7 分钟', videoUrl: videoFor(0), intro: '认识我国辽阔的疆域、绵长的海岸线与众多岛屿，了解“五湖四海”背后的地理含义。' },
      { id: 'geo-c4', title: '第4章 南北方差异：气候与物产', duration: '9 分钟', videoUrl: videoFor(1), intro: '秦岭淮河一线划分南北，带你看气候、物产与生活方式的差异，理解“一方水土养一方人”。' },
    ],
    baseProgress: 65,
    quiz: [
      {
        id: 'geo-q1',
        question: '我国地势的总体特征是？',
        options: ['东高西低', '西高东低，呈三级阶梯状', '南高北低', '中部高四周低'],
        answerIndex: 1,
        explanation: '我国地势西高东低，自西向东呈三级阶梯状分布，第一级是青藏高原。',
      },
      {
        id: 'geo-q2',
        question: '我国最长的河流是？',
        options: ['黄河', '珠江', '长江', '黑龙江'],
        answerIndex: 2,
        explanation: '长江全长约6300公里，是我国第一长河，也是世界第三长河。',
      },
      {
        id: 'geo-q3',
        question: '被称为"世界屋脊"的是？',
        options: ['黄土高原', '云贵高原', '内蒙古高原', '青藏高原'],
        answerIndex: 3,
        explanation: '青藏高原平均海拔4000米以上，被称为"世界屋脊"。',
      },
      {
        id: 'geo-q4',
        question: '我国面积最大的岛屿是？',
        options: ['台湾岛', '海南岛', '崇明岛', '舟山岛'],
        answerIndex: 0,
        explanation: '台湾岛面积约3.6万平方公里，是我国第一大岛，海南岛居第二。',
      },
      {
        id: 'geo-q5',
        question: '秦岭—淮河一线大致是我国哪条地理分界线？',
        options: [
          '季风区与非季风区分界线',
          '南方地区与北方地区分界线',
          '内流区与外流区分界线',
          '农耕区与畜牧区分界线',
        ],
        answerIndex: 1,
        explanation: '秦岭—淮河一线是我国南方与北方的重要分界线，也是1月0℃等温线和800毫米等降水量线大致经过的地方。',
      },
    ],
  },
  {
    id: 'history',
    title: '认识中国·历史篇',
    subtitle: '五千年文明长卷',
    description:
      '从夏商周到元明清，本书以时间轴串联中国历史上的重要朝代与事件，帮助孩子建立清晰的历史脉络感。',
    cover: { from: '#9c4221', to: '#ed8936', emoji: '📜' },
    chapters: [
      { id: 'his-c1', title: '第1章 夏商周：文明的起源', duration: '9 分钟', videoUrl: videoFor(0), intro: '从传说到信史，探寻夏商周三代如何奠定中华文明的基础，见证早期国家的形成。' },
      { id: 'his-c2', title: '第2章 秦汉：大一统的开端', duration: '11 分钟', videoUrl: videoFor(1), intro: '秦始皇统一六国，汉承秦制开疆拓土，看中国如何走向大一统的中央集权时代。' },
      { id: 'his-c3', title: '第3章 唐宋：盛世气象', duration: '10 分钟', videoUrl: videoFor(0), intro: '贞观之治、开元盛世、宋词风流，感受唐宋时期开放包容、文化繁荣的盛世气象。' },
      { id: 'his-c4', title: '第4章 明清：帝国黄昏', duration: '8 分钟', videoUrl: videoFor(1), intro: '从郑和下西洋到闭关锁国，看明清两朝由盛转衰，理解近代中国面临的挑战。' },
    ],
    baseProgress: 40,
    quiz: [
      {
        id: 'his-q1',
        question: '我国历史上第一个统一的中央集权王朝是？',
        options: ['夏朝', '商朝', '秦朝', '汉朝'],
        answerIndex: 2,
        explanation: '公元前221年，秦始皇灭六国，建立我国历史上第一个统一的中央集权王朝——秦朝。',
      },
      {
        id: 'his-q2',
        question: '"贞观之治"发生在哪个朝代？',
        options: ['汉朝', '唐朝', '宋朝', '明朝'],
        answerIndex: 1,
        explanation: '唐太宗李世民在位期间年号"贞观"，政治清明、国力强盛，史称"贞观之治"。',
      },
      {
        id: 'his-q3',
        question: '造纸术的改进者是东汉的？',
        options: ['张衡', '蔡伦', '毕昇', '沈括'],
        answerIndex: 1,
        explanation: '东汉蔡伦改进造纸术，使纸张得以大规模推广；毕昇是北宋活字印刷术发明者。',
      },
      {
        id: 'his-q4',
        question: '郑和下西洋发生在哪位皇帝在位时期？',
        options: ['明太祖', '明成祖', '明宣宗', '明神宗'],
        answerIndex: 1,
        explanation: '明成祖朱棣派遣郑和七下西洋，最远到达非洲东海岸和红海沿岸。',
      },
      {
        id: 'his-q5',
        question: '我国古代科举制度正式创立于？',
        options: ['隋朝', '唐朝', '宋朝', '汉朝'],
        answerIndex: 0,
        explanation: '隋炀帝时期设进士科，标志着科举制度正式创立，此后延续约1300年。',
      },
    ],
  },
  {
    id: 'culture',
    title: '认识中国·文化篇',
    subtitle: '诗词歌赋与礼乐文明',
    description:
      '本书带领孩子走进汉字、诗词、书法、戏曲与传统礼仪的世界，感受中华文化的深厚与优雅。',
    cover: { from: '#6b46c1', to: '#b794f4', emoji: '🖌️' },
    chapters: [
      { id: 'cul-c1', title: '第1章 汉字之美：从甲骨文到楷书', duration: '8 分钟', videoUrl: videoFor(0), intro: '从甲骨文的刻痕到楷书的端庄，看汉字三千年如何演变，感受方块字的独特之美。' },
      { id: 'cul-c2', title: '第2章 唐诗宋词：文学的巅峰', duration: '12 分钟', videoUrl: videoFor(1), intro: '李白的豪放、苏轼的旷达，走进唐诗宋词的黄金时代，品味中国文学的巅峰之作。' },
      { id: 'cul-c3', title: '第3章 琴棋书画：文人四艺', duration: '9 分钟', videoUrl: videoFor(0), intro: '古琴、围棋、书法、国画，看古代文人如何以四艺修身养性，体会雅致的精神世界。' },
    ],
    baseProgress: 80,
    quiz: [
      {
        id: 'cul-q1',
        question: '我国已知最早的成熟文字是？',
        options: ['金文', '小篆', '甲骨文', '隶书'],
        answerIndex: 2,
        explanation: '甲骨文是商代刻写在龟甲兽骨上的文字，是我国已知最早的成熟文字体系。',
      },
      {
        id: 'cul-q2',
        question: '"但愿人长久，千里共婵娟"的作者是？',
        options: ['李白', '杜甫', '苏轼', '辛弃疾'],
        answerIndex: 2,
        explanation: '这句词出自苏轼的《水调歌头·明月几时有》，表达了对亲人的思念与祝愿。',
      },
      {
        id: 'cul-q3',
        question: '被誉为"书圣"的书法家是？',
        options: ['颜真卿', '王羲之', '柳公权', '欧阳询'],
        answerIndex: 1,
        explanation: '东晋王羲之被尊为"书圣"，其《兰亭集序》被誉为"天下第一行书"。',
      },
      {
        id: 'cul-q4',
        question: '被称为"国粹"的戏曲剧种是？',
        options: ['越剧', '黄梅戏', '京剧', '豫剧'],
        answerIndex: 2,
        explanation: '京剧形成于清代，融合徽剧、汉调等剧种之长，被称为中国的"国粹"。',
      },
      {
        id: 'cul-q5',
        question: '"四书"不包括下列哪一部？',
        options: ['《大学》', '《中庸》', '《论语》', '《诗经》'],
        answerIndex: 3,
        explanation: '"四书"指《大学》《中庸》《论语》《孟子》；《诗经》属于"五经"。',
      },
    ],
  },
  {
    id: 'tech',
    title: '认识中国·科技篇',
    subtitle: '从四大发明到大国重器',
    description:
      '从指南针、火药到高铁、航天，本书讲述中国古今科技成就，激发孩子的科学好奇心与民族自豪感。',
    cover: { from: '#2c7a7b', to: '#4fd1c5', emoji: '🚀' },
    chapters: [
      { id: 'tec-c1', title: '第1章 四大发明：改变世界的智慧', duration: '10 分钟', videoUrl: videoFor(0), intro: '造纸术、指南针、火药、印刷术，看中国古代四大发明如何深刻改变人类文明的进程。' },
      { id: 'tec-c2', title: '第2章 现代桥梁与高铁奇迹', duration: '9 分钟', videoUrl: videoFor(1), intro: '从港珠澳大桥到复兴号，感受中国基建的速度与力量，看现代工程如何创造奇迹。' },
      { id: 'tec-c3', title: '第3章 探月工程与空间站', duration: '11 分钟', videoUrl: videoFor(0), intro: '嫦娥奔月、天宫筑梦，跟随中国航天的脚步，看中国人如何把千年飞天梦变成现实。' },
      { id: 'tec-c4', title: '第4章 人工智能在身边', duration: '8 分钟', videoUrl: videoFor(1), intro: '语音助手、人脸识别、智能推荐，看人工智能如何悄悄走进我们的日常生活。' },
    ],
    baseProgress: 20,
    quiz: [
      {
        id: 'tec-q1',
        question: '中国古代"四大发明"不包括？',
        options: ['造纸术', '指南针', '地动仪', '火药'],
        answerIndex: 2,
        explanation: '四大发明指造纸术、指南针、火药、印刷术；地动仪是张衡的地震仪器，不在其列。',
      },
      {
        id: 'tec-q2',
        question: '我国自主研制的全球卫星导航系统叫？',
        options: ['GPS', '伽利略', '北斗', '格洛纳斯'],
        answerIndex: 2,
        explanation: '北斗卫星导航系统（BDS）是我国自主建设、独立运行的全球卫星导航系统。',
      },
      {
        id: 'tec-q3',
        question: '我国首艘载人飞船是？',
        options: ['神舟五号', '神舟一号', '嫦娥一号', '天舟一号'],
        answerIndex: 0,
        explanation: '2003年神舟五号搭载航天员杨利伟升空，是我国首次载人航天飞行。',
      },
      {
        id: 'tec-q4',
        question: '世界上运营里程最长的高速铁路网在哪个国家？',
        options: ['日本', '法国', '德国', '中国'],
        answerIndex: 3,
        explanation: '中国高铁运营里程超过4万公里，居世界第一。',
      },
      {
        id: 'tec-q5',
        question: '我国探月工程的名称是？',
        options: ['嫦娥工程', '天问工程', '羲和工程', '夸父工程'],
        answerIndex: 0,
        explanation: '"嫦娥工程"是我国探月工程名称；"天问"是行星探测工程，"羲和""夸父"与太阳探测相关。',
      },
    ],
  },
  {
    id: 'figures',
    title: '认识中国·人物篇',
    subtitle: '照亮历史的名字',
    description:
      '孔子、司马迁、李白、钱学森……本书选取对中国影响深远的历史人物，用故事讲述他们的选择与担当。',
    cover: { from: '#b13a2b', to: '#f6ad55', emoji: '🎖️' },
    chapters: [
      { id: 'fig-c1', title: '第1章 先哲：孔子与老子', duration: '9 分钟', videoUrl: videoFor(0), intro: '儒家与道家的源头，看孔子与老子两位先哲如何用智慧照亮中国两千多年的思想之路。' },
      { id: 'fig-c2', title: '第2章 文史巨匠：司马迁与李白', duration: '10 分钟', videoUrl: videoFor(1), intro: '一个忍辱写《史记》，一个仗剑赋诗篇，感受司马迁与李白在历史与文学上的不朽。' },
      { id: 'fig-c3', title: '第3章 科学脊梁：钱学森与袁隆平', duration: '12 分钟', videoUrl: videoFor(0), intro: '一个让中国挺起航天脊梁，一个让世界远离饥饿，看两位科学家如何用一生报效祖国。' },
    ],
    baseProgress: 55,
    quiz: [
      {
        id: 'fig-q1',
        question: '儒家学派的创始人是？',
        options: ['孟子', '孔子', '荀子', '董仲舒'],
        answerIndex: 1,
        explanation: '孔子是春秋时期思想家、教育家，儒家学派创始人，被尊为"至圣先师"。',
      },
      {
        id: 'fig-q2',
        question: '《史记》的作者是？',
        options: ['司马光', '班固', '司马迁', '左丘明'],
        answerIndex: 2,
        explanation: '西汉司马迁所著《史记》是我国第一部纪传体通史，被鲁迅誉为"史家之绝唱"。',
      },
      {
        id: 'fig-q3',
        question: '"杂交水稻之父"指的是？',
        options: ['袁隆平', '钱学森', '邓稼先', '屠呦呦'],
        answerIndex: 0,
        explanation: '袁隆平院士成功培育杂交水稻，被誉为"杂交水稻之父"，为世界粮食安全作出巨大贡献。',
      },
      {
        id: 'fig-q4',
        question: '发现青蒿素并获得诺贝尔生理学或医学奖的科学家是？',
        options: ['钟南山', '屠呦呦', '李兰娟', '陈薇'],
        answerIndex: 1,
        explanation: '屠呦呦因发现青蒿素、开创疟疾治疗新方法，获得2015年诺贝尔生理学或医学奖。',
      },
      {
        id: 'fig-q5',
        question: '被誉为"中国航天之父""中国导弹之父"的科学家是？',
        options: ['钱三强', '钱学森', '邓稼先', '黄旭华'],
        answerIndex: 1,
        explanation: '钱学森是我国航天事业奠基人，被誉为"中国航天之父"和"中国导弹之父"。',
      },
    ],
  },
  {
    id: 'folk',
    title: '认识中国·民俗篇',
    subtitle: '节日、手艺与人间烟火',
    description:
      '春节、端午、剪纸、皮影……本书带孩子们走进中国人的日常生活，了解传统节日与民间手艺背后的故事。',
    cover: { from: '#975a16', to: '#ecc94b', emoji: '🏮' },
    chapters: [
      { id: 'fol-c1', title: '第1章 春节：中国人的新年', duration: '8 分钟', videoUrl: videoFor(0), intro: '贴春联、守岁、拜年，走进中国人最隆重的传统节日，感受团圆喜庆的年味儿。' },
      { id: 'fol-c2', title: '第2章 端午与中秋：节日的味道', duration: '9 分钟', videoUrl: videoFor(1), intro: '粽子飘香纪念屈原，月饼圆圆寄托相思，品味端午与中秋两大节日背后的文化与味道。' },
      { id: 'fol-c3', title: '第3章 剪纸与皮影：指尖上的艺术', duration: '10 分钟', videoUrl: videoFor(0), intro: '一把剪刀一张红纸，一盏灯影一方白布，看剪纸与皮影如何在指尖演绎千年故事。' },
      { id: 'fol-c4', title: '第4章 二十四节气：时间的智慧', duration: '9 分钟', videoUrl: videoFor(1), intro: '立春、夏至、秋分、冬至，看古人如何观察自然总结出二十四节气，指导农耕与生活。' },
    ],
    baseProgress: 10,
    quiz: [
      {
        id: 'fol-q1',
        question: '端午节是为了纪念哪位历史人物？',
        options: ['屈原', '伍子胥', '曹娥', '介子推'],
        answerIndex: 0,
        explanation: '端午节最广为流传的起源是纪念战国时期楚国诗人屈原，有赛龙舟、吃粽子等习俗。',
      },
      {
        id: 'fol-q2',
        question: '春节贴"福"字倒着贴，寓意是？',
        options: ['福运消失', '福到了', '福气分散', '辞旧迎新'],
        answerIndex: 1,
        explanation: '"福"字倒贴取"倒"与"到"的谐音，寓意"福到了"。',
      },
      {
        id: 'fol-q3',
        question: '二十四节气中，标志春季开始的是？',
        options: ['雨水', '立春', '惊蛰', '春分'],
        answerIndex: 1,
        explanation: '立春是二十四节气之首，标志春季的开始，2016年二十四节气被列入人类非物质文化遗产。',
      },
      {
        id: 'fol-q4',
        question: '中秋节的传统食品是？',
        options: ['粽子', '汤圆', '月饼', '年糕'],
        answerIndex: 2,
        explanation: '中秋节吃月饼象征团圆；粽子是端午食品，汤圆多见于元宵节，年糕多见于春节。',
      },
      {
        id: 'fol-q5',
        question: '皮影戏最早起源于我国哪个朝代？',
        options: ['西汉', '唐朝', '宋朝', '明朝'],
        answerIndex: 0,
        explanation: '皮影戏相传起源于西汉，兴于唐宋，是一种用兽皮剪影表演故事的民间戏剧。',
      },
    ],
  },
]

/**
 * Find a book by its id.
 * @param {string} bookId
 * @returns {object|undefined} the book object or undefined
 */
export function getBookById(bookId) {
  return books.find((b) => b.id === bookId)
}

/**
 * Get all books except the given one (for "series other books" sections).
 * @param {string} bookId
 * @returns {object[]} remaining books
 */
export function getOtherBooks(bookId) {
  return books.filter((b) => b.id !== bookId)
}
