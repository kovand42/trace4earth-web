import { csvObjects, diff, fetchText, linreg, mean, median, num, parseCsv, pearson, stdev } from './data';

/*
 * Shared calculations for the /models and /ced-analysis articles AND the "Known limitations" box on Home.
 * Every number quoted on Home is computed here from the same data files, so Home and the articles cannot drift apart.
 */

// ── Initial model: fossil extraction vs. measured atmospheric CO₂ change ─────────────────────────────

/*
 * Emission factors (IPCC 2006 Guidelines, Vol. 2, Table 1.4, default CO₂ factors on a net calorific basis):
 *   coal (other bituminous) 94.6 t/TJ, crude oil 73.3 t/TJ, natural gas 56.1 t/TJ.
 *   1 TWh = 3.6 PJ  →  t CO₂ per TWh = factor × 3 600.
 * Conversion: 1 ppm CO₂ in the atmosphere ≈ 2.124 GtC ≈ 7.78 GtCO₂ (Global Carbon Budget).
 *
 * NOTE for the team: if you prefer to keep your original calculation, replace `fossilGt()` with it.
 * Home and /models both read from here, so they will change together.
 */
const T_PER_TWH = { coal: 94.6 * 3600, oil: 73.3 * 3600, gas: 56.1 * 3600 };
/** Traditional biomass: IPCC 2006, Vol. 2, Table 1.4, wood / wood waste, 112 t CO₂/TJ. */
const T_PER_TWH_BIOMASS = 112 * 3600;
export const GT_PER_PPM = 7.78;
export const MODEL_URL = 'assets/data/models/global_primary_energy_calc.csv';
/** Global CO₂ from land-use change (GtCO₂), Global Carbon Budget via Our World in Data (owid/co2-data, World, land_use_change_co2 ÷ 1000). */
export const LUC_URL = 'assets/data/models/land_use_change_co2.csv';

export interface ModelRow { year: number; coal: number; oil: number; gas: number; biomass: number; ppm: number; ocean: number; land: number }
export interface ModelPoint { year: number; meas: number; fossil: number; ocean: number; land: number; luc: number; biomass: number }
/** What the model includes. Sources beyond fossil fuels are optional; Home quotes the default (fossil minus both sinks). */
export interface ModelOptions { ocean: boolean; land: boolean; luc?: boolean; biomass?: boolean }
const DEFAULT_OPTIONS: ModelOptions = { ocean: true, land: true, luc: false, biomass: false };

export function fossilGt(r: ModelRow): number {
  return (r.coal * T_PER_TWH.coal + r.oil * T_PER_TWH.oil + r.gas * T_PER_TWH.gas) / 1e9;
}

export function parseModelCsv(text: string): ModelRow[] {
  return csvObjects(text).map((o) => ({
    year: num(o['Year']), coal: num(o['Coal TWh']) || 0, oil: num(o['Oil TWh']) || 0, gas: num(o['Gas TWh']) || 0,
    biomass: num(o['Traditional biomass TWh']),
    ppm: num(o['co2 ppm']), ocean: num(o['absortion_ocean']), land: num(o['absortion_land']),
  })).filter((r) => Number.isFinite(r.year)).sort((a, b) => a.year - b.year);
}

/** Year → GtCO₂ from land-use change. */
export function parseLucCsv(text: string): Map<number, number> {
  return new Map(csvObjects(text).map((o) => [num(o['Year']), num(o['LUC GtCO2'])] as const).filter(([y, v]) => Number.isFinite(y) && Number.isFinite(v)));
}

/** Years with a measured change (ppm available for the year and the previous year), in GtCO₂. */
export function modelSeries(rows: ModelRow[], luc: Map<number, number> = new Map()): ModelPoint[] {
  const r = rows.filter((x) => Number.isFinite(x.ppm));
  return r.slice(1).map((x, i) => ({
    year: x.year,
    meas: (x.ppm - r[i].ppm) * GT_PER_PPM,
    fossil: fossilGt(x),
    ocean: x.ocean,
    land: x.land,
    luc: luc.get(x.year) ?? NaN,
    biomass: (x.biomass * T_PER_TWH_BIOMASS) / 1e9,
  })).filter((x) => r.find((p) => p.year === x.year - 1));
}

export function modelValue(x: ModelPoint, o: ModelOptions): number {
  return x.fossil + (o.luc ? x.luc : 0) + (o.biomass ? x.biomass : 0) - (o.ocean ? x.ocean || 0 : 0) - (o.land ? x.land || 0 : 0);
}

export interface ModelFit {
  from: number; to: number; sumMeas: number; sumModel: number; cover: number;
  ratioMean: number; ratioMedian: number; ratioMin: number; ratioMax: number; ratioSd: number; mad: number;
}

