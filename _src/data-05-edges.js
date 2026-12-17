/* ============================================================
   Edges B · 瓦坎达 / 魔法线 / TVA / 太空线（e38-e59）
   ============================================================ */
EDGES.push(
  {
    id: 'e38', source: 'shang', target: 'gambit', label: '不打不相识', type: 'ally',
    movies: ['doomsday'],
    detail: '公开片段里，尚气在泽维尔庄园和牌皇过招：一个甩爆炸扑克，一个亮出十环，打完还互相来了句“棍子不错”“你的首饰也不错”。误会解开后，两人一起跟着镭射眼打哨兵机器人，是《复联5》里最有江湖气的跨界搭档。'
  },
  {
    id: 'e39', source: 'carol', target: 'shang', label: '十环连线', type: 'mystery',
    movies: ['shang'],
    detail: '《尚气》片尾彩蛋里，班纳和惊奇队长通过全息投影连线，告诉尚气十环的来历他们也不清楚，而且似乎正在发出某种信号。如今卡罗尔在《蜘蛛侠：崭新之日》彩蛋里被点名为 Doom 的收集目标，尚气这边十环的谜团却还没解开；两件事很可能在多元宇宙线上合流。'
  },
  {
    id: 'e40', source: 'shuri', target: 'mbaku', label: '王室搭档', type: 'ally',
    movies: ['wf', 'doomsday'],
    detail: '《黑豹2》结尾，舒莉选择停战，姆巴库随后成为瓦坎达国王；到了《复联5》，姆巴库管国家、舒莉当黑豹，两人一起带着瓦坎达参战。从《黑豹1》里互相斗嘴，到如今把整个国家扛在肩上，这对搭档的成长线很完整。'
  },
  {
    id: 'e41', source: 'shuri', target: 'namor', label: '杀母之仇·停战', type: 'enemy',
    movies: ['wf', 'doomsday'],
    detail: '《黑豹2》里，纳摩为了保塔洛坎发动袭击，害死了舒莉的母亲拉蒙达太后；舒莉一度被仇恨吞没，差点用同样狠的方式灭掉纳摩。最后她选择停战，但仇没消；《复联5》把两人同时放进同一场危机，看点是这份停战协议能不能撑住。'
  },
  {
    id: 'e42', source: 'mbaku', target: 'namor', label: '死对头', type: 'enemy',
    movies: ['wf', 'doomsday'],
    detail: '纳摩杀了瓦坎达太后，姆巴库从头到尾都主张硬刚塔洛坎，在《黑豹2》里没少和舒莉的“停战派”唱反调。如今他成了国王，却还是得带着瓦坎达和纳摩同处一个战场；看点是新仇旧恨加在一起，这位暴脾气国王能忍到第几分钟。'
  },
  {
    id: 'e43', source: 'strange', target: 'wanda', label: '昔日战友·反目', type: 'enemy',
    movies: ['iw', 'ae', 'mom', 'visionquest'],
    detail: '两人在《无限战争》《终局之战》里并肩打过灭霸，到了《奇异博士2》，旺达被黑暗神书腐蚀，追杀能穿越多元宇宙的少女，奇异博士只能和她正面硬碰。旺达最后在万达格山“下线”，却又在《幻视任务》彩蛋里被 Doom 从废墟里唤醒；如果她真被 Doom 当刀使，奇异博士就是最懂她有多危险的人。'
  },
  {
    id: 'e44', source: 'strange', target: 'doom', label: '被 Doom 点名', type: 'enemy',
    movies: ['bnd'],
    detail: '《蜘蛛侠：崭新之日》加长版片尾彩蛋里，奇异博士狼狈地逃回至圣所，对王说幕后黑手正在收集所有能阻止他们的人：班纳、丹弗斯，还有他自己；话没说完，绿色传送门打开，画面黑掉。正片里奇异博士尚未官宣，但 Doom 的名单上已经写了他的名字。'
  },
  {
    id: 'e45', source: 'strange', target: 'tony', label: '并肩打灭霸', type: 'ally',
    movies: ['iw', 'ae'],
    detail: '《无限战争》里，奇异博士用时间宝石看了一千四百万零六种结局，最后主动把宝石交给灭霸，只为保住托尼的命、换来唯一一次胜利；《终局之战》里托尼用那个响指兑现了它。两人是打过最贵一场配合的战友，如今托尼的脸却成了 Doom。'
  },
  {
    id: 'e46', source: 'strange', target: 'loki', label: '魔法整蛊', type: 'ally',
    movies: ['thor3'],
    detail: '《雷神3》里洛基刚落地就被奇异博士用传送门整得自由落体半小时，两人都是玩魔法、玩心眼的高手，互相没好感也没深仇。到了《复联5》，洛基要守时间线、奇异博士被 Doom 点名，两个“法师”很可能被迫站在同一边。'
  },
  {
    id: 'e47', source: 'strange', target: 'carol', label: '同被点名', type: 'mystery',
    movies: ['bnd'],
    detail: '《蜘蛛侠：崭新之日》加长版片尾彩蛋里，奇异博士提到惊奇队长丹弗斯也是被幕后黑手“收集”的目标之一；结合《安可》彩蛋里 Doom 收走班纳，这两位很可能先后落到了同一个地方。看点是两个嘴都硬的强者如果真被关在一起，会怎么合计着反打。'
  },
  {
    id: 'e48', source: 'wanda', target: 'doom', label: '被 Doom 唤醒', type: 'mystery',
    movies: ['visionquest', 'doomsday'],
    detail: '《幻视任务》季终彩蛋里，Doom 掀开万达格山的废墟，对旺达说：“绯红女巫，醒来吧。你的力量将归我所有。”旺达随即睁开眼。她曾因失去幻视和孩子而暴走，Doom 显然看中了这份执念与混沌魔法；看点是旺达是被控制、被利用，还是将计就计。'
  },
  {
    id: 'e49', source: 'wanda', target: 'tony', label: '杀亲之仇', type: 'enemy',
    movies: ['aou', 'cw'],
    detail: '旺达父母死于斯塔克工业的炸弹，她曾配合奥创找托尼报仇；后来加入复仇者，在《内战》里又站到托尼对面。两人没真正和解过，是复联里最拧巴的一笔旧账；如今 Doom 顶着托尼的脸把旺达带走，很难不让人多想。'
  },
  {
    id: 'e50', source: 'loki', target: 'mobius', label: 'TVA最佳搭子', type: 'bond',
    movies: ['loki', 'encore'],
    detail: '莫比乌斯从追捕洛基的 TVA 探员，变成最懂洛基的朋友：一起查案、一起吃热狗、一起面对时间线崩塌。《洛基》第二季结尾，洛基独自坐上时间尽头王座，把莫比乌斯留在 TVA；到了《复联5》，莫比乌斯回到值班岗位，洛基确认回归，老搭档有望重聚。'
  },
  {
    id: 'e51', source: 'loki', target: 'doom', label: '多元宇宙对弈', type: 'enemy',
    movies: ['loki', 'doomsday'],
    detail: '洛基在时间尽头撑着所有时间线，Doom 却要掀桌子重写宇宙：一个会魔法、会骗人的神，对上另一个会魔法、会骗人的反派，这是《复联5》智力战的核心对位。公开片段里索尔还说自己是为弟弟而战，看点是洛基到底在暗中布什么局，以及他能不能从 Doom 手里保住那些分支时间线。'
  },
  {
    id: 'e52', source: 'quill', target: 'gamora', label: '错位的前任', type: 'bond',
    movies: ['gotg1', 'gotg2', 'iw', 'ae', 'gotg3'],
    detail: '星爵爱的是那个陪他组银河护卫队、嘴上嫌弃他心里在乎他的卡魔拉；《无限战争》里她被杀，留下的只是 2014 年穿越来的“过去版”卡魔拉，她不认识他，也不欠他一段感情。星爵花了很久才接受：同一张脸，不是同一个人。'
  },
  {
    id: 'e53', source: 'quill', target: 'rocket', label: '家人搭档', type: 'bond',
    movies: ['gotg1', 'gotg2', 'gotg3'],
    detail: '星爵是队长，火箭是嘴最毒的工程师，两人天天互相嫌弃，但《银护3》把火箭的身世揭开时，星爵是陪他走到最后的人之一。银河护卫队散伙后，火箭接了队长，星爵回地球找外公；不管隔多远，这俩人都是家人。'
  },
  {
    id: 'e54', source: 'quill', target: 'nebula', label: '银护战友', type: 'ally',
    movies: ['gotg2', 'iw', 'ae', 'gotg3'],
    detail: '星云从灭霸的养女、敌人，变成银河护卫队的自己人；《终局之战》里她穿越回来帮复联打老爸，《银护3》里又和星爵一起带着新队伍逃亡。两人不是最亲近的，但绝对是可以把后背交给对方的战友。'
  },
  {
    id: 'e55', source: 'gamora', target: 'nebula', label: '相爱相杀的姐妹', type: 'bond',
    movies: ['gotg2', 'iw', 'ae', 'gotg3'],
    detail: '卡魔拉和星云都是灭霸的养女；灭霸把星云拆了又装来逼卡魔拉听话，姐妹俩前半生互相恨，后半生才慢慢和解。现在的卡魔拉是 2014 版，星云面对她等于重新认识姐姐；如果太空线在《复联5》回归，这对姐妹的重逢会很有戏。'
  },
  {
    id: 'e56', source: 'rocket', target: 'nebula', label: '银护战友', type: 'ally',
    movies: ['iw', 'ae', 'gotg3'],
    detail: '《银护3》里星云和火箭一起撑起银河护卫队，两个“被改造过的怪胎”最懂彼此；火箭修飞船，星云扛枪，谁都不爱说软话，但谁也不会丢下谁。'
  },
  {
    id: 'e57', source: 'rocket', target: 'gamora', label: '新银护队友', type: 'ally',
    movies: ['gotg3'],
    detail: '《银护3》里火箭带队，2014 版卡魔拉被半推半就地拉进队伍；两人从互不信任到并肩从至高进化的地盘里杀出来，火箭把她当自己人，她嘴上不认，行动上却没掉过链子。'
  },
  {
    id: 'e58', source: 'thor', target: 'rocket', label: '尼达维勒搭子', type: 'ally',
    movies: ['iw'],
    detail: '《无限战争》里，火箭、格鲁特陪索尔去尼达维勒造风暴战斧，还把自己的备用眼睛给了索尔；两个嘴硬心软的家伙在飞船上聊起自己失去的人，是全片最安静的一段。'
  },
  {
    id: 'e59', source: 'carol', target: 'doom', label: '被 Doom 抓走', type: 'enemy',
    movies: ['bnd', 'doomsday'],
    detail: '《蜘蛛侠：崭新之日》加长版片尾彩蛋里，奇异博士说幕后黑手正在“收集”班纳、丹弗斯和他自己；结合《安可》彩蛋里 Doom 亲手收走班纳，卡罗尔显然也在 Doom 的猎捕名单上。她本人尚未官宣参演《复联5》，但 Doom 费这么大劲抓这些强者，正片里大概率不会只是让他们在家养老。'
  }
);
