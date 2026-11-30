import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../shared/article';
import { Chart, ChartSpec } from '../../shared/chart';
import { fetchText, fmt } from '../../core/data';
import { GT_PER_PPM, MODEL_URL, ModelRow, modelFit, modelSeries, modelValue, parseModelCsv } from '../../core/stats';
import { ScenarioCalculator } from './scenario-calculator';

/*
 * Units changed from "number of CO₂ molecules" (10^38–10^40) to gigatonnes of CO₂ (GtCO₂),
 * with a switch to ppm, so the figures can be compared with the Global Carbon Budget, IPCC and NOAA.
 * Emission factors, conversion and fit statistics live in core/stats.ts — Home quotes the same numbers.
 */
type Unit = 'gt' | 'ppm';

@Component({
  selector: 'app-models',
  imports: [Article, Chart, RouterLink, ScenarioCalculator],
  template: `
    <app-article route="/models">
      <p class="lead">
        Our aim is to follow every tonne of CO₂ that human activity releases into the atmosphere —
        except emissions from natural human existence, such as breathing. To do this, we first check
        a simple question:
        <strong
          >can the extraction of coal, oil and gas explain the measured rise of CO₂ in the
          atmosphere?</strong
        >
        If it can, measuring at the source is a sound basis for the whole accounting chain.
      </p>

      <div class="unit-switch" role="group" aria-label="Unit">
        <span>Show values in</span>
        <button type="button" [class.on]="unit() === 'gt'" (click)="unit.set('gt')">
          GtCO₂ per year
        </button>
        <button type="button" [class.on]="unit() === 'ppm'" (click)="unit.set('ppm')">
          ppm per year
        </button>
      </div>

      <h2>1. What is measured: CO₂ in the atmosphere</h2>
      <p>
        The atmospheric CO₂ measured at Mauna Loa rose from about {{ stock(first()?.ppm) }} in
        {{ first()?.year }} to {{ stock(last()?.ppm) }} in {{ last()?.year }}. The model below
        explains the <em>year-to-year change</em> of this curve.
      </p>
      <app-chart
        [spec]="concChart()"
        label="Atmospheric CO₂ by year"
        [caption]="concCaption()"
        [height]="320"
      />

      <h2>2. Starting model: only coal, oil and gas</h2>
      <p>
        Imagine a small planet — like the one in <em>The Little Prince</em> — with nothing on it but
        a coal mine, an oil rig and a gas well, where all extracted carbon ends up in the atmosphere
        as CO₂.
      </p>
      <app-chart
        [spec]="startChart()"
        label="Fossil CO2 emissions compared with measured annual increase in the atmosphere"
        caption="Blue: measured annual increase in the atmosphere. Red: CO₂ from extracted coal, oil and gas."
      />
      <p>
        Emissions from fossil fuels are clearly larger than the increase in the atmosphere. Roughly
        half of the CO₂ is taken up by the oceans and by vegetation, so these sinks cannot be
        ignored.
      </p>

      <h2>3. Initial model: adding the ocean and the land</h2>
      <p>
        Now the planet also has a lake and a tree: part of the CO₂ dissolves in the water, part is
        used by plants. The sink estimates come from the Global Carbon Budget.
      </p>
      <fieldset class="toggles">
        <legend>Include in the model</legend>
        <label
          ><input type="checkbox" [checked]="useOcean()" (change)="useOcean.set(!useOcean())" />
          Ocean sink</label
        >
        <label
          ><input type="checkbox" [checked]="useLand()" (change)="useLand.set(!useLand())" /> Land
          sink</label
        >
        <label
          ><input
            type="checkbox"
            [checked]="useBiomass()"
            (change)="useBiomass.set(!useBiomass())"
          />
          Traditional biomass (preview, phase 2)</label
        >
      </fieldset>
      <p class="note">
        <strong>Traditional biomass is a preview of phase 2, not part of the initial model.</strong>
        When switched on, the model adds the full CO₂ from burning firewood, charcoal, crop residues
        and dung (112 t CO₂/TJ). We have not built it in yet, because reliable data are missing:
        traditional biomass is mostly collected and used outside markets, so there are no invoices
        or trade statistics behind it; global figures are estimates with wide uncertainty, and for
        recent years the dataset simply carries a constant value forward. It is also unknown which
        share regrows and is therefore close to carbon-neutral, and which share causes lasting
        deforestation. Land-use change — the other phase-2 source — has the same problem: it is the
        least certain term of the global carbon budget and partly overlaps with biomass burning.
        Phase 2 therefore starts with the data: agreeing on sources, boundaries and an allocation
        rule before either source enters the model.
      </p>
      <app-chart
        [spec]="initChart()"
        label="Measured annual increase compared with the model"
        caption="Blue: measured annual increase. Red: model = fossil CO₂ plus the selected sources, minus the selected sinks."
      />

      @if (stats(); as s) {
        <h3>How well does it fit? ({{ s.from }}–{{ s.to }})</h3>
        <table class="data stats">
          <tbody>
            <tr>
              <th scope="row">Cumulative increase, measured</th>
              <td>{{ v(s.sumMeas) }}</td>
            </tr>
            <tr>
              <th scope="row">Cumulative increase, model</th>
              <td>{{ v(s.sumModel) }}</td>
            </tr>
            <tr>
              <th scope="row">Model ÷ measured, whole period</th>
              <td>{{ f2(s.cover) }}</td>
            </tr>
            <tr>
              <th scope="row">Model ÷ measured, single years</th>
              <td>
                mean {{ f2(s.ratioMean) }}, median {{ f2(s.ratioMedian) }}, range
                {{ f2(s.ratioMin) }}–{{ f2(s.ratioMax) }}, standard deviation {{ f2(s.ratioSd) }}
              </td>
            </tr>
            <tr>
              <th scope="row">Mean absolute deviation per year</th>
              <td>{{ v(s.mad) }}</td>
            </tr>
          </tbody>
        </table>
        <p>
          <strong>How to read this:</strong> over the whole period the model accounts for
          {{ pct(s.cover) }} of the measured increase. Individual years scatter much more ({{
            f2(s.ratioMin)
          }}–{{ f2(s.ratioMax) }}), mainly because natural sinks vary strongly from year to year
          (for example in El Niño years). The model therefore describes the long-term rise well, but
          it is not a forecast for any single year.
        </p>
      }

      <h2>What the model does not include yet</h2>
      <ul>
        <li>
          <strong>Land-use change</strong> (deforestation) and
          <strong>traditional biomass</strong> as CO₂ sources — planned for the second phase,
          together with a broader analysis of agriculture, once reliable data are available.
          Traditional biomass can already be switched on above as a preview.
        </li>
        <li><strong>Cement production</strong> and other industrial process emissions.</li>
        <li><strong>Other greenhouse gases</strong> such as methane and nitrous oxide.</li>
        <li>
          Uncertainty of the sink estimates themselves, which is substantial for the land sink.
        </li>
      </ul>

      <h2 id="scenario">4. Scenario: what if the standard spreads like the GDPR?</h2>
      <p>
        The EU's consumption causes about 9 % of global CO₂ emissions, so the standard in the EU
        alone would barely show in the atmosphere. Its leverage comes from spreading: suppliers that
        already state CO₂ for EU customers tend to use one invoice for everyone, and countries whose
        exporters face the substitution factor have a reason to adopt the standard themselves. The
        EU data protection regulation (GDPR) followed this path, and the EU carbon border adjustment
        (CBAM) is already triggering carbon pricing in exporting countries.
      </p>
      <p>
        Choose how fast the standard spreads and how much faster covered emissions fall. The model
        shows the effect on global emissions and on the annual rise of atmospheric CO₂.
      </p>
      <app-scenario-calculator />
      <p class="callout">
        <strong>Illustrative, not a forecast.</strong> The baseline (about 38 Gt of fossil CO₂ until
        2030, then −1 % per year), the spread and the extra reduction are assumptions. The
        atmospheric response uses the CO₂ impulse response function of Joos et al. (2013) without
        climate–carbon feedbacks. Even in fast scenarios, the concentration keeps rising for decades
        – only more slowly. This is why emissions need to be measured directly, on invoices: the
        atmosphere shows the effect years later.
      </p>

      <h2>What this means for the carbon footprint</h2>
      <p>
        The model implies that familiar concepts such as the carbon footprint need to be defined
        step by step as the project develops. Our initial definition is:
      </p>
      <blockquote>
        The carbon footprint of a product or service is the CO₂ emitted into the atmosphere from
        coal, oil and gas up to the point when the product or service is purchased — plus, for a
        product, the CO₂ that a possible future combustion of the product would release.
      </blockquote>
      <p>
        How this is applied along the supply chain is explained in the
        <a routerLink="/solution-high-level">solution overview</a>.
      </p>

      <h2>Method and sources</h2>
      <ul class="sources">
        <li>
          Primary energy from coal, oil and gas (TWh):
          <a
            href="https://ourworldindata.org/energy-production-consumption"
            target="_blank"
            rel="noopener"
            >Our World in Data, based on the Energy Institute Statistical Review of World Energy</a
          >.
        </li>
        <li>
          CO₂ factors: IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Vol. 2, Table
          1.4 (coal 94.6, crude oil 73.3, natural gas 56.1 t CO₂/TJ).
        </li>
        <li>
          Atmospheric CO₂:
          <a href="https://gml.noaa.gov/ccgg/trends/" target="_blank" rel="noopener"
            >NOAA Global Monitoring Laboratory, Mauna Loa annual mean</a
          >; 1 ppm ≈ 7.78 GtCO₂.
        </li>
        <li>
          Ocean and land sinks:
          <a href="https://globalcarbonbudget.org/" target="_blank" rel="noopener"
            >Global Carbon Budget</a
          >.
        </li>
        <li>
          Traditional biomass (TWh): Our World in Data, as above; CO₂ factor IPCC 2006, Vol. 2,
          Table 1.4 (wood / wood waste, 112 t CO₂/TJ).
        </li>
        <li>
          Scenario: EU consumption-based CO₂ share from
          <a
            href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Greenhouse_gas_emission_statistics_-_carbon_footprints"
            target="_blank"
            rel="noopener"
            >Eurostat, carbon footprints</a
          >
          (3.5 of 38.2 Gt in 2022); atmospheric response from Joos et al. (2013),
          <a href="https://doi.org/10.5194/acp-13-2793-2013" target="_blank" rel="noopener"
            >Atmos. Chem. Phys. 13, 2793–2825</a
          >.
        </li>
      </ul>
      @if (error()) {
        <p class="callout">The model data could not be loaded ({{ error() }}).</p>
      }
    </app-article>
  `,
})
export class Models {
  protected readonly unit = signal<Unit>('gt');
  protected readonly useOcean = signal(true);
  protected readonly useLand = signal(true);
  protected readonly error = signal('');
  protected readonly useBiomass = signal(false);
  private readonly rows = signal<ModelRow[]>([]);
  // Land-use change is not offered on the page (phase 2): no LUC data is loaded and the term stays switched off.
  private readonly series = computed(() => modelSeries(this.rows(), new Map<number, number>()));
  private readonly sinks = computed(() => ({
    ocean: this.useOcean(),
    land: this.useLand(),
    luc: false,
    biomass: this.useBiomass(),
  }));

