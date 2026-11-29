import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { fetchText } from '../../core/data';

/**
 * Legal pages are kept as static HTML fragments in public/assets/legal/{privacy,terms,impressum}.html,
 * so they can be updated (e.g. by a lawyer) without touching the application code.
 */
@Component({
  selector: 'app-legal',
  template: `
    <section class="section">
      <div class="wrap narrow legal">
        @if (html(); as h) {
          <div [innerHTML]="h"></div>
        } @else if (missing()) {
          <p>
            This page is being updated. Please contact
            <a href="mailto:info@trace4earth.com">info&#64;trace4earth.com</a>.
          </p>
        }
      </div>
    </section>
  `,
})
export class Legal {
  private readonly san = inject(DomSanitizer);
  protected readonly html = signal<SafeHtml | null>(null);
  protected readonly missing = signal(false);

  constructor() {
    const doc = inject(ActivatedRoute).snapshot.data['doc'] as string;
    fetchText(`assets/legal/${doc}.html`)
      .then((t) => {
        // A missing file is answered by the SPA fallback with index.html (status 200) – never inject that.
        if (/^\s*<!doctype|<app-root/i.test(t)) {
          this.missing.set(true);
          return;
        }
        // Trusted, first-party static content from our own assets folder.
        this.html.set(this.san.bypassSecurityTrustHtml(t));
      })
      .catch(() => this.missing.set(true));
  }
}
