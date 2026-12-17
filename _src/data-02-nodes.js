/* ============================================================
   Nodes B · 魔法线 + 多元宇宙/TVA + 太空线
   ============================================================ */
NODES.push(
  /* ---------- 魔法线 ---------- */
  {
    id: 'strange', shortName: '奇异博士', full: 'Stephen Strange · 奇异博士 / 至尊法师', role: '至尊法师',
    faction: 'mystic', icon: 'sparkles', tier: 1, r: 28, home: { x: -585, y: -52 },
    actor: '本尼迪克特·康伯巴奇', status: '彩蛋锁定 · 正片未官宣', statusKind: 'teased',
    life: 'alive', lifeNote: '至尊法师',
    debut: 'ds1',
    persona: '曾经最牛的外科医生，手废了之后改行当法师；嘴上说“我看过一千四百万种结局”，其实每一步都在拿命赌。',
    doomsday: '《蜘蛛侠：崭新之日》加长版片尾彩蛋里，奇异博士浑身狼狈地摔回至圣所，警告“多元宇宙正在崩塌”，还点名说班纳、丹弗斯和他自己正被幕后黑手“收集”；话没说完，绿色传送门打开，画面直接黑掉。他还没进《复联5》官宣主演名单，但结合《安可》彩蛋里 Doom 收走班纳，这条线指向谁已经很明显。',
    movies: ['ds1', 'thor3', 'iw', 'nwh', 'mom', 'bnd'],
    aliases: ['Doctor Strange', 'Stephen Strange', '奇异博士', '斯特兰奇', '史蒂芬·斯特兰奇', '本尼迪克特·康伯巴奇', 'Benedict Cumberbatch', '卷福', '至尊法师']
  },
  {
    id: 'wanda', shortName: '绯红女巫', full: 'Wanda Maximoff · 绯红女巫 / 混沌魔法', role: '混沌魔法使用者',
    faction: 'mystic', icon: 'crown', tier: 1, r: 28, home: { x: -520, y: 22 },
    actor: '伊丽莎白·奥尔森', status: '彩蛋锁定 · 正片未官宣', statusKind: 'teased',
    life: 'alive', lifeNote: '《奇异博士2》后看似牺牲；2026《幻视任务》季终彩蛋被 Doom 唤醒，确认活着',
    debut: 'aou', debutNote: '《美国队长2》片尾彩蛋先露过脸，正式登场是《复联2》',
    persona: '父母被斯塔克工业的炸弹炸死、哥哥死在奥创手里、爱人幻视被灭霸抠走宝石；她想要一个家，结果每失去一次就疯一分。',
    doomsday: '《幻视任务》季终彩蛋里，Doom 掀开万达格山的废墟，对她说：“绯红女巫，醒来吧。你的力量将归我所有。”旺达睁开眼，回归信号拉满。正片还没官宣，但看点是明摆着的：Doom 想借她的混沌魔法，而她最在乎的幻视和双胞胎儿子，正是最容易被人拿捏的软肋。',
    movies: ['aou', 'cw', 'iw', 'wv', 'mom', 'visionquest'],
    aliases: ['Scarlet Witch', 'Wanda Maximoff', '绯红女巫', '猩红女巫', '旺达', '旺达·马克西莫夫', '伊丽莎白·奥尔森', 'Elizabeth Olsen', '混沌魔法']
  },

  /* ---------- 多元宇宙 / TVA ---------- */
  {
    id: 'loki', shortName: '洛基', full: 'Loki · 故事之神 / 恶作剧之神', role: '故事之神',
    faction: 'multiverse', icon: 'horns', tier: 1, r: 30, home: { x: -40, y: -266 },
    actor: '汤姆·希德勒斯顿', status: '官宣主演 · 故事之神', statusKind: 'confirmed',
    life: 'alive', lifeNote: '在时间尽头撑起所有分支时间线（故事之神）',
    debut: 'thor1',
    persona: '从阿斯加德二王子混成时间尽头“坐牢”的故事之神；以前靠骗人活命，现在靠一个人扛住所有时间线。',
    doomsday: '《洛基》第二季结尾，他坐上时间尽头王座，用自己的身体撑起无限分支。《复联4：安可》新片段里，穿着 TVA 制服的洛基敲开了史蒂夫和佩姬的家门；《复联5》里他确认回归，TVA 的墙上还挂着“史上最佳员工”的牌子。看点是这位最会骗人的神，这次要帮一群不信任他的英雄，对上同样会魔法、同样会骗人的 Doom。',
    movies: ['thor1', 'av1', 'thor3', 'iw', 'ae', 'loki', 'encore'],
    aliases: ['Loki', '洛基', '恶作剧之神', '故事之神', '汤姆·希德勒斯顿', 'Tom Hiddleston', '抖森', 'TVA', '时间尽头']
  },
  {
    id: 'mobius', shortName: '莫比乌斯', full: 'Mobius M. Mobius · TVA 探员 / 洛基的搭档', role: 'TVA 探员',
    faction: 'multiverse', icon: 'clock', tier: 2, r: 24, home: { x: 82, y: -220 },
    actor: '欧文·威尔逊', status: '演员确认 · TVA 探员', statusKind: 'confirmed',
    life: 'alive', lifeNote: 'TVA 探员',
    debut: 'loki', debutNote: '剧集首秀（《洛基》第一季，2021）',
    persona: 'TVA 里最爱骑摩托、最爱吃超长热狗的探员，从追捕洛基到成了最懂洛基的朋友；《安可》彩蛋里他又回来值班了。',
    doomsday: '欧文·威尔逊本人已确认回归，不过他的名字不在漫威最早那份 33 人官宣名单里。《复联4：安可》片尾彩蛋中，他和 O.B.、凯西在 TVA 看着成千上万个宇宙因为“撞击事件”同时亮红灯，一句“多元宇宙正在崩塌”直接拉开《复联5》的序幕。看点是 TVA 还能怎么给联军开后门、递情报，或者替洛基收拾时间线的烂摊子。',
    movies: ['loki', 'encore'],
    aliases: ['Mobius', 'Mobius M. Mobius', '莫比乌斯', '欧文·威尔逊', 'Owen Wilson', 'TVA', '时间变异管理局', '探员']
  },

  /* ---------- 太空线 ---------- */
  {
    id: 'quill', shortName: '星爵', full: 'Peter Quill · 星爵 / 前银河护卫队队长', role: '前银河护卫队队长',
    faction: 'cosmic', icon: 'star', tier: 1, r: 27, home: { x: 418, y: -220 },
    actor: '克里斯·帕拉特', status: '前作核心 · 未官宣', statusKind: 'legacy',
    life: 'alive', lifeNote: '前银河护卫队队长，回地球生活',
    debut: 'gotg1',
    persona: '自称“星爵”的嘴炮队长，宇宙里最会听老歌的半个地球人；死过一回、失去过爱人，现在回地球重新学当普通人。',
    doomsday: '克里斯·帕拉特没进《复联5》的官宣主演名单，只在 12 月的宣传短片里露了个脸、打了个太极，漫威没有正式官宣。想接上他的状态，记住《银护3》结尾：他把队长袖标交给火箭，回地球和外公一起生活，学着面对“没有卡魔拉”的日子。看点是《复联5》大概率不会给他主场，真正值得盼的是之后的《秘密战争》：如果星爵回归，第一件事就是重新面对那个不记得他的卡魔拉。',
    movies: ['gotg1', 'gotg2', 'iw', 'ae', 'gotg3'],
    aliases: ['Star-Lord', 'Peter Quill', '星爵', '彼得·奎尔', '克里斯·帕拉特', 'Chris Pratt', '银河护卫队']
  },
  {
    id: 'gamora', shortName: '卡魔拉', full: 'Gamora · 卡魔拉（2014 变体） / 灭霸养女', role: '银河护卫队 / 掠夺者',
    faction: 'cosmic', icon: 'blade', tier: 2, r: 25, home: { x: 522, y: -250 },
    actor: '佐伊·索尔达娜', status: '前作核心 · 未官宣', statusKind: 'legacy',
    life: 'variant', lifeNote: '原版在《复联3》被灭霸推下悬崖牺牲；现在活着的是 2014 年穿越来的变体，《银护3》后加入掠夺者',
    debut: 'gotg1',
    persona: '紫皮肤的外星女刺客，灭霸养女里最想逃离老爸的那个；可惜现在活着的她，是 2014 年穿越来的“过去版”，不记得星爵，也没跟他谈过恋爱。',
    doomsday: '她没出现在《复联5》的官宣主演名单里。看《复联5》前搞懂她的意义在于星爵：那个陪星爵组银河护卫队、在沃米尔星被灭霸推下悬崖的卡魔拉已经死了；《复联3》里跟着灭霸军队穿越到 2023 年的年轻卡魔拉，在《银护3》里跟星爵他们一起逃出来，最后加入了掠夺者。同脸不同人，是星爵心里最过不去的一道坎。',
    movies: ['gotg1', 'gotg2', 'iw', 'ae', 'gotg3'],
    aliases: ['Gamora', '卡魔拉', '佐伊·索尔达娜', 'Zoe Saldana', '灭霸养女', '掠夺者']
  },
  {
    id: 'rocket', shortName: '火箭浣熊', full: 'Rocket Raccoon · 火箭浣熊 / 银河护卫队队长', role: '银河护卫队队长',
    faction: 'cosmic', icon: 'rocket', tier: 2, r: 24, home: { x: 580, y: -176 },
    actor: '布莱德利·库珀（配音）', status: '前作核心 · 未官宣', statusKind: 'legacy',
    life: 'alive', lifeNote: '银河护卫队现任队长',
    debut: 'gotg1',
    persona: '嘴最毒、手最巧的浣熊（他坚持说自己不是浣熊），被拆过、改过、失去过全宇宙最好的朋友；现在是银河护卫队的新队长。',
    doomsday: '他也没出现在《复联5》官宣名单里。但《银护3》把他的身世彻底揭开：他是至高进化造出来的“失败品”，却带着一群怪胎逃了出来，最后接过了星爵的队长袖标。《复联5》里太空线没有公开入场线索，银河护卫队的故事更可能留到《秘密战争》；看之前先搞懂他和星爵、星云为什么是一家人，以后太空线回归才不懵。',
    movies: ['gotg1', 'gotg2', 'iw', 'ae', 'gotg3'],
    aliases: ['Rocket', 'Rocket Raccoon', '火箭浣熊', '火箭', '布莱德利·库珀', 'Bradley Cooper', '银河护卫队']
  },
  {
    id: 'nebula', shortName: '星云', full: 'Nebula · 星云 / 灭霸养女 / 机械改造人', role: '银河护卫队 / 机械改造人',
    faction: 'cosmic', icon: 'planet', tier: 2, r: 24, home: { x: 506, y: -136 },
    actor: '凯伦·吉兰', status: '前作核心 · 未官宣', statusKind: 'legacy',
    life: 'alive', lifeNote: '灭霸养女、机械改造人',
    debut: 'gotg1',
    persona: '灭霸养女、卡魔拉的妹妹，被老爸拆了又装、装了又拆的机械改造人；前半生挨打，后半生终于学会当“自己人”。',
    doomsday: '她没在《复联5》官宣名单里。但看《复联4》和《银护3》会知道，星云早就不是反派：她穿越回来帮复联打灭霸，又留在银河护卫队里和火箭搭档。看点是如果太空线回归，她和卡魔拉这对“错位姐妹”怎么重新相处，会很有戏。',
    movies: ['gotg1', 'gotg2', 'iw', 'ae', 'gotg3'],
    aliases: ['Nebula', '星云', '凯伦·吉兰', 'Karen Gillan', '灭霸养女', '银河护卫队']
  },
  {
    id: 'carol', shortName: '惊奇队长', full: 'Carol Danvers · 惊奇队长 / 前空军飞行员', role: '前空军飞行员 · 宇宙战力',
    faction: 'cosmic', icon: 'burst', tier: 2, r: 27, home: { x: 402, y: -134 },
    actor: '布丽·拉尔森', status: '彩蛋锁定 · 正片未官宣', statusKind: 'teased',
    life: 'alive', lifeNote: '惊奇队长，被 Doom 点名“收集”',
    debut: 'cm',
    persona: '空军飞行员出身、被宇宙能量改写基因的惊奇队长；能单挑灭霸飞船，却总在“拯救宇宙”和“回地球”之间错过朋友的人生。',
    doomsday: '《蜘蛛侠：崭新之日》加长版片尾彩蛋里，奇异博士点名说班纳、丹弗斯和他自己正被幕后黑手“收集”；结合《安可》彩蛋里 Doom 亲手收走班纳，卡罗尔显然也在 Doom 的名单上。她本人还没正式官宣参演，但这条线索已经把她的缺席解释成“被盯上了”。',
    movies: ['cm', 'ae', 'themarvels', 'bnd'],
    aliases: ['Captain Marvel', 'Carol Danvers', '惊奇队长', '卡罗尔', '卡罗尔·丹弗斯', '布丽·拉尔森', 'Brie Larson', '丹弗斯']
  }
);
