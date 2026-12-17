// S7 · 发布会合影收尾 (776-900f, 124f) — adapted from card outro-group-photo-launch:
// every feature shown earlier flies in from four sides as a real capture cutout (brand, search pill,
// stats, Tony drawer, filter panel, Doom node, edge snapshot, phone, filter rail) with overshoot +
// directional SpeedBlur -> crane tilt settles -> brand mark + wordmark letterpress -> gold rule
// with extension lines -> tagline -> mono spec line -> hold -> final fade. Riser hits at lf 29 (b53),
// sparkle at lf 58 (b55).
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FONT_MONO, FONT_SANS, layoutData } from '../theme';
import { EASE, Grain, SpeedBlur, bezier, ramp, velocity } from '../lib/polish';
import { BrandMarkTile } from '../lib/bits';
import { usePromoFonts } from '../lib/fonts';

export const OUTRO_DURATION = 124;
export const SCENE_OUTRO_DEFAULTS = {
  wordmark: '复联5 人物关系图谱',
  tagline: '开画前，先把人认全。',
  micro: `AVENGERS: DOOMSDAY · ${layoutData.counts.nodes} 人物 · ${layoutData.counts.edges} 关系 · ${layoutData.counts.factions} 阵营`,
  wordmarkSize: 112,
  taglineSize: 46,
  microSize: 36,
};
type Props = Partial<typeof SCENE_OUTRO_DEFAULTS>;

const FLY_EASE = bezier(0.34, 1.4, 0.44, 1);
const CRANE_EASE = bezier(0.3, 0, 0.2, 1);
const GLYPH_EASE = bezier(0.2, 0.75, 0.3, 1);

type FlyEl = {
  key: string;
  kind: 'img' | 'doom';
  src?: string;
  w: number;
  h: number;
  cx: number;
  cy: number;
  rot: number;
  dx: number;
  dy: number;
  radius: number;
  cue: number;
};

// render order = cue order (later arrivals stack on top)
const ELS: FlyEl[] = [
  { key: 'brand', kind: 'img', src: 'textures/cut-brand.png', w: 253, h: 51.5, cx: 960, cy: 150, rot: 0, dx: 0, dy: -300, radius: 18, cue: 2 },
  { key: 'search', kind: 'img', src: 'textures/cut-search-pill.png', w: 360, h: 34.6, cx: 360, cy: 268, rot: -3, dx: -560, dy: -180, radius: 18, cue: 4 },
  { key: 'stats', kind: 'img', src: 'textures/cut-stats.png', w: 168, h: 46, cx: 1565, cy: 262, rot: 2.5, dx: 520, dy: -200, radius: 23, cue: 6 },
  { key: 'drawer', kind: 'img', src: 'textures/crop-drawer-tony-top.png', w: 232, h: 177.2, cx: 190, cy: 566, rot: -4.5, dx: -540, dy: 60, radius: 20, cue: 8 },
  { key: 'panel', kind: 'img', src: 'textures/hi-filter-panel-xmen.png', w: 150, h: 248.5, cx: 1738, cy: 560, rot: 3.5, dx: 520, dy: 40, radius: 18, cue: 10 },
  { key: 'doom', kind: 'doom', w: 150, h: 150, cx: 258, cy: 882, rot: 0, dx: -420, dy: 300, radius: 999, cue: 12 },
  { key: 'edge', kind: 'img', src: 'textures/crop-edge-snapshot.png', w: 250, h: 109, cx: 632, cy: 926, rot: -2, dx: -120, dy: 320, radius: 16, cue: 14 },
  { key: 'mobile', kind: 'img', src: 'textures/mobile.png', w: 96, h: 207.8, cx: 1642, cy: 884, rot: 4, dx: 420, dy: 280, radius: 18, cue: 16 },
  { key: 'rail', kind: 'img', src: 'textures/cut-filter-rail.png', w: 330, h: 26.9, cx: 1228, cy: 952, rot: 1.5, dx: 160, dy: 320, radius: 14, cue: 18 },
];

