/* ============================================================
   Core config · 数据截至 2026-12-14（《复联5》内地上映 12.16 前）
   仅基于官方预告、主创访谈、片尾彩蛋与已上映作品，不含剧透
   ============================================================ */
const FACTIONS = {
  founders: {
    name: '初代复仇者',
    filter: '初代复仇者',
    desc: '2012《复联1》初代六人中的四位（娜塔莎、鹰眼不在本片阵容）',
    color: '#F59E0B', light: '#FDE68A', deep: '#78350F',
    anchor: { x: -421, y: -155 },
    aura: { rx: 131, ry: 108 }
  },
  avengers: {
    name: '现役复仇者',
    filter: '现役复仇者',
    desc: '山姆接盾后重新拉起来的复仇者队伍',
    color: '#34D399', light: '#A7F3D0', deep: '#064E3B',
    anchor: { x: -429, y: 193 },
    aura: { rx: 98, ry: 92 }
  },
  newavengers: {
    name: '新复仇者',
    filter: '新复仇者',
    desc: '《雷霆特攻队*》结尾成军的一群“问题员工”，巴基带队',
    color: '#A3E635', light: '#D9F99D', deep: '#365314',
    anchor: { x: -286, y: 165 },
    aura: { rx: 94, ry: 136 }
  },
  xmen: {
    name: 'X战警',
    filter: 'X战警',
    desc: 'Earth-10005 的变种人队伍，X 教授与万磁王的老班底',
    color: '#3B82F6', light: '#BFDBFE', deep: '#172554',
    anchor: { x: 360, y: 236 },
    aura: { rx: 250, ry: 88 }
  },
  f4: {
    name: '神奇四侠',
    filter: '神奇四侠',
    desc: 'Earth-828 的里德一家四口',
    color: '#38BDF8', light: '#BAE6FD', deep: '#0C4A6E',
    anchor: { x: 492, y: 112 },
    aura: { rx: 132, ry: 86 }
  },
  cosmic: {
    name: '太空线',
    filter: '太空线',
    desc: '银河护卫队 + 惊奇队长（本片多数还没官宣）',
    color: '#F472B6', light: '#FBCFE8', deep: '#831843',
    anchor: { x: 491, y: -190 },
    aura: { rx: 144, ry: 110 }
  },
  mystic: {
    name: '魔法线',
    filter: '魔法线',
    desc: '至尊法师与绯红女巫',
    color: '#D946EF', light: '#F5D0FE', deep: '#701A75',
    anchor: { x: -552, y: -15 },
    aura: { rx: 80, ry: 88 }
  },
  multiverse: {
    name: '多元宇宙 / TVA',
    filter: '多元宇宙',
    desc: '故事之神洛基与 TVA 探员莫比乌斯',
    color: '#06B6D4', light: '#A5F3FC', deep: '#083344',
    anchor: { x: 21, y: -243 },
    aura: { rx: 112, ry: 78 }
  },
  wakanda: {
    name: '瓦坎达',
    filter: '瓦坎达',
    desc: '黑豹舒莉与瓦坎达国王姆巴库',
    color: '#8B5CF6', light: '#DDD6FE', deep: '#2E1065',
    anchor: { x: -212, y: 211 },
    aura: { rx: 100, ry: 80 }
  },
  villains: {
    name: '反派',
    filter: '反派',
    desc: '头号反派毁灭博士：拉脱维亚统治者，不是托尼的变体',
    color: '#EF4444', light: '#FECACA', deep: '#7F1D1D',
    anchor: { x: 85, y: -5 },
    aura: { rx: 72, ry: 72 }
  },
  talokan: {
    name: '塔洛坎',
    filter: '塔洛坎',
    desc: '塔洛坎国王纳摩，跟瓦坎达有杀母之仇',
    color: '#14B8A6', light: '#99F6E4', deep: '#134E4A',
    anchor: { x: 45, y: 112 },
    aura: { rx: 64, ry: 64 }
  },
  shield: {
    name: '神盾局 / 退休线',
    filter: '神盾局',
    desc: '佩姬：神盾局创始人、美队妻子，不是复仇者',
    color: '#94A3B8', light: '#E2E8F0', deep: '#334155',
    anchor: { x: -404, y: -254 },
    aura: { rx: 54, ry: 58 }
  }
};

