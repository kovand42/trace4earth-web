import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../shared/article';
import { Chart, ChartSpec } from '../../shared/chart';
import { csvObjects, fetchText, fmt, num } from '../../core/data';
import {
  CountryYear, EDGAR_URL, WB_URL, WbSeries, consumptionCorrelation, edgarYears, globalTotals, isCountry, parseEdgar, parseWorldBank,
} from '../../core/stats';

const CED_URL = 'assets/data/ced_surface_website_data_with_original.csv';

const PALETTE = ['#1d5fa7', '#c62828', '#2e7d32', '#ef6c00', '#6a1b9a', '#00838f', '#5d4037', '#ad1457', '#455a64', '#9e9d24'];

/**
 * Changes after the first-impression test:
 *  - "material consumption" → "private consumption expenditure (current US$)", which is what the data is.
 *  - The caption that described a production-vs-consumption chart that is not shown was removed.
 *  - Correlation is shown for levels AND for year-over-year changes, with an explicit limitations section.
 *  - The 3D surface is shown on large screens only; everyone gets a readable 2D line chart.
 *  - The country overview chart moved here from the Home page.
 */
@Component({
  selector: 'app-ced',
  imports: [Article, Chart, RouterLink],
  template: `
    <app-article route="/ced-analysis">
      <p class="lead">National climate statistics count emissions where they physically occur. They do not show who the goods are produced for. This analysis compares each country’s share of global <strong>private consumption expenditure</strong> with its share of global <strong>CO₂ emissions</strong>. The difference — the Consumption–Emission Discrepancy (CED) — indicates which countries consume more than they emit, and which produce for others.</p>

      <h2>1. Where emissions occur today</h2>
      <p>Annual CO₂ emissions by country (all sectors, EDGAR). Choose a year to compare the 50 largest emitters.</p>
      <label class="inline">Year
        <select [value]="barYear()" (change)="barYear.set(+$any($event.target).value)">
          @for (y of years(); track y) { <option [value]="y">{{ y }}</option> }
        </select>
      </label>
      <app-chart [spec]="barChart()" label="CO2 emissions of the 50 largest emitters in the selected year" caption="CO₂ emissions, megatonnes (Mt). Source: EDGAR." [height]="460" />

      <h2>2. Global trends: consumption and emissions</h2>
      <p>Both series below cover only countries that appear in both datasets, so that missing entries do not distort the comparison. Consumption is <em>household and non-profit final consumption expenditure in current US dollars</em> (World Bank indicator NE.CON.PRVT.CD) — a monetary measure, not a physical amount of materials. It also reflects price levels, inflation and the growing share of services.</p>
      <app-chart [spec]="trendChart()" label="Global CO2 emissions and global private consumption expenditure by year" caption="Left axis: CO₂ emissions (Mt). Right axis: private consumption expenditure (trillion current US$)." />

      @if (corr(); as c) {
        <table class="data stats">
          <caption>Correlation between total CO₂ emissions and total private consumption expenditure, {{ c.from }}–{{ c.to }}</caption>
          <tbody>
            <tr><th scope="row">Levels (Pearson r)</th><td>{{ f3(c.rLevel) }} (R² = {{ f3(c.r2) }})</td></tr>
            <tr><th scope="row">Year-over-year changes (Pearson r)</th><td>{{ f3(c.rDiff) }}</td></tr>
            <tr><th scope="row">Regression on levels</th><td>CO₂ (Mt) ≈ {{ f0(c.slope) }} × consumption (trillion US$) + {{ f0(c.intercept) }}</td></tr>
          </tbody>
        </table>
        <p><strong>How to read this:</strong> a correlation between two series that both grow over time is always high, so the value for levels ({{ f2(c.rLevel) }}) on its own does not prove that emissions follow consumption. The correlation of the <em>year-over-year changes</em> ({{ f2(c.rDiff) }}) removes the common trend: it shows whether years with faster consumption growth are also years with faster emission growth.
          @if (c.rDiff >= 0.5) { The changes also move together clearly, which is consistent with our hypothesis — but it is still not proof of causation. }
          @else if (c.rDiff >= 0.2) { The changes move together only moderately, so the link between consumption and emissions is weaker than the level correlation suggests. }
          @else { The changes hardly move together, so the high level correlation is mainly driven by the common upward trend. }
        </p>
      }

      <h2>3. The Consumption–Emission Discrepancy (CED)</h2>
      <p class="formula">CED<sub>i</sub>(t) = C<sub>i</sub>(t) / ΣC(t) − E<sub>i</sub>(t) / ΣE(t)</p>
      <p>where C<sub>i</sub> is the private consumption expenditure of country <em>i</em> in year <em>t</em>, E<sub>i</sub> its CO₂ emissions, and the sums run over all countries in the dataset. The result is in percentage points.</p>
      <ul>
        <li><strong>Positive CED:</strong> the country’s share of global consumption is larger than its share of emissions — it consumes more than it emits.</li>
        <li><strong>Negative CED:</strong> the country emits a larger share than it consumes — typically because it produces goods used elsewhere.</li>
      </ul>

      <h3>CED by country over time</h3>
      <app-chart [spec]="lineChart()" label="CED in percentage points by country and year" caption="CED in percentage points. Click a country in the legend to hide or show it." [height]="460" />

      @if (wide()) {
        <h3>3D view: all countries stacked by their share of consumption</h3>
        <p>The vertical axis shows the CED. Countries are stacked along the depth axis so that together they represent 100% of global consumption in each year. The coloured lines mark the countries of the chart above, in the same colours. Drag to rotate.</p>
        <app-chart [spec]="surfaceChart()" label="3D surface of CED by year and country" [height]="560" />
      }

      <h2>What we observe</h2>
      <ul>
        <li>The United States and the European Union have a consistently positive CED: they consume a larger share than they emit.</li>
        <li>China has a strongly negative CED: it emits a larger share than it consumes, largely because it manufactures goods for export.</li>
        <li>The gap widens after 2000, in parallel with the globalisation of manufacturing.</li>
      </ul>
      <p>This pattern is consistent with <strong>carbon leakage</strong>: emission-intensive production moves to other countries while consumption stays where it was. Territorial statistics then improve without any benefit for the atmosphere.</p>

      <h2>Limitations</h2>
      <ul>
        <li><strong>Money is not material.</strong> Consumption is measured in current US dollars. Price levels, exchange rates and the share of services differ between countries, so a dollar of consumption does not represent the same physical goods everywhere.</li>
        <li><strong>CED is an indicator, not a footprint.</strong> It compares shares; it does not trace which emissions are embodied in which imports. Consumption-based accounts using multi-regional input–output models do this in more detail (see <a routerLink="/existing-methods">how we relate to existing methods</a>).</li>
        <li><strong>Correlation, not causation.</strong> See the discussion of the correlation above.</li>
        <li><strong>Coverage.</strong> Countries without consumption data are excluded from the comparison.</li>
      </ul>

      <h2>Why it matters</h2>
      <p>The international climate framework is based almost entirely on territorial emissions. A country can lower its official emissions by outsourcing production without reducing its actual impact. Consumption-side information — up to the level of individual purchases — closes this gap and supports policy instruments such as carbon border adjustments.</p>

      <h2>Data sources</h2>
      <ul class="sources">
        <li><a href="https://data.worldbank.org/indicator/NE.CON.PRVT.CD" target="_blank" rel="noopener">World Bank – Households and NPISHs final consumption expenditure (current US$)</a></li>
        <li><a href="https://edgar.jrc.ec.europa.eu/report_2024#emissions_table" target="_blank" rel="noopener">EDGAR – Emissions Database for Global Atmospheric Research, CO₂ by country and sector</a></li>
      </ul>
      @if (error()) { <p class="callout">Some data could not be loaded ({{ error() }}).</p> }
    </app-article>
  `,
})
export class Ced {
  protected readonly error = signal('');
  protected readonly wide = signal(typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches);
  private readonly edgar = signal<CountryYear[]>([]);
  private readonly wb = signal<WbSeries>(new Map());
  private readonly ced = signal<Record<string, string>[]>([]);
  protected readonly barYear = signal(0);

