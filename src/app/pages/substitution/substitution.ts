import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../shared/article';
import { fetchText, fmt } from '../../core/data';

interface MonthInput { month: string; brentUsdPerBarrel: number; usdPerEur: number }

// US EPA, GHG Equivalencies Calculator – Calculations and References (crude oil).
const MMBTU_PER_BARREL = 5.8;
const KG_C_PER_MMBTU = 20.31;
const CO2_PER_C = 44 / 12;

export function factorFor(m: MonthInput) {
  const eurPerBarrel = m.brentUsdPerBarrel / m.usdPerEur;
  const kgC = MMBTU_PER_BARREL * KG_C_PER_MMBTU;
  const kgCo2 = kgC * CO2_PER_C;
  return { eurPerBarrel, kgC, kgCo2, perThousand: (kgCo2 / eurPerBarrel) * 1000 };
}

function nextMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m, 1));
  return d.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
const monthName = (ym: string) => new Date(ym + '-01T00:00:00Z').toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

@Component({
  selector: 'app-substitution',
  imports: [Article, RouterLink],
  template: `
    <app-article route="/co2-substitution-factor">
      <p class="lead">The Trace4Earth Foundation determines the CO₂ substitution factor monthly. It is used to attribute a CO₂ equivalent to an invoice that does not state one: the net amount of the invoice (excluding taxes), expressed in euro, is multiplied by the factor. The factor is the Trace4Earth proposal for the International CO₂ Accounting Standard, and it may be applied where the competent authority does not provide otherwise.</p>

      @if (current(); as c) {
        <div class="factor-box">
          <p class="big">{{ f0(c.f.perThousand) }} kg CO₂ / EUR 1 000</p>
          <p>{{ c.name }} · {{ f2(c.f.perThousand / 1000) }} kg CO₂ per euro · to be applied to supplies made in {{ c.applies }}</p>
        </div>
        <p class="example"><strong>Example:</strong> a supply in {{ c.applies }} invoiced at EUR 2 000 net, without CO₂ data → 2 000 × {{ f0(c.f.perThousand) }} / 1 000 = <strong>{{ f0(2 * round(c.f.perThousand)) }} kg CO₂</strong>.</p>
      } @else if (error()) {
        <p class="callout">The current factor could not be loaded.</p>
      }

      <h2>When is it to be applied?</h2>
      <p>Under the Standard, the factor applies where the received invoice does not state a CO₂ equivalent, or where the issuer of the invoice does not apply the Standard. In the latter case, any CO₂ data stated on the invoice may not be taken into account. The invoice is assessed with the factor of the month preceding the month of supply, because that is the factor available at the time of supply.</p>

      <h2>How is it calculated?</h2>
      <p>The factor shows how much crude oil could be bought, on average, for EUR 1 in the given month, and how much CO₂ would arise from the carbon content of that crude oil.</p>
      @if (current(); as c) {
        <ol class="calc">
          <li><strong>Brent price:</strong> monthly average price of European Brent crude oil according to the World Bank monthly price list (Pink Sheet). {{ c.name }}: USD {{ f1(c.m.brentUsdPerBarrel) }}/barrel.</li>
          <li><strong>Conversion into euro:</strong> at the monthly average of the daily reference rates of the European Central Bank. {{ c.name }}: USD {{ f4(c.m.usdPerEur) }}/EUR, so one barrel costs EUR {{ f2(c.f.eurPerBarrel) }}.</li>
          <li><strong>Carbon content:</strong> one barrel of crude oil contains {{ f1(c.f.kgC) }} kg of carbon (5.80 MMBtu/barrel × 20.31 kg C/MMBtu, US EPA). Burnt, this produces {{ f1(c.f.kgCo2) }} kg of CO₂ ({{ f1(c.f.kgC) }} × 44/12).</li>
          <li><strong>Factor:</strong> {{ f1(c.f.kgCo2) }} kg CO₂ / EUR {{ f2(c.f.eurPerBarrel) }} × 1 000 = {{ f0(c.f.perThousand) }} kg CO₂ / EUR 1 000.</li>
        </ol>
      }

      <h2>Why this value?</h2>
      <p>Crude oil is identified as a CO₂ source at the start of the value chain: this is where the maximum amount of CO₂ that could reach the atmosphere from it is calculated (see <a routerLink="/solution-high-level">the solution overview</a>). When crude oil is processed, transported or built into a product, every step adds value. The price rises, but the carbon content of the raw material does not. In the oil-based value chain, therefore, one euro of product cannot contain more carbon than one euro of crude oil: the factor ensures that the CO₂ attributed to the product is not less than the oil-derived CO₂ it contains.</p>
      <p>The factor is a price-based approximation, not a physical constant. Because it follows the price of crude oil, it falls when oil becomes more expensive and rises when oil becomes cheaper, even though the carbon content of a barrel stays the same. Updating it every month keeps it in line with current market prices.</p>
      <p>For most goods and services the factor is higher than their real footprint. This is intentional: it gives suppliers a clear reason to state their actual CO₂ on the invoice.</p>

      @if (history().length > 1) {
        <h2>Earlier values</h2>
        <table class="data">
          <thead><tr><th>Month</th><th>Brent (USD/bbl)</th><th>USD/EUR</th><th>kg CO₂ / EUR 1 000</th><th>Applies to</th></tr></thead>
          <tbody>
            @for (h of history(); track h.m.month) {
              <tr><td>{{ h.name }}</td><td>{{ f1(h.m.brentUsdPerBarrel) }}</td><td>{{ f4(h.m.usdPerEur) }}</td><td>{{ f0(h.f.perThousand) }}</td><td>{{ h.applies }}</td></tr>
            }
          </tbody>
        </table>
      }

      <h2>Sources</h2>
      <ul class="sources">
        <li><a href="https://www.worldbank.org/en/research/commodity-markets" target="_blank" rel="noopener">World Bank Commodities Price Data (The Pink Sheet)</a> – monthly average price of Brent crude oil</li>
        <li><a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html" target="_blank" rel="noopener">European Central Bank – euro reference exchange rates (USD)</a></li>
        <li><a href="https://www.epa.gov/energy/greenhouse-gases-equivalencies-calculator-calculations-and-references" target="_blank" rel="noopener">US EPA – GHG Equivalencies Calculator, Calculations and References</a> – heat and carbon content of crude oil</li>
      </ul>
    </app-article>
  `,
})
export class Substitution {
  private readonly months = signal<MonthInput[]>([]);
  protected readonly error = signal(false);
  protected readonly history = computed(() =>
    this.months().map((m) => ({ m, f: factorFor(m), name: monthName(m.month), applies: nextMonth(m.month) })),
  );
  protected readonly current = computed(() => this.history()[0]);

  protected round = Math.round;
  protected f0 = (v: number) => fmt(v, 0);
  protected f1 = (v: number) => fmt(v, 1);
  protected f2 = (v: number) => fmt(v, 2);
  protected f4 = (v: number) => fmt(v, 4);

  constructor() {
    fetchText('assets/data/substitution-factor.json')
      .then((t) => this.months.set((JSON.parse(t).months as MonthInput[]).sort((a, b) => b.month.localeCompare(a.month))))
      .catch(() => this.error.set(true));
  }
}
