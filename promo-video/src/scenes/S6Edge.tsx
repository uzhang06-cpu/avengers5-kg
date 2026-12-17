// S6 · 点开一条连线 (674-776f, 101f) — adapted from card glow-flyline-moves:
// zoom to the real 雷神—洛基 edge -> page-space corridor dim (soft capsule mask along the real edge
// path from layout.json) -> glow flyline draws along the 61 real path points (gold -> cyan gradient,
// white comet head) -> arrival pulse + real edge-label cutout "冤种兄弟" pops at the edge midpoint ->
// pointer clicks the label (gold ripple) -> iris opens the real edge-selected plate from the label
// while the camera pulls back -> real relationship drawer slides in -> slow push -> caption.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, layoutData } from '../theme';
import { CamKey, PageCam, camAt } from '../lib/PageCam';
import { EASE, Grain, clamp01, ramp } from '../lib/polish';
import { Cursor, Ripple } from '../lib/bits';
import { usePromoFonts } from '../lib/fonts';

export const EDGE_DURATION = 102;
export const SCENE_EDGE_DEFAULTS = {};
type Props = Partial<typeof SCENE_EDGE_DEFAULTS>;

const D = layoutData.default;
const PTS = D.edge10.pts as number[][];
const THOR = D.nodes.thor as { cx: number; cy: number };
const LOKI = D.nodes.loki as { cx: number; cy: number };
const DRAWER = layoutData.edge.boxes.drawer as { x: number; y: number; w: number; h: number };

// edge-label cutout (captured from the real selected state, 4x) placed at the default-graph edge midpoint
const MID = PTS[30];
const LABEL_W = 107.52;
const LABEL_H = 30.72;
const LABEL_C = { x: MID[0] - 3.67, y: MID[1] - 13.15 };

// polyline helpers
const CUM: number[] = [0];
for (let i = 1; i < PTS.length; i++) {
  CUM.push(CUM[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));
}
const TOTAL_LEN = CUM[CUM.length - 1];
const pointAt = (u: number) => {
  const d = clamp01(u) * TOTAL_LEN;
  let i = 1;
  while (i < CUM.length - 1 && CUM[i] < d) i += 1;
  const seg = CUM[i] - CUM[i - 1];
  const t = seg <= 1e-6 ? 1 : (d - CUM[i - 1]) / seg;
  return { x: PTS[i - 1][0] + (PTS[i][0] - PTS[i - 1][0]) * t, y: PTS[i - 1][1] + (PTS[i][1] - PTS[i - 1][1]) * t };
};
const PATH_D = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ');

const FLAT = { cx: 960, cy: 540, zoom: 1 };
const ZOOMED = { cx: 708, cy: 255, zoom: 2.2 };
// no camera jump: after the click the camera pulls back from the zoomed edge to the flat page
// over 34-50 while the iris opens the edge-selected plate (no full-frame flash, no double exposure).
const CAM: CamKey[] = [
  { frame: 0, ...FLAT },
  { frame: 1, ...FLAT },
  { frame: 10, ...ZOOMED },
  { frame: 34, ...ZOOMED },
  { frame: 50, ...FLAT },
  { frame: 56, ...FLAT },
  { frame: 78, cx: 1234, cy: 404, zoom: 1.4 },
  { frame: EDGE_DURATION, cx: 1230, cy: 404, zoom: 1.4 },
];

const LINE0 = 12;
const LINE1 = 28;
const CLICK = 36;

