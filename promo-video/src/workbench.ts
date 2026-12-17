// Workbench manifest — how the film decomposes into editable clips.
//
// The shotcraft workbench (`node workbench/scripts/open.mjs <this project>`) reads
// `WORKBENCH` and rebuilds the film as tracks: shots / captions / SFX / BGM, each unit
// exactly where its <Sequence> sits in Main.tsx. Every table here is imported from
// Main.tsx, so editing the timeline there moves the workbench too — no second copy.
//
// Editable properties per unit come from `schema` (text / color / number / select /
// boolean fields; see workbench/src/cards/types.ts PropField). Each scene exports its
// `*_DEFAULTS` (copy, sizes, palette) and reads them as props with defaults, so the
// schema defaults below are the same object the scene renders with. Motion timing
// (cues, eases, camera keys) is deliberately NOT exposed.
import type { FC } from 'react';
import {
  BGM_START, BGM_VOLUME, CAPTIONS, CaptionUnit, Main, SFX, SHOTS, TITLE_CARDS, TitleCardUnit,
} from './Main';
import { TOTAL } from './theme';
import { SceneOpen, SCENE_OPEN_DEFAULTS } from './scenes/S0Open';
import { SceneHero, SCENE_HERO_DEFAULTS } from './scenes/S1Hero';
import { SCENE_CARD_DEFAULTS } from './scenes/TitleCard';
import { SceneOverview, SCENE_OVERVIEW_DEFAULTS } from './scenes/S3Overview';
import { SceneSearch, SCENE_SEARCH_DEFAULTS } from './scenes/S4Search';
import { SceneFilter } from './scenes/S5Filter';
import { SceneEdge } from './scenes/S6Edge';
import { SceneOutro, SCENE_OUTRO_DEFAULTS } from './scenes/S7Outro';

// —— schema field helpers (plain data; shape = workbench PropField) ——
type Field = Record<string, unknown> & { type: string; key: string; label: string; default: unknown };
const text = (key: string, label: string, def: string): Field => ({ type: 'text', key, label, default: def });
const textarea = (key: string, label: string, def: string): Field => ({ type: 'textarea', key, label, default: def });
const color = (key: string, label: string, def: string): Field => ({ type: 'color', key, label, default: def });
const size = (key: string, label: string, def: number, min: number, max: number): Field => ({
  type: 'slider', key, label, default: def, min, max, step: 1, unit: 'px',
});

// —— schemas: one per parametrized component; defaults come straight from the *_DEFAULTS objects ——
const D = {
  open: SCENE_OPEN_DEFAULTS,
  hero: SCENE_HERO_DEFAULTS,
  card: SCENE_CARD_DEFAULTS,
  overview: SCENE_OVERVIEW_DEFAULTS,
  search: SCENE_SEARCH_DEFAULTS,
  outro: SCENE_OUTRO_DEFAULTS,
};

const SCHEMAS = {
  open: [
    text('wordmark', '字标', D.open.wordmark),
    size('wordmarkSize', '字标字号', D.open.wordmarkSize, 80, 180),
    text('kicker', '眉题（打字机）', D.open.kicker),
    size('kickerSize', '眉题字号', D.open.kickerSize, 18, 48),
  ],
  hero: [
    text('noteLine1', '悬浮批注 · 上行', D.hero.noteLine1),
    text('noteLine2', '悬浮批注 · 下行（金色高亮）', D.hero.noteLine2),
    size('noteSize', '批注字号', D.hero.noteSize, 28, 64),
  ],
  card: [
    text('eyebrow', '眉题', D.card.eyebrow),
    text('line1', '大字第一行', D.card.line1),
    textarea('line2', '大字第二行（*词* = 金色强调）', D.card.line2),
    size('fontSize', '大字字号', D.card.fontSize, 72, 160),
    color('gold', '强调色', D.card.gold),
  ],
  overview: [text('chipText', '阵营浮标文案', D.overview.chipText)],
  search: [text('query', '搜索框输入的词', D.search.query)],
  outro: [
    text('wordmark', '字标', D.outro.wordmark),
    size('wordmarkSize', '字标字号', D.outro.wordmarkSize, 72, 160),
    text('tagline', '副标', D.outro.tagline),
    size('taglineSize', '副标字号', D.outro.taglineSize, 28, 72),
    text('micro', '底部等宽小字', D.outro.micro),
    size('microSize', '小字字号', D.outro.microSize, 20, 48),
  ],
  cardUnit: [
    text('eyebrow', '眉题', D.card.eyebrow),
    text('line1', '大字第一行', D.card.line1),
    textarea('line2', '大字第二行（*词* = 金色强调）', D.card.line2),
    size('fontSize', '大字字号', D.card.fontSize, 72, 160),
    color('gold', '强调色', D.card.gold),
  ],
  caption: [
    textarea('text', '字幕文案（*词* = 金色强调，换行 = 第二行）', ''),
    size('fontSize', '字幕字号', 58, 36, 84),
  ],
};

