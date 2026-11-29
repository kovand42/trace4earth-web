import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TPipe } from '../../core/t.pipe';
import { ALL_TAGS, INSIGHTS } from '../../shared/insights.data';

@Component({
  selector: 'app-insights',
  imports: [RouterLink, TPipe],
  template: `
    <section class="hero small">
      <div class="wrap narrow">
        <h1>{{ 'insights.title' | t }}</h1>
        <p class="lead">{{ 'insights.lead' | t }}</p>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <div class="tagbar" role="group" [attr.aria-label]="'insights.filter' | t">
          <button type="button" [class.on]="!tag()" (click)="tag.set(null)">{{ 'insights.all' | t }}</button>
          @for (t of tags; track t) {
            <button type="button" [class.on]="tag() === t" (click)="tag.set(t)">#{{ t }}</button>
          }
        </div>
        <div class="cards two">
          @for (i of list(); track i.route) {
            <a class="card insight" [routerLink]="i.route">
              <p class="eyebrow">{{ i.level }} · {{ i.minutes }} min</p>
              <h2>{{ i.title }}</h2>
              <p>{{ i.summary }}</p>
              <p class="tags">@for (t of i.tags; track t) {<span class="tag">#{{ t }}</span> }</p>
              <span class="more">{{ 'insights.open' | t }} →</span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class Insights {
  protected readonly tags = ALL_TAGS;
  protected readonly tag = signal<string | null>(null);
  protected readonly list = computed(() => INSIGHTS.filter((i) => !this.tag() || i.tags.includes(this.tag()!)));
}
