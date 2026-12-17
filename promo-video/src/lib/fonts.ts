// Loads the bundled fonts (Noto Sans SC variable 100-900, Consolas regular/bold as "Promo Mono").
// Every scene calls usePromoFonts(); Remotion holds the frame until the faces are ready.
import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

let fontsPromise: Promise<void> | null = null;

const loadAll = () => {
  if (fontsPromise) return fontsPromise;
  fontsPromise = (async () => {
    const defs: [string, string, FontFaceDescriptors][] = [
      ['Noto Sans SC', 'fonts/NotoSansSC-VF.ttf', { weight: '100 900', style: 'normal' }],
      ['Promo Mono', 'fonts/consola.ttf', { weight: '400', style: 'normal' }],
      ['Promo Mono', 'fonts/consolab.ttf', { weight: '700', style: 'normal' }],
    ];
    await Promise.all(
      defs.map(async ([family, file, desc]) => {
        const face = new FontFace(family, `url("${staticFile(file)}") format("truetype")`, desc);
        await face.load();
        document.fonts.add(face);
      }),
    );
    const probe = '复联5 人物关系图谱 钢铁侠 毁灭博士 冤种兄弟 开画前，先把人认全。';
    await Promise.all([
      document.fonts.load('900 112px "Noto Sans SC"', probe),
      document.fonts.load('800 60px "Noto Sans SC"', probe),
      document.fonts.load('700 48px "Noto Sans SC"', probe),
      document.fonts.load('500 40px "Noto Sans SC"', probe),
      document.fonts.load('700 32px "Promo Mono"', 'AVENGERS: DOOMSDAY 0123456789'),
      document.fonts.load('400 32px "Promo Mono"', 'AVENGERS: DOOMSDAY 0123456789'),
    ]);
  })();
  return fontsPromise;
};

export const usePromoFonts = () => {
  const [handle] = useState(() => delayRender('Loading promo fonts'));
  useEffect(() => {
    let alive = true;
    loadAll()
      .then(() => {
        if (alive) continueRender(handle);
      })
      .catch((e) => {
        console.error('font load failed', e);
        continueRender(handle);
      });
    return () => {
      alive = false;
    };
  }, [handle]);
};
