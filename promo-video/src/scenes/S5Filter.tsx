// S5 · 筛选人物 (558-674f, 116f) — real filter panel over the real graph:
// click 筛选人物 -> camera pushes onto the panel (real panel texture slides in) -> pointer clicks the
// X战警 chip (texture swaps to the real "on" state) -> pan down to the real result counter ->
// click 完成 -> panel exits, camera pulls back while the page cross-fades to the real refit state ->
// 42f hold on 7 nodes / 13 relations. Clicks and landing are pinned to beats b36/b38/b40/b41.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, layoutData } from '../theme';
import { CamKey, PageCam, camAt } from '../lib/PageCam';
import { EASE, Grain, ramp } from '../lib/polish';
import { Cursor, Ripple } from '../lib/bits';
import { usePromoFonts } from '../lib/fonts';

export const FILTER_DURATION = 116;
export const SCENE_FILTER_DEFAULTS = {};
type Props = Partial<typeof SCENE_FILTER_DEFAULTS>;

type Box = { x: number; y: number; w: number; h: number };
const MORE = layoutData.filterOpen.boxes.filterMore as Box;
const PANEL = layoutData.filterOpen.boxes.filterPanel as Box;
const DONE = layoutData.filterOpen.boxes.filterDone as Box;
const CHIP = layoutData.filterXmenPanel.chips.find((c: { facet: string; value: string }) => c.facet === 'factions' && c.value === 'xmen')!.box as Box;

const MORE_PT = { x: MORE.x + MORE.w / 2, y: MORE.y + MORE.h / 2 };
const CHIP_PT = { x: CHIP.x + CHIP.w / 2, y: CHIP.y + CHIP.h / 2 };
const DONE_PT = { x: DONE.x + DONE.w / 2, y: DONE.y + DONE.h / 2 };

const FLAT = { cx: 960, cy: 540, zoom: 1 };
const FRAME_A = { cx: 1212, cy: 506, zoom: 1.4 }; // whole panel + left graph context
const FRAME_B = { cx: 1520, cy: 745, zoom: 2.4 }; // counter + 完成 button
const CAM: CamKey[] = [
  { frame: 0, ...FLAT },
  { frame: 8, ...FLAT },
  { frame: 24, ...FRAME_A },
  { frame: 35, ...FRAME_A },
  { frame: 47, ...FRAME_B },
  { frame: 58, ...FRAME_B },
  { frame: 73, ...FLAT },
  { frame: FILTER_DURATION, ...FLAT },
];

const CLICK_MORE = 8;
const CLICK_CHIP = 29;
const CLICK_DONE = 58;

export const SceneFilter: React.FC<Props> = () => {
  usePromoFonts();
  const lf = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
  const cam = camAt(CAM, lf);

  // panel enter / exit
  const inT = ramp(lf, 8, 12, EASE.snappy);
  const outT = ramp(lf, 58, 8, EASE.exit);
  const panelVisible = lf >= 8 && lf <= 66;
  const panelDx = (1 - inT) * 90 + outT * 110;
  const panelOpacity = ramp(lf, 8, 8, EASE.out) * (1 - ramp(lf, 58, 6, EASE.smooth));
  const panelScale = 0.975 + 0.025 * inT;
  const xmenOn = lf >= 32; // hard swap between the two real panel cutouts (no translucent double-exposure)

  // filtered page cross-fade (under the panel)
  const filtO = ramp(lf, 61, 10, EASE.smooth);

  // pointer phase 1: flat -> 筛选人物
  const m1 = ramp(lf, 0, 7, EASE.swift);
  const p1 = { x: 1240 + (MORE_PT.x - 1240) * m1, y: 600 + (MORE_PT.y - 600) * m1 + Math.sin(m1 * Math.PI) * 42 };
  const o1 = Math.min(ramp(lf, 0, 2, EASE.linear), 1) * (1 - ramp(lf, 9, 4, EASE.smooth));
  // pointer phase 2: panel -> X战警 chip
  const m2 = ramp(lf, 20, 8, EASE.swift);
  const p2 = { x: 1470 + (CHIP_PT.x - 1470) * m2, y: 245 + (CHIP_PT.y - 245) * m2 + Math.sin(m2 * Math.PI) * 16 };
  const o2 = ramp(lf, 19, 2, EASE.linear) * (1 - ramp(lf, 36, 4, EASE.smooth));
  // pointer phase 3: result bar -> 完成
  const m3 = ramp(lf, 47, 8, EASE.swift);
  const p3 = { x: 1790 + (DONE_PT.x - 1790) * m3, y: 892 + (DONE_PT.y - 892) * m3 + Math.sin(m3 * Math.PI) * 12 };
  const o3 = ramp(lf, 46, 2, EASE.linear) * (1 - ramp(lf, 58, 3, EASE.smooth));

  const press = (t: number) => interpolate(lf, [t - 1, t + 1, t + 4], [1, 0.84, 1], clamp);
  const ptr =
    lf < 16
      ? { ...p1, o: o1, press: press(CLICK_MORE) }
      : lf < 44
        ? { ...p2, o: o2, press: press(CLICK_CHIP) }
        : { ...p3, o: o3, press: press(CLICK_DONE) };

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <PageCam src="textures/hi-graph-default.png" keys={CAM} bg={C.bg0}>
        {/* real refit state fades in under the exiting panel */}
        {filtO > 0.001 ? (
          <Img
            src={staticFile('textures/hi-filtered-xmen.png')}
            style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, display: 'block', opacity: filtO }}
          />
        ) : null}

        {/* real filter panel cutouts (open state -> xmen-on state) */}
        {panelVisible ? (
          <div
            style={{
              position: 'absolute',
              left: PANEL.x,
              top: PANEL.y,
              width: PANEL.w,
              height: PANEL.h,
              zIndex: 20,
              opacity: panelOpacity,
              transform: `translate(${panelDx.toFixed(2)}px, 0px) scale(${panelScale.toFixed(4)})`,
              transformOrigin: '100% 0%',
              filter: 'drop-shadow(0 26px 60px rgba(0,0,0,0.6))',
            }}
          >
            <Img
              src={staticFile(xmenOn ? 'textures/hi-filter-panel-xmen.png' : 'textures/hi-filter-panel-open.png')}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
            />
          </div>
        ) : null}

        <Ripple x={MORE_PT.x} y={MORE_PT.y} lf={lf} start={CLICK_MORE} />
        <Ripple x={CHIP_PT.x} y={CHIP_PT.y} lf={lf} start={CLICK_CHIP} />
        <Ripple x={DONE_PT.x} y={DONE_PT.y} lf={lf} start={CLICK_DONE} />
        <Cursor x={ptr.x} y={ptr.y} zoom={cam.zoom} opacity={ptr.o} press={ptr.press} />
      </PageCam>

      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};
