import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { INSIGHTS } from './insights.data';

/** Common frame for all Insight articles: breadcrumb, title, meta, language note, related reading. */
@Component({
  selector: 'app-article',
  imports: [RouterLink],
  template: `
    <article class="article">
      <div class="wrap narrow">
        <nav class="crumbs" aria-label="Breadcrumb"><a routerLink="/insights">Insights</a>&nbsp;<span aria-hidden="true">/</span>&nbsp;{{ meta()?.title }}</nav>
        <h1>{{ meta()?.title }}</h1>
        @if (meta(); as m) {
          <p class="meta">{{ m.level }} · {{ m.minutes }} min read · @for (t of m.tags; track t) {<span class="tag">#{{ t }}</span> }</p>
        }
        @if (lang.isHu()) { <p class="note">{{ lang.t('common.englishOnly') }}</p> }
        <ng-content />
        <aside class="related">
          <h2>Continue reading</h2>
          <ul>
            @for (r of related(); track r.route) {
              <li><a [routerLink]="r.route">{{ r.title }}</a><span> – {{ r.level }}</span></li>
            }
          </ul>
        </aside>
      </div>
    </article>
  `,
})
export class Article {
  protected readonly lang = inject(LangService);
  readonly route = input.required<string>();
  protected readonly meta = computed(() => INSIGHTS.find((i) => i.route === this.route()));
  protected readonly related = computed(() => INSIGHTS.filter((i) => i.route !== this.route()));
}
