// Main timeline — single source of truth for shots, title cards, captions, SFX and BGM.
// 1920x1080 @30fps, 900 frames = 30.0s. Shot boundaries sit on the fitted beat grid of
// bgm-tech-house (124.018 BPM, T=0.483800s, t0=0.253258s — see analysis/beat_data.json).
//
// Audio alignment (sound-design §4.6 / music-beat-sync §5b):
//   beat_n (film)  = BGM_START + OUTPUT_AUDIO_OFFSET_F + (SOURCE_BEAT0 + n * BEAT_INT) * 30
//   sfx.from       = round(targetPeakFrame - SOURCE_PEAK_LAG_F[src] - OUTPUT_AUDIO_OFFSET_F)
// SOURCE_BEAT0 / BEAT_INT are the untouched analysis truth. OUTPUT_AUDIO_OFFSET_F is the
// measured lag of the rendered audio track for this pipeline (Remotion 4.0.484 + AAC 48kHz mp4);
// BGM_START = round(28 - OUTPUT_AUDIO_OFFSET_F) puts source t=0 at film time 28.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FONT_SANS, TOTAL } from './theme';
import { EASE, bezier } from './lib/polish';
import { CapLine, Caption } from './lib/bits';
import { usePromoFonts } from './lib/fonts';
import { SceneOpen, SCENE_OPEN_DEFAULTS } from './scenes/S0Open';
import { SceneHero, SCENE_HERO_DEFAULTS } from './scenes/S1Hero';
import { TitleCard, SCENE_CARD_DEFAULTS } from './scenes/TitleCard';
import { SceneOverview, SCENE_OVERVIEW_DEFAULTS } from './scenes/S3Overview';
import { SceneSearch, SCENE_SEARCH_DEFAULTS } from './scenes/S4Search';
import { SceneFilter } from './scenes/S5Filter';
import { SceneEdge } from './scenes/S6Edge';
import { SceneOutro, SCENE_OUTRO_DEFAULTS } from './scenes/S7Outro';

// ───────────────────────── beat grid ─────────────────────────
export const FPS = 30;
export const SOURCE_BEAT0 = 0.2532584099311014; // analysis/beat_data.json t0 (s)
export const BEAT_INT = 0.4838003547587633; // analysis/beat_data.json T (s)  -> 124.018 BPM
export const OUTPUT_AUDIO_OFFSET_F = 1.28; // measured 2026-12-15 on remotion 4.0.484 + Chrome + h264/AAC 48k mp4: SFX probes 1.27-1.29f, BGM windows 1.27f (scripts/measure_sync.py; DESIGN.md §8.2)
export const BGM_SOURCE_START_F = 28; // design: source t=0 lands on film frame 28
export const BGM_START = Math.round(BGM_SOURCE_START_F - OUTPUT_AUDIO_OFFSET_F); // integer Sequence start
export const beatF = (n: number) => Math.round(BGM_START + OUTPUT_AUDIO_OFFSET_F + (SOURCE_BEAT0 + n * BEAT_INT) * FPS);

// ───────────────────────── shots (beat-aligned) ─────────────────────────
export const SHOTS = {
  open: { from: 0, duration: beatF(4) }, // 0-94    b4
  hero: { from: beatF(4), duration: beatF(12) - beatF(4) }, // 94-210  b12
  cardA: { from: beatF(12), duration: beatF(16) - beatF(12) }, // 210-268 b16
  overview: { from: beatF(16), duration: beatF(24) - beatF(16) }, // 268-384 b24
  search: { from: beatF(24), duration: beatF(32) - beatF(24) }, // 384-500 b32 (music drop)
  cardB: { from: beatF(32), duration: beatF(36) - beatF(32) }, // 500-558 b36
  filter: { from: beatF(36), duration: beatF(44) - beatF(36) }, // 558-674 b44
  edge: { from: beatF(44), duration: beatF(51) - beatF(44) }, // 674-776 b51
  outro: { from: beatF(51), duration: TOTAL - beatF(51) }, // 776-900
} as const;

// ───────────────────────── title cards ─────────────────────────
export const TITLE_CARDS = {
  cardA: {
    eyebrow: '01 · 全景总览',
    line1: '35 位人物，86 段关系',
    line2: '谁跟谁有过节，*一张图*看清。',
  },
  cardB: {
    eyebrow: '02 · 筛选人物',
    line1: '想只看 X 战警？',
    line2: '用「*筛选人物*」，按阵营挑人。',
  },
};

