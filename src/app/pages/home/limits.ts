import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fetchText, fmt } from '../../core/data';
import { LangService } from '../../core/lang.service';
import { ConsumptionCorrelation, ModelFit, loadConsumptionCorrelation, loadModelFit } from '../../core/stats';
import { TPipe } from '../../core/t.pipe';

interface LimitItem { text: string; link?: string; linkText?: string }

/**
 * "Known limitations" on Home. The figures are computed by core/stats.ts — the same code as /models and
 * /ced-analysis — so they always match the articles. Home loads this component with @defer (on viewport),
 * so the data files are only downloaded when the box scrolls into view, not on first paint.
 *
 * Texts in i18n use {placeholders}; anything not computed (yet, or because a file failed) shows as "…".
 */
@Component({
  selector: 'app-home-limits',
  imports: [RouterLink, TPipe],
  template: `
    <aside class="limits" aria-labelledby="limits-title">
      <h3 id="limits-title">{{ 'home.limits.title' | t }}</h3>
      <ul>
        @for (l of items(); track $index) {
          <li>
            {{ l.text }}
            @if (l.link) {
              <a [routerLink]="l.link">{{ l.linkText }}</a>
            }
          </li>
        }
      </ul>
    </aside>
  `,
})
export class HomeLimits {
  private readonly lang = inject(LangService);
  private readonly fit = signal<ModelFit | null>(null);
  private readonly corr = signal<ConsumptionCorrelation | null>(null);

  private readonly values = computed<Record<string, string>>(() => {
    const locale = this.lang.isHu() ? 'hu-HU' : 'en-GB';
    const f2 = (v: number) => fmt(v, 2, locale);
    const out: Record<string, string> = {};
    const m = this.fit();
    if (m)
      Object.assign(out, {
        mean: f2(m.ratioMean),
        min: f2(m.ratioMin),
        max: f2(m.ratioMax),
        modelFrom: `${m.from}`,
        modelTo: `${m.to}`,
      });
    const c = this.corr();
    if (c)
      Object.assign(out, {
        rLevel: f2(c.rLevel),
        rDiff: f2(c.rDiff),
        cedFrom: `${c.from}`,
        cedTo: `${c.to}`,
      });
    return out;
  });

  protected readonly items = computed(() => {
    const v = this.values();
    return (this.lang.list('home.limits.items') as LimitItem[]).map((l) => ({
      ...l,
      text: l.text.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '…'),
    }));
  });

  constructor() {
    // limits.json (< 1 kB) is precomputed by scripts/build-limits.mts from the same functions as below.
    // If it is missing or invalid, fall back to computing the figures from the CSV files (~1.5 MB).
    fetchText('assets/data/limits.json')
      .then((t) => {
        const j = JSON.parse(t) as { fit: ModelFit; corr: ConsumptionCorrelation };
        if (!j.fit || !j.corr) throw new Error('limits.json incomplete');
        this.fit.set(j.fit);
        this.corr.set(j.corr);
      })
      .catch(() => this.compute());
  }

  private compute(): void {
    loadModelFit()
      .then((m) => this.fit.set(m))
      .catch(() => {
        /* placeholders stay "…"; the link leads to /models */
      });
    loadConsumptionCorrelation()
      .then((c) => this.corr.set(c))
      .catch(() => {
        /* idem, /ced-analysis */
      });
  }
}
