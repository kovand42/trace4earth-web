import { Component, computed, signal } from '@angular/core';
import { Chart, ChartSpec } from '../../shared/chart';
import { fmt } from '../../core/data';
import { DETECT_PPM_PER_YEAR, EU_SHARE, PRESETS, ScenarioParams, runScenario } from '../../core/scenario';

type PresetKey = keyof typeof PRESETS;

/**
 * Interactive scenario calculator: how fast could emissions fall, and when would it show in the atmosphere,
 * if the standard spreads beyond the EU like the GDPR did? Model and assumptions: core/scenario.ts.
 */
@Component({
  selector: 'app-scenario-calculator',
  imports: [Chart],
  template: `
    <div class="scn">
      <div class="scn-presets" role="group" aria-label="Scenario presets">
        @for (p of presetList; track p.key) {
          <button type="button" class="btn ghost" [class.on]="preset() === p.key" (click)="apply(p.key)">{{ p.label }}</button>
        }
      </div>

      <div class="scn-controls">
        <label>
          <span>EU applies the standard from <strong>{{ params().start }}</strong></span>
          <input type="range" min="2030" max="2040" step="1" [value]="params().start" (input)="set('start', $event)" />
        </label>
        <label>
          <span>Half of the final coverage reached in <strong>{{ params().mid }}</strong></span>
          <input type="range" min="2035" max="2060" step="1" [value]="params().mid" (input)="set('mid', $event)" />
        </label>
        <label>
          <span>Final share of global fossil CO₂ covered: <strong>{{ pct(params().coverage) }}</strong></span>
          <input type="range" min="0.2" max="1" step="0.05" [value]="params().coverage" (input)="set('coverage', $event)" />
        </label>
        <label>
          <span>Extra reduction of covered emissions: <strong>{{ pct1(params().extra) }} per year</strong></span>
          <input type="range" min="0.01" max="0.06" step="0.005" [value]="params().extra" (input)="set('extra', $event)" />
        </label>
      </div>

      <dl class="scn-results">
        <div><dt>Emissions in 2050 vs. baseline</dt><dd>{{ change(2050) }}</dd></div>
        <div><dt>Emissions in 2070 vs. baseline</dt><dd>{{ change(2070) }}</dd></div>
        <div><dt>Lower CO₂ concentration in 2050</dt><dd>{{ gap(2050) }} ppm</dd></div>
        <div><dt>Slowdown larger than natural variability</dt><dd>{{ result().detectYear ?? 'after 2070' }}</dd></div>
      </dl>

      <app-chart [spec]="emissionChart()" label="Global fossil CO2 emissions: baseline and scenario" [height]="340"
        caption="Grey: baseline (about 38 Gt until 2030, then −1 % per year). Green: scenario with the standard. Dotted: share of global emissions covered (right axis)." />
      <app-chart [spec]="growthChart()" label="Annual increase of atmospheric CO2: baseline and scenario" [height]="300"
        [caption]="growthCaption" />
    </div>
  `,
  styles: `
    .scn { margin: 1.5rem 0; }
    .scn-presets { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
    .scn-presets .on { background: var(--navy); color: #fff; border-color: var(--navy); }
    .scn-controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.9rem 1.5rem; margin-bottom: 1.25rem; }
    .scn-controls label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.92rem; }
    .scn-controls input[type='range'] { width: 100%; accent-color: var(--green); }
    .scn-results { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem; margin: 0 0 1rem; }
    .scn-results div { background: var(--bg-alt); border: 1px solid var(--line); border-radius: var(--radius); padding: 0.75rem 0.9rem; }
    .scn-results dt { font-size: 0.8rem; color: var(--muted); }
    .scn-results dd { margin: 0.2rem 0 0; font-size: 1.35rem; font-weight: 700; color: var(--navy); }
  `,
})
export class ScenarioCalculator {
  protected readonly presetList: { key: PresetKey; label: string }[] = [
    { key: 'slow', label: 'Slow spread' },
    { key: 'central', label: 'GDPR-like spread' },
    { key: 'fast', label: 'Fast (climate pressure)' },
  ];
  protected readonly preset = signal<PresetKey | null>('central');
  protected readonly params = signal<ScenarioParams>({ ...PRESETS.central });
  protected readonly result = computed(() => runScenario(this.params()));

  protected readonly growthCaption =
    `Grey: approximate baseline increase. Green: scenario. The difference becomes clearly visible in measurements once it exceeds ` +
    `the natural year-to-year variability of about ${DETECT_PPM_PER_YEAR} ppm per year.`;

  protected apply(key: PresetKey): void {
    this.preset.set(key);
    this.params.set({ ...PRESETS[key] });
  }

  protected set(field: 'start' | 'mid' | 'coverage' | 'extra', ev: Event): void {
    const v = Number((ev.target as HTMLInputElement).value);
    this.preset.set(null);
    this.params.update((p) => {
      const next = { ...p, [field]: v };
      if (field === 'start' && next.mid < v) next.mid = v;
      if (field === 'mid' && next.start > v) next.start = v;
      if (next.coverage < EU_SHARE) next.coverage = EU_SHARE;
      return next;
    });
  }

  protected pct = (v: number) => `${Math.round(v * 100)} %`;
  protected pct1 = (v: number) => `${fmt(v * 100, 1)} %`;

  protected change(year: number): string {
    const r = this.result();
    const i = r.years.indexOf(year);
    return `${fmt((r.emissions[i] / r.baseline[i] - 1) * 100, 0)} %`;
  }

  protected gap(year: number): string {
    const r = this.result();
    return fmt(r.concGap[r.years.indexOf(year)], 1);
  }

  protected readonly emissionChart = computed<ChartSpec>(() => {
    const r = this.result();
    return {
      data: [
        { x: r.years, y: r.baseline, name: 'Baseline', type: 'scatter', mode: 'lines', line: { color: '#8a94a3', width: 2 } },
        { x: r.years, y: r.emissions, name: 'With the standard', type: 'scatter', mode: 'lines', line: { color: '#2d6a3e', width: 3 } },
        {
          x: r.years, y: r.coverage.map((c) => c * 100), name: 'Coverage (%)', type: 'scatter', mode: 'lines', yaxis: 'y2',
          line: { color: '#1d5fa7', width: 1.5, dash: 'dot' },
        },
      ],
      layout: {
        yaxis: { title: { text: 'Gt CO₂ per year' }, rangemode: 'tozero' },
        yaxis2: { title: { text: 'Coverage, %' }, overlaying: 'y', side: 'right', range: [0, 100], showgrid: false },
        margin: { l: 64, r: 64, t: 24, b: 56 },
      },
    };
  });

  protected readonly growthChart = computed<ChartSpec>(() => {
    const r = this.result();
    return {
      data: [
        { x: r.years, y: r.baselineGrowth, name: 'Baseline', type: 'scatter', mode: 'lines', line: { color: '#8a94a3', width: 2 } },
        {
          x: r.years, y: r.baselineGrowth.map((g, i) => g + r.growthGap[i]), name: 'With the standard',
          type: 'scatter', mode: 'lines', line: { color: '#2d6a3e', width: 3 },
        },
      ],
      layout: { yaxis: { title: { text: 'ppm per year' }, rangemode: 'tozero' } },
    };
  });
}