/* 人物标签：生死状态 / 本片状态 / 初登场年代。人物档案和筛选面板共用 */
const LIFE_STATES = {
  alive:   { name: '存活', short: '存活', desc: '截至 2026.12 仍活着' },
  dead:    { name: '已牺牲', short: '已牺牲', desc: '已经死了，没在《复联5》复活' },
  variant: { name: '变体存活', short: '变体', desc: '原版已死，现在活着的是另一个时间线来的变体' }
};
const RELEASE_STATES = {
  confirmed:   { name: '官宣主演', desc: '在《复联5》官宣主演名单里' },
  teased:      { name: '彩蛋线索', desc: '正片还没官宣，只在片尾彩蛋或访谈里露过线' },
  unannounced: { name: '未官宣', desc: '前作核心或已牺牲，人没进本片官宣名单' }
};
const DEBUT_ERAS = [
  { id: 'classic', from: 2000, to: 2011, label: '2000-2011', name: '开山期' },
  { id: 'saga',    from: 2012, to: 2019, label: '2012-2019', name: '无限传奇' },
  { id: 'modern',  from: 2021, to: 2026, label: '2021-2026', name: '多元宇宙新章' }
];

/* 手机竖屏专用布局：同一批人物按三种网格摆放，并尽量让同一阵营挨在一起，初始缩放才看得清 */
/* 高屏手机（如 390x844）：5 列 x 7 行，按阵营成块排列 */
const MOBILE_LAYOUT = {
  homes: {
    steve: { x: -176, y: -270 }, thor: { x: -88, y: -270 }, tony: { x: 0, y: -270 }, hulk: { x: 88, y: -270 }, peggy: { x: 176, y: -270 },
    sam: { x: -176, y: -180 }, scott: { x: -88, y: -180 }, shang: { x: 0, y: -180 }, bucky: { x: 88, y: -180 }, yelena: { x: 176, y: -180 },
    strange: { x: -176, y: -90 }, wanda: { x: -88, y: -90 }, shuri: { x: 0, y: -90 }, mbaku: { x: 88, y: -90 }, sentry: { x: 176, y: -90 },
    loki: { x: -176, y: 0 }, mobius: { x: -88, y: 0 }, doom: { x: 0, y: 0 }, namor: { x: 88, y: 0 }, quill: { x: 176, y: 0 },
    reed: { x: -176, y: 90 }, sue: { x: -88, y: 90 }, johnny: { x: 0, y: 90 }, ben: { x: 88, y: 90 }, gamora: { x: 176, y: 90 },
    xavier: { x: -176, y: 180 }, magneto: { x: -88, y: 180 }, cyclops: { x: 0, y: 180 }, mystique: { x: 88, y: 180 }, rocket: { x: 176, y: 180 },
    nightcrawler: { x: -176, y: 270 }, beast: { x: -88, y: 270 }, gambit: { x: 0, y: 270 }, nebula: { x: 88, y: 270 }, carol: { x: 176, y: 270 }
  }
};

/* 矮屏手机（如 360x640、375x667、320x568）：6 列 x 6 行，更接近方形 */
const MOBILE_SHORT_LAYOUT = {
  homes: {
    steve: { x: -200, y: -212 }, thor: { x: -120, y: -212 }, tony: { x: -40, y: -212 }, hulk: { x: 40, y: -212 }, peggy: { x: 120, y: -212 }, sam: { x: 200, y: -212 },
    scott: { x: -200, y: -122 }, shang: { x: -120, y: -122 }, bucky: { x: -40, y: -122 }, yelena: { x: 40, y: -122 }, sentry: { x: 120, y: -122 }, shuri: { x: 200, y: -122 },
    mbaku: { x: -200, y: -32 }, strange: { x: -120, y: -32 }, wanda: { x: -40, y: -32 }, loki: { x: 40, y: -32 }, mobius: { x: 120, y: -32 },
    reed: { x: -200, y: 58 }, sue: { x: -120, y: 58 }, johnny: { x: -40, y: 58 }, ben: { x: 40, y: 58 }, doom: { x: 120, y: 58 }, namor: { x: 200, y: 58 },
    xavier: { x: -200, y: 147 }, magneto: { x: -120, y: 147 }, cyclops: { x: -40, y: 147 }, mystique: { x: 40, y: 147 }, nightcrawler: { x: 120, y: 147 }, beast: { x: 200, y: 147 },
    gambit: { x: -200, y: 236 }, quill: { x: -120, y: 236 }, gamora: { x: -40, y: 236 }, rocket: { x: 40, y: 236 }, nebula: { x: 120, y: 236 }, carol: { x: 200, y: 236 }
  }
};

