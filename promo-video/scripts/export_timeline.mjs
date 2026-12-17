// Export the timeline tables from src/Main.tsx to analysis/timeline.json (single source of truth).
// Usage: node scripts/export_timeline.mjs
import { build } from 'esbuild';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'analysis/.timeline.bundle.cjs');
await build({
  entryPoints: [resolve(root, 'src/Main.tsx')],
  bundle: true,
  format: 'cjs',
  platform: 'node',
  jsx: 'automatic',
  external: ['remotion', 'react', 'react-dom', 'react/jsx-runtime'],
  loader: { '.json': 'json' },
  outfile: out,
  logLevel: 'error',
});
const m = await import(pathToFileURL(out).href);
const data = {
  FPS: m.FPS, TOTAL: m.TOTAL ?? 900,
  SOURCE_BEAT0: m.SOURCE_BEAT0, BEAT_INT: m.BEAT_INT,
  OUTPUT_AUDIO_OFFSET_F: m.OUTPUT_AUDIO_OFFSET_F, BGM_START: m.BGM_START,
  SHOTS: m.SHOTS, TITLE_CARDS: m.TITLE_CARDS, CAPTIONS: m.CAPTIONS, SFX: m.SFX,
  SOURCE_PEAK_LAG_F: m.SOURCE_PEAK_LAG_F, BGM_VOLUME: m.BGM_VOLUME,
  beats: Object.fromEntries([0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 47, 48, 51, 53, 55].map((n) => [n, m.beatF(n)])),
};
mkdirSync(resolve(root, 'analysis'), { recursive: true });
writeFileSync(resolve(root, 'analysis/timeline.json'), JSON.stringify(data, null, 2));
console.log('wrote analysis/timeline.json', Object.keys(data.SHOTS).length, 'shots', data.SFX.length, 'sfx');