/** Fit statistics over the years where both sink estimates (and every selected source) exist. */
export function modelFit(series: ModelPoint[], opts: ModelOptions = DEFAULT_OPTIONS): ModelFit | null {
  const s = series.filter((x) => Number.isFinite(x.ocean) && Number.isFinite(x.land) && Number.isFinite(modelValue(x, opts)));
  if (s.length < 3) return null;
  const meas = s.map((x) => x.meas), mod = s.map((x) => modelValue(x, opts));
  const ratios = s.map((_, i) => mod[i] / meas[i]);
  const sumMeas = meas.reduce((a, b) => a + b, 0), sumModel = mod.reduce((a, b) => a + b, 0);
  return {
    from: s[0].year, to: s[s.length - 1].year, sumMeas, sumModel, cover: sumModel / sumMeas,
    ratioMean: mean(ratios), ratioMedian: median(ratios), ratioMin: Math.min(...ratios), ratioMax: Math.max(...ratios), ratioSd: stdev(ratios),
    mad: mean(meas.map((m, i) => Math.abs(m - mod[i]))),
  };
}

export async function loadModelFit(): Promise<ModelFit | null> {
  return modelFit(modelSeries(parseModelCsv(await fetchText(MODEL_URL))));
}

// ── CED: global private consumption vs. global CO₂ emissions ─────────────────────────────────────────

export const EDGAR_URL = 'assets/data/co2_by_country_sector.csv';
export const WB_URL = 'assets/data/API_NE.CON.PRVT.CD_DS2_en_csv_v2_80731.csv';

export interface CountryYear { code: string; name: string; byYear: Map<number, number> }
export type WbSeries = Map<string, Map<number, number>>;
export interface GlobalTotal { year: number; co2: number; cons: number }
export interface ConsumptionCorrelation { from: number; to: number; rLevel: number; r2: number; rDiff: number; slope: number; intercept: number }

/** EDGAR CO₂ by country and sector, summed over sectors. */
export function parseEdgar(text: string): CountryYear[] {
  const [head, ...rows] = parseCsv(text);
  const yearCols = head.map((h, i) => [Number(h), i] as const).filter(([y]) => Number.isInteger(y) && y > 1900);
  const ci = head.indexOf('Country Code'), ni = head.indexOf('Country');
  const map = new Map<string, CountryYear>();
  for (const r of rows) {
    const code = r[ci];
    if (!code) continue;
    const c = map.get(code) ?? { code, name: r[ni], byYear: new Map<number, number>() };
    for (const [y, i] of yearCols) { const v = num(r[i]); if (Number.isFinite(v)) c.byYear.set(y, (c.byYear.get(y) ?? 0) + v); }
    map.set(code, c);
  }
  return [...map.values()];
}

/** World Bank private consumption expenditure (current US$). The CSV starts with 4 metadata lines. */
export function parseWorldBank(text: string): WbSeries {
  const rows = parseCsv(text);
  const hi = rows.findIndex((r) => r[0] === 'Country Name');
  const head = rows[hi];
  const ci = head.indexOf('Country Code');
  const m: WbSeries = new Map();
  for (const r of rows.slice(hi + 1)) {
    const byYear = new Map<number, number>();
    head.forEach((h, i) => { const y = Number(h), v = num(r[i]); if (Number.isInteger(y) && y > 1900 && Number.isFinite(v)) byYear.set(y, v); });
    m.set(r[ci], byYear);
  }
  return m;
}

export const isCountry = (c: CountryYear) => c.code !== 'EU27' && !/total/i.test(c.name);

export function edgarYears(edgar: CountryYear[]): number[] {
  const ys = new Set<number>();
  edgar.forEach((c) => c.byYear.forEach((_, y) => ys.add(y)));
  return [...ys].sort((a, b) => a - b);
}

/** Global totals over the countries present in both datasets, per year with data in both (ascending). */
export function globalTotals(edgar: CountryYear[], wb: WbSeries): GlobalTotal[] {
  const out: GlobalTotal[] = [];
  if (!wb.size) return out;
  for (const y of edgarYears(edgar)) {
    let co2 = 0, cons = 0;
    for (const c of edgar) {
      if (!isCountry(c)) continue;
      const e = c.byYear.get(y), w = wb.get(c.code)?.get(y);
      if (e !== undefined && w !== undefined && Number.isFinite(e) && Number.isFinite(w)) { co2 += e; cons += w / 1e12; }
    }
    if (cons > 0) out.push({ year: y, co2, cons });
  }
  return out;
}

/** Correlation on levels and on year-over-year changes (the latter removes the common upward trend). */
export function consumptionCorrelation(t: GlobalTotal[]): ConsumptionCorrelation | null {
  if (t.length < 5) return null;
  const x = t.map((d) => d.cons), y = t.map((d) => d.co2);
  const lr = linreg(x, y);
  return { from: t[0].year, to: t[t.length - 1].year, rLevel: pearson(x, y), r2: lr.r2, rDiff: pearson(diff(x), diff(y)), slope: lr.slope, intercept: lr.intercept };
}

export async function loadConsumptionCorrelation(): Promise<ConsumptionCorrelation | null> {
  const [e, w] = await Promise.all([fetchText(EDGAR_URL), fetchText(WB_URL)]);
  return consumptionCorrelation(globalTotals(parseEdgar(e), parseWorldBank(w)));
}
