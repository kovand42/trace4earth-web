/**
 * Precomputes the figures of the "Known limitations" box on Home (runs automatically before `npm start` / `npm run build`).
 * It calls the same functions as pages/home/limits.ts (src/app/core/stats.ts), only reading the CSV files from disk.
 * Output: public/assets/data/limits.json (< 1 kB).
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConsumptionCorrelation, loadModelFit } from '../src/app/core/stats';

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

// stats.ts loads 'assets/data/…' with fetch(); here those relative URLs are served from the public folder.
globalThis.fetch = (async (url: string | URL) => {
  const text = await readFile(join(PUBLIC, String(url).replace(/^\//, '')), 'utf8');
  return { ok: true, status: 200, text: async () => text } as Response;
}) as typeof fetch;

const fit = await loadModelFit();
const corr = await loadConsumptionCorrelation();
if (!fit || !corr)
  throw new Error('build-limits: not enough data to compute the Known limitations figures');

const out = join(PUBLIC, 'assets', 'data', 'limits.json');
await writeFile(
  out,
  JSON.stringify({ generated: new Date().toISOString().slice(0, 10), fit, corr }, null, 2) + '\n',
);
console.log(
  `build-limits: model ${fit.from}–${fit.to}, mean ratio ${fit.ratioMean.toFixed(2)}; CED r = ${corr.rLevel.toFixed(3)} → ${out}`,
);