const DUST = Array.from({ length: 20 }, (_, i) => ({
  x: (i * 439 + 137) % 1920,
  y0: (i * 613 + 271) % 1080,
  rise: 0.3 + (i % 5) * 0.11,
  swayAmp: 9 + (i % 4) * 5,
  swayFreq: 0.022 + (i % 3) * 0.008,
  phase: (i * 0.83) % (Math.PI * 2),
  size: 2.4 + (i % 3) * 0.9,
  opacity: 0.32 + ((i * 7) % 5) * 0.08,
}));
const BOKEH = Array.from({ length: 6 }, (_, i) => ({
  x: (i * 701 + 260) % 1920,
  y0: (i * 389 + 640) % 1080,
  rise: 0.55 + (i % 3) * 0.2,
  size: 14 + (i % 3) * 7,
  opacity: 0.1 + (i % 2) * 0.06,
}));

export const SceneOutro: React.FC<Props> = ({
  wordmark = SCENE_OUTRO_DEFAULTS.wordmark,
  tagline = SCENE_OUTRO_DEFAULTS.tagline,
  micro = SCENE_OUTRO_DEFAULTS.micro,
  wordmarkSize = 112,
  taglineSize = 46,
  microSize = SCENE_OUTRO_DEFAULTS.microSize,
}) => {
  usePromoFonts();
  const lf = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

  // closing fade (explicit dark ink colour, last frame fully dark)
  const fadeOut = 1 - ramp(lf, OUTRO_DURATION - 10, 10, EASE.exit);

  const blurBack = interpolate(lf, [0, 24], [10, 22], { ...clamp, easing: bezier(0.4, 0, 0.4, 1) });
  const bgIn = ramp(lf, 0, 18, EASE.out);

  const recede = interpolate(lf, [44, 54], [0, 1], clamp);

  // crane on the whole group-photo layer
  const craneT = interpolate(lf, [0, 40], [0, 1], { ...clamp, easing: CRANE_EASE });
  const pushT = ramp(lf, 36, OUTRO_DURATION - 36, EASE.smooth);
  const camScale = 1.06 - 0.06 * craneT + 0.035 * pushT;
  const camTilt = 4 * (1 - craneT);

  // opening light sweep
  const sweepX = interpolate(lf, [2, 14], [-700, 2020], { ...clamp, easing: bezier(0.4, 0, 0.6, 1) });
  const sweepOpacity = interpolate(lf, [2, 5, 11, 14], [0, 0.12, 0.12, 0], clamp);

  // stage light behind the wordmark
  const stageLight = interpolate(lf, [28, 36, 46], [0, 0.75, 0.5], clamp);

  // wordmark
  const markT = ramp(lf, 28, 9, GLYPH_EASE);
  const glyphs = wordmark.split('');
  let gi = -1;
  const rule = ramp(lf, 46, 12, bezier(0.3, 0, 0.2, 1));
  const ruleExt = interpolate(lf, [46, 54], [0, 1], { ...clamp, easing: bezier(0.3, 0, 0.2, 1) });
  const ruleExtFade = interpolate(lf, [54, 60], [1, 0], clamp);
  const tagT = ramp(lf, 54, 12, EASE.out);
  const microT = ramp(lf, 60, 12, EASE.out);


  return (
    <AbsoluteFill style={{ background: '#05070B' }}>
      <AbsoluteFill style={{ opacity: fadeOut, background: C.bg0 }}>
        {/* ── crane layer: backdrop + flying capture cutouts ── */}
        <AbsoluteFill style={{ transform: `perspective(1400px) rotateX(${camTilt.toFixed(3)}deg) scale(${camScale.toFixed(4)})`, transformOrigin: '50% 45%' }}>
          <AbsoluteFill style={{ opacity: bgIn }}>
            <Img src={staticFile('textures/bg-empty.png')} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover' }} />
            <Img
              src={staticFile('textures/graph-default.png')}
              style={{
                position: 'absolute',
                inset: 0,
                width: 1920,
                height: 1080,
                objectFit: 'cover',
                filter: `blur(${blurBack.toFixed(2)}px) saturate(1.15)`,
                transform: 'scale(1.08)',
                opacity: 0.62,
              }}
            />
            {/* deep scrim so the group photo reads on top */}
            <AbsoluteFill
              style={{
                background:
                  'radial-gradient(ellipse 72% 68% at 50% 47%, rgba(9,11,16,0.5) 0%, rgba(9,11,16,0.76) 58%, rgba(9,11,16,0.94) 100%)',
              }}
            />
            {/* faction tints: blue lower-left, red lower-right, gold centre */}
            <AbsoluteFill style={{ background: 'radial-gradient(700px 520px at 8% 88%, rgba(59,130,246,0.16) 0%, rgba(59,130,246,0) 70%)' }} />
            <AbsoluteFill style={{ background: 'radial-gradient(700px 520px at 92% 86%, rgba(239,68,68,0.13) 0%, rgba(239,68,68,0) 70%)' }} />
          </AbsoluteFill>

          {/* flying elements */}
          {ELS.map((el) => {
            if (lf < el.cue) return null;
            const t = interpolate(lf, [el.cue, el.cue + 12], [0, 1], { ...clamp, easing: FLY_EASE });
            const opacity = interpolate(lf, [el.cue, el.cue + 3], [0, 1], clamp);
            const x = el.dx * (1 - t);
            const y = el.dy * (1 - t);
            const rot = el.rot * (2 - t);
            const scale = 1.12 - 0.12 * t;
            const air = Math.max(0, 1 - t);
            const shadow =
              air > 0.01
                ? `0 ${10 + 26 * air}px ${24 + 46 * air}px rgba(0,0,0,${0.34 + 0.24 * air}), 0 2px 6px rgba(0,0,0,0.3)`
                : '0 14px 30px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)';
            const posAt = (fr: number) => {
              const tt = interpolate(fr, [el.cue, el.cue + 12], [0, 1], { ...clamp, easing: FLY_EASE });
              return [el.dx * (1 - tt), el.dy * (1 - tt)];
            };
            const vx = velocity((fr) => posAt(fr)[0], lf);
            const vy = velocity((fr) => posAt(fr)[1], lf);
            const land = interpolate(lf, [el.cue + 9, el.cue + 12, el.cue + 16], [0, 1, 0], clamp);
            const isDoom = el.kind === 'doom';
            return (
              <SpeedBlur key={el.key} vx={vx} vy={vy} amount={0.3} max={22}>
                <div
                  style={{
                    position: 'absolute',
                    left: el.cx - el.w / 2,
                    top: el.cy - el.h / 2,
                    width: el.w,
                    height: el.h,
                    transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${(scale * (1 - 0.015 * land)).toFixed(4)})`,
                    transformOrigin: 'center center',
                    borderRadius: el.radius,
                    overflow: 'hidden',
                    background: isDoom ? '#111625' : '#0B0F18',
                    boxShadow: isDoom
                      ? `0 0 0 3px ${C.red}, 0 0 42px 6px rgba(239,68,68,0.55), ${shadow}`
                      : shadow,
                    opacity: opacity * (1 - 0.12 * recede),
                    filter: `saturate(${(1 - 0.08 * recede).toFixed(3)})`,
                  }}
                >
                  <Img
                    src={staticFile(isDoom ? 'textures/avatars/doom.jpeg' : el.src!)}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </SpeedBlur>
            );
          })}
        </AbsoluteFill>

        {/* gold dust + bokeh in front of the group photo */}
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          {DUST.map((d, i) => {
            const y = (((d.y0 - lf * d.rise) % 1080) + 1080) % 1080;
            const x = d.x + Math.sin(lf * d.swayFreq + d.phase) * d.swayAmp;
            const twinkle = 0.7 + 0.3 * Math.sin(lf * 0.21 + d.phase * 3);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  width: d.size,
                  height: d.size,
                  borderRadius: '50%',
                  background: 'rgba(253,224,150,0.95)',
                  opacity: d.opacity * twinkle * ramp(lf, 4, 16, EASE.out),
                  boxShadow: `0 0 ${d.size * 2.5}px ${d.size * 0.6}px rgba(251,191,36,0.55)`,
                }}
              />
            );
          })}
          {BOKEH.map((b, i) => {
            const y = ((((b.y0 - lf * b.rise) % 1180) + 1180) % 1180) - 50;
            return (
              <div
                key={`b${i}`}
                style={{
                  position: 'absolute',
                  left: b.x,
                  top: y,
                  width: b.size,
                  height: b.size,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(253,230,138,0.9) 0%, rgba(253,230,138,0.35) 55%, rgba(253,230,138,0) 72%)',
                  opacity: b.opacity * ramp(lf, 8, 20, EASE.out),
                  filter: 'blur(2px)',
                }}
              />
            );
          })}
        </AbsoluteFill>

        {/* opening light sweep */}
        {sweepOpacity > 0 ? (
          <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay' }}>
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: sweepX - 300,
                width: 600,
                background: 'linear-gradient(90deg, rgba(255,244,224,0), rgba(255,244,224,1) 50%, rgba(255,244,224,0))',
                opacity: sweepOpacity,
              }}
            />
          </AbsoluteFill>
        ) : null}

        {/* stage light behind the wordmark */}
        {stageLight > 0.001 ? (
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              background: 'radial-gradient(820px 400px at 960px 498px, rgba(253,230,138,0.26) 0%, rgba(245,158,11,0.13) 45%, rgba(245,158,11,0) 75%)',
              opacity: stageLight,
              mixBlendMode: 'screen',
            }}
          />
        ) : null}

        {/* wordmark sign-off */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, paddingTop: 400, textAlign: 'center', pointerEvents: 'none' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              fontFamily: FONT_SANS,
              fontSize: wordmarkSize,
              fontWeight: 900,
              lineHeight: 1.1,
              color: '#F8FAFC',
              letterSpacing: '0.012em',
              textShadow: '0 2px 0 rgba(255,255,255,0.06), 0 18px 44px rgba(0,0,0,0.6)',
            }}
          >
            <div
              style={{
                opacity: markT,
                transform: `translateY(${((1 - markT) * 28).toFixed(2)}px) scale(${(1.35 - 0.35 * markT).toFixed(4)})`,
                filter: markT < 0.995 ? `blur(${((1 - markT) * 8).toFixed(2)}px)` : undefined,
                display: 'flex',
              }}
            >
              <BrandMarkTile size={104} glow={1.3} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {glyphs.map((ch, idx) => {
                if (ch === ' ') return <span key={idx} style={{ display: 'inline-block', width: '0.28em' }} />;
                gi += 1;
                const delay = Math.round(30 + gi * 1.8);
                const t = ramp(lf, delay, 8, GLYPH_EASE);
                const isFive = ch === '5';
                return (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-block',
                      whiteSpace: 'pre',
                      opacity: t,
                      transform: `translateY(${((1 - t) * 28).toFixed(2)}px) scale(${(1.35 - 0.35 * t).toFixed(4)})`,
                      filter: t < 0.995 ? `blur(${((1 - t) * 8).toFixed(2)}px)` : undefined,
                    }}
                  >
                    {isFive ? (
                      <span
                        style={{
                          display: 'inline-block',
                          background: 'linear-gradient(180deg, #FDE68A 0%, #FBBF24 46%, #F59E0B 100%)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                          paddingRight: '0.03em',
                          textShadow: 'none',
                        }}
                      >
                        {ch}
                      </span>
                    ) : (
                      ch
                    )}
                  </span>
                );
              })}
            </div>
          </div>

          {/* gold rule + extension lines */}
          <div style={{ position: 'relative', height: 6, width: 240, margin: '32px auto 0' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 3,
                background: 'linear-gradient(90deg, #FDE68A 0%, #F59E0B 100%)',
                transform: `scaleX(${rule.toFixed(4)})`,
                boxShadow: '0 0 20px rgba(251,191,36,0.5)',
              }}
            />
            {ruleExt > 0 && ruleExtFade > 0 ? (
              <>
                <div style={{ position: 'absolute', top: 2.5, height: 1, right: '100%', width: 190 * ruleExt, background: 'rgba(253,230,138,0.75)', opacity: ruleExtFade }} />
                <div style={{ position: 'absolute', top: 2.5, height: 1, left: '100%', width: 190 * ruleExt, background: 'rgba(253,230,138,0.75)', opacity: ruleExtFade }} />
              </>
            ) : null}
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: taglineSize,
              fontWeight: 700,
              letterSpacing: '0.02em',
              color: C.text,
              marginTop: 30,
              opacity: tagT,
              transform: `translateY(${((1 - tagT) * 8).toFixed(2)}px)`,
              textShadow: '0 2px 16px rgba(0,0,0,0.6)',
            }}
          >
            {tagline}
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: microSize,
              fontWeight: 400,
              letterSpacing: '0.14em',
              color: C.text2,
              marginTop: 22,
              opacity: microT,
              transform: `translateY(${((1 - microT) * 6).toFixed(2)}px)`,
              whiteSpace: 'pre',
            }}
          >
            {micro}
          </div>
        </div>

        <Grain opacity={0.07} blend="soft-light" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