  /** Newest first, for the year selector. */
  protected readonly years = computed(() => edgarYears(this.edgar()).reverse());

  protected readonly barChart = computed<ChartSpec | null>(() => {
    const y = this.barYear();
    if (!y) return null;
    const top = this.edgar().filter(isCountry).map((c) => ({ name: c.name, v: c.byYear.get(y) ?? 0 })).sort((a, b) => b.v - a.v).slice(0, 50);
    return {
      data: [{ x: top.map((t) => t.name), y: top.map((t) => t.v), type: 'bar', marker: { color: '#1d5fa7' }, hovertemplate: '%{x}: %{y:,.0f} Mt<extra></extra>' }],
      layout: { hovermode: 'closest', xaxis: { tickangle: -60, automargin: true }, yaxis: { title: { text: 'Mt CO₂' } }, margin: { l: 64, r: 16, t: 16, b: 140 } },
    };
  });

  /** Shared with Home's "Known limitations" (core/stats.ts). */
  private readonly totals = computed(() => globalTotals(this.edgar(), this.wb()));

  protected readonly trendChart = computed<ChartSpec | null>(() => {
    const t = this.totals();
    if (!t.length) return null;
    return {
      data: [
        { x: t.map((d) => d.year), y: t.map((d) => d.co2), name: 'CO₂ emissions (Mt)', type: 'scatter', mode: 'lines', line: { color: '#c62828', width: 3 } },
        { x: t.map((d) => d.year), y: t.map((d) => d.cons), name: 'Private consumption (trillion US$)', type: 'scatter', mode: 'lines', yaxis: 'y2', line: { color: '#1d5fa7', width: 3, dash: 'dot' } },
      ],
      layout: {
        yaxis: { title: { text: 'Mt CO₂' }, rangemode: 'tozero' },
        yaxis2: { title: { text: 'trillion US$' }, overlaying: 'y', side: 'right', rangemode: 'tozero' },
        margin: { l: 64, r: 64, t: 16, b: 56 },
      },
    };
  });

