// S1 · 聚光锁定 (94-210f, 116f) — adapted from card spotlight-hero-card:
// dark theatre -> lamp flicker on -> warm pool sweeps 3 stations -> locks on 毁灭博士 ->
// 3D push to an oblique close-up (layout-level zoom) -> hero node rises & hovers ->
// two gold ring-beam laps -> 3D page-space annotation with marker highlight ->
// reseat with landing impact -> 30f hold.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FONT_SANS, layoutData } from '../theme';
import { CamKey, PageCam, camAt } from '../lib/PageCam';
import { EASE, Grain, bezier, ramp } from '../lib/polish';
import { Motes } from '../lib/bits';
import { usePromoFonts } from '../lib/fonts';

export const HERO_DURATION = 116;
export const SCENE_HERO_DEFAULTS = {
  noteLine1: '毁灭博士一个人，',
  noteLine2: '连着 13 条关系。',
  noteSize: 42,
};
type Props = Partial<typeof SCENE_HERO_DEFAULTS>;

const N = layoutData.default.nodes as Record<string, { cx: number; cy: number; r: number }>;
const DOOM = N.doom;
const LAMP = '255,238,212';
const WARM_BG = '9,11,16';

// ── beat sheet (scene-local frames) ──
const PUSH0 = 25;
const PUSH1 = 39;
const RISE0 = 38;
const RISE1 = 48;
const RESEAT0 = 70;
const LAND = 86;

const PUSH_EASE = bezier(0.35, 0, 0.2, 1);
const POP_EASE = bezier(0.2, 1.25, 0.3, 1);
const RESEAT_EASE = bezier(0.4, 0, 0.3, 1.05);

// focal point of the pushed shot: a little left of Doom so the hero sits right of centre
const FOCUS_DX = 150;
const CAM: CamKey[] = [
  { frame: 0, cx: 960, cy: 540, zoom: 1, rotX: 0, rotY: 0, rotZ: 0, persp: 1200 },
  { frame: PUSH0, cx: 960, cy: 540, zoom: 1, rotX: 0, rotY: 0, rotZ: 0, persp: 1200 },
  { frame: PUSH1, cx: DOOM.cx - FOCUS_DX, cy: DOOM.cy - 10, zoom: 2.15, rotX: 7, rotY: 30, rotZ: 1.5, persp: 1200 },
  { frame: HERO_DURATION, cx: DOOM.cx - FOCUS_DX, cy: DOOM.cy - 10, zoom: 2.15, rotX: 7, rotY: 30, rotZ: 1.5, persp: 1200 },
];

// pushed-shot screen position of Doom (for the light pool): solved from the same camera math
const PUSHED_SPOT = { x: 67.4, y: 54.5 };
const LOCK_SPOT = { x: (DOOM.cx / 1920) * 100, y: (DOOM.cy / 1080) * 100 };

