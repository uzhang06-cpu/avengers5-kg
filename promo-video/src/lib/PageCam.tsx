// 2.5D camera over a full-page real screenshot — adapted from
// video-shotcraft assets/lib/PageCam.tsx (copy-in, product-skinned).
// (cx, cy) is the page-space CSS point placed at viewport centre; zoom 1 = 1 CSS px -> 1 output px.
// Flat mode: translate + scale (textures are >=3x for zoomed states).
// 3D mode (any key carries rotX/rotY/rotZ/persp): layout-level CSS `zoom` so Chromium
// rasterises the plane at the magnified size (Q2) and rotates about the focal point.
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C } from '../theme';

export type CamKey = {
  frame: number;
  cx: number;
  cy: number;
  zoom: number;
  rotX?: number; // deg, positive = top leans away
  rotY?: number; // deg, positive = right edge recedes (seen from the left)
  rotZ?: number; // deg, in-plane roll
  persp?: number; // px
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const DEFAULT_EASE = Easing.bezier(0.33, 0, 0.15, 1);

// Pure camera query (same interpolation as the component) for overlays that need zoom at frame f.
export const camAt = (keys: CamKey[], frame: number, ease: (t: number) => number = DEFAULT_EASE) => {
  let a = keys[0];
  let b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (frame >= keys[i].frame && frame <= keys[i + 1].frame) {
      a = keys[i];
      b = keys[i + 1];
      break;
    }
  }
  const t = a.frame === b.frame ? 1 : interpolate(frame, [a.frame, b.frame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const m = (x?: number, y?: number) => (x ?? 0) + ((y ?? 0) - (x ?? 0)) * t;
  return {
    cx: lerp(a.cx, b.cx, t),
    cy: lerp(a.cy, b.cy, t),
    zoom: lerp(a.zoom, b.zoom, t),
    rotX: m(a.rotX, 0),
    rotY: m(a.rotY, 0),
    rotZ: m(a.rotZ, 0),
    persp: m(a.persp, 1400),
  };
};

export const PageCam: React.FC<{
  src: string;
  pageH?: number;
  keys: CamKey[];
  children?: React.ReactNode; // page-space overlays (CSS px, page coordinates)
  blur?: number;
  saturate?: number;
  ease?: (t: number) => number;
  frame?: number;
  bg?: string;
}> = ({ src, pageH = 1080, keys, children, blur = 0, saturate = 1, ease = DEFAULT_EASE, frame: frameProp, bg = C.bg0 }) => {
  const ownFrame = useCurrentFrame();
  const frame = frameProp ?? ownFrame;
  const c = camAt(keys, frame, ease);
  const { cx, cy, zoom } = c;

  const filters: string[] = [];
  if (blur > 0) filters.push(`blur(${blur}px)`);
  if (saturate !== 1) filters.push(`saturate(${saturate})`);
  const filter = filters.length ? filters.join(' ') : undefined;

  const has3D = keys.some((k) => k.rotX !== undefined || k.rotY !== undefined || k.rotZ !== undefined || k.persp !== undefined);

  if (!has3D) {
    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: bg }}>
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: pageH,
            transform: `translate(${960 - cx * zoom}px, ${540 - cy * zoom}px) scale(${zoom})`,
            transformOrigin: '0 0',
            filter,
          }}
        >
          <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: pageH, display: 'block' }} />
          {children}
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: bg }}>
      <div style={{ position: 'absolute', inset: 0, perspective: `${c.persp * zoom}px`, perspectiveOrigin: '960px 540px' }}>
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: pageH,
            zoom,
            transform: `translate(${960 / zoom - cx}px, ${540 / zoom - cy}px) rotateY(${c.rotY}deg) rotateX(${c.rotX}deg) rotateZ(${c.rotZ}deg)`,
            transformOrigin: `${cx}px ${cy}px`,
            transformStyle: 'preserve-3d',
            filter,
          }}
        >
          <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: pageH, display: 'block' }} />
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
