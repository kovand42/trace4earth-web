/**
 * Simple adoption-scenario model for the Trace4Earth standard (Models page, "Scenario" section).
 *
 * Emissions: a baseline path for global fossil CO₂, of which a growing share is "covered" by the standard.
 * Coverage starts with the EU's consumption-based share and spreads logistically (GDPR / CBAM-like diffusion).
 * Every covered cohort declines by an extra rate per year on top of the baseline, from the year it joins.
 *
 * Atmosphere: the difference to the baseline is propagated with the CO₂ impulse response function of
 * Joos et al. (2013, Atmos. Chem. Phys. 13, 2793–2825), multi-model mean. No climate–carbon feedbacks.
 * All numbers are illustrative; they depend entirely on the assumptions chosen.
 */
import { GT_PER_PPM } from './stats';

export interface ScenarioParams {
  /** First year the EU applies the standard. */
  start: number;
  /** Year in which half of the final global coverage is reached. */
  mid: number;
  /** Final share of global fossil CO₂ covered (0–1). */
  coverage: number;
  /** Extra annual decline of covered emissions, beyond the baseline (0–1). */
  extra: number;
  /** Logistic steepness of the spread (0.3 ≈ from 10 % to 90 % of the final coverage in about 15 years). */
  steepness: number;
}

export interface ScenarioResult {
  years: number[];
  baseline: number[];
  emissions: number[];
  coverage: number[];
  /** Lower atmospheric concentration than in the baseline, ppm (negative = lower). */
  concGap: number[];
  /** Change of the annual concentration increase vs. the baseline, ppm/yr (negative = slower). */
  growthGap: number[];
  /** Approximate annual concentration increase in the baseline, ppm/yr. */
  baselineGrowth: number[];
  /** First year the slowdown exceeds the typical year-to-year natural variability (0.5 ppm/yr), or null. */
  detectYear: number | null;
}

export const FIRST_YEAR = 2025;
export const LAST_YEAR = 2070;
/** EU share of global consumption-based CO₂ (Eurostat: 3.5 of 38.2 Gt in 2022). */
export const EU_SHARE = 0.09;
/** Interannual variability of the atmospheric growth rate used as detection threshold, ppm/yr. */
export const DETECT_PPM_PER_YEAR = 0.5;
/** Land-use CO₂ added for the baseline growth approximation, Gt/yr; airborne fraction ≈ 0.45. */
const LAND_USE_GT = 3.5;
const AIRBORNE_FRACTION = 0.45;

export const PRESETS: Record<'slow' | 'central' | 'fast', ScenarioParams> = {
  slow: { start: 2035, mid: 2050, coverage: 0.6, extra: 0.02, steepness: 0.2 },
  central: { start: 2033, mid: 2042, coverage: 0.85, extra: 0.03, steepness: 0.3 },
  fast: { start: 2032, mid: 2038, coverage: 0.95, extra: 0.045, steepness: 0.4 },
};

/** Global fossil CO₂, Gt/yr: ≈38 Gt until 2030, then −1 %/yr (roughly current policies). */
export function baselineEmissions(year: number): number {
  return year <= 2030 ? 38 : 38 * Math.pow(0.99, year - 2030);
}

const IRF_A = [0.2173, 0.224, 0.2824, 0.2763];
const IRF_TAU = [0, 394.4, 36.54, 4.304];
/** Fraction of a CO₂ pulse still airborne after t years (Joos et al. 2013). */
export function airborne(t: number): number {
  let f = IRF_A[0];
  for (let i = 1; i < 4; i++) f += IRF_A[i] * Math.exp(-t / IRF_TAU[i]);
  return f;
}

export function runScenario(p: ScenarioParams): ScenarioResult {
  const years: number[] = [];
  for (let y = FIRST_YEAR; y <= LAST_YEAR; y++) years.push(y);

  const baseline = years.map(baselineEmissions);
  const coverage: number[] = [];
  const emissions: number[] = [];
  const cohorts: { share: number; from: number }[] = [];
  let covered = 0;

  for (const y of years) {
    let c = 0;
    if (y >= p.start) {
      const logistic = p.coverage / (1 + Math.exp(-p.steepness * (y - p.mid)));
      c = Math.min(p.coverage, Math.max(EU_SHARE, logistic));
    }
    if (c > covered) {
      cohorts.push({ share: c - covered, from: y });
      covered = c;
    }
    const mult = cohorts.reduce((s, k) => s + k.share * Math.pow(1 - p.extra, y - k.from), 0) + (1 - covered);
    coverage.push(covered);
    emissions.push(baselineEmissions(y) * mult);
  }

  const diff = emissions.map((e, i) => e - baseline[i]);
  const concGap = years.map((_, i) => {
    let s = 0;
    for (let j = 0; j <= i; j++) s += diff[j] * airborne(i - j);
    return s / GT_PER_PPM;
  });
  const growthGap = concGap.map((g, i) => (i === 0 ? 0 : g - concGap[i - 1]));
  const baselineGrowth = baseline.map((e) => (AIRBORNE_FRACTION * (e + LAND_USE_GT)) / GT_PER_PPM);
  const hit = growthGap.findIndex((g) => g <= -DETECT_PPM_PER_YEAR);

  return { years, baseline, emissions, coverage, concGap, growthGap, baselineGrowth, detectYear: hit < 0 ? null : years[hit] };
}