export const SceneEdge: React.FC<Props> = () => {
  usePromoFonts();
  const lf = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const cam = camAt(CAM, lf);

  // corridor dim (page space, under the flyline)
  const veilOn = ramp(lf, 5, 8, EASE.out);

  // flyline
  const p = ramp(lf, LINE0, LINE1 - LINE0, EASE.swift);
  const head = pointAt(p);
  const headO = lf >= LINE0 && lf <= LINE1 + 2 ? 1 - ramp(lf, LINE1, 5, EASE.out) : 0;
  const tailLen = Math.min(p, 0.13);

  // start / arrival rings
  const startT = ramp(lf, LINE0, 12, EASE.out);
  const arrRings = [0, 1].map((r) => {
    const s = LINE1 + r * 3;
    if (lf < s || lf > s + 13) return null;
    const t = ramp(lf, s, 12, EASE.out);
    return { r: 46 + (60 + r * 28) * t, o: (1 - t) * 0.95, w: r === 0 ? 3.5 : 2.2 };
  });

  // real edge-label cutout pops when the line arrives
  const pillPop = ramp(lf, 26, 6, EASE.overshoot);
  const pillO = interpolate(lf, [26, 28], [0, 1], clamp);
  const pillScale = 0.5 + 0.5 * pillPop;

  // pointer
  const mv = ramp(lf, 30, 6, EASE.swift);
  const ptr = {
    x: 618 + (LABEL_C.x - 618) * mv,
    y: 302 + (LABEL_C.y - 302) * mv + Math.sin(mv * Math.PI) * 18,
  };
  const ptrO = ramp(lf, 29, 2, EASE.linear) * (1 - ramp(lf, 36.5, 2, EASE.linear));
  const press = interpolate(lf, [CLICK - 1, CLICK + 1, CLICK + 4], [1, 0.84, 1], clamp);

  // iris reveal from the clicked label (same scheme as S3): the real edge-selected plate opens
  // inside an expanding circle centred on the label while the camera pulls back to the flat page.
  const irisT = ramp(lf, CLICK + 1, 12, EASE.swift);
  const irisRPage = (1560 * irisT) / Math.max(cam.zoom, 0.01); // page px
  const irisDone = irisT >= 0.999;
  const irisFeather = 80 / Math.max(cam.zoom, 0.01);
  const irisMask = `radial-gradient(circle at ${LABEL_C.x}px ${LABEL_C.y}px, #000 ${Math.max(0, irisRPage - irisFeather).toFixed(2)}px, transparent ${Math.max(0.01, irisRPage).toFixed(2)}px)`;
  const ringO = lf >= CLICK + 1 ? 1 - ramp(lf, 42, 9, EASE.smooth) : 0;

  // drawer slide (screen space, like the real fixed drawer)
  const slideT = ramp(lf, 38, 18, EASE.snappy);
  const drawerX = 1942 - (1942 - DRAWER.x) * slideT;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <PageCam src="textures/hi-graph-default.png" keys={CAM} bg={C.bg0}>
        {!irisDone ? (
          <>
            {/* corridor dim: soft capsule mask along the real edge path (page space) */}
            {veilOn > 0.001 ? (
              <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, opacity: veilOn, pointerEvents: 'none' }}>
                <defs>
                  <filter id="edgeCorridorBlur" x="-30%" y="-60%" width="160%" height="220%">
                    <feGaussianBlur stdDeviation="40" />
                  </filter>
                  <mask id="edgeCorridorMask" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
                    <rect x={0} y={0} width={1920} height={1080} fill="white" />
                    <g filter="url(#edgeCorridorBlur)">
                      <line x1={THOR.cx} y1={THOR.cy} x2={LOKI.cx} y2={LOKI.cy} stroke="black" strokeWidth={200} strokeLinecap="round" />
                      <circle cx={THOR.cx} cy={THOR.cy} r={126} fill="black" />
                      <circle cx={LOKI.cx} cy={LOKI.cy} r={126} fill="black" />
                    </g>
                  </mask>
                </defs>
                <rect x={0} y={0} width={1920} height={1080} fill="rgb(9,11,16)" opacity={0.88} mask="url(#edgeCorridorMask)" />
              </svg>
            ) : null}

            {/* glow flyline along the 61 real path points */}
            {lf >= LINE0 ? (
              <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
                <defs>
                  <linearGradient id="edgeGrad" gradientUnits="userSpaceOnUse" x1={THOR.cx} y1={THOR.cy} x2={LOKI.cx} y2={LOKI.cy}>
                    <stop stopColor="#FBBF24" />
                    <stop offset="0.45" stopColor="#F59E0B" />
                    <stop offset="1" stopColor="#22D3EE" />
                  </linearGradient>
                  <filter id="edgeGlowBlur" x="-20%" y="-80%" width="140%" height="260%">
                    <feGaussianBlur stdDeviation="7" />
                  </filter>
                  <radialGradient id="edgeHeadGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop stopColor="#FFFFFF" stopOpacity="0.95" />
                    <stop offset="0.35" stopColor="#FDE68A" stopOpacity="0.65" />
                    <stop offset="1" stopColor="#FDE68A" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* wide glow */}
                <path d={PATH_D} fill="none" stroke="url(#edgeGrad)" strokeWidth={18} strokeLinecap="round" opacity={0.6} filter="url(#edgeGlowBlur)" pathLength={1} strokeDasharray={`${p} 1`} />
                {/* mid body */}
                <path d={PATH_D} fill="none" stroke="url(#edgeGrad)" strokeWidth={7.5} strokeLinecap="round" opacity={0.95} pathLength={1} strokeDasharray={`${p} 1`} />
                {/* bright core */}
                <path d={PATH_D} fill="none" stroke="#FFF8E1" strokeWidth={2.8} strokeLinecap="round" opacity={0.95} pathLength={1} strokeDasharray={`${p} 1`} />
                {/* comet tail near the head */}
                {p > 0.02 ? (
                  <path
                    d={PATH_D}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    opacity={0.95}
                    pathLength={1}
                    strokeDasharray={`${tailLen} 1`}
                    strokeDashoffset={-(p - tailLen)}
                  />
                ) : null}
                {/* start anchor ring at Thor */}
                {startT < 1 ? (
                  <circle cx={THOR.cx} cy={THOR.cy} r={46 + 54 * startT} fill="none" stroke="#FBBF24" strokeWidth={3} opacity={(1 - startT) * 0.95} />
                ) : null}
                {/* arrival pulses at Loki */}
                {arrRings.map((a, i) =>
                  a ? <circle key={i} cx={LOKI.cx} cy={LOKI.cy} r={a.r} fill="none" stroke="#22D3EE" strokeWidth={a.w} opacity={a.o} /> : null,
                )}
                {/* comet head */}
                {headO > 0.001 ? (
                  <>
                    <circle cx={head.x} cy={head.y} r={26} fill="url(#edgeHeadGlow)" opacity={headO} />
                    <circle cx={head.x} cy={head.y} r={6} fill="#FFFFFF" opacity={headO} />
                  </>
                ) : null}
              </svg>
            ) : null}

            {/* real edge-label cutout pops at the midpoint */}
            {lf >= 26 ? (
              <Img
                src={staticFile('textures/cut-edge-label.png')}
                style={{
                  position: 'absolute',
                  left: LABEL_C.x - LABEL_W / 2,
                  top: LABEL_C.y - LABEL_H / 2,
                  width: LABEL_W,
                  height: LABEL_H,
                  display: 'block',
                  borderRadius: 999,
                  opacity: pillO,
                  transform: `scale(${pillScale.toFixed(4)})`,
                  transformOrigin: '50% 50%',
                  filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 10px rgba(253,230,138,0.4))',
                  zIndex: 30,
                }}
              />
            ) : null}

            <Ripple x={LABEL_C.x} y={LABEL_C.y} lf={lf} start={CLICK} color={C.goldBar} rgb="251,191,36" />
            <Cursor x={ptr.x} y={ptr.y} zoom={cam.zoom} opacity={ptrO} press={press} />
          </>
        ) : null}

        {/* incoming real plate (edge-selected state), revealed by the iris (same camera as the base) */}
        {lf >= CLICK ? (
          <Img
            src={staticFile('textures/hi-edge-focus-bg.png')}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1920,
              height: 1080,
              display: 'block',
              zIndex: 60,
              ...(irisDone ? {} : { maskImage: irisMask, WebkitMaskImage: irisMask }),
            }}
          />
        ) : null}

        {/* gold edge of the opening iris (click ripple grown into a reveal ring) */}
        {ringO > 0.001 ? (
          <div
            style={{
              position: 'absolute',
              left: LABEL_C.x - irisRPage,
              top: LABEL_C.y - irisRPage,
              width: irisRPage * 2,
              height: irisRPage * 2,
              borderRadius: '50%',
              boxSizing: 'border-box',
              border: `${(4 / cam.zoom).toFixed(2)}px solid rgba(253,230,138,0.92)`,
              boxShadow: `0 0 ${(24 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.8), inset 0 0 ${(18 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.45)`,
              opacity: ringO,
              zIndex: 70,
              pointerEvents: 'none',
            }}
          />
        ) : null}
      </PageCam>

      {/* relationship drawer slides in over the pulling-back page (screen space);
          mounted only once slideT > 0 so its shadow never bleeds in while it is still off-screen */}
      {lf >= 39 ? (
        <div
          style={{
            position: 'absolute',
            left: drawerX,
            top: DRAWER.y,
            width: DRAWER.w,
            height: DRAWER.h,
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 34px 90px rgba(0,0,0,0.65)',
            zIndex: 40,
          }}
        >
          <Img src={staticFile('textures/hi-drawer-edge.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
        </div>
      ) : null}

      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};