// ───────────────────────── captions (DSL: *词* = gold accent, \n = new line) ─────────────────────────
export type CaptionDef = { id: string; label: string; from: number; duration: number; text: string; fontSize: number };
export const CAPTIONS: CaptionDef[] = [
  {
    id: 'cap-overview',
    label: '字幕 · 11 个阵营',
    from: SHOTS.overview.from + 28,
    duration: SHOTS.overview.duration - 28,
    text: '*11 个阵营*，按颜色分区，一眼看清谁跟谁一伙。',
    fontSize: 58,
  },
  {
    id: 'cap-search',
    label: '字幕 · 钢铁侠没复活',
    from: SHOTS.search.from + 40,
    duration: SHOTS.search.duration - 40,
    text: '钢铁侠没复活。\n长着同一张脸的，是*毁灭博士*。',
    fontSize: 58,
  },
  {
    id: 'cap-filter',
    label: '字幕 · 选 X 战警',
    from: SHOTS.filter.from + 31,
    duration: SHOTS.filter.duration - 31,
    text: '选「X战警」，全图只剩 *7 个人、13 条关系*。',
    fontSize: 58,
  },
  {
    id: 'cap-edge',
    label: '字幕 · 点开连线',
    from: SHOTS.edge.from + 40,
    duration: SHOTS.edge.duration - 40,
    text: '点开连线，*大白话*讲清这段关系。',
    fontSize: 58,
  },
];

export const parseCaption = (text: string): CapLine[] =>
  text.split('\n').map((line) => {
    const m = line.match(/^(.*?)\*(.+?)\*(.*)$/);
    if (!m) return { text: line };
    return { text: m[1] + m[2] + m[3], accent: m[2] };
  });

// Workbench caption unit: clip-local frame drives the entry animation.
export const CaptionUnit: React.FC<{ text?: string; fontSize?: number }> = ({ text = '', fontSize = 58 }) => {
  usePromoFonts();
  const lf = useCurrentFrame();
  return <Caption lines={parseCaption(text)} lf={lf} from={0} fontSize={fontSize} />;
};
CaptionUnit.displayName = 'Caption';

// Workbench title-card unit: clip duration is injected so the fade-out follows the clip length.
export const TitleCardUnit: React.FC<
  Partial<typeof SCENE_CARD_DEFAULTS> & { duration?: number }
> = ({ duration = 58, ...style }) => <TitleCard duration={duration} {...style} />;
TitleCardUnit.displayName = 'TitleCard';

// ───────────────────────── SFX registry ─────────────────────────
// SOURCE_PEAK_LAG_F[src] = energy-peak time of the source file (audio-manifest.json
// analysis.energy_peak_seconds * 30fps). Files are Freesound CC0 previews in public/audio/sfx/.
export const SOURCE_PEAK_LAG_F: Record<string, number> = {
  'sfx/fs-653910.mp3': 0.45, // soft-hit: 0.015s
  'sfx/fs-879272.mp3': 0.45, // Low Thud: 0.015s
  'sfx/fs-842480.mp3': 0.15, // Switch-090: 0.005s
  'sfx/fs-812688.mp3': 6.45, // Whoosh 051: 0.215s
  'sfx/fs-648729.mp3': 19.05, // Cinematic Woosh 010: 0.635s
  'sfx/fs-648732.mp3': 31.35, // Cinematic Woosh 011: 1.045s
  'sfx/fs-812681.mp3': 4.95, // Whoosh 044: 0.165s
  'sfx/fs-812682.mp3': 4.65, // Whoosh 045: 0.155s
  'sfx/fs-511865.mp3': 24.15, // Riser Hit 019: 0.805s (the hit at the end of the riser)
  'sfx/fs-558238.mp3': 4.35, // Distorted Impact Short: 0.145s
  'sfx/fs-879797.mp3': 6.15, // Shine Chime: 0.205s
  'sfx/fs-880771.mp3': 3.15, // Sparkle Burst: 0.105s
  'sfx/fs-348238.mp3': 0.45, // Mech keyboard 02: 0.015s
  'sfx/fs-348239.mp3': 0.45, // Mech keyboard 01: 0.015s
  'sfx/fs-678248.mp3': 14.55, // Mouse Click: 0.485s (single click inside 1.24s file)
  'sfx/fs-632763.mp3': 2.25, // Transition Swoosh: 0.075s
  'sfx/fs-428073.mp3': 14.85, // Sub Drop Smooth: 0.495s
};

