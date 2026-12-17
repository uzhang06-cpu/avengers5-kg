// Design tokens — grown from the product's own stylesheet (_src/style.css).
// Every colour / font / radius in the film comes from here or is a restrained
// extension of it (gold bar, cyan flyline head).
import layout from './layout.json';

export const layoutData = layout;
export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const TOTAL = 900;

export const C = {
  // surfaces (product tokens)
  bg0: '#090B10',
  bg1: '#0D111B',
  bg2: '#111625',
  // text ramp
  text: '#F1F5F9',
  textBright: '#F8FAFC',
  text2: '#A8B3C7',
  text3: '#738096',
  text4: '#4C586E',
  // glass
  glass: 'rgba(13,17,27,0.62)',
  glassStrong: 'rgba(11,15,24,0.9)',
  // brand gradient (#FDE68A -> #F59E0B -> #EF4444) + warm highlight
  goldHi: '#FDE68A',
  gold: '#F59E0B',
  goldBar: '#FBBF24',
  red: '#EF4444',
  // faction colours used in annotations
  xmen: '#3B82F6',
  cyan: '#22D3EE',
  emerald: '#34D399',
  // dark ink for text on gold
  ink: '#14110C',
} as const;

export const FONT_SANS =
  '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
export const FONT_MONO = '"Promo Mono", "Consolas", "Noto Sans SC", monospace';

export const RADIUS_LG = 24;
export const RADIUS_MD = 16;
