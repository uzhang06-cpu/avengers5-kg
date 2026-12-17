// S4 · 搜索 -> 人物档案 (384-500f, 116f) — adapted from card type-and-filter:
// real search UI: zoom to the search pill -> human-paced typing 钢铁侠 (6f/char, mech-keyboard foley) ->
// result row drops in -> pointer arcs + clicks (gold ripple) -> iris opens the real selected-state
// plate from the click point while the camera pulls back (no full-frame flash) -> real drawer
// cutout slides in with the product's own easing -> slow push toward Tony + drawer -> caption.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FONT_SANS, layoutData } from '../theme';
import { CamKey, PageCam, camAt } from '../lib/PageCam';
import { EASE, Grain, ramp } from '../lib/polish';
import { Cursor, Ripple } from '../lib/bits';
import { usePromoFonts } from '../lib/fonts';

export const SEARCH_DURATION = 116;
export const SCENE_SEARCH_DEFAULTS = {
  query: '钢铁侠',
};
type Props = Partial<typeof SCENE_SEARCH_DEFAULTS>;

const B = layoutData.searchbase.boxes.searchInput as { x: number; y: number; w: number; h: number };
const ROW = layoutData.search.searchMatches[0].box as { x: number; y: number; w: number; h: number };
const RES = layoutData.search.boxes.searchResults as { x: number; y: number; w: number; h: number };
const DRAWER = layoutData.tony.boxes.drawer as { x: number; y: number; w: number; h: number };
const CLICK_PT = { x: ROW.x + ROW.w / 2 + 60, y: ROW.y + ROW.h / 2 }; // on the result row, right of centre

const ZOOMED = { cx: 915, cy: 215, zoom: 2.6 };
const FLAT = { cx: 960, cy: 540, zoom: 1 };
// no camera jump: after the click the camera pulls back from the zoomed search box to the flat
// page over 42-60 while the page state crossfades (search -> character focus). The swap is a
// 1-frame pose change hidden by the dissolve; there is no full-frame flash.
const CAM: CamKey[] = [
  { frame: 0, ...FLAT },
  { frame: 2, ...FLAT },
  { frame: 13, ...ZOOMED },
  { frame: 42, ...ZOOMED },
  { frame: 60, ...FLAT },
  { frame: 66, ...FLAT },
  { frame: 92, cx: 1192, cy: 420, zoom: 1.35 },
  { frame: SEARCH_DURATION, cx: 1230, cy: 420, zoom: 1.4 },
];

const TYPE_START = 15;
const CHAR_F = 6;
const CLICK = 44;
const P0 = { x: 1150, y: 150 };