  protected readonly corr = computed(() => consumptionCorrelation(this.totals()));

  /** CountryLine rows grouped by country; shared by the 2D chart and the markers on the 3D surface. */
  private readonly countryLines = computed(() => {
    const byCode = new Map<string, { index: number; x: number[]; y: number[]; color: string }>();
    for (const r of this.ced().filter((q) => q['Type'] === 'CountryLine')) {
      const k = r['Country_Code'];
      if (!byCode.has(k)) byCode.set(k, { index: num(r['Country_Index']), x: [], y: [], color: PALETTE[byCode.size % PALETTE.length] });
      byCode.get(k)!.x.push(num(r['Year'])); byCode.get(k)!.y.push(num(r['CED']));
    }
    return [...byCode.entries()].map(([code, s]) => ({ code, ...s }));
  });

  protected readonly lineChart = computed<ChartSpec | null>(() => {
    const lines = this.countryLines();
    if (!lines.length) return null;
    const data = lines.map((s) => ({
      x: s.x, y: s.y, name: s.code, type: 'scatter', mode: 'lines',
      line: { color: s.color, width: ['CHN', 'USA', 'EU27'].includes(s.code) ? 3.5 : 1.5 },
      visible: ['CHN', 'USA', 'EU27', 'IND', 'GBR', 'JPN', 'DEU', 'RUS'].includes(s.code) ? true : 'legendonly',
    }));
    return { data, layout: { yaxis: { title: { text: 'CED (percentage points)' }, zeroline: true, zerolinewidth: 2 }, hovermode: 'closest' } };
  });

  protected readonly surfaceChart = computed<ChartSpec | null>(() => {
    const s = this.ced().filter((r) => r['Type'] === 'Surface');
    if (!s.length) return null;
    const xs = [...new Set(s.map((r) => num(r['Year'])))].sort((a, b) => a - b);
    const ys = [...new Set(s.map((r) => num(r['Country_Index'])))].sort((a, b) => a - b);
    const xi = new Map(xs.map((v, i) => [v, i])), yi = new Map(ys.map((v, i) => [v, i]));
    const z: (number | null)[][] = ys.map(() => xs.map(() => null));
    for (const r of s) z[yi.get(num(r['Country_Index']))!][xi.get(num(r['Year']))!] = num(r['CED']);
    const lines = this.countryLines();
    // The countries of the 2D chart, drawn on the surface in the same colours. Lifted by 1% of the CED range
    // so the surface does not hide them; the hover shows the unshifted value.
    const zs = s.map((r) => num(r['CED']));
    const lift = (Math.max(...zs) - Math.min(...zs)) * 0.01;
    const markers = lines.map((l) => ({
      type: 'scatter3d', mode: 'lines+text', name: l.code, showlegend: false,
      x: l.x, y: l.x.map(() => l.index), z: l.y.map((v) => v + lift), customdata: l.y,
      line: { color: l.color, width: 7 },
      text: l.x.map((_, i) => (i === l.x.length - 1 ? l.code : '')), textposition: 'middle right',
      textfont: { color: l.color, size: 13 },
      hovertemplate: `${l.code} · %{x}: %{customdata:.2f} pp<extra></extra>`,
    }));
    return {
      data: [
        { type: 'surface', x: xs, y: ys, z, colorscale: 'RdBu', reversescale: true, cmid: 0, opacity: 0.9, colorbar: { title: { text: 'CED' } } },
        ...markers,
      ],
      layout: {
        hovermode: 'closest', margin: { l: 0, r: 0, t: 0, b: 0 },
        scene: {
          xaxis: { title: { text: 'Year' } },
          yaxis: { title: { text: '' }, tickvals: lines.map((l) => l.index), ticktext: lines.map((l) => l.code) },
          zaxis: { title: { text: 'CED (pp)' } },
          camera: { eye: { x: 1.6, y: -1.6, z: 0.9 } },
        },
      },
    };
  });

  protected f0 = (v: number) => fmt(v, 0);
  protected f2 = (v: number) => fmt(v, 2);
  protected f3 = (v: number) => fmt(v, 3);

  constructor() {
    fetchText(EDGAR_URL).then((t) => {
      this.edgar.set(parseEdgar(t));
      this.barYear.set(this.years()[0] ?? 0);
    }).catch((e: Error) => this.error.set(e.message));

    fetchText(WB_URL).then((t) => this.wb.set(parseWorldBank(t))).catch((e: Error) => this.error.set(e.message));

    fetchText(CED_URL).then((t) => this.ced.set(csvObjects(t))).catch((e: Error) => this.error.set(e.message));
  }
}