  protected readonly first = computed(() => this.rows().find((r) => Number.isFinite(r.ppm)));
  protected readonly last = computed(() =>
    [...this.rows()].reverse().find((r) => Number.isFinite(r.ppm)),
  );

  private model(x: Parameters<typeof modelValue>[0]): number {
    return modelValue(x, this.sinks());
  }
  private conv = (gt: number) => (this.unit() === 'gt' ? gt : gt / GT_PER_PPM);
  private get axis() {
    return this.unit() === 'gt' ? 'GtCO₂ per year' : 'ppm per year';
  }

  protected readonly concChart = computed<ChartSpec | null>(() => {
    const r = this.rows().filter((x) => Number.isFinite(x.ppm));
    if (!r.length) return null;
    const gt = this.unit() === 'gt';
    return {
      data: [
        {
          x: r.map((x) => x.year),
          y: r.map((x) => (gt ? x.ppm * GT_PER_PPM : x.ppm)),
          type: 'scatter',
          mode: 'lines',
          name: gt ? 'CO₂ in the atmosphere (GtCO₂)' : 'CO₂ (ppm)',
          line: { color: '#1d5fa7', width: 3 },
        },
      ],
      layout: {
        yaxis: { title: { text: gt ? 'GtCO₂ in the atmosphere' : 'ppm' } },
        showlegend: false,
      },
    };
  });

