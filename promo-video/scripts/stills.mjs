// Batch QA stills: bundle once, render many frames.
// usage: node scripts/stills.mjs 40,130,190 [outDir] [propsJson]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const frames = (process.argv[2] || '0').split(',').map(Number);
const outDir = process.argv[3] || 'out/qa';
const inputProps = process.argv[4] ? JSON.parse(fs.readFileSync(process.argv[4], 'utf-8')) : { bgm: true };
fs.mkdirSync(outDir, { recursive: true });

const t0 = Date.now();
const serveUrl = await bundle({
  entryPoint: path.resolve('src/index.ts'),
  publicDir: path.resolve('public'),
});
console.log('bundled in', ((Date.now() - t0) / 1000).toFixed(1), 's');
const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const composition = await selectComposition({ serveUrl, id: 'AvengersGraphPromo', inputProps, browserExecutable });
for (const frame of frames) {
  const output = path.join(outDir, `f${String(frame).padStart(5, '0')}.png`);
  await renderStill({
    composition,
    serveUrl,
    output,
    frame,
    inputProps,
    imageFormat: 'png',
    browserExecutable,
  });
  console.log('saved', output);
}
console.log('done', ((Date.now() - t0) / 1000).toFixed(1), 's');