export const SceneSearch: React.FC<Props> = ({ query = SCENE_SEARCH_DEFAULTS.query }) => {
  usePromoFonts();
  const lf = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

  // typing
  const chars = query.split('');
  const typedCount = lf < TYPE_START ? 0 : Math.min(chars.length, Math.floor((lf - TYPE_START) / CHAR_F) + 1);
  const typeDone = TYPE_START + chars.length * CHAR_F;
  const caretOn = lf >= TYPE_START - 2 && lf <= 46 && (lf <= typeDone || Math.floor((lf - typeDone) / 5) % 2 === 0);

  // dropdown
  const ddT = ramp(lf, 31, 6, EASE.out);

  // pointer
  const cam = camAt(CAM, lf);
  const mv = ramp(lf, 33, 10, EASE.swift);
  const ptr = {
    x: P0.x + (CLICK_PT.x - P0.x) * mv,
    y: P0.y + (CLICK_PT.y - P0.y) * mv + Math.sin(mv * Math.PI) * 24,
  };
  const ptrO = interpolate(lf, [31, 33, 44.5, 47], [0, 1, 1, 0], clamp);
  const press = interpolate(lf, [CLICK - 1, CLICK + 1, CLICK + 5], [1, 0.84, 1], clamp);

  // iris reveal from the clicked row: the real character-focus plate opens inside an expanding
  // circle centred on the click point (page space, radius compensated for camera zoom) while the
  // camera pulls back. No full-frame flash, no double exposure.
  const irisT = ramp(lf, CLICK + 1, 12, EASE.swift);
  const irisRPage = (1560 * irisT) / Math.max(cam.zoom, 0.01); // page px
  const irisDone = irisT >= 0.999;
  const irisFeather = 80 / Math.max(cam.zoom, 0.01);
  const irisMask = `radial-gradient(circle at ${CLICK_PT.x}px ${CLICK_PT.y}px, #000 ${Math.max(0, irisRPage - irisFeather).toFixed(2)}px, transparent ${Math.max(0.01, irisRPage).toFixed(2)}px)`;
  const ringO = lf >= CLICK + 1 ? 1 - ramp(lf, 50, 9, EASE.smooth) : 0;

  // drawer slide (product transition .56s var(--ease))
  const slideT = ramp(lf, 47, 18, EASE.snappy);
  const drawerX = 1942 - (1942 - DRAWER.x) * slideT;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <PageCam src="textures/hi-searchbase-focus.png" keys={CAM} bg={C.bg0}>
        {/* pre-click overlays: stay visible in the not-yet-revealed region, covered by the incoming plate */}
        {!irisDone ? (
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, zIndex: 1, pointerEvents: 'none' }}>
          {/* typed query + caret over the real focused search pill */}
          <div
            style={{
              position: 'absolute',
              left: B.x + 16,
              top: B.y,
              height: B.h,
              display: 'flex',
              alignItems: 'center',
              fontFamily: FONT_SANS,
              fontSize: 16.5,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: C.textBright,
              whiteSpace: 'pre',
              pointerEvents: 'none',
            }}
          >
            <span>{chars.slice(0, typedCount).join('')}</span>
            <span
              style={{
                display: 'inline-block',
                width: 1.9,
                height: 21,
                marginLeft: 2,
                borderRadius: 1,
                background: C.goldBar,
                opacity: caretOn && lf < CLICK ? 1 : 0,
              }}
            />
          </div>

          {/* real result row */}
          {lf >= 31 ? (
            <Img
              src={staticFile('textures/hi-search-results-tony.png')}
              style={{
                position: 'absolute',
                left: RES.x,
                top: RES.y,
                width: RES.w,
                height: RES.h,
                display: 'block',
                opacity: ddT,
                transform: `translateY(${((1 - ddT) * 10).toFixed(2)}px) scale(${(0.985 + 0.015 * ddT).toFixed(4)})`,
                transformOrigin: '50% 0%',
                filter: 'drop-shadow(0 14px 26px rgba(0,0,0,0.5))',
                zIndex: 5,
              }}
            />
          ) : null}

          <Ripple x={CLICK_PT.x} y={CLICK_PT.y} lf={lf} start={CLICK} color={C.goldBar} rgb="251,191,36" />
          <Cursor x={ptr.x} y={ptr.y} zoom={cam.zoom} opacity={ptrO} press={press} />
        </div>
        ) : null}

        {/* incoming real plate (character focus), revealed by the iris (same camera as the base) */}
        {lf >= CLICK ? (
          <Img
            src={staticFile('textures/hi-tony-focus-bg.png')}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1920,
              height: 1080,
              display: 'block',
              zIndex: 2,
              ...(irisDone ? {} : { maskImage: irisMask, WebkitMaskImage: irisMask }),
            }}
          />
        ) : null}

        {/* gold edge of the opening iris (click ripple grown into a reveal ring) */}
        {ringO > 0.001 ? (
          <div
            style={{
              position: 'absolute',
              left: CLICK_PT.x - irisRPage,
              top: CLICK_PT.y - irisRPage,
              width: irisRPage * 2,
              height: irisRPage * 2,
              borderRadius: '50%',
              boxSizing: 'border-box',
              border: `${(4 / cam.zoom).toFixed(2)}px solid rgba(253,230,138,0.92)`,
              boxShadow: `0 0 ${(24 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.8), inset 0 0 ${(18 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.45)`,
              opacity: ringO,
              zIndex: 6,
              pointerEvents: 'none',
            }}
          />
        ) : null}
      </PageCam>

      {/* character drawer slides in over the pulling-back page (screen space, like the real fixed drawer);
          mounted only once slideT > 0 so its shadow never bleeds in while it is still off-screen */}
      {lf >= 48 ? (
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
          <Img src={staticFile('textures/hi-drawer-tony.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
        </div>
      ) : null}

      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};
