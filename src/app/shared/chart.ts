import {
  Component,
  ElementRef,
  effect,
  inject,
  input,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import { PlotlyService } from '../core/plotly.service';

export interface ChartSpec {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  layout?: Record<string, unknown>;
}

/**
 * Thin wrapper around Plotly: renders whenever `spec` changes.
 * The loading / error text lives in its own element: the Plotly container is never written to by us,
 * because clearing it (textContent = '') removes Plotly's DOM while Plotly still thinks the plot exists —
 * the next Plotly.react() then updates nothing and the chart stays blank.
 */
@Component({
  selector: 'app-chart',
  template: `
    <figure class="chart">
      <div class="plot-wrap" [style.height.px]="height()">
        <div #host class="plot" role="img" [attr.aria-label]="label()"></div>
        @if (status()) {
          <p class="plot-status">{{ status() }}</p>
        }
      </div>
      @if (caption()) {
        <figcaption>{{ caption() }}</figcaption>
      }
    </figure>
  `,
})
export class Chart implements OnDestroy {
  private readonly plotly = inject(PlotlyService);
  readonly spec = input<ChartSpec | null>(null);
  readonly label = input.required<string>();
  readonly caption = input<string>('');
  readonly height = input<number>(420);
  protected readonly status = signal('Loading chart…');
  private readonly host = viewChild.required<ElementRef<HTMLDivElement>>('host');

  constructor() {
    effect(() => {
      const spec = this.spec();
      const el = this.host().nativeElement;
      if (!spec) {
        this.status.set('Loading chart…');
        return;
      }
      this.plotly
        .load()
        .then((P) => {
          P.react(el, spec.data, this.plotly.layout(spec.layout), this.plotly.config);
          this.status.set('');
        })
        .catch(() =>
          this.status.set('The chart could not be loaded. The data sources are listed below.'),
        );
    });
  }

  ngOnDestroy(): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const P = (window as any).Plotly;
    if (P) P.purge(this.host().nativeElement);
  }
}