// second camera plane (transparent) that carries the self-luminous 3D annotation above the lighting
const NoteCam: React.FC<{ frame: number; children: React.ReactNode }> = ({ frame, children }) => {
  const c = camAt(CAM, frame, PUSH_EASE);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, perspective: `${c.persp * c.zoom}px`, perspectiveOrigin: '960px 540px' }}>
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            zoom: c.zoom,
            transform: `translate(${960 / c.zoom - c.cx}px, ${540 / c.zoom - c.cy}px) rotateY(${c.rotY}deg) rotateX(${c.rotX}deg) rotateZ(${c.rotZ}deg)`,
            transformOrigin: `${c.cx}px ${c.cy}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneHero: React.FC<Props> = ({
  noteLine1 = SCENE_HERO_DEFAULTS.noteLine1,
  noteLine2 = SCENE_HERO_DEFAULTS.noteLine2,
  noteSize = SCENE_HERO_DEFAULTS.noteSize,
}) => {
  usePromoFonts();
  const lf = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

  // ── lamp on: bright -> dip -> steady ──
  const lamp = interpolate(lf, [1, 3, 4, 6], [0, 1, 0.62, 1], clamp);
  const pushT = ramp(lf, PUSH0, PUSH1 - PUSH0, PUSH_EASE);

  // ── light pool: 3 stations -> lock -> follow the push ──
  const ST = [3, 8, 12, 15, 19, PUSH0, PUSH1, HERO_DURATION];
  const spotX = interpolate(lf, ST, [22, 22, 72, 72, 34, 34, LOCK_SPOT.x, PUSHED_SPOT.x], { ...clamp, easing: EASE.smooth });
  const spotY = interpolate(lf, ST, [28, 28, 34, 34, 64, 64, LOCK_SPOT.y, PUSHED_SPOT.y], { ...clamp, easing: EASE.smooth });
  const poolBase = interpolate(lf, [19, PUSH0, PUSH1], [430, 310, 370], { ...clamp, easing: EASE.swift });
  const pulse = interpolate(lf, [PUSH0, PUSH0 + 4, PUSH0 + 10], [0, 0.07, 0], clamp);
  const breathe = 1 + 0.012 * Math.sin((lf - LAND) / 14) * ramp(lf, LAND, 20, EASE.out);
  const poolRx = poolBase * (1 + pulse) * breathe;
  const poolRy = poolBase * interpolate(lf, [PUSH0, PUSH1], [0.8, 0.96], clamp) * (1 + pulse) * breathe;
  const dark = interpolate(lf, [0, PUSH0, PUSH1], [0.9, 0.92, 0.94], clamp);
  const px = (spotX / 100) * 1920;
  const py = (spotY / 100) * 1080;

  // ── hero node: rise -> hover -> reseat ──
  const rise = interpolate(lf, [RISE0, RISE1], [0, 1], { ...clamp, easing: POP_EASE });
  const reseat = interpolate(lf, [RESEAT0, LAND], [0, 1], { ...clamp, easing: RESEAT_EASE });
  const lift = rise * (1 - reseat);
  const bob = Math.sin(((lf - RISE1) / 40) * Math.PI * 2) * 3 * lift;
  const z = 4 + 44 * lift + bob;
  const press = interpolate(lf, [LAND - 4, LAND - 1, LAND], [1, 0.994, 1], clamp);
  const landed = lf >= LAND;
  const landPulse = interpolate(lf, [LAND - 4, LAND, LAND + 14], [0, 1, 0], clamp);

  // ring beams: lap1 fast & bright, lap2 slow & weaker
  const beam1Prog = interpolate(lf, [50, 62], [0, 1], { ...clamp, easing: EASE.linear });
  const beam1On = lf >= 49 && lf <= 63;
  const beam2Prog = ramp(lf, 66, 16, EASE.swift);
  const beam2On = lf >= 65 && lf <= 83;
  const beamTrail = interpolate(lf, [82, 93], [0.4, 0], clamp);

  // ── annotation ──
  const noteIn = ramp(lf, 50, 14, EASE.out);
  const noteSettle = interpolate(lf, [RESEAT0 - 4, LAND], [0, 1], { ...clamp, easing: RESEAT_EASE });
  const noteZ = 4 + (72 + Math.sin(((lf - 50) / 44) * Math.PI * 2) * 3) * (1 - noteSettle);
  const hl = ramp(lf, 62, 12, EASE.swift);

  const R = DOOM.r * 1.06;
  const heroScale = (1 + 0.08 * lift) * press;
  const NOTE_LEFT = DOOM.cx - 408;
  const NOTE_TOP = DOOM.cy - 98;

  // volumetric cone
  const sx = px + 400;
  const sy = -700;
  const coneW = poolRx * 0.58;
  const cone = `${sx - 24}px ${sy}px, ${sx + 24}px ${sy}px, ${px + coneW}px ${py}px, ${px - coneW}px ${py}px`;
  const coneOn = lamp * (1 - 0.5 * ramp(lf, PUSH0, 18, EASE.smooth));
  const bw = 2 * R + 30;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <PageCam src="textures/hi-graph-default.png" keys={CAM} ease={PUSH_EASE} bg={C.bg1}>
        {/* slot patch: hides the page's own Doom node under the floating hero (page-space, z=1) */}
        <div
          style={{
            position: 'absolute',
            left: DOOM.cx - 78,
            top: DOOM.cy - 78,
            width: 156,
            height: 196,
            borderRadius: '50%',
            background: '#0B0F18',
            boxShadow: '0 0 30px 24px #0B0F18',
            transform: 'translateZ(1px)',
          }}
        />
        {/* soft shadow cast on the page when the hero floats */}
        <div
          style={{
            position: 'absolute',
            left: DOOM.cx - 70 - 14 * lift,
            top: DOOM.cy - 70 + 20 * lift,
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0) 72%)',
            filter: 'blur(8px)',
            opacity: 0.65 * lift,
            transform: 'translateZ(1.5px)',
          }}
        />
        {/* slot ring: breathing gold outline while the hero is away + landing pulse */}
        <div
          style={{
            position: 'absolute',
            left: DOOM.cx - 54,
            top: DOOM.cy - 54,
            width: 108,
            height: 108,
            borderRadius: '50%',
            boxSizing: 'border-box',
            border: `1.5px solid ${C.goldBar}`,
            opacity: Math.min(1, 0.42 * lift + landPulse * 0.75),
            boxShadow: landPulse > 0.02 ? `0 0 ${(30 * landPulse).toFixed(1)}px rgba(251,191,36,0.85)` : undefined,
            transform: `translateZ(1.5px) scale(${(1 + 0.35 * landPulse).toFixed(3)})`,
            transformOrigin: 'center center',
          }}
        />

        {/* floating hero node */}
        <div style={{ position: 'absolute', left: DOOM.cx, top: DOOM.cy, width: 0, height: 0, transformStyle: 'preserve-3d' }}>
          <div
            style={{
              position: 'absolute',
              left: -R,
              top: -R,
              width: 2 * R,
              height: 2 * R,
              transformStyle: 'preserve-3d',
              transform: `translateZ(${z.toFixed(2)}px) scale(${heroScale.toFixed(4)})`,
            }}
          >
            {/* faction halo */}
            <div
              style={{
                position: 'absolute',
                left: -R * 0.95,
                top: -R * 0.95,
                width: R * 3.9,
                height: R * 3.9,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(239,68,68,0.5) 0%, rgba(239,68,68,0.24) 38%, rgba(239,68,68,0) 70%)',
                opacity: 0.42 + 0.58 * lift,
              }}
            />
            {/* avatar in faction ring */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                overflow: 'hidden',
                boxShadow: '0 0 0 2.5px #EF4444, 0 0 26px 4px rgba(239,68,68,0.65), inset 0 0 0 1px rgba(255,255,255,0.25)',
              }}
            >
              <Img src={staticFile('textures/avatars/doom.jpeg')} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.3), inset 0 -16px 18px -10px rgba(0,0,0,0.55)',
                pointerEvents: 'none',
              }}
            />
            {/* hover sheen (top-right warm light) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: `linear-gradient(210deg, rgba(${LAMP},0.32) 0%, rgba(${LAMP},0) 42%, rgba(10,8,6,0.12) 100%)`,
                opacity: lift,
                pointerEvents: 'none',
              }}
            />
            {/* name label */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 2 * R + 2,
                width: 172,
                height: 44,
                transform: 'translateX(-50%)',
                background: 'radial-gradient(ellipse at 50% 50%, rgba(9,11,16,0.96) 0%, rgba(9,11,16,0.86) 55%, rgba(9,11,16,0) 100%)',
                opacity: rise,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 2 * R + 8,
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
                fontFamily: FONT_SANS,
                fontSize: 17.5,
                fontWeight: 700,
                letterSpacing: '0.02em',
                color: C.textBright,
                textShadow: '0 1px 6px rgba(0,0,0,0.9), 0 0 12px rgba(0,0,0,0.75)',
                opacity: rise,
              }}
            >
              毁灭博士
            </div>
            {/* ring beams: two laps */}
            {beam1On || beam2On ? (
              <svg
                width={bw}
                height={bw}
                viewBox={`0 0 ${bw} ${bw}`}
                style={{
                  position: 'absolute',
                  left: -15,
                  top: -15,
                  overflow: 'visible',
                  pointerEvents: 'none',
                  opacity: beam1On ? 1 : 0.62,
                  filter: 'drop-shadow(0 0 6px rgba(251,191,36,0.9)) drop-shadow(0 0 18px rgba(255,236,200,0.55))',
                }}
              >
                <circle
                  cx={bw / 2}
                  cy={bw / 2}
                  r={R + 6}
                  fill="none"
                  stroke={C.goldBar}
                  strokeWidth={beam1On ? 5 : 3.5}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.16 1"
                  strokeDashoffset={-(beam1On ? beam1Prog : beam2Prog)}
                />
                <circle
                  cx={bw / 2}
                  cy={bw / 2}
                  r={R + 6}
                  fill="none"
                  stroke="#FFFAEE"
                  strokeWidth={beam1On ? 2.5 : 1.75}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.16 1"
                  strokeDashoffset={-(beam1On ? beam1Prog : beam2Prog)}
                />
              </svg>
            ) : null}
            {beamTrail > 0.01 ? (
              <div
                style={{
                  position: 'absolute',
                  left: -9,
                  top: -9,
                  right: -9,
                  bottom: -9,
                  borderRadius: '50%',
                  border: `1.5px solid ${C.goldBar}`,
                  opacity: beamTrail,
                  pointerEvents: 'none',
                }}
              />
            ) : null}
          </div>
        </div>
      </PageCam>

      {/* ── screen-space lighting ── */}
      {/* veil: everything outside the pool is pushed toward warm black */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(${(poolRx * 1.35).toFixed(1)}px ${(poolRy * 1.35).toFixed(1)}px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(${WARM_BG},0) 0%, rgba(${WARM_BG},0) 26%, rgba(${WARM_BG},${(dark * 0.25).toFixed(3)}) 44%, rgba(${WARM_BG},${(dark * 0.62).toFixed(3)}) 62%, rgba(${WARM_BG},${(dark * 0.9).toFixed(3)}) 80%, rgba(${WARM_BG},${dark.toFixed(3)}) 100%)`,
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
          opacity: lamp,
        }}
      />
      {/* before the lamp: whole page dim */}
      <AbsoluteFill style={{ background: `rgba(${WARM_BG},1)`, mixBlendMode: 'multiply', opacity: 0.86 * (1 - lamp), pointerEvents: 'none' }} />
      {/* warm tungsten inside the pool */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(${(poolRx * 1.15).toFixed(1)}px ${(poolRy * 1.15).toFixed(1)}px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(${LAMP},0.26) 0%, rgba(${LAMP},0.12) 50%, rgba(${LAMP},0) 80%)`,
          mixBlendMode: 'soft-light',
          pointerEvents: 'none',
          opacity: lamp,
        }}
      />
      {/* Doom's faction red rim glow once the hero is framed */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(${(poolRx * 0.95).toFixed(1)}px ${(poolRy * 0.95).toFixed(1)}px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(239,68,68,0.26) 0%, rgba(239,68,68,0.1) 45%, rgba(239,68,68,0) 72%)`,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          opacity: lamp * ramp(lf, PUSH0, 12, EASE.smooth),
        }}
      />
      {/* volumetric cone from the lamp above-right + floating dust */}
      {coneOn > 0.01 ? (
        <AbsoluteFill style={{ mixBlendMode: 'screen', pointerEvents: 'none', opacity: coneOn * lamp }}>
          <div style={{ position: 'absolute', inset: 0, filter: 'blur(26px)' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: `polygon(${cone})`,
                background: `linear-gradient(${((Math.atan2(py - sy, px - sx) * 180) / Math.PI - 90).toFixed(1)}deg, rgba(${LAMP},0.34) 0%, rgba(${LAMP},0.16) 60%, rgba(${LAMP},0.06) 100%)`,
              }}
            />
          </div>
          <div style={{ position: 'absolute', inset: 0, clipPath: `polygon(${cone})` }}>
            <Motes count={30} seed={11} box={{ x: px - 560, y: 0, w: 1120, h: Math.max(120, py + 40) }} lf={lf} rgb={LAMP} opacity={0.55} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* annotation plane: same 3D camera, drawn above the lights (self-luminous) */}
      <NoteCam frame={lf}>
        {lf >= 49 ? (
          <div style={{ transformStyle: 'preserve-3d', pointerEvents: 'none' }}>
            {/* (the screen-space veil already pushes the area behind the note to near-black — no extra scrim needed) */}
            <div
              style={{
                position: 'absolute',
                left: NOTE_LEFT,
                top: NOTE_TOP,
                width: 'max-content',
                whiteSpace: 'nowrap',
                transform: `translateZ(${noteZ.toFixed(2)}px) translateY(${((1 - noteIn) * 26).toFixed(2)}px)`,
                opacity: noteIn,
                filter: noteIn < 1 ? `blur(${((1 - noteIn) * 4).toFixed(2)}px)` : undefined,
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: noteSize,
                lineHeight: 1.22,
                letterSpacing: '-0.02em',
              }}
            >
              <div style={{ color: '#F8FAFC', textShadow: '0 2px 18px rgba(0,0,0,0.65)' }}>{noteLine1}</div>
              <div style={{ position: 'relative', display: 'inline-block', marginTop: 4 }}>
                <div
                  style={{
                    position: 'absolute',
                    left: -9,
                    top: '12%',
                    bottom: '4%',
                    width: `calc(${hl.toFixed(4)} * (100% + 18px))`,
                    background: C.goldBar,
                    borderRadius: 7,
                  }}
                />
                <div style={{ position: 'relative', color: hl > 0.55 ? C.ink : '#F8FAFC', textShadow: hl > 0.55 ? 'none' : '0 2px 18px rgba(0,0,0,0.65)' }}>
                  {noteLine2}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </NoteCam>

      <Grain opacity={0.07} blend="soft-light" />
      {landed ? null : null}
    </AbsoluteFill>
  );
};