// from = target peak frame - source peak lag - output audio offset (floats until the final rounding)
export const sfxFrom = (targetPeakF: number, src: string) =>
  Math.max(0, Math.round(targetPeakF - (SOURCE_PEAK_LAG_F[src] ?? 0) - OUTPUT_AUDIO_OFFSET_F));

export type SfxCue = {
  from: number;
  src: string;
  volume: number;
  durationInFrames: number;
  label: string; // the on-screen action this cue is pinned to
};

const S = SHOTS;
const cue = (targetPeakF: number, src: string, volume: number, durationInFrames: number, label: string): SfxCue => ({
  from: sfxFrom(targetPeakF, src),
  src,
  volume,
  durationInFrames,
  label,
});

export const SFX: SfxCue[] = [
  // ── S0 open ──
  cue(S.open.from + 10, 'sfx/fs-653910.mp3', 0.5, 12, 'S0 品牌标落地 soft-hit'),
  cue(S.open.from + 34, 'sfx/fs-879797.mp3', 0.8, 72, 'S0 字标完成 / 「5」glint Shine Chime'),
  // ── S1 hero ──
  cue(S.hero.from + 1, 'sfx/fs-842480.mp3', 0.9, 10, 'S1 舞台灯推闸 Switch'),
  cue(S.hero.from + 11, 'sfx/fs-812688.mp3', 0.3, 40, 'S1 光池游走 Whoosh'),
  cue(S.hero.from + 25, 'sfx/fs-879272.mp3', 0.5, 18, 'S1 光池锁定毁灭博士 Low Thud'),
  cue(S.hero.from + 39, 'sfx/fs-648729.mp3', 0.46, 52, 'S1 3D 推近 Cinematic Woosh'),
  cue(S.hero.from + 52, 'sfx/fs-879797.mp3', 0.8, 60, 'S1 轮廓光束第一圈 Shine Chime'),
  cue(S.hero.from + 56, 'sfx/fs-812682.mp3', 0.26, 40, 'S1 注记浮起 Whoosh'),
  cue(S.hero.from + 70, 'sfx/fs-653910.mp3', 0.4, 12, 'S1 马克笔高亮 soft-hit'),
  cue(S.hero.from + 86, 'sfx/fs-558238.mp3', 0.5, 60, 'S1 主角节点归位 Impact'),
  // ── card A ──
  cue(S.cardA.from + 1, 'sfx/fs-632763.mp3', 0.42, 24, '字卡 A 入场 Transition Swoosh'),
  cue(S.cardA.from + 30, 'sfx/fs-653910.mp3', 0.32, 12, '字卡 A 强调下划线 soft-hit'),
  // ── S3 overview ──
  cue(S.overview.from + 1, 'sfx/fs-879272.mp3', 0.42, 18, 'S3 切入 X战警 特写 Low Thud'),
  cue(S.overview.from + 42, 'sfx/fs-648732.mp3', 0.42, 70, 'S3 拉远看全图 Cinematic Woosh 011'),
  cue(S.overview.from + 76, 'sfx/fs-879797.mp3', 0.85, 60, 'S3 全图落定 Shine Chime'),
  // ── S4 search ──
  cue(S.search.from + 1, 'sfx/fs-653910.mp3', 0.4, 12, 'S4 切入 soft-hit'),
  cue(S.search.from + 8, 'sfx/fs-812681.mp3', 0.34, 40, 'S4 推近搜索框 Whoosh'),
  cue(S.search.from + 15, 'sfx/fs-348239.mp3', 0.6, 12, 'S4 打字「钢」MECH-KEYBOARD-01'),
  cue(S.search.from + 21, 'sfx/fs-348238.mp3', 0.52, 12, 'S4 打字「铁」MECH-KEYBOARD-02'),
  cue(S.search.from + 27, 'sfx/fs-348239.mp3', 0.52, 12, 'S4 打字「侠」MECH-KEYBOARD-01'),
  cue(S.search.from + 32, 'sfx/fs-842480.mp3', 1.0, 10, 'S4 结果行展开 Switch'),
  cue(S.search.from + 44, 'sfx/fs-678248.mp3', 0.34, 24, 'S4 点击结果行 Mouse Click'),
  cue(S.search.from + 46, 'sfx/fs-632763.mp3', 0.5, 24, 'S4 切换档案页 Transition Swoosh'),
  cue(S.search.from + 55, 'sfx/fs-879797.mp3', 0.85, 60, 'S4 档案抽屉滑入 Shine Chime'),
  cue(S.search.from + 80, 'sfx/fs-812682.mp3', 0.34, 40, 'S4 缓推档案 Whoosh'),
  // ── card B (music drop at b32) ──
  cue(S.cardB.from, 'sfx/fs-428073.mp3', 0.1, 100, '字卡 B 音乐 drop 垫底 Sub Drop'),
  cue(S.cardB.from + 1, 'sfx/fs-632763.mp3', 0.44, 24, '字卡 B 入场 Transition Swoosh'),
  cue(S.cardB.from + 27, 'sfx/fs-653910.mp3', 0.32, 12, '字卡 B 强调下划线 soft-hit'),
  // ── S5 filter ──
  cue(S.filter.from + 1, 'sfx/fs-653910.mp3', 0.42, 12, 'S5 切入 soft-hit'),
  cue(S.filter.from + 8, 'sfx/fs-678248.mp3', 0.34, 24, 'S5 点击「筛选人物」Mouse Click'),
  cue(S.filter.from + 11, 'sfx/fs-632763.mp3', 0.5, 24, 'S5 筛选面板展开 Transition Swoosh'),
  cue(S.filter.from + 29, 'sfx/fs-678248.mp3', 0.34, 24, 'S5 点击「X战警」chip Mouse Click (b38)'),
  cue(S.filter.from + 29, 'sfx/fs-653910.mp3', 0.42, 12, 'S5 chip 选中 soft-hit'),
  cue(S.filter.from + 41, 'sfx/fs-812688.mp3', 0.5, 40, 'S5 镜头下移到命中数 Whoosh'),
  cue(S.filter.from + 58, 'sfx/fs-678248.mp3', 0.34, 24, 'S5 点击「完成」Mouse Click (b40)'),
  cue(S.filter.from + 66, 'sfx/fs-648729.mp3', 0.54, 52, 'S5 面板收起 / 拉回全图 Cinematic Woosh'),
  cue(S.filter.from + 74, 'sfx/fs-879797.mp3', 0.85, 60, 'S5 7 人重排落定 Shine Chime (b41)'),
  // ── S6 edge ──
  cue(S.edge.from + 1, 'sfx/fs-879272.mp3', 0.42, 18, 'S6 切入软肋特写 Low Thud'),
  cue(S.edge.from + 5, 'sfx/fs-812682.mp3', 0.44, 40, 'S6 推近连线 Whoosh'),
  cue(S.edge.from + 27, 'sfx/fs-812688.mp3', 0.46, 40, 'S6 光线画出 Whoosh'),
  cue(S.edge.from + 28, 'sfx/fs-879797.mp3', 0.85, 60, 'S6 光线抵达洛基 Shine Chime'),
  cue(S.edge.from + 36, 'sfx/fs-678248.mp3', 0.34, 24, 'S6 点击「冤种兄弟」标签 Mouse Click'),
  cue(S.edge.from + 36, 'sfx/fs-653910.mp3', 0.4, 12, 'S6 标签点击 soft-hit'),
  cue(S.edge.from + 37, 'sfx/fs-632763.mp3', 0.5, 24, 'S6 切换关系档案 Transition Swoosh'),
  cue(S.edge.from + 42, 'sfx/fs-879797.mp3', 0.85, 60, 'S6 关系抽屉滑入 Shine Chime'),
  cue(S.edge.from + 68, 'sfx/fs-812681.mp3', 0.44, 40, 'S6 缓推关系抽屉 Whoosh'),
  // ── S7 outro ──
  cue(S.outro.from + 10, 'sfx/fs-648729.mp3', 0.5, 52, 'S7 合影元素四方飞入 Cinematic Woosh'),
  cue(S.outro.from + 29, 'sfx/fs-511865.mp3', 0.42, 108, 'S7 riser→impact 字标落定 (b53)'),
  cue(S.outro.from + 29, 'sfx/fs-879272.mp3', 0.38, 18, 'S7 落定低频垫层 Low Thud'),
  cue(S.outro.from + 58, 'sfx/fs-880771.mp3', 0.9, 68, 'S7 金线收束 Sparkle Burst (b55)'),
];

