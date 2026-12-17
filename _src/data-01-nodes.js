/* ============================================================
   Nodes A · 初代复仇者 + 神盾局 + 现役复仇者 / 新复仇者 / 瓦坎达
   ============================================================ */
const NODES = [
  /* ---------- 初代复仇者 + 神盾局（佩姬） ---------- */
  {
    id: 'steve', shortName: '美国队长', full: 'Steve Rogers · 史蒂夫·罗杰斯 / 初代美队、退休老兵', role: '初代复仇者 · 退休老兵',
    faction: 'founders', icon: 'shield', tier: 1, r: 30, home: { x: -500, y: -212 },
    actor: '克里斯·埃文斯', status: '官宣主演 · 回归核心', statusKind: 'confirmed',
    life: 'alive', lifeNote: '主时间线里已退休；《复联5》在 Earth-828 与佩姬隐居，被里德请出山',
    debut: 'ca1',
    persona: '全宇宙最认死理的老古董：认准对的事，借辆破车也敢追上去；退休结了婚，骨子里还是那个美国队长。',
    doomsday: '他本来和佩姬、儿子在神奇四侠所在的地球隐居多年，结果神奇四侠上门摇人，Doom 又盯上了这家人。预告里他重新出山，和索尔并肩作战，甚至又抡起了雷神之锤。看点是这位退休老兵怎么面对自己当年选择留下的后账。',
    movies: ['ca1', 'av1', 'ca2', 'cw', 'ae', 'encore'],
    aliases: ['史蒂夫·罗杰斯', '史蒂夫', 'Steve Rogers', 'Captain America', '美国队长', '初代美队', '美队', '罗杰斯', '克里斯·埃文斯', 'Chris Evans', 'Nomad', '流浪者']
  },
  {
    id: 'peggy', shortName: '佩姬·卡特', full: 'Peggy Carter · 史蒂夫的妻子 / 神盾局创始人', role: '神盾局创始人 · 卡特特工',
    faction: 'shield', icon: 'compass', tier: 2, r: 24, home: { x: -404, y: -254 },
    actor: '海莉·阿特维尔', status: '官宣主演 · 退休生活被打破', statusKind: 'confirmed',
    life: 'alive', lifeNote: '主宇宙的佩姬 2016 年病逝；本片是 Earth-828 与史蒂夫隐居的佩姬',
    debut: 'ca1',
    persona: '能打能扛的 SSR 特工、神盾局联合创始人，也是史蒂夫错过半生才终于牵到手的人。',
    doomsday: '《复联4：安可》的新片段里，穿着 TVA 制服的洛基敲开了她和史蒂夫的家门；最终预告中，她和史蒂夫、儿子的平静生活因为 Doom 的威胁被打破。她不是背景板：海莉·阿特维尔说这段爱情是电影“跳动的心脏”，看点是这段迟到的幸福会不会再次被战争撕碎。',
    movies: ['ca1', 'ae', 'encore'],
    aliases: ['Peggy Carter', '佩姬', '卡特', '卡特特工', '佩姬卡特', '海莉·阿特维尔', 'Hayley Atwell', 'Agent Carter']
  },
  {
    id: 'thor', shortName: '雷神', full: 'Thor · 索尔·奥丁森 / 阿斯加德雷神', role: '阿斯加德神明 · 复仇者',
    faction: 'founders', icon: 'hammer', tier: 1, r: 30, home: { x: -342, y: -184 },
    actor: '克里斯·海姆斯沃斯', status: '官宣主演 · 初代战神回归', statusKind: 'confirmed',
    life: 'alive', lifeNote: '阿斯加德雷神，诸神黄昏后一路打到多元宇宙',
    debut: 'thor1',
    persona: '看着咋咋呼呼、其实全家最缺爱的雷神；从酗酒摆烂到重新找回战神状态，他用了整整一千多年。',
    doomsday: '《复联5》把他调回《复联3》那种“靠战斗找意义”的巅峰状态。最扎心的是：他要面对的死敌 Doom 长着老搭档托尼的脸，海姆斯沃斯说这种诡异的熟悉感让他发毛。预告里他号召所有人放下小摩擦站在一起，是联军里最硬的正面战力。',
    movies: ['thor1', 'av1', 'thor3', 'iw', 'ae', 'thor4'],
    aliases: ['Thor', '雷神', '托尔', '锤哥', '索尔·奥丁森', '奥丁森', '克里斯·海姆斯沃斯', 'Chris Hemsworth']
  },
  {
    id: 'tony', shortName: '钢铁侠', full: 'Tony Stark · 托尼·斯塔克 / 已牺牲的初代核心', role: '初代核心 · 天才工程师',
    faction: 'founders', icon: 'reactor', tier: 2, r: 28, home: { x: -462, y: -132 },
    actor: '小罗伯特·唐尼', status: '未参演 · 与 Doom 共用一张脸', statusKind: 'legacy',
    life: 'dead', lifeNote: '《复联4》打响指牺牲；《复联5》的毁灭博士是另一个人，不是他复活',
    debut: 'im1',
    persona: '嘴欠、天才、控制欲爆棚，最后打了个响指把命搭进去的钢铁侠；也是本片最大的“脸盲陷阱”。',
    doomsday: '托尼本人在《复联4》已经牺牲，目前没有任何官方消息说他会复活。但小罗伯特·唐尼回来了，演的是完全不同的毁灭博士：官方明确说 Doom 不是托尼的变体，只是长着同一张脸。看《复联5》前一定要把这个概念掰清楚：你看到的是另一个人、另一段人生，不是“钢铁侠黑化”。',
    movies: ['im1', 'av1', 'aou', 'cw', 'iw', 'ae'],
    aliases: ['Tony Stark', 'Iron Man', '钢铁侠', '托尼', '斯塔克', '托尼·斯塔克', '小罗伯特·唐尼', 'Robert Downey Jr', 'RDJ']
  },
  {
    id: 'hulk', shortName: '浩克', full: 'Bruce Banner · 布鲁斯·班纳 / 绿巨人', role: '绿巨人 · 科学组',
    faction: 'founders', icon: 'atom', tier: 2, r: 29, home: { x: -352, y: -98 },
    actor: '马克·鲁法洛', status: '彩蛋锁定 · 被 Doom 收走', statusKind: 'teased',
    life: 'alive', lifeNote: '班纳与浩克人格合体，人在《复联5》的名单上（彩蛋里被 Doom 收走）',
    debut: 'tih', debutNote: '绿巨人最早登场于 2008《无敌浩克》（爱德华·诺顿版）；马克·鲁法洛版从 2012《复仇者联盟》接棒',
    persona: '平时是说话轻声细语的科学怪咖班纳，一生气就变成全宇宙最不好惹的绿色大块头；复联初代里最被低估的脑子。',
    doomsday: '《复联4：安可》片尾彩蛋里，隐居地下掩体的班纳被 Doom 用魔法阵找上门，一句“我来收你”就连人带绿一起带走了。《蜘蛛侠：崭新之日》彩蛋又点名说班纳、丹弗斯和奇异博士都是 Doom 要收集的人。正片是否正式登场还没官宣，但 Doom 要的显然不只是他的肌肉，还有那颗能解多元宇宙难题的脑子。',
    movies: ['tih', 'av1', 'aou', 'thor3', 'iw', 'ae', 'encore'],
    aliases: ['Hulk', 'Bruce Banner', '浩克', '绿巨人', '班纳', '布鲁斯·班纳', '马克·鲁法洛', 'Mark Ruffalo', '无敌浩克']
  },

  /* ---------- 现役复仇者 / 新复仇者 / 瓦坎达 ---------- */
  {
    id: 'sam', shortName: '猎鹰', full: 'Sam Wilson · 山姆·威尔逊 / 前猎鹰、现任美国队长', role: '现任美国队长',
    faction: 'avengers', icon: 'wing', tier: 1, r: 29, home: { x: -432, y: 138 },
    actor: '安东尼·麦凯', status: '官宣主演 · 现任美国队长', statusKind: 'confirmed',
    life: 'alive', lifeNote: '现任美国队长，山姆的复仇者队长',
    debut: 'ca2',
    persona: '接过盾牌的“普通人天花板”：没超级血清、没神族血统，靠一双翅膀和一股不服输的劲，硬把美国队长扛了下来。',
    doomsday: '他带着自己拼起来的复仇者，刚上路就撞上多元宇宙级危机。最终预告里，他在废弃的泽维尔庄园和镭射眼正面开打，打完才发现两边要对付的是同一个 Doom。看点是山姆怎么把互相看不顺眼的复仇者、新复仇者、瓦坎达、神奇四侠和 X 战警拧成一股绳。',
    movies: ['ca2', 'aou', 'cw', 'ae', 'cap4'],
    aliases: ['Sam Wilson', 'Captain America', '美国队长', '猎鹰', 'Falcon', '山姆', '山姆·威尔逊', '安东尼·麦凯', 'Anthony Mackie', '现任美队']
  },
  {
    id: 'bucky', shortName: '冬兵', full: 'Bucky Barnes · 巴基·巴恩斯 / 冬兵、白狼', role: '新复仇者带队人 · 白狼',
    faction: 'newavengers', icon: 'snowflake', tier: 2, r: 27, home: { x: -330, y: 110 },
    actor: '塞巴斯蒂安·斯坦', status: '官宣主演 · 新复仇者带队人', statusKind: 'confirmed',
    life: 'alive', lifeNote: '恢复记忆的冬日战士，新复仇者带队人',
    debut: 'ca1', debutNote: '以“冬兵”身份正式登场是 2014《美国队长2：冬日战士》',
    persona: '被九头蛇洗脑几十年的老冰棍杀手，恢复记忆后一边看心理医生、一边替史蒂夫收拾烂摊子；官方说他是新复仇者的实际带队人。',
    doomsday: '《雷霆特攻队*》之后，巴基成了新复仇者这群“问题员工”的实际带头大哥，叶莲娜和哨兵都在他这队。官方梗概说复仇者和新复仇者一开始互相看不顺眼，看点是巴基怎么带着新队伍，和山姆的复仇者从摩擦走向联手，一起挡住 Doom。',
    movies: ['ca1', 'ca2', 'cw', 'iw', 'ae', 'tb'],
    aliases: ['Bucky Barnes', 'Winter Soldier', '冬兵', '巴基', '巴基·巴恩斯', '白狼', 'White Wolf', '塞巴斯蒂安·斯坦', 'Sebastian Stan']
  },
  {
    id: 'yelena', shortName: '二代黑寡妇', full: 'Yelena Belova · 叶莲娜·贝洛娃 / 新复仇者核心', role: '新复仇者核心',
    faction: 'newavengers', icon: 'hourglass', tier: 2, r: 27, home: { x: -228, y: 86 },
    actor: '佛罗伦斯·珀', status: '官宣主演 · 新复仇者核心', statusKind: 'confirmed',
    life: 'alive', lifeNote: '黑寡妇继承者，新复仇者核心',
    debut: 'bw',
    persona: '黑寡妇娜塔莎的“妹妹”，红房训练出来的顶级杀手，嘴毒心软，爱吃辣、爱吐槽，是雷霆特攻队里最像“人”的那个。',
    doomsday: '费奇说《复联5》会由叶莲娜“撑起来”，她不再是替补，而是新复仇者的情绪核心。预告里她被卷进泽维尔庄园混战，还和能变成她自己的魔形女打了一架，直呼“挺疗愈”。看点是这个一直找“家”的女孩，怎么在一群互相猜忌的英雄里成为粘合剂。',
    movies: ['bw', 'hawkeye', 'tb'],
    aliases: ['二代黑寡妇', '新黑寡妇', 'Yelena Belova', 'Black Widow', '黑寡妇', '叶莲娜', '叶莲娜·贝洛娃', '佛罗伦斯·珀', 'Florence Pugh', '叶莲娜贝洛娃']
  },
  {
    id: 'scott', shortName: '蚁人', full: 'Scott Lang · 斯科特·朗 / 蚁人、复仇者', role: '复仇者',
    faction: 'avengers', icon: 'ant', tier: 2, r: 25, home: { x: -478, y: 224 },
    actor: '保罗·路德', status: '官宣主演 · 蚁人', statusKind: 'confirmed',
    life: 'alive', lifeNote: '蚁人，复仇者老队员',
    debut: 'ant1',
    persona: '进过监狱的电器修理工，误打误撞成了能变大变小的蚁人；全复联最有“打工人”气质的爸爸英雄。',
    doomsday: '斯科特确认回归，女儿凯西也穿上了战衣，父女俩一起卷进多元宇宙危机。别小看这个话痨：从机场大战到穿越量子领域拯救一半生命，他总能在最离谱的局面里找到活路。看点是蚁人父女档在复联、X 战警和神奇四侠的大乱斗里能顶什么用。',
    movies: ['ant1', 'cw', 'ant2', 'ae', 'ant3'],
    aliases: ['Scott Lang', 'Ant-Man', '蚁人', '斯科特', '斯科特·朗', '保罗·路德', 'Paul Rudd']
  },
  {
    id: 'shang', shortName: '尚气', full: 'Xu Shang-Chi · 尚气 / 十环传人', role: '十环传人',
    faction: 'avengers', icon: 'rings', tier: 2, r: 26, home: { x: -376, y: 218 },
    actor: '刘思慕', status: '官宣主演 · 十环传人', statusKind: 'confirmed',
    life: 'alive', lifeNote: '十环传人，复联里最年轻的功夫担当',
    debut: 'shang',
    persona: '原本只想在旧金山帮人泊车的普通青年，被老爸“坑”出十环传人的身份，如今是复联里最年轻的功夫担当。',
    doomsday: '刘思慕说这次的尚气更成熟、更“住进”了自己的责任里。最终预告里他在泽维尔庄园和牌皇过招，对方甩爆炸扑克，他亮出十环，打完还互相夸“棍子不错”“你的首饰也不错”。看点是十环的来历还没讲完，而这个谜团很可能和多元宇宙的麻烦有关。',
    movies: ['shang'],
    aliases: ['Shang-Chi', '尚气', '徐尚气', '刘思慕', 'Simu Liu', '十环', '十环传奇']
  },
  {
    id: 'shuri', shortName: '黑豹', full: 'Shuri · 舒莉 / 黑豹、瓦坎达的发明家', role: '瓦坎达的发明家',
    faction: 'wakanda', icon: 'claw', tier: 2, r: 26, home: { x: -270, y: 188 },
    actor: '莱蒂希娅·赖特', status: '官宣主演 · 黑豹', statusKind: 'confirmed',
    life: 'alive', lifeNote: '现任黑豹',
    debut: 'bp',
    persona: '瓦坎达的顶尖发明家、前公主，哥哥死后被推上黑豹的位置；嘴硬、手更巧，心里一直扛着整座国家。',
    doomsday: '纳摩当年杀了她母亲拉蒙达太后，舒莉打赢了纳摩却选择停战；如今瓦坎达国王是姆巴库，黑豹是她，两位王室搭档都要带着瓦坎达人加入《复联5》的联军。看点是杀母之仇还没翻篇，她和纳摩被迫站在同一边时，这口气怎么咽。',
    movies: ['bp', 'iw', 'ae', 'wf'],
    aliases: ['Shuri', 'Black Panther', '黑豹', '舒莉', '苏睿', '莱蒂希娅·赖特', 'Letitia Wright']
  },
  {
    id: 'mbaku', shortName: '姆巴库', full: 'M’Baku · 瓦坎达国王 / 贾巴里首领', role: '瓦坎达国王',
    faction: 'wakanda', icon: 'mountain', tier: 2, r: 25, home: { x: -154, y: 234 },
    actor: '温斯顿·杜克', status: '官宣主演 · 瓦坎达国王', statusKind: 'confirmed',
    life: 'alive', lifeNote: '瓦坎达国王',
    debut: 'bp',
    persona: '贾巴里部落的大块头首领，说话直、打仗猛，从最早想抢王位，变成瓦坎达最靠得住的大哥；在《黑豹2》结尾成了国王。',
    doomsday: '他确认带着瓦坎达战士加入《复联5》，和山姆的复仇者、神奇四侠、X 战警一起对抗 Doom。公开片段里，他和石头人本·格林姆握手同框，两个“肉盾型”硬汉一见如故。看点是这位新国王怎么在旧账未清的塔洛坎和全新的宇宙威胁之间做选择。',
    movies: ['bp', 'iw', 'wf'],
    aliases: ['M’Baku', "M'Baku", 'Mbaku', '姆巴库', '温斯顿·杜克', 'Winston Duke', '瓦坎达国王', '贾巴里']
  },
  {
    id: 'sentry', shortName: '哨兵', full: 'Bob Reynolds · 鲍勃·雷诺兹 / 哨兵、体内住着“虚无”', role: '新复仇者王牌',
    faction: 'newavengers', icon: 'sun', tier: 2, r: 28, home: { x: -300, y: 290 },
    actor: '刘易斯·普尔曼', status: '官宣主演 · 最强也最危险', statusKind: 'confirmed',
    life: 'alive', lifeNote: '体内住着“虚无”，新复仇者里最不稳定的王牌',
    debut: 'tb',
    persona: '一个想当普通人的超级英雄，体内却关着比所有复仇者加起来还可怕的黑暗人格“虚无”；《雷霆特攻队*》里最不稳定的核弹。',
    doomsday: '他跟着巴基、叶莲娜一起进了新复仇者，官方说他的力量“被认为比所有复仇者加起来还强”。看点是：这支联军需要他的战力，但没人敢保证“虚无”不会在关键时刻失控；叶莲娜是少数能和他好好说话的人。',
    movies: ['tb'],
    aliases: ['Sentry', 'Bob Reynolds', '哨兵', '哨兵鲍勃', '鲍勃', '虚无', 'Void', '刘易斯·普尔曼', 'Lewis Pullman']
  }
];
