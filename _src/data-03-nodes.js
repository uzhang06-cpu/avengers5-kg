/* ============================================================
   Nodes C · 神奇四侠 + X 战警 + 反派 / 塔洛坎
   ============================================================ */
NODES.push(
  /* ---------- 神奇四侠 ---------- */
  {
    id: 'reed', shortName: '神奇先生', full: 'Reed Richards · 神奇先生 / 神奇四侠队长', role: '神奇四侠队长',
    faction: 'f4', icon: 'flask', tier: 1, r: 30, home: { x: 390, y: 86 },
    actor: '佩德罗·帕斯卡', status: '官宣主演 · 神奇四侠队长', statusKind: 'confirmed',
    life: 'alive', lifeNote: '神奇四侠队长，来自 Earth-828',
    debut: 'f4',
    persona: '神奇四侠的队长、地球最强大脑之一，遇事第一反应是“先算一下”；对老同学 Doom 有滤镜，对老婆孩子有软肋。',
    doomsday: '他来自 Earth-828，和 Doom 是大学时代的好友，后来一个用科学守护世界，一个用科学和魔法夺权；导演说这段“镜像关系”是《复联5》的核心。最终预告里，他亲自找上退休的史蒂夫·罗杰斯摇人，还在废墟里当面喊出“Victor”。看点是里德能不能放下“我能搞定”的自信，正视 Doom 已经不是当年那个同学。',
    movies: ['f4'],
    aliases: ['Mister Fantastic', 'Mr. Fantastic', 'Reed Richards', '神奇先生', '里德', '里德·理查兹', '佩德罗·帕斯卡', 'Pedro Pascal', '神奇四侠']
  },
  {
    id: 'sue', shortName: '隐形女', full: 'Sue Storm · 隐形女 / 里德的妻子', role: '神奇四侠 · 里德的妻子',
    faction: 'f4', icon: 'field', tier: 2, r: 27, home: { x: 484, y: 74 },
    actor: '凡妮莎·柯比', status: '官宣主演 · 隐形女', statusKind: 'confirmed',
    life: 'alive', lifeNote: '里德的妻子、强尼的姐姐',
    debut: 'f4',
    persona: '神奇四侠的隐形女、里德的妻子、强尼的姐姐；平时最冷静，真被惹急了，她比谁都敢下死手。',
    doomsday: '凡妮莎·柯比说，经历了《第一步》里的生死之后，这次的苏更“无畏”，甚至更愿意杀人，有点像漫画里的黑化人格“Malice”。导演还说苏对 Doom 没有里德那种老同学滤镜，比里德更早看清危险。预告里她撑起巨大的力场护住队友，看点是这位“团队里的成年人”怎么在保护家人和阻止 Doom 之间做选择。',
    movies: ['f4'],
    aliases: ['Invisible Woman', 'Sue Storm', '隐形女', '苏·斯托姆', '苏', '凡妮莎·柯比', 'Vanessa Kirby', '神奇四侠']
  },
  {
    id: 'johnny', shortName: '霹雳火', full: 'Johnny Storm · 霹雳火 / 苏的弟弟', role: '神奇四侠 · 苏的弟弟',
    faction: 'f4', icon: 'flame', tier: 2, r: 25, home: { x: 568, y: 112 },
    actor: '约瑟夫·奎恩', status: '官宣主演 · 霹雳火', statusKind: 'confirmed',
    life: 'alive', lifeNote: '苏的弟弟，神奇四侠里的“火娃”',
    debut: 'f4',
    persona: '苏的亲弟弟、神奇四侠里的“火娃”强尼：嘴欠、爱出风头、爱撩人，但真到拼命的时候从不往后缩。',
    doomsday: '他跟着里德、苏、本一起从 Earth-828 跨宇宙搬救兵，卷进和 X 战警、复仇者的大混战。看点是这个平时最不靠谱的年轻人，在姐姐和姐夫都心事重重的时候，能不能第一次真正扛起事来。',
    movies: ['f4'],
    aliases: ['Human Torch', 'Johnny Storm', '霹雳火', '强尼', '强尼·斯托姆', '约瑟夫·奎恩', 'Joseph Quinn', '神奇四侠']
  },
  {
    id: 'ben', shortName: '石头人', full: 'Ben Grimm · 石头人 / 里德的最佳损友', role: '神奇四侠 · 里德的最佳损友',
    faction: 'f4', icon: 'crystal', tier: 2, r: 25, home: { x: 524, y: 178 },
    actor: '艾邦·摩斯-巴克拉赫', status: '官宣主演 · 石头人', statusKind: 'confirmed',
    life: 'alive', lifeNote: '里德的最佳损友',
    debut: 'f4',
    persona: '神奇四侠里的石头人本·格林姆，里德从小的死党；嘴硬心软的橙石头大块头，别人笑他丑，他回一句“该我砸场了”。',
    doomsday: '他是里德最好的朋友，也是神奇四侠里最稳的“肉盾”和良心。公开片段里，他和瓦坎达国王姆巴库握手同框，两个大块头英雄同框画面很喜感。看点是当老友里德和 Doom 的旧账翻出来时，本会怎么把里德从自责里拽回来。',
    movies: ['f4'],
    aliases: ['The Thing', 'Ben Grimm', '石头人', '本·格林姆', '本', '艾邦·摩斯-巴克拉赫', 'Ebon Moss-Bachrach', '神奇四侠']
  },

  /* ---------- X 战警 ---------- */
  {
    id: 'xavier', shortName: 'X教授', full: 'Charles Xavier · X 教授 / X 战警创始人', role: 'X 战警创始人 · 心灵感应',
    faction: 'xmen', icon: 'waves', tier: 1, r: 29, home: { x: 218, y: 236 },
    actor: '帕特里克·斯图尔特', status: '官宣主演 · 银幕谢幕', statusKind: 'confirmed',
    life: 'alive', lifeNote: '《X战警3》与《金刚狼3》里死过，《逆转未来》重启时间线后回归；本片是 Earth-10005 的 X 教授',
    debut: 'x1',
    persona: 'X 战警的创始人、变种人世界最坚定的和平派；坐轮椅、读人心，一辈子都在拦着老友万磁王别把人类全突突了。',
    doomsday: '帕特里克·斯图尔特确认回归，这也是他的银幕谢幕之作；导演说 X 教授是整部《复联5》的“良心”。最终预告里，他在泽维尔庄园用心灵感应冻结了复仇者和 X 战警的混战，读完他们的记忆后选择相信这群外来者，转头却发现 Doom 能硬扛他的精神攻击。看点是“最强大脑”碰上“最硬魔法”时，查尔斯还能怎么稳住局面。',
    movies: ['x1', 'x2', 'x3', 'dofp'],
    aliases: ['Professor X', 'Charles Xavier', 'X教授', '查尔斯', '查尔斯·泽维尔', '帕特里克·斯图尔特', 'Patrick Stewart', 'X战警', '泽维尔']
  },
  {
    id: 'magneto', shortName: '万磁王', full: 'Erik Lehnsherr · 万磁王 / 磁力大师', role: '变种人领袖 · 磁力大师',
    faction: 'xmen', icon: 'magnet', tier: 1, r: 29, home: { x: 144, y: 170 },
    actor: '伊恩·麦克莱恩', status: '官宣主演 · 老对手回归', statusKind: 'confirmed',
    life: 'alive', lifeNote: '变种人领袖，和 X 教授吵了一辈子',
    debut: 'x1',
    persona: '集中营幸存者、磁力大师万磁王；因为见过人类最坏的一面，所以坚信变种人只能靠自己，和 X 教授吵了一辈子。',
    doomsday: '伊恩·麦克莱恩确认回归，和帕特里克·斯图尔特的老搭档重聚本身就是情怀杀。官方这次直接把他列为 Earth-10005 的 X 战警成员，意味着老对头得先放下和查尔斯的路线之争，一起对付 Doom 和哨兵机器人。看点是这位“变种人至上”的硬骨头，会怎么面对一个把变种人当棋子的新暴君。',
    movies: ['x1', 'x2', 'x3', 'dofp'],
    aliases: ['Magneto', 'Erik Lehnsherr', '万磁王', '埃里克', '埃里克·兰谢尔', '伊恩·麦克莱恩', 'Ian McKellen', 'X战警']
  },
  {
    id: 'cyclops', shortName: '镭射眼', full: 'Scott Summers · 镭射眼 / X 战警队长', role: 'X 战警队长',
    faction: 'xmen', icon: 'eye', tier: 1, r: 29, home: { x: 298, y: 186 },
    actor: '詹姆斯·麦斯登', status: '官宣主演 · X 战警队长', statusKind: 'confirmed',
    life: 'alive', lifeNote: '《X战警3》里被黑化的琴杀死，《逆转未来》重启后回归',
    debut: 'x1',
    persona: 'X 战警的队长镭射眼，一个被“稳重”“守规矩”标签耽误了的狠角色；护目镜一摘，谁都得退半步。',
    doomsday: '詹姆斯·麦斯登说这次回来不是为了情怀客串，而是要让镭射眼真正被看见。最终预告里，他在被毁的泽维尔庄园和山姆的美国队长单挑，喊出苦等二十六年的那句“To me, my X-Men!”，最后摘下护目镜放出大招。看点是这位 X 战警队长怎么带着蓝魔鬼、牌皇、魔形女、野兽，和复仇者从死磕变成并肩。',
    movies: ['x1', 'x2', 'x3', 'dofp'],
    aliases: ['Cyclops', 'Scott Summers', '镭射眼', '斯科特·萨默斯', '詹姆斯·麦斯登', 'James Marsden', 'X战警']
  },
  {
    id: 'mystique', shortName: '魔形女', full: 'Raven Darkhölme · 魔形女 / 变形者', role: '变形者 · X 战警',
    faction: 'xmen', icon: 'masquerade', tier: 2, r: 24, home: { x: 324, y: 274 },
    actor: '丽贝卡·罗梅恩', status: '官宣主演 · 变形者', statusKind: 'confirmed',
    life: 'alive', lifeNote: '蓝皮肤变形者，万磁王最锋利的刀',
    debut: 'x1',
    persona: '蓝皮肤变形女魔形女，能变成任何人；老版《X 战警》里万磁王最锋利的刀，这次和昔日战友们一起回归。',
    doomsday: '公开片段里，她变成一个小女孩把复仇者引进陷阱，又变成叶莲娜本人和叶莲娜打了一架，被叶莲娜吐槽“挺疗愈”。之后她又跟着镭射眼的 X 战警并肩打哨兵机器人。看点是这位最会骗人的变种人，这次到底站在哪一边、会不会把所有人都涮一遍。',
    movies: ['x1', 'x2', 'x3'],
    aliases: ['Mystique', 'Raven', 'Raven Darkhölme', '魔形女', '瑞雯', '丽贝卡·罗梅恩', 'Rebecca Romijn', 'X战警', '变形女']
  },
  {
    id: 'nightcrawler', shortName: '蓝魔鬼', full: 'Kurt Wagner · 蓝魔鬼 / 瞬移者', role: '瞬移者 · X 战警',
    faction: 'xmen', icon: 'swap', tier: 2, r: 24, home: { x: 410, y: 278 },
    actor: '艾伦·卡明', status: '官宣主演 · 瞬移蓝魔鬼', statusKind: 'confirmed',
    life: 'alive', lifeNote: '瞬移者，X 战警里机动性最强的那个',
    debut: 'x2',
    persona: '蓝皮肤、长尾巴、会瞬移的蓝魔鬼；看着像小恶魔，其实是个虔诚又温柔的老好人，也是 X 战警里机动性最强的那个。',
    doomsday: '公开片段里，他在泽维尔庄园把里德·理查兹瞬移来瞬移去，抓着人往墙上砸；等误会解开，他又成了镭射眼大招里负责把队友一个个传送到哨兵机器人面前的“人形传送门”。看点是这位最温柔的变种人，打起架来居然这么脏。',
    movies: ['x2'],
    aliases: ['Nightcrawler', 'Kurt Wagner', '蓝魔鬼', '夜行者', '库尔特', '库尔特·瓦格纳', '艾伦·卡明', 'Alan Cumming', 'X战警']
  },
  {
    id: 'beast', shortName: '野兽', full: 'Hank McCoy · 野兽 / X 战警科学家', role: 'X 战警 · 变种人科学家',
    faction: 'xmen', icon: 'paw', tier: 2, r: 24, home: { x: 582, y: 238 },
    actor: '凯尔西·格拉默', status: '官宣主演 · 蓝色科学家', statusKind: 'confirmed',
    life: 'alive', lifeNote: '变种人科学家、X 学院最能打的脑子',
    debut: 'x3', debutNote: '更早在《X战警2》（2003）以人类形态客串',
    persona: '蓝毛、獠牙、戴眼镜的野兽汉克·麦考伊：X 学院里最能打的科学家，也是听证会上最会讲道理的变种人。',
    doomsday: '他确认出现在《复联5》，并且在最终预告里和 X 教授一起用能力镇住混战，随后跟着镭射眼的小队冲锋。此前他还在《惊奇队长2》片尾彩蛋里亮相，是福斯版 X 战警最早被 MCU 接回来的角色之一。看点是这位老队员怎么在“科学家”和“战士”之间切换，帮 X 战警和新盟友建立信任。',
    movies: ['x3', 'themarvels'],
    aliases: ['Beast', 'Hank McCoy', '野兽', '汉克', '汉克·麦考伊', '凯尔西·格拉默', 'Kelsey Grammer', 'X战警']
  },
  {
    id: 'gambit', shortName: '牌皇', full: 'Remy LeBeau · 牌皇 / X 战警', role: 'X 战警 · 爆炸扑克',
    faction: 'xmen', icon: 'card', tier: 2, r: 25, home: { x: 498, y: 286 },
    actor: '查宁·塔图姆', status: '官宣主演 · 爆炸扑克', statusKind: 'confirmed',
    life: 'alive', lifeNote: '爆炸扑克，这次正式转正',
    debut: 'dpw', debutNote: '牌皇角色最早见于 2009《金刚狼》（泰勒·克奇版）；查宁·塔图姆版在《死侍与金刚狼》首次亮相',
    persona: '一口浓重路易斯安那口音的牌皇，能把扑克牌充能甩出去当炸弹；查宁·塔图姆惦记了十几年的角色，终于从客串转正。',
    doomsday: '他在《死侍与金刚狼》里第一次以牌皇身份亮相，这次正式成为 Earth-10005 的 X 战警。公开片段里，他在泽维尔庄园和同样用“武器”的尚气过招，打完互相点头；随后跟着镭射眼一起打哨兵机器人。看点是这位嘴贫又爱耍帅的赌徒，在正剧里会不会收起搞笑口音、打出真正的狠劲。',
    movies: ['dpw'],
    aliases: ['Gambit', 'Remy LeBeau', '牌皇', '查宁·塔图姆', 'Channing Tatum', 'X战警', '死侍与金刚狼']
  },

  /* ---------- 反派 / 塔洛坎（已拆成两个阵营） ---------- */
  {
    id: 'doom', shortName: '毁灭博士', full: 'Victor von Doom · 毁灭博士 / 拉脱维亚统治者', role: '拉脱维亚统治者 · 头号反派',
    faction: 'villains', icon: 'ironmask', tier: 1, r: 35, home: { x: 85, y: -5 },
    actor: '小罗伯特·唐尼', status: '官宣主演 · 头号反派', statusKind: 'confirmed',
    life: 'alive', lifeNote: '头号反派，来自 Earth-828（不是托尼的变体）',
    debut: 'f4', debutNote: '《神奇四侠：第一步》片尾彩蛋首次露面',
    persona: '长着托尼·斯塔克的脸，却是完全另一个人：拉脱维亚的统治者、科学天才兼强大法师，一个失去孩子后决定跟整个宇宙算总账的暴君。',
    doomsday: '头号大反派，也是全片最大卖点。官方明确说 Doom 来自 Earth-828，不是托尼·斯塔克的变体；他曾经是里德的大学好友，因失去孩子而彻底扭曲，要用魔法和科技“修正”这个让他失望的宇宙。《神奇四侠：第一步》片尾彩蛋里，他拿着面具出现在里德儿子富兰克林身边；《复联5》预告里他硬扛索尔、顶住 X 教授的心灵感应，还放出一群哨兵机器人。看之前请记住：RDJ 这次演的是毁灭博士，别串戏。',
    movies: ['f4', 'encore', 'visionquest'],
    aliases: ['Doctor Doom', 'Dr. Doom', 'Doom', 'Victor von Doom', '毁灭博士', '杜姆', '维克多·冯·杜姆', '维克多', '小罗伯特·唐尼', 'Robert Downey Jr', 'RDJ', '拉脱维亚']
  },
  {
    id: 'namor', shortName: '纳摩', full: 'Namor · 纳摩 / 塔洛坎国王', role: '塔洛坎国王 · 水下变种人',
    faction: 'talokan', icon: 'trident', tier: 2, r: 27, home: { x: 45, y: 112 },
    actor: '特诺切·韦尔塔', status: '官宣主演 · 塔洛坎国王', statusKind: 'confirmed',
    life: 'alive', lifeNote: '塔洛坎国王、水下变种人',
    debut: 'wf',
    persona: '塔洛坎的国王、长着脚踝翅膀的水下变种人；几百年来恨透了地表人，做事狠辣，但对自己的人民是真护短。',
    doomsday: '他在《黑豹2》里杀了瓦坎达太后拉蒙达，和舒莉结下杀母之仇，最后双方停战。如今他确认出现在《复联5》主演名单里，瓦坎达也派了舒莉和姆巴库参战。看点是这位水下国王这次站在哪边：是趁乱算旧账，还是先跟瓦坎达一起对付更大的威胁。',
    movies: ['wf'],
    aliases: ['Namor', '纳摩', '海王', '塔洛坎', '特诺切·韦尔塔', 'Tenoch Huerta', 'Tenoch Huerta Mejía', '水下变种人']
  }
);
