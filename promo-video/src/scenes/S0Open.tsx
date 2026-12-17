// S0 · 开场字标 (0-94f) — adapted from card brand-ink-open:
// brand mark builds (tile -> orbit -> A -> dot) -> wordmark glyph-by-glyph letterpress
// with a single gold glint on the "5" -> mono kicker typewriter -> >=1s complete-title hold -> lift-out.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FONT_MONO, FONT_SANS } from '../theme';
import { Grain, bezier, ramp } from '../lib/polish';
import { BrandMarkTile } from '../lib/bits';
import { usePromoFonts } from '../lib/fonts';

export const OPEN_DURATION = 94;
export const SCENE_OPEN_DEFAULTS = {
  wordmark: '复联5 人物关系图谱',
  kicker: 'AVENGERS: DOOMSDAY · 开画前速通',
  wordmarkSize: 132,
  kickerSize: 36,
  gold: '#F59E0B',
};
type Props = Partial<typeof SCENE_OPEN_DEFAULTS>;

const GLINT_EASE = bezier(0.2, 0.7, 0.25, 1);
const KICK_START = 22;
const PER_CHAR = 0.9;

export const SceneOpen: React.FC<Props> = ({ wordmark = SCENE_OPEN_DEFAULTS.wordmark, kicker = SCENE_OPEN_DEFAULTS.kicker, wordmarkSize = 132, kickerSize = SCENE_OPEN_DEFAULTS.kickerSize }) => {
  usePromoFonts();
  const lf = useCurrentFrame();

  // soft lamp: the plate brightens slightly as the mark lands
  const lampIn = ramp(lf, 0, 14, bezier(0.3, 0, 0.2, 1));
  const exit = ramp(lf, 82, 12, bezier(0.7, 0, 0.84, 0));
  const groupOpacity = 1 - exit;
  const groupY = -exit * 30;
  const groupScale = 1 - exit * 0.05;
  const groupBlur = exit * 6;

  // ── brand mark build ──
  const tileIn = ramp(lf, 0, 9, bezier(0.2, 0.75, 0.3, 1));
  const orbitIn = ramp(lf, 2, 8, bezier(0.2, 0.75, 0.3, 1));
  const orbitRot = -150 * (1 - ramp(lf, 2, 26, bezier(0.16, 1, 0.3, 1)));
  const aIn = ramp(lf, 5, 11, bezier(0.2, 0.75, 0.3, 1));
  const aScale = 1.5 - 0.5 * aIn;
  const dotIn = ramp(lf, 14, 9, bezier(0.34, 1.45, 0.64, 1));
  const dotPulse = ramp(lf, 17, 16, bezier(0.16, 1, 0.3, 1));

  // ── wordmark ──
  const chars = wordmark.split('');
  let gi = -1;

  // ── kicker typewriter ──
  const kickChars = Math.max(0, Math.floor((lf - KICK_START) / PER_CHAR));
  const kickDone = KICK_START + kicker.length * PER_CHAR;
  const cursorOn = lf >= KICK_START && (lf < kickDone || (lf <= 80 && Math.floor((lf - kickDone) / 4) % 2 === 0));
  const kickOpacity = ramp(lf, KICK_START - 2, 6, bezier(0.22, 1, 0.36, 1));

  const tileSize = 170;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg0 }}>
      <Img src={staticFile('textures/bg-empty.png')} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover' }} />
      {/* stage glow behind the title */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(1000px 560px at 50% 43%, rgba(245,158,11,0.13) 0%, rgba(245,158,11,0.05) 42%, rgba(245,158,11,0) 72%)',
          opacity: 0.35 + 0.65 * lampIn,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 78% 78% at 50% 46%, rgba(9,11,16,0) 0%, rgba(9,11,16,0.22) 55%, rgba(9,11,16,0.8) 100%)',
        }}
      />

      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div
          style={{
            textAlign: 'center',
            opacity: groupOpacity,
            transform: `translateY(${groupY.toFixed(2)}px) scale(${groupScale.toFixed(4)})`,
            filter: groupBlur > 0.02 ? `blur(${groupBlur.toFixed(2)}px)` : undefined,
          }}
        >
          {/* brand mark tile */}
          <div
            style={{
              display: 'inline-block',
              opacity: tileIn,
              transform: `translateY(${((1 - tileIn) * 18).toFixed(2)}px) scale(${(1.14 - 0.14 * tileIn).toFixed(4)})`,
              filter: tileIn < 0.995 ? `blur(${((1 - tileIn) * 8).toFixed(2)}px)` : undefined,
              marginBottom: 46,
            }}
          >
            <BrandMarkTile size={tileSize}>
              <svg width={tileSize * 0.78} height={tileSize * 0.78} viewBox="0 0 40 40" fill="none">
                <defs>
                  <linearGradient id="openBrandGrad" x1="7" y1="6" x2="33" y2="34" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FDE68A" />
                    <stop offset="0.5" stopColor="#F59E0B" />
                    <stop offset="1" stopColor="#EF4444" />
                  </linearGradient>
                </defs>
                <g transform={`rotate(${orbitRot.toFixed(2)} 20 20)`} opacity={0.8 * orbitIn}>
                  <circle cx="20" cy="20" r="16.5" stroke="url(#openBrandGrad)" strokeWidth="1.3" strokeDasharray="2.5 4.5" />
                </g>
                <g transform={`translate(20 23) scale(${aScale.toFixed(4)}) translate(-20 -23)`} opacity={Math.min(1, aIn * 1.4)} style={{ filter: aIn < 0.99 ? `blur(${((1 - aIn) * 5).toFixed(2)}px)` : undefined }}>
                  <path d="M20 7.5l11.5 23h-5.2L20 17.2 13.7 30.5H8.5L20 7.5z" fill="url(#openBrandGrad)" />
                </g>
                <circle cx="20" cy="21.5" r={2.1 * Math.max(0, dotIn)} fill="#090B10" stroke="#FDE68A" strokeWidth="1" opacity={Math.min(1, dotIn * 2)} />
                {dotPulse > 0 && dotPulse < 1 ? (
                  <circle cx="20" cy="21.5" r={2.1 + 7 * dotPulse} fill="none" stroke="#FDE68A" strokeWidth="0.6" opacity={0.55 * (1 - dotPulse)} />
                ) : null}
              </svg>
            </BrandMarkTile>
          </div>

          {/* wordmark: glyph-by-glyph letterpress */}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: wordmarkSize,
              fontWeight: 900,
              color: C.textBright,
              letterSpacing: '0.012em',
              lineHeight: 1,
              whiteSpace: 'pre',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              filter: 'drop-shadow(0 12px 34px rgba(0,0,0,0.5))',
            }}
          >
            {chars.map((ch, idx) => {
              if (ch === ' ') {
                return <span key={idx} style={{ display: 'inline-block', width: '0.3em' }} />;
              }
              gi += 1;
              const delay = 6 + gi * 2.2;
              const p = ramp(lf, delay, 10, GLINT_EASE);
              const isFive = ch === '5';
              const glint = isFive ? interpolate(lf, [delay + 6, delay + 11, delay + 18], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
              return (
                <span
                  key={idx}
                  style={{
                    position: 'relative',
                    display: 'inline-block',
                    opacity: p,
                    transform: `translateY(${((1 - p) * 0.42 * wordmarkSize).toFixed(2)}px) scale(${(1.45 - 0.45 * p).toFixed(4)})`,
                    transformOrigin: 'center bottom',
                    filter: p < 0.995 ? `blur(${((1 - p) * 8).toFixed(2)}px)` : undefined,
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
                      }}
                    >
                      {ch}
                    </span>
                  ) : (
                    ch
                  )}
                  {isFive && glint > 0.01 ? (
                    <span
                      style={{
                        position: 'absolute',
                        left: '-8%',
                        right: '-8%',
                        bottom: '0.02em',
                        height: Math.max(6, wordmarkSize * 0.06),
                        borderRadius: 99,
                        background: 'linear-gradient(90deg, rgba(253,230,138,0) 0%, #FDE68A 50%, rgba(253,230,138,0) 100%)',
                        opacity: glint,
                        transform: `scaleX(${(0.55 + 0.45 * glint).toFixed(3)})`,
                      }}
                    />
                  ) : null}
                </span>
              );
            })}
          </div>

          {/* mono kicker typewriter */}
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: kickerSize,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: C.text2,
              marginTop: 40,
              height: kickerSize * 1.3,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: kickOpacity,
            }}
          >
            <span style={{ whiteSpace: 'pre' }}>{kicker.slice(0, kickChars)}</span>
            <span
              style={{
                display: 'inline-block',
                width: 14,
                height: kickerSize * 0.96,
                marginLeft: 8,
                background: C.goldBar,
                opacity: cursorOn ? 0.9 : 0,
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
      <Grain opacity={0.06} blend="soft-light" />
    </AbsoluteFill>
  );
};