type ShotKey = keyof typeof SHOTS;
const scene = <T extends Record<string, unknown>>(
  key: ShotKey, label: string, component: FC<Partial<T>>, defaults: T, schema: Field[],
) => ({
  id: key,
  label,
  from: SHOTS[key].from,
  duration: SHOTS[key].duration,
  component: component as FC<Record<string, unknown>>,
  props: { ...defaults },
  schema,
});

const title = (key: 'cardA' | 'cardB', label: string) => ({
  id: key,
  label,
  from: SHOTS[key].from,
  duration: SHOTS[key].duration,
  component: TitleCardUnit as FC<Record<string, unknown>>,
  props: { ...D.card, ...TITLE_CARDS[key] },
  schema: SCHEMAS.cardUnit,
  durationProp: 'duration',
  cardId: 'title-card',
  cardName: '引导字卡',
  accent: D.card.gold,
});

const AVENGERS_WORKBENCH = {
  name: '复联5 人物关系图谱 · 30s promo',
  fps: 30,
  width: 1920,
  height: 1080,
  total: TOTAL,
  background: '#090B10',
  shots: [
    scene('open', 'S0 开场字标', SceneOpen, D.open, SCHEMAS.open),
    scene('hero', 'S1 聚光锁定毁灭博士', SceneHero, D.hero, SCHEMAS.hero),
    title('cardA', '字卡① 全景总览'),
    scene('overview', 'S2 拉远看全图', SceneOverview, D.overview, SCHEMAS.overview),
    scene('search', 'S3 搜索档案', SceneSearch, D.search, SCHEMAS.search),
    title('cardB', '字卡② 筛选人物'),
    scene('filter', 'S4 筛选 X 战警', SceneFilter, {}, []),
    scene('edge', 'S5 点开连线档案', SceneEdge, {}, []),
    scene('outro', 'S6 合影收尾', SceneOutro, D.outro, SCHEMAS.outro),
  ],
  transitions: [],
  captions: CAPTIONS.map((c) => ({
    id: c.id,
    label: c.label,
    from: c.from,
    duration: c.duration,
    component: CaptionUnit as FC<Record<string, unknown>>,
    props: { text: c.text, fontSize: c.fontSize },
    schema: SCHEMAS.caption,
    durationProp: 'duration',
    cardId: 'caption',
    cardName: '字幕条',
  })),
  overlays: [],
  sfx: SFX.map((s) => ({
    from: s.from,
    duration: s.durationInFrames,
    src: `audio/${s.src}`,
    volume: s.volume,
  })),
  bgm: [
    {
      from: BGM_START,
      duration: TOTAL - BGM_START,
      src: 'audio/bgm.mp3',
      volume: BGM_VOLUME.groove,
    },
  ],
  // z-order of the overlay layers, top → bottom (captions sit above all shots in Main.tsx)
  order: ['transitions', 'captions', 'overlays'] as const,
  // the untouched film, registered in the workbench Studio as `ProjOriginal` for parity comparison
  original: Main as FC<Record<string, unknown>>,
};
export const WORKBENCH = AVENGERS_WORKBENCH;