/* 手机横屏（如 667x375、844x390）：9 列 x 4 行，横向铺开，顶栏压成一行 */
const MOBILE_LANDSCAPE_LAYOUT = {
  homes: {
    steve: { x: -280, y: -128 }, peggy: { x: -210, y: -128 }, thor: { x: -140, y: -128 }, tony: { x: -70, y: -128 }, hulk: { x: 0, y: -128 }, sam: { x: 70, y: -128 }, scott: { x: 140, y: -128 }, shang: { x: 210, y: -128 }, bucky: { x: 280, y: -128 },
    yelena: { x: -280, y: -46 }, sentry: { x: -210, y: -46 }, shuri: { x: -140, y: -46 }, mbaku: { x: -70, y: -46 }, strange: { x: 0, y: -46 }, wanda: { x: 70, y: -46 }, loki: { x: 140, y: -46 }, mobius: { x: 210, y: -46 }, carol: { x: 280, y: -46 },
    reed: { x: -280, y: 46 }, sue: { x: -210, y: 46 }, johnny: { x: -140, y: 46 }, ben: { x: -70, y: 46 }, quill: { x: 70, y: 46 }, gamora: { x: 140, y: 46 }, rocket: { x: 210, y: 46 }, nebula: { x: 280, y: 46 },
    xavier: { x: -280, y: 128 }, magneto: { x: -210, y: 128 }, cyclops: { x: -140, y: 128 }, mystique: { x: -70, y: 128 }, doom: { x: 0, y: 128 }, namor: { x: 70, y: 128 }, nightcrawler: { x: 140, y: 128 }, beast: { x: 210, y: 128 }, gambit: { x: 280, y: 128 }
  }
};

const RELATION_TYPES = {
  bond:       { name: '亲情 / 爱情 / 友情', color: '#FB7185' },
  mentor:     { name: '师徒 / 传承',       color: '#FBBF24' },
  ally:       { name: '同盟 / 搭档',       color: '#34D399' },
  enemy:      { name: '对立 / 宿敌',       color: '#F87171' },
  multiverse: { name: '跨宇宙 / 变体',     color: '#C084FC' },
  mystery:    { name: '秘密 / 彩蛋线索',   color: '#38BDF8' }
};

