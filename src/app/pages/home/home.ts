import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { TPipe } from '../../core/t.pipe';
import { INSIGHTS } from '../../shared/insights.data';
import { HomeLimits } from './limits';

/**
 * Home page – "expert focus" mockup (Nov 2026).
 * Audience priority: accounting / LCA / energy-system / EU-policy experts first,
 * companies second, everyone else third. The page states the method plainly,
 * names its known limitations and invites challenge.
 *
 * Sections: hero + illustrative invoice · status strip · methodology at a glance ·
 * known limitations · worked example · where you fit in · research · team.
 * The closing call to action lives in the global footer (app.ts).
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, TPipe, HomeLimits],
  template: `
    <section class="x-hero">
      <div class="wrap">
        <h1 class="x-mission">{{ 'home.mission' | t }}</h1>
      </div>
      <div class="wrap x-hero-grid">
        <div>
          <p class="kicker">{{ 'home.hero.kicker' | t }}</p>
          <h2 class="x-hero-title">{{ 'home.hero.title' | t }}</h2>

          <ol class="x-steps">
            @for (s of lang.list('home.steps'); track $index) {
              <li>
                <strong>{{ s.k }}</strong>
                <span>{{ s.v }}</span>
              </li>
            }
          </ol>
          <p class="x-lead">{{ 'home.hero.lead' | t }}</p>
          <div class="ctas">
            <a class="xbtn solid" routerLink="/home" fragment="method">{{
              'home.hero.ctaMethod' | t
            }}</a>
            <a class="xbtn outline" [href]="mail.reviewer">{{ 'home.hero.ctaReviewer' | t }}</a>
          </div>
          <p class="fine">{{ 'home.hero.note' | t }}</p>
        </div>

        <div class="invoice-wrap">
          <figure class="invoice" [attr.aria-label]="'home.invoice.label' | t">
            <div class="inv-head mono">
              <span>{{ 'home.invoice.head' | t }}</span><span>{{ 'home.invoice.no' | t }}</span>
            </div>
            <table class="mono">
              <thead>
                <tr>
                  <th scope="col">{{ 'home.invoice.colItem' | t }}</th>
                  <th scope="col" class="num">{{ 'home.invoice.colPrice' | t }}</th>
                  <th scope="col" class="num">{{ 'home.invoice.colCo2' | t }}</th>
                </tr>
              </thead>
              <tbody>
                @for (l of lang.list('home.invoice.lines'); track $index) {
                  <tr>
                    <td>{{ l.name }}</td>
                    <td class="num">{{ l.price }}</td>
                    <td class="num co2">{{ l.co2 }}</td>
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <td>{{ 'home.invoice.total' | t }}</td>
                  <td class="num">{{ 'home.invoice.totalPrice' | t }}</td>
                  <td class="num co2">{{ 'home.invoice.totalCo2' | t }}</td>
                </tr>
              </tfoot>
            </table>
            <figcaption>{{ 'home.invoice.caption' | t }}</figcaption>
          </figure>
          <p class="invoice-note">
            <strong>{{ 'home.invoice.noteTitle' | t }}</strong> {{ 'home.invoice.note' | t }}
          </p>
        </div>
      </div>
      <a class="scroll-cue" routerLink="." fragment="method">
        <span>{{ 'home.scrollCue' | t }}</span>
        <span class="chev" aria-hidden="true">↓</span>
      </a>
    </section>

    <section class="facts" [attr.aria-label]="'home.facts.label' | t">
      <dl class="wrap facts-grid">
        @for (f of lang.list('home.facts.items'); track $index) {
          <div>
            <dt class="kicker">{{ f.k }}</dt>
            <dd>{{ f.v }}</dd>
          </div>
        }
      </dl>
    </section>

    <section id="method" class="x-section">
      <div class="wrap">
        <p class="kicker">{{ 'home.method.kicker' | t }}</p>
        <h2>{{ 'home.method.title' | t }}</h2>
        <p class="x-intro">{{ 'home.method.intro' | t }}</p>
        <dl class="rules">
          @for (r of lang.list('home.method.rules'); track $index) {
            <div>
              <dt>{{ r.k }}</dt>
              <dd>
                {{ r.v }}
                @if (r.link) {
                  <a [routerLink]="r.link">{{ r.linkText }}</a>
                }
              </dd>
            </div>
          }
        </dl>
        <!-- Figures are computed from the article data; the files load only when the box is opened. -->
        <details class="limits">
          <summary>
            <h3>{{ 'home.limits.title' | t }}</h3>
            <span class="limits-hint">
              <span class="when-closed">{{ 'home.limitsShow' | t }}</span>
              <span class="when-open">{{ 'home.limitsHide' | t }}</span>
            </span>
          </summary>

          @defer (on viewport) {
            <app-home-limits />
          } @placeholder {
            <p class="small muted">…</p>
          }
        </details>
      </div>
    </section>

    <section id="example" class="x-section alt">
      <div class="wrap">
        <p class="kicker">{{ 'home.example.kicker' | t }}</p>
        <h2>{{ 'home.example.title' | t }}</h2>
        <ol class="actors">
          @for (a of lang.list('home.example.steps'); track $index; let last = $last) {
            <li [class.end]="last">
              <span class="n mono">{{ ($index + 1).toString().padStart(2, '0') }}</span>
              <strong>{{ a.title }}</strong>
              <span>{{ a.text }}</span>
            </li>
          }
        </ol>
        <a class="ulink" routerLink="/solution-high-level">{{ 'home.example.more' | t }}</a>
      </div>
    </section>

    <section id="work" class="x-section">
      <div class="wrap">
        <p class="kicker">{{ 'home.work.kicker' | t }}</p>
        <h2>{{ 'home.work.title' | t }}</h2>
        <div class="fit">
          <article class="fit-card priority">
            <p class="kicker green">{{ 'home.work.experts.tag' | t }}</p>
            <h3>{{ 'home.work.experts.title' | t }}</h3>
            <p>{{ 'home.work.experts.text' | t }}</p>
            <div class="ctas">
              <a class="xbtn solid" [href]="mail.reviewPack">{{ 'home.work.experts.cta' | t }}</a>
              <a class="xbtn plain" routerLink="/insights">{{ 'home.work.experts.cta2' | t }}</a>
            </div>
          </article>
          <article class="fit-card">
            <p class="kicker">{{ 'home.work.companies.tag' | t }}</p>
            <h3>{{ 'home.work.companies.title' | t }}</h3>
            <p>{{ 'home.work.companies.text' | t }}</p>
            <a class="ulink" [href]="mail.pilot">{{ 'home.work.companies.cta' | t }}</a>
          </article>
          <article class="fit-card">
            <p class="kicker">{{ 'home.work.everyone.tag' | t }}</p>
            <h3>{{ 'home.work.everyone.title' | t }}</h3>
            <p>{{ 'home.work.everyone.text' | t }}</p>
            <a
              class="ulink"
              href="https://www.linkedin.com/company/trace4earth"
              target="_blank"
              rel="noopener"
              >{{ 'home.work.everyone.cta' | t }}</a
            >
          </article>
        </div>
      </div>
    </section>

    <section id="research" class="x-section alt">
      <div class="wrap">
        <p class="kicker">{{ 'home.research.kicker' | t }}</p>
        <h2>{{ 'home.research.title' | t }}</h2>
        <div class="papers">
          @for (p of lang.list('home.research.items'); track p.route) {
            <a class="paper" [routerLink]="p.route">
              <span class="kicker"
                >{{ p.kind }} · {{ minutes(p.route) }} {{ 'home.research.minRead' | t }}</span
              >
              <strong>{{ p.title }}</strong>
              <span>{{ p.text }}</span>
            </a>
          }
        </div>
        <a class="ulink" routerLink="/insights">{{ 'home.research.all' | t }}</a>
      </div>
    </section>

    <section id="team" class="x-section">
      <div class="wrap">
        <p class="kicker">{{ 'home.team.kicker' | t }}</p>
        <h2>{{ 'home.team.title' | t }}</h2>
        <ul class="people">
          @for (m of lang.list('home.team.members'); track $index) {
            <li>
              <strong>{{ m.name }}</strong><span>{{ m.role }}</span>
            </li>
          }
        </ul>
        <a class="ulink" routerLink="/about">{{ 'home.team.more' | t }}</a>
      </div>
    </section>
  `,
})
export class Home {
  protected readonly lang = inject(LangService);

  protected readonly mail = {
    reviewer: 'mailto:info@trace4earth.com?subject=Expert%20reviewer',
    reviewPack: 'mailto:info@trace4earth.com?subject=Review%20pack%20request',
    pilot: 'mailto:info@trace4earth.com?subject=Pilot%20partner',
  };

  /** Reading time comes from the single insights registry, so it stays in sync with the articles. */
  protected minutes(route: string): number | string {
    return INSIGHTS.find((i) => i.route === route)?.minutes ?? '–';
  }
}
