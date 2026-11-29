import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { TPipe } from '../../core/t.pipe';

interface Item {
  title: string;
  text: string;
}
interface Get {
  tag: string;
  title: string;
  points: string[];
}
interface Member {
  name: string;
  role: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, TPipe],
  template: `
    <section class="hero small">
      <div class="wrap narrow">
        <h1>{{ 'about.title' | t }}</h1>
        <p class="lead strong">{{ 'about.lead' | t }}</p>
        <p class="lead">{{ 'about.sub' | t }}</p>
        <p class="badge">{{ 'about.stage' | t }}</p>
      </div>
    </section>

    <section class="section" aria-labelledby="video-title">
      <div class="wrap narrow">
        <h2 id="video-title">{{ 'about.video.title' | t }}</h2>
        <!-- preload="none": nothing is downloaded until the visitor presses play. -->
        <figure class="hero-video">
          <video
            controls
            preload="none"
            playsinline
            poster="assets/images/video_poster.png"
            [attr.aria-label]="'about.video.label' | t"
          >
            <source src="assets/videos/trace4earthwebsite.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="assets/videos/trace4earthwebsite.vtt"
              srclang="en"
              label="English"
              default
            />
          </video>
          <figcaption class="video-label">{{ 'about.video.caption' | t }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="section">
      <div class="wrap narrow">
        <h2>{{ 'about.change.title' | t }}</h2>
        <p>{{ 'about.change.p1' | t }}</p>
        <p>{{ 'about.change.p2' | t }}</p>
      </div>
      <div class="wrap cards three">
        @for (g of lang.list('about.get'); track $index) {
          <div class="card">
            <p class="eyebrow">{{ g.tag }}</p>
            <h3>{{ g.title }}</h3>
            <ul>
              @for (p of g.points; track $index) {
                <li>{{ p }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </section>

    <section class="section alt">
      <div class="wrap two-col">
        <div>
          <h2>{{ 'about.vision.title' | t }}</h2>
          <p>{{ 'about.vision.text' | t }}</p>
        </div>
        <div>
          <h2>{{ 'about.mission.title' | t }}</h2>
          <p>{{ 'about.mission.text' | t }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <p class="eyebrow">{{ 'about.framework.eyebrow' | t }}</p>
        <h2>{{ 'about.framework.title' | t }}</h2>
        <p>{{ 'about.framework.deliverable' | t }}</p>
        <div class="compare">
          <div class="col today">
            <h3>{{ 'about.framework.todayTitle' | t }}</h3>
            @for (i of lang.list('about.framework.today'); track $index) {
              <div class="row">
                <strong>{{ i.title }}</strong
                ><span>{{ i.text }}</span>
              </div>
            }
          </div>
          <div class="col with">
            <h3>{{ 'about.framework.withTitle' | t }}</h3>
            @for (i of lang.list('about.framework.with'); track $index) {
              <div class="row">
                <strong>{{ i.title }}</strong
                ><span>{{ i.text }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap narrow">
        <h2>{{ 'about.who.title' | t }}</h2>
        <p>{{ 'about.who.p1' | t }}</p>
        <p>{{ 'about.who.p2' | t }}</p>
      </div>
      <div class="wrap two-col">
        <div>
          <h3>{{ 'about.valuesTitle' | t }}</h3>
          <dl class="defs">
            @for (v of lang.list('about.values'); track $index) {
              <dt>{{ v.title }}</dt>
              <dd>{{ v.text }}</dd>
            }
          </dl>
        </div>
        <div>
          <h3>{{ 'about.principlesTitle' | t }}</h3>
          <dl class="defs">
            @for (v of lang.list('about.principles'); track $index) {
              <dt>{{ v.title }}</dt>
              <dd>{{ v.text }}</dd>
            }
          </dl>
        </div>
      </div>
    </section>

    <section id="work" class="section">
      <div class="wrap">
        <h2>{{ 'about.work.title' | t }}</h2>
        <p>{{ 'about.work.p1' | t }}</p>
        <p>{{ 'about.work.p2' | t }}</p>
        <div class="cards three">
          @for (r of lang.list('about.work.roles'); track $index) {
            <div class="card">
              <h3>{{ r.title }}</h3>
              <p>{{ r.text }}</p>
              <a
                class="btn ghost"
                [href]="'mailto:info@trace4earth.com?subject=' + encode(r.title)"
                >{{ 'about.work.contact' | t }}</a
              >
            </div>
          }
        </div>
        <p>
          <a routerLink="/insights" class="more">{{ 'about.work.insights' | t }} →</a>
        </p>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <h2>{{ 'about.teamTitle' | t }}</h2>
        <ul class="team">
          @for (m of lang.list('about.team'); track $index; let i = $index) {
            <li>
              @if (photos[i] && !broken[i]) {
                <img
                  class="team-photo"
                  [src]="photos[i]"
                  [alt]="m.name"
                  width="120"
                  height="120"
                  loading="lazy"
                  (error)="broken[i] = true"
                />
              } @else {
                <span class="team-initials" aria-hidden="true">{{ initials(m.name) }}</span>
              }
              <strong>{{ m.name }}</strong><span>{{ m.role }}</span>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section contact">
      <div class="wrap narrow">
        <h2>{{ 'about.touch.title' | t }}</h2>
        <p>{{ 'about.touch.text' | t }}</p>
        <a class="btn primary" href="mailto:info@trace4earth.com">{{ 'about.touch.cta' | t }}</a>
      </div>
    </section>
  `,
})
export class About {
  protected readonly lang = inject(LangService);
  /** Team photos (same files as on the current site), in the same order as about.team in en.ts / hu.ts. */
  protected readonly photos = [
    'assets/images/about/EorsMezey.JPG',
    'assets/images/about/WiwekaManuaba.png',
    'assets/images/about/AndrasKovacs.jpg',
    'assets/images/about/LaszloTormasi.jpeg',
    'assets/images/about/LucaKovacs.jpg',
  ];
  protected readonly broken: boolean[] = [];
  protected initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
  protected encode(s: string): string {
    return encodeURIComponent(s);
  }
}
