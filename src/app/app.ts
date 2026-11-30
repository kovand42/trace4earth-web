import { Component, signal, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LangService } from './core/lang.service';
import { TPipe } from './core/t.pipe';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TPipe],
  template: `
    <a class="skip" href="#main">{{ 'nav.skip' | t }}</a>
    <header class="site-header">
      <div class="wrap bar">
        <a routerLink="/home" class="logo" aria-label="Trace4Earth – home"
          ><span class="logo-mark" role="img" aria-label="Trace4Earth"></span
        ></a>
        <span class="draft mono">{{ 'nav.draft' | t }}</span>
        <button
          class="burger"
          type="button"
          (click)="open.set(!open())"
          [attr.aria-expanded]="open()"
          aria-controls="mainnav"
        >
          {{ 'nav.menu' | t }}
        </button>
        <nav id="mainnav" [class.open]="open()" (click)="open.set(false)">
          <a routerLink="/home" fragment="method">{{ 'nav.method' | t }}</a>
          <a routerLink="/home" fragment="example">{{ 'nav.example' | t }}</a>
          <a routerLink="/insights" routerLinkActive="active">{{ 'nav.research' | t }}</a>
          <a routerLink="/about" routerLinkActive="active">{{ 'nav.team' | t }}</a>
        </nav>
        <div class="tools">
          <div class="lang" role="group" aria-label="Language / Nyelv">
            <button
              type="button"
              [class.on]="!lang.isHu()"
              [attr.aria-pressed]="!lang.isHu()"
              (click)="lang.set('en')"
            >
              EN
            </button>
            <button
              type="button"
              [class.on]="lang.isHu()"
              [attr.aria-pressed]="lang.isHu()"
              (click)="lang.set('hu')"
            >
              HU
            </button>
          </div>
          <a class="xbtn solid sm" routerLink="/home" fragment="work">{{ 'nav.cta' | t }}</a>
        </div>
      </div>
    </header>

    <main id="main"><router-outlet></router-outlet></main>
    <footer id="contact" class="site-footer">
      <div class="wrap foot-cta">
        <div>
          <p class="foot-title">{{ 'footer.title' | t }}</p>
          <p>{{ 'footer.text' | t }}</p>
        </div>
        <a class="xbtn white" href="mailto:info@trace4earth.com">info&#64;trace4earth.com</a>
      </div>
      <div class="wrap foot">
        <span>© Trace4Earth · {{ 'footer.tagline' | t }}</span>
        <nav aria-label="Legal">
          <a href="https://www.linkedin.com/company/trace4earth" target="_blank" rel="noopener"
            >LinkedIn</a
          >
          <a routerLink="/privacy">{{ 'footer.privacy' | t }}</a>
          <a routerLink="/terms">{{ 'footer.terms' | t }}</a>
          <a routerLink="/impressum">{{ 'footer.impressum' | t }}</a>
        </nav>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly lang = inject(LangService);
  protected readonly open = signal(false);

  constructor() {
    inject(ViewportScroller).setOffset([0, 80]);
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationEnd) this.open.set(false);
    });
  }
}
