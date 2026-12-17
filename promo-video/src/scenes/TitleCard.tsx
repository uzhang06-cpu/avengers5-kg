// 引导字卡 (Card A @210f, Card B @500f) — adapted from card blur-slide:
// chunks rise out of defocus — translateY / blur / opacity share ONE progress p and ONE ease-out.
// One accent word per card: gold gradient + growing underline. Last 8f fade (fade follows `duration`).
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FONT_MONO, FONT_SANS } from '../theme';
import { EASE, Grain, bezier, ramp } from '../lib/polish';
import { usePromoFonts } from '../lib/fonts';

export const SCENE_CARD_DEFAULTS = {
  eyebrow: '01 · 全景总览',
  line1: '35 位人物，86 段关系',
  line2: '谁跟谁有过节，*一张图*看清。',
  fontSize: 118,
  gold: '#FBBF24',
};
type Props = Partial<typeof SCENE_CARD_DEFAULTS> & { duration?: number };

type Span = { text: string; accent: boolean };

// '*词*' -> accent span; normal text splits into chunks after '，' so each clause floats in as one word-group.
const parseLine = (line: string): Span[] => {
  const out: Span[] = [];
  const parts = line.split('*');
  parts.forEach((part, pi) => {
    if (!part) return;
    const accent = pi % 2 === 1;
    if (accent) {
      out.push({ text: part, accent: true });
      return;
    }
    let buf = '';
    for (const ch of part) {
      buf += ch;
      if (ch === '，' || ch === '；') {
        out.push({ text: buf, accent: false });
        buf = '';
      }
    }
    if (buf) out.push({ text: buf, accent: false });
  });
  return out;
};

const GAP = 3;
const DUR = 14;
const DUR_ACCENT = 16;
const LINE_PAUSE = 4;
const START = 2;

export const TitleCard: React.FC<Props> = ({
  eyebrow = SCENE_CARD_DEFAULTS.eyebrow,
  line1 = SCENE_CARD_DEFAULTS.line1,
  line2 = SCENE_CARD_DEFAULTS.line2,
  fontSize = SCENE_CARD_DEFAULTS.fontSize,
  gold = SCENE_CARD_DEFAULTS.gold,
  duration = 58,
}) => {
  usePromoFonts();
  const lf = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

  const spans1 = parseLine(line1);
  const spans2 = parseLine(line2);
  // schedule
  let cursor = START;
  const s1 = spans1.map((sp) => {
    const start = cursor;
    cursor += GAP;
    return { ...sp, start, dur: sp.accent ? DUR_ACCENT : DUR };
  });
  cursor = Math.max(cursor - GAP, 0) + LINE_PAUSE;
  const s2 = spans2.map((sp) => {
    const start = cursor;
    cursor += GAP;
    return { ...sp, start, dur: sp.accent ? DUR_ACCENT : DUR };
  });
  const accentSpan = s2.find((s) => s.accent);
  const underline = accentSpan ? ramp(lf, accentSpan.start + accentSpan.dur - 4, 12, bezier(0.3, 0, 0.2, 1)) : 0;

  const fadeOut = interpolate(lf, [duration - 8, duration], [1, 0], clamp);
  const push = 1 + 0.018 * ramp(lf, 0, duration, EASE.smooth);
  const eyeT = ramp(lf, 0, 8, EASE.out);

  const dy = 0.37 * fontSize;
  const blurMax = 0.112 * fontSize;

  const renderLine = (spans: (Span & { start: number; dur: number })[]) => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', whiteSpace: 'pre', lineHeight: 1.2 }}>
      {spans.map((sp, i) => {
        const p = ramp(lf, sp.start, sp.dur, EASE.out);
        const common: React.CSSProperties = {
          display: 'inline-block',
          opacity: p,
          transform: `translateY(${((1 - p) * dy).toFixed(2)}px)`,
          filter: p >= 0.999 ? undefined : `blur(${((1 - p) * blurMax).toFixed(2)}px)`,
          whiteSpace: 'pre',
        };
        if (!sp.accent) return <span key={i} style={common}>{sp.text}</span>;
        return (
          <span key={i} style={{ position: 'relative', display: 'inline-block' }}>
            <span
              style={{
                ...common,
                background: 'linear-gradient(180deg, #FDE68A 0%, #FBBF24 46%, #F59E0B 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {sp.text}
            </span>
            <span
              style={{
                position: 'absolute',
                left: '2%',
                right: '2%',
                bottom: '-0.07em',
                height: Math.max(6, fontSize * 0.06),
                borderRadius: 99,
                background: gold,
                transform: `scaleX(${underline.toFixed(4)})`,
                transformOrigin: 'left center',
                boxShadow: '0 0 18px rgba(251,191,36,0.45)',
              }}
            />
          </span>
        );
      })}
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <Img src={staticFile('textures/bg-empty.png')} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover' }} />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(1050px 560px at 50% 46%, rgba(245,158,11,0.11) 0%, rgba(245,158,11,0.04) 44%, rgba(245,158,11,0) 72%)',
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 46%, rgba(9,11,16,0) 0%, rgba(9,11,16,0.25) 55%, rgba(9,11,16,0.82) 100%)',
        }}
      />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: fadeOut }}>
        <div style={{ textAlign: 'center', transform: `scale(${push.toFixed(4)})`, filter: 'drop-shadow(0 14px 36px rgba(0,0,0,0.5))' }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: gold,
              marginBottom: 36,
              opacity: eyeT,
              transform: `translateY(${((1 - eyeT) * 12).toFixed(2)}px)`,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize,
              fontWeight: 900,
              color: C.textBright,
              letterSpacing: '-0.01em',
            }}
          >
            {renderLine(s1)}
            {renderLine(s2)}
          </div>
        </div>
      </AbsoluteFill>
      <Grain opacity={0.06} blend="soft-light" />
    </AbsoluteFill>
  );
};
