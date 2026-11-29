import { Injectable } from '@angular/core';

// Plotly is loaded on demand from the CDN (same version as the current site),
// so pages without charts (Home, About) do not download it at all.
const PLOTLY_SRC = 'https://cdn.plot.ly/plotly-3.1.1.min.js';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PlotlyLib = any;

@Injectable({ providedIn: 'root' })
export class PlotlyService {
  private loading?: Promise<PlotlyLib>;

  load(): Promise<PlotlyLib> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    if (w.Plotly) return Promise.resolve(w.Plotly);
    this.loading ??= new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = PLOTLY_SRC;
      s.async = true;
      s.onload = () => resolve(w.Plotly);
      s.onerror = () => reject(new Error('Plotly could not be loaded'));
      document.head.appendChild(s);
    });
    return this.loading;
  }

  /** Shared layout defaults: readable fonts, no clutter, responsive. */
  layout(extra: Record<string, unknown> = {}): Record<string, unknown> {
    return {
      font: { family: 'Open Sans, Roboto, Arial, sans-serif', size: 14, color: '#1f2a37' },
      margin: { l: 64, r: 24, t: 24, b: 56 },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      hovermode: 'x unified',
      legend: { orientation: 'h', y: -0.22 },
      ...extra,
    };
  }

  readonly config = { responsive: true, displaylogo: false, modeBarButtonsToRemove: ['lasso2d', 'select2d'] };
}