  protected readonly concCaption = computed(() =>
    this.unit() === 'gt'
      ? 'Total CO₂ in the atmosphere (GtCO₂), from the annual mean concentration × 7.78 GtCO₂ per ppm.'
      : 'Annual mean CO₂ concentration (ppm).',
  );

  protected readonly startChart = computed<ChartSpec | null>(() => {
    const s = this.series();
    if (!s.length) return null;
    return {
      data: [
        {
          x: s.map((x) => x.year),
          y: s.map((x) => this.conv(x.meas)),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Measured increase',
          line: { color: '#1d5fa7' },
        },
        {
          x: s.map((x) => x.year),
          y: s.map((x) => this.conv(x.fossil)),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Fossil CO₂ (coal, oil, gas)',
          line: { color: '#c62828' },
        },
      ],
      layout: { yaxis: { title: { text: this.axis }, rangemode: 'tozero' } },
    };
  });

  protected readonly initChart = computed<ChartSpec | null>(() => {
    const s = this.series();
    if (!s.length) return null;
    return {
      data: [
        {
          x: s.map((x) => x.year),
          y: s.map((x) => this.conv(x.meas)),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Measured increase',
          line: { color: '#1d5fa7' },
        },
        {
          x: s.map((x) => x.year),
          y: s.map((x) => this.conv(this.model(x))),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Model',
          line: { color: '#c62828' },
        },
      ],
      layout: { yaxis: { title: { text: this.axis }, rangemode: 'tozero' } },
    };
  });

  protected readonly stats = computed(() => modelFit(this.series(), this.sinks()));

  protected f1 = (x?: number) => fmt(x ?? NaN, 1);
  /** Atmospheric stock in the selected unit: ppm, or GtCO₂ (ppm × 7.78). */
  protected stock = (ppm?: number) =>
    ppm === undefined
      ? '–'
      : this.unit() === 'gt'
        ? `${fmt(ppm * GT_PER_PPM, 0)} GtCO₂ (${fmt(ppm, 1)} ppm)`
        : `${fmt(ppm, 1)} ppm`;
  protected f2 = (x: number) => fmt(x, 2);
  protected pct = (x: number) => `${fmt(x * 100, 0)}%`;
  protected v = (gt: number) =>
    this.unit() === 'gt' ? `${fmt(gt, 1)} GtCO₂` : `${fmt(gt / GT_PER_PPM, 1)} ppm`;

  constructor() {
    fetchText(MODEL_URL)
      .then((t) => this.rows.set(parseModelCsv(t)))
      .catch((e: Error) => this.error.set(e.message));
  }
}