// ───────────────────────── BGM ─────────────────────────
export const BGM_VOLUME = { quiet: 0.3, groove: 0.34, outro: 0.38 };
export const bgmVolume = (t: number) => {
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const fadeIn = interpolate(t, [0, 14], [0, 1], { ...clamp, easing: EASE.smooth });
  const level = interpolate(t, [448, 470], [BGM_VOLUME.quiet, BGM_VOLUME.groove], clamp); // film 475-497, into the drop at b32
  const outro = interpolate(t, [738, 758], [1, BGM_VOLUME.outro / BGM_VOLUME.groove], clamp); // film 765-785: lift into the outro impact (b53 = 805) so the ending is the energy peak
  const fadeOut = interpolate(t, [846, TOTAL - BGM_START], [1, 0], { ...clamp, easing: bezier(0.4, 0, 0.6, 1) }); // film 873-899
  return fadeIn * level * outro * fadeOut;
};

// ───────────────────────── composition ─────────────────────────
export const Main: React.FC<{ bgm?: boolean }> = ({ bgm = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: FONT_SANS }}>
      <Sequence from={SHOTS.open.from} durationInFrames={SHOTS.open.duration} name="S0 开场字标">
        <SceneOpen {...SCENE_OPEN_DEFAULTS} />
      </Sequence>
      <Sequence from={SHOTS.hero.from} durationInFrames={SHOTS.hero.duration} name="S1 聚光锁定">
        <SceneHero {...SCENE_HERO_DEFAULTS} />
      </Sequence>
      <Sequence from={SHOTS.cardA.from} durationInFrames={SHOTS.cardA.duration} name="字卡 A">
        <TitleCard {...SCENE_CARD_DEFAULTS} {...TITLE_CARDS.cardA} duration={SHOTS.cardA.duration} />
      </Sequence>
      <Sequence from={SHOTS.overview.from} durationInFrames={SHOTS.overview.duration} name="S3 拉远看全图">
        <SceneOverview {...SCENE_OVERVIEW_DEFAULTS} />
      </Sequence>
      <Sequence from={SHOTS.search.from} durationInFrames={SHOTS.search.duration} name="S4 搜索档案">
        <SceneSearch {...SCENE_SEARCH_DEFAULTS} />
      </Sequence>
      <Sequence from={SHOTS.cardB.from} durationInFrames={SHOTS.cardB.duration} name="字卡 B">
        <TitleCard {...SCENE_CARD_DEFAULTS} {...TITLE_CARDS.cardB} duration={SHOTS.cardB.duration} />
      </Sequence>
      <Sequence from={SHOTS.filter.from} durationInFrames={SHOTS.filter.duration} name="S5 筛选人物">
        <SceneFilter />
      </Sequence>
      <Sequence from={SHOTS.edge.from} durationInFrames={SHOTS.edge.duration} name="S6 点开连线">
        <SceneEdge />
      </Sequence>
      <Sequence from={SHOTS.outro.from} durationInFrames={SHOTS.outro.duration} name="S7 合影收尾">
        <SceneOutro {...SCENE_OUTRO_DEFAULTS} />
      </Sequence>

      {/* captions (overlay track above all shots) */}
      {CAPTIONS.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.duration} name={c.label}>
          <CaptionUnit text={c.text} fontSize={c.fontSize} />
        </Sequence>
      ))}

      {/* SFX */}
      {SFX.map((s, i) => (
        <Sequence key={`sfx-${i}`} from={s.from} durationInFrames={s.durationInFrames} name={`SFX · ${s.label}`} layout="none">
          <Audio src={staticFile(`audio/${s.src}`)} volume={s.volume} />
        </Sequence>
      ))}

      {/* BGM — separately gated by the `bgm` inputProp (two deliverables from one timeline) */}
      {bgm ? (
        <Sequence from={BGM_START} durationInFrames={TOTAL - BGM_START} name="BGM · tech-house" layout="none">
          <Audio src={staticFile('audio/bgm.mp3')} volume={bgmVolume} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