/* 24x24 线性图标，全部内联，零外部图片依赖 */
const ICONS = {
  shield: '<path d="M12 3l7 3v5.2c0 4.4-2.9 7.7-7 9.8-4.1-2.1-7-5.4-7-9.8V6l7-3z"/><path d="M9 12l2.1 2.1L15.2 10"/>',
  compass: '<circle cx="12" cy="12" r="8"/><path d="M15.5 8.5l-2.1 5-4.9 2 2.1-5 4.9-2z"/>',
  hammer: '<path d="M13.8 4.2l6 6-3.1 3.1-6-6 3.1-3.1z"/><path d="M11.5 9.5L4 17l3 3 7.5-7.5"/><path d="M3.2 20.8l2.2-2.2"/>',
  reactor: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.4"/><path d="M12 5v3.2M12 15.8V19M5 12h3.2M15.8 12H19M7.1 7.1l2.2 2.2M14.7 14.7l2.2 2.2M16.9 7.1l-2.2 2.2M9.3 14.7l-2.2 2.2"/>',
  atom: '<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="8.5" ry="3.4"/><ellipse cx="12" cy="12" rx="8.5" ry="3.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="8.5" ry="3.4" transform="rotate(120 12 12)"/>',
  wing: '<path d="M4 18.5c4.2 0 7.8-1.5 10.5-4.3 1.9-2 2.9-4.4 3-7.7"/><path d="M7 18.3c3.2 0 5.8-1.1 7.9-3.1 1.4-1.4 2.2-3 2.5-4.9"/><path d="M10.5 17.5c2.1 0 3.8-.8 5.1-2.1"/><path d="M4 18.5l2.2-3.5"/>',
  snowflake: '<path d="M12 2.5v19M4 7l16 10M20 7L4 17"/><path d="M9.5 4.5L12 6.8l2.5-2.3M9.5 19.5L12 17.2l2.5 2.3M4.5 10.2l3.1.7-.7 3.1M19.5 10.2l-3.1.7.7 3.1M4.5 13.8l3.1-.7M19.5 13.8l-3.1-.7"/>',
  hourglass: '<path d="M6 3h12M6 21h12M7 3c0 4.3 2 6.4 5 9-3 2.6-5 4.7-5 9M17 3c0 4.3-2 6.4-5 9 3 2.6 5 4.7 5 9"/><path d="M9.5 17.5c.8-1.1 1.6-1.8 2.5-2.4.9.6 1.7 1.3 2.5 2.4"/>',
  ant: '<ellipse cx="12" cy="14.2" rx="3.6" ry="4.6"/><circle cx="12" cy="7.6" r="2"/><path d="M10.4 6.2L8.8 3.6M13.6 6.2l1.6-2.6M8.6 11.5L4.5 10M8.3 14.4H3.8M8.6 17.2l-3.6 2M15.4 11.5l4.1-1.5M15.7 14.4h4.5M15.4 17.2l3.6 2"/>',
  rings: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="2.2"/>',
  claw: '<path d="M5.5 4.5c2.2 3.8 3.2 8.2 3.2 14.5M11.2 3.8c2.2 4.2 3.2 8.7 3.2 15.4M16.9 4.8c2.1 3.8 3 7.8 3.2 13.2"/>',
  mountain: '<path d="M2.5 19.5L9 8l4 7 2-3.2 6.5 7.7h-19z"/><path d="M8.2 9.5L9 11l.9-1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.8M12 18.7v2.8M2.5 12h2.8M18.7 12h2.8M5.3 5.3l2 2M16.7 16.7l2 2M18.7 5.3l-2 2M7.3 16.7l-2 2"/>',
  sparkles: '<path d="M12 3l1.6 4.3L18 9l-4.4 1.7L12 15l-1.6-4.3L6 9l4.4-1.7L12 3z"/><path d="M18.7 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/><path d="M5 14.5l.7 1.7 1.8.7-1.8.7L5 19.3l-.7-1.7-1.8-.7 1.8-.7L5 14.5z"/>',
  crown: '<path d="M4.5 17L3 8l5 4 4-7 4 7 5-4-1.5 9h-15z"/><path d="M6 20h12"/>',
  horns: '<path d="M7 4c0 4 1.2 6.1 3.8 8M17 4c0 4-1.2 6.1-3.8 8"/><path d="M7 4c2 0 3.2 1.8 3.4 4M17 4c-2 0-3.2 1.8-3.4 4"/><path d="M8.8 12.8c-1 3.2 0 5.6 3.2 7.7 3.2-2.1 4.2-4.5 3.2-7.7"/><circle cx="12" cy="16.2" r="1" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7v5.3l3.5 2.1"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z"/>',
  blade: '<path d="M14.8 3.5l5.7 5.7-9.8 9.8-4.3-4.3 8.4-11.2z"/><path d="M6.5 14.7l4.3 4.3M3.5 20.5l3-3"/>',
  rocket: '<path d="M12 2.8c3 1.6 4.9 4.5 4.9 8l2 3.2-3.1-1c-1 1.5-2.4 2.9-3.8 3.8-1.4-.9-2.8-2.3-3.8-3.8l-3.1 1 2-3.2c0-3.5 1.9-6.4 4.9-8z"/><circle cx="12" cy="9.8" r="1.5"/><path d="M9 17.5l-1 3.2M15 17.5l1 3.2M12 18.6v2.7"/>',
  planet: '<circle cx="12" cy="12" r="4.6"/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-24 12 12)"/><circle cx="10.4" cy="10.4" r=".8" fill="currentColor" stroke="none"/>',
  burst: '<path d="M12 2.2l2 5.9 5.8-2.4-2.4 5.8 5.9 2-5.9 2 2.4 5.8-5.8-2.4-2 5.9-2-5.9-5.8 2.4 2.4-5.8-5.9-2 5.9-2-2.4-5.8 5.8 2.4 2-5.9z"/>',
  flask: '<path d="M9 3h6M10 3v6.2L5.1 18a2 2 0 0 0 1.8 3h10.2a2 2 0 0 0 1.8-3L14 9.2V3"/><path d="M7.6 15h8.8"/>',
  field: '<circle cx="12" cy="12" r="8.2" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="3.4"/>',
  flame: '<path d="M12 2.8c1.5 3 5.2 4.7 5.2 9.3a5.2 5.2 0 0 1-10.4 0c0-2.1 1.4-3.6 2.6-4.7.2 1.6.8 2.6 1.9 3.3.2-3.4.7-5.8.7-7.9z"/>',
  crystal: '<path d="M7.2 4h9.6L21 10l-9 11L3 10l4.2-6z"/><path d="M3 10h18M9 4l-1.8 6L12 21l4.8-11L15 4"/>',
  waves: '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  magnet: '<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4H6z"/><path d="M6 8h4M14 8h4"/>',
  eye: '<path d="M2.2 12s3.8-5.6 9.8-5.6S21.8 12 21.8 12s-3.8 5.6-9.8 5.6S2.2 12 2.2 12z"/><circle cx="12" cy="12" r="2.8"/>',
  masquerade: '<path d="M4 8c3-2 5.2-2 8 0 2.8-2 5-2 8 0 0 5-2 8-4.2 9-1.2-2-2.4-2.2-3.8 0-1.4-2.2-2.6-2-3.8 0C6 16 4 13 4 8z"/><path d="M7.8 11c1-1 2.1-1 3.1 0M13.1 11c1-1 2.1-1 3.1 0"/>',
  swap: '<path d="M4 7.5h13l-3.2-3.2M20 16.5H7l3.2 3.2"/>',
  paw: '<circle cx="7" cy="9" r="1.6"/><circle cx="11" cy="5.8" r="1.6"/><circle cx="15.8" cy="6.2" r="1.6"/><circle cx="19" cy="10" r="1.5"/><path d="M8 16.2c0-2.5 1.9-4.6 4.3-4.6s4.3 2.1 4.3 4.6c0 2-1.5 3.2-3 2.7-.7-.2-1.2-.2-1.9 0-1.5.5-3.7-.7-3.7-2.7z"/>',
  card: '<rect x="6.2" y="3" width="11.6" height="18" rx="2"/><path d="M12 7l2.6 3.5L12 14l-2.6-3.5L12 7z"/><circle cx="8.8" cy="17.8" r=".7" fill="currentColor" stroke="none"/><circle cx="15.2" cy="17.8" r=".7" fill="currentColor" stroke="none"/>',
  ironmask: '<path d="M6.2 4h11.6v7.2c0 4.8-2.5 7.8-5.8 8.8-3.3-1-5.8-4-5.8-8.8V4z"/><path d="M8.5 9.2h2.9v1.6H8.5zM12.6 9.2h2.9v1.6h-2.9z" fill="currentColor" stroke="none"/><path d="M10.2 14.7h3.6M9.2 6.4h5.6"/><circle cx="7.2" cy="6.8" r=".6" fill="currentColor" stroke="none"/><circle cx="16.8" cy="6.8" r=".6" fill="currentColor" stroke="none"/>',
  trident: '<path d="M12 21V6M8 4c0 4 1.2 6.2 4 6.2S16 8 16 4M6 6.8h3.6M14.4 6.8H18M9.2 21h5.6"/>'
};

