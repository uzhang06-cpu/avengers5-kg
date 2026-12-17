// Shared film parts: brand mark, pointer, click ripple, caption card, dust motes.
import React from 'react';
import { C, FONT_MONO, FONT_SANS } from '../theme';
import { EASE, mulberry32, ramp } from './polish';

// Exact product mark (from _src/template.html .brand-mark svg).
export const BrandMark: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" style={{ display: 'block', ...style }}>
    <defs>
      <linearGradient id="promoBrandGrad" x1="7" y1="6" x2="33" y2="34" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE68A" />
        <stop offset="0.5" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#EF4444" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="16.5" stroke="url(#promoBrandGrad)" strokeWidth="1.3" strokeDasharray="2.5 4.5" opacity="0.8" />
    <path d="M20 7.5l11.5 23h-5.2L20 17.2 13.7 30.5H8.5L20 7.5z" fill="url(#promoBrandGrad)" />
    <circle cx="20" cy="21.5" r="2.1" fill="#090B10" stroke="#FDE68A" strokeWidth="1" />
  </svg>
);

// The product's brand-mark tile (.brand-mark): 40px -> 13px radius, warm gradient plate.
export const BrandMarkTile: React.FC<{ size: number; glow?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({
  size,
  glow = 1,
  style,
  children,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.325,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      background: 'linear-gradient(145deg, rgba(245,158,11,0.2), rgba(239,68,68,0.11))',
      border: '1px solid rgba(255,255,255,0.12)',
      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.16), 0 0 ${size * 0.55}px rgba(245,158,11,${0.2 * glow})`,
      ...style,
    }}
  >
    {children ?? <BrandMark size={size * 0.775} />}
  </div>
);

// macOS pointer in page coordinates. `zoom` keeps its on-screen size constant (~45px).
export const Cursor: React.FC<{ x: number; y: number; zoom: number; opacity: number; press?: number }> = ({
  x,
  y,
  zoom,
  opacity,
  press = 1,
}) => {
  if (opacity <= 0.001) return null;
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      style={{
        position: 'absolute',
        left: x - 2,
        top: y - 1,
        zIndex: 50,
        opacity,
        overflow: 'visible',
        transformOrigin: '2px 1px',
        transform: `scale(${((press * 1.6) / zoom).toFixed(4)})`,
        filter: 'drop-shadow(0 0.6px 0.6px rgba(0,0,0,0.4)) drop-shadow(0 3px 5px rgba(0,0,0,0.35))',
        pointerEvents: 'none',
      }}
    >
      <path d="M2 1 L2 23 L8 17.5 L11.5 25 L15.5 23.2 L12 15.8 L20 15 Z" fill="#F8FAFC" stroke="#0B0F18" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
};

// Two concentric click rings in page coordinates.
export const Ripple: React.FC<{
  x: number;
  y: number;
  lf: number;
  start: number;
  color?: string;
  rgb?: string;
  spread?: number;
}> = ({ x, y, lf, start, color = C.goldBar, rgb = '251,191,36', spread = 1 }) => {
  if (lf < start || lf > start + 12) return null;
  return (
    <>
      {[0, 1].map((r) => {
        const s = start + r * 3;
        if (lf < s || lf > s + 10) return null;
        const t = ramp(lf, s, 10, EASE.out);
        const rad = (14 + ((r === 0 ? 54 : 80) - 14) * t) * spread;
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: x - rad,
              top: y - rad,
              width: rad * 2,
              height: rad * 2,
              borderRadius: '50%',
              boxSizing: 'border-box',
              border: `${(r === 0 ? 2 : 1.5) / spread}px solid ${color}`,
              background: r === 0 ? `radial-gradient(circle, rgba(${rgb},0) 55%, rgba(${rgb},0.12) 100%)` : undefined,
              opacity: 1 - t,
              pointerEvents: 'none',
              zIndex: 49,
            }}
          />
        );
      })}
    </>
  );
};

export type CapLine = { text: string; accent?: string };

const CapLineView: React.FC<{ line: CapLine }> = ({ line }) => {
  if (!line.accent || !line.text.includes(line.accent)) return <div>{line.text}</div>;
  const [pre, post] = line.text.split(line.accent);
  return (
    <div>
      {pre}
      <span style={{ color: C.goldBar }}>{line.accent}</span>
      {post}
    </div>
  );
};

// Bottom-left caption card (glass scrim + gold bar). Lines are 56-60px, weight 800.
export const Caption: React.FC<{
  lines: CapLine[];
  lf: number;
  from: number;
  fontSize?: number;
  opacity?: number;
  bottom?: number;
  left?: number;
}> = ({ lines, lf, from, fontSize = 58, opacity = 1, bottom = 44, left = 64 }) => {
  const t = ramp(lf, from, 10, EASE.out);
  if (t <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left,
        bottom,
        padding: '24px 130px 26px 38px',
        background:
          'linear-gradient(90deg, rgba(8,10,15,0.95) 0%, rgba(8,10,15,0.91) 62%, rgba(8,10,15,0.6) 84%, rgba(8,10,15,0) 100%)',
        borderRadius: '18px 0 0 18px',
        opacity: t * opacity,
        transform: `translateY(${((1 - t) * 18).toFixed(2)}px)`,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      <div style={{ position: 'absolute', left: 14, top: 20, bottom: 22, width: 4, borderRadius: 2, background: C.gold }} />
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize,
          fontWeight: 800,
          lineHeight: 1.26,
          color: C.textBright,
          letterSpacing: '-0.005em',
          whiteSpace: 'nowrap',
          textShadow: '0 2px 12px rgba(0,0,0,0.55)',
        }}
      >
        {lines.map((l, i) => (
          <CapLineView key={i} line={l} />
        ))}
      </div>
    </div>
  );
};

// Deterministic floating dust inside a screen-space box.
export const Motes: React.FC<{
  count: number;
  seed: number;
  box: { x: number; y: number; w: number; h: number };
  lf: number;
  rise?: number;
  rgb?: string;
  opacity?: number;
  sizeMin?: number;
  sizeMax?: number;
}> = ({ count, seed, box, lf, rise = 0.35, rgb = '255,236,200', opacity = 0.6, sizeMin = 1.6, sizeMax = 4.2 }) => {
  const rnd = mulberry32(seed);
  const motes = Array.from({ length: count }, () => ({
    x: box.x + rnd() * box.w,
    y: rnd() * box.h,
    spd: 0.35 + rnd() * 0.65,
    size: sizeMin + rnd() * (sizeMax - sizeMin),
    ph: rnd() * Math.PI * 2,
    sway: 6 + rnd() * 14,
    op: 0.35 + rnd() * 0.65,
  }));
  return (
    <>
      {motes.map((m, i) => {
        const y = box.y + ((((m.y - lf * rise * m.spd) % box.h) + box.h) % box.h);
        const x = m.x + Math.sin(lf * 0.03 * m.spd + m.ph) * m.sway;
        const tw = 0.65 + 0.35 * Math.sin(lf * 0.18 + m.ph * 3);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: m.size,
              height: m.size,
              borderRadius: '50%',
              background: `rgba(${rgb},0.95)`,
              opacity: opacity * m.op * tw,
              boxShadow: `0 0 ${m.size * 2.4}px ${m.size * 0.5}px rgba(${rgb},0.5)`,
            }}
          />
        );
      })}
    </>
  );
};

// Small mono eyebrow used on title cards / HUD labels.
export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }> = ({
  children,
  color = C.goldBar,
  size = 32,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT_MONO,
      fontSize: size,
      fontWeight: 700,
      letterSpacing: '0.2em',
      color,
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);
