// S3 · 拉远看全图 (268-384f, 116f) — inverse crane-rise reveal on the real default graph:
// start tight on the blue X战警 cluster with a faction chip -> slow asymmetric pull-back to the
// full page -> 42f static hold. Caption reads the 11 faction colours while the camera settles.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, FONT_SANS } from '../theme';
import { CamKey, PageCam } from '../lib/PageCam';
import { EASE, Grain, bezier, ramp } from '../lib/polish';
import { usePromoFonts } from '../lib/fonts';

export const OVERVIEW_DURATION = 116;
export const SCENE_OVERVIEW_DEFAULTS = {
  chipText: 'X战警 · 7 人',
};
type Props = Partial<typeof SCENE_OVERVIEW_DEFAULTS>;

const PULL_EASE = bezier(0.2, 0, 0.25, 1);
const TIGHT = { cx: 1368, cy: 760, zoom: 1.72 };
const CAM: CamKey[] = [
  { frame: 0, ...TIGHT },
  { frame: 14, ...TIGHT },
  { frame: 74, cx: 960, cy: 540, zoom: 1 },
  { frame: OVERVIEW_DURATION, cx: 960, cy: 540, zoom: 1 },
];

export const SceneOverview: React.FC<Props> = ({ chipText = SCENE_OVERVIEW_DEFAULTS.chipText }) => {
  usePromoFonts();
  const lf = useCurrentFrame();

  // faction chip: in 1-8, hold, out 14-22 (as the pull-back starts)
  const chipIn = ramp(lf, 1, 7, EASE.out);
  const chipOut = ramp(lf, 14, 8, EASE.swift);
  const chipOpacity = chipIn * (1 - chipOut);
  const chipY = (1 - chipIn) * 16 - chipOut * 12;

  const vignette = ramp(lf, 56, 16, EASE.smooth);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <PageCam src="textures/hi-graph-default.png" keys={CAM} ease={PULL_EASE} bg={C.bg0} />

      {/* faction chip over the tight cluster (screen space) */}
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 366,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '13px 30px 13px 24px',
          borderRadius: 999,
          background: 'rgba(11,15,24,0.86)',
          border: `1.5px solid rgba(59,130,246,0.62)`,
          boxShadow: '0 0 36px rgba(59,130,246,0.28), 0 12px 30px rgba(0,0,0,0.45)',
          opacity: chipOpacity,
          transform: `translateY(${chipY.toFixed(2)}px)`,
        }}
      >
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: C.xmen,
            boxShadow: '0 0 14px 2px rgba(59,130,246,0.85)',
            flex: 'none',
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 42,
            fontWeight: 800,
            letterSpacing: '0.01em',
            color: C.textBright,
            whiteSpace: 'nowrap',
            lineHeight: 1.2,
          }}
        >
          {chipText}
        </span>
      </div>

      {/* soft edge vignette once the full page is framed */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse 88% 88% at 50% 50%, rgba(9,11,16,0) 58%, rgba(9,11,16,0.5) 100%)',
          opacity: vignette,
          pointerEvents: 'none',
        }}
      />

      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};