/* 影视剧胶囊目录：nodes.movies 与 edges.movies 都引用这里的 key */
const MOVIES = {
  im1:         { t: '钢铁侠', y: 2008, en: 'Iron Man' },
  tih:         { t: '无敌浩克', y: 2008, en: 'The Incredible Hulk' },
  ca1:         { t: '美国队长：复仇者先锋', y: 2011, en: 'Captain America: The First Avenger' },
  thor1:       { t: '雷神', y: 2011, en: 'Thor' },
  av1:         { t: '复仇者联盟', y: 2012, en: 'The Avengers' },
  ca2:         { t: '美国队长2：冬日战士', y: 2014, en: 'Captain America: The Winter Soldier' },
  gotg1:       { t: '银河护卫队', y: 2014, en: 'Guardians of the Galaxy' },
  dofp:        { t: 'X战警：逆转未来', y: 2014, en: 'X-Men: Days of Future Past' },
  aou:         { t: '复仇者联盟2：奥创纪元', y: 2015, en: 'Avengers: Age of Ultron' },
  ant1:        { t: '蚁人', y: 2015, en: 'Ant-Man' },
  cw:          { t: '美国队长3：内战', y: 2016, en: 'Captain America: Civil War' },
  ds1:         { t: '奇异博士', y: 2016, en: 'Doctor Strange' },
  gotg2:       { t: '银河护卫队2', y: 2017, en: 'Guardians of the Galaxy Vol. 2' },
  thor3:       { t: '雷神3：诸神黄昏', y: 2017, en: 'Thor: Ragnarok' },
  bp:          { t: '黑豹', y: 2018, en: 'Black Panther' },
  iw:          { t: '复仇者联盟3：无限战争', y: 2018, en: 'Avengers: Infinity War' },
  ant2:        { t: '蚁人与黄蜂女', y: 2018, en: 'Ant-Man and the Wasp' },
  cm:          { t: '惊奇队长', y: 2019, en: 'Captain Marvel' },
  ae:          { t: '复仇者联盟4：终局之战', y: 2019, en: 'Avengers: Endgame' },
  loki:        { t: '洛基', y: '2021-2023', en: 'Loki' },
  wv:          { t: '旺达幻视', y: 2021, en: 'WandaVision' },
  bw:          { t: '黑寡妇', y: 2021, en: 'Black Widow' },
  shang:       { t: '尚气与十环传奇', y: 2021, en: 'Shang-Chi and the Legend of the Ten Rings' },
  hawkeye:     { t: '鹰眼', y: 2021, en: 'Hawkeye' },
  nwh:         { t: '蜘蛛侠：英雄无归', y: 2021, en: 'Spider-Man: No Way Home' },
  mom:         { t: '奇异博士2：疯狂多元宇宙', y: 2022, en: 'Doctor Strange in the Multiverse of Madness' },
  thor4:       { t: '雷神4：爱与雷霆', y: 2022, en: 'Thor: Love and Thunder' },
  wf:          { t: '黑豹2：瓦坎达万岁', y: 2022, en: 'Black Panther: Wakanda Forever' },
  gotg3:       { t: '银河护卫队3', y: 2023, en: 'Guardians of the Galaxy Vol. 3' },
  ant3:        { t: '蚁人与黄蜂女：量子狂潮', y: 2023, en: 'Ant-Man and the Wasp: Quantumania' },
  themarvels:  { t: '惊奇队长2', y: 2023, en: 'The Marvels' },
  x1:          { t: 'X战警', y: 2000, en: 'X-Men' },
  x2:          { t: 'X战警2', y: 2003, en: 'X2' },
  x3:          { t: 'X战警3：背水一战', y: 2006, en: 'X-Men: The Last Stand' },
  dpw:         { t: '死侍与金刚狼', y: 2024, en: 'Deadpool & Wolverine' },
  cap4:        { t: '美国队长4：勇敢新世界', y: 2025, en: 'Captain America: Brave New World' },
  tb:          { t: '雷霆特攻队*', y: 2025, en: 'Thunderbolts*' },
  f4:          { t: '神奇四侠：第一步', y: 2025, en: 'The Fantastic Four: First Steps' },
  visionquest: { t: '幻视任务', y: 2026, en: 'VisionQuest' },
  bnd:         { t: '蜘蛛侠：崭新之日', y: 2026, en: 'Spider-Man: Brand New Day' },
  encore:      { t: '复联4：终局之战·安可', y: 2026, en: 'Avengers: Endgame Encore' },
  doomsday:    { t: '复仇者联盟5：毁灭之日', y: 2026, en: 'Avengers: Doomsday' }
};
