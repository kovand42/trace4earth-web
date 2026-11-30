import { Component, computed, signal } from '@angular/core';
import { Article } from '../../shared/article';
import { fetchText, fmt } from '../../core/data';

interface MonthInput {
  month: string;
  coalUsdPerTonne: number;
  usdPerEur: number;
}

// Benchmark coal of the World Bank Pink Sheet: Australian thermal coal, f.o.b. Newcastle, 6,000 kcal/kg.
const KCAL_PER_KG = 6000;
const GJ_PER_TONNE = (KCAL_PER_KG * 4.1868) / 1000; // 25.12 GJ per tonne
// IPCC 2006 Guidelines, Vol. 2, Ch. 1, Table 1.4 – other bituminous coal: 94.6 t CO₂/TJ = 94.6 kg CO₂/GJ.
const KG_CO2_PER_GJ = 94.6;

export function factorFor(m: MonthInput) {
  const eurPerTonne = m.coalUsdPerTonne / m.usdPerEur;
  const kgCo2 = GJ_PER_TONNE * KG_CO2_PER_GJ;
  const exact = kgCo2 / eurPerTonne;
  // The published factor is rounded to two decimals; every example on the page uses this value.
  const perEuro = Math.round(exact * 100) / 100;
  return { eurPerTonne, gj: GJ_PER_TONNE, kgCo2, exact, perEuro };
}

function nextMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m, 1));
  return d.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
const monthName = (ym: string) =>
  new Date(ym + '-01T00:00:00Z').toLocaleString('en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

@Component({
  selector: 'app-substitution',
  imports: [Article],
  template: `
    <app-article route="/co2-substitution-factor">
      <p class="lead">
        The Trace4Earth Foundation determines the CO₂ substitution factor monthly. It is used to
        attribute a CO₂ equivalent to an invoice that does not state one: the net amount of the
        invoice (excluding taxes), expressed in euro, is multiplied by the factor. The factor is the
        Trace4Earth proposal for the International CO₂ Accounting Standard, and it may be applied
        where the competent authority does not provide otherwise.
      </p>

      @if (current(); as c) {
        <div class="factor-box">
          <p class="big">{{ f2(c.f.perEuro) }} kg CO₂ per euro</p>
          <p>
            of net invoice value · calculated for {{ c.name }} · applies to supplies made in
            {{ c.applies }}
          </p>
        </div>
        <p class="example">
          <strong>Example:</strong> a supply in {{ c.applies }} invoiced at EUR 2,000 net, without
          CO₂ data → 2,000 × {{ f2(c.f.perEuro) }} kg =
          <strong>{{ f0(2000 * c.f.perEuro) }} kg CO₂</strong> (about
          {{ f1(2 * c.f.perEuro) }} tonnes).
        </p>
      } @else if (error()) {
        <p class="callout">The current factor could not be loaded.</p>
      }

      <h2>When is it to be applied?</h2>
      <p>
        Under the Standard, the factor applies where the received invoice does not state a CO₂
        equivalent, or where the issuer of the invoice does not apply the Standard. In the latter
        case, any CO₂ data stated on the invoice may not be taken into account. The invoice is
        assessed with the factor of the month preceding the month of supply, because that is the
        factor available at the time of supply.
      </p>

      <h2>How is it calculated?</h2>
      <p>
        The factor shows how much thermal coal could be bought, on average, for EUR 1 in the given
        month, and how much CO₂ would arise from burning that coal.
      </p>
      @if (current(); as c) {
        <ol class="calc">
          <li>
            <strong>Coal price:</strong> monthly average price of Australian thermal coal (f.o.b.
            Newcastle, 6,000 kcal/kg) according to the World Bank monthly price list (Pink Sheet).
            {{ c.name }}: USD {{ f1(c.m.coalUsdPerTonne) }}/tonne.
          </li>
          <li>
            <strong>Conversion into euro:</strong> at the monthly average of the daily reference
            rates of the European Central Bank. {{ c.name }}: USD {{ f4(c.m.usdPerEur) }}/EUR, so
            one tonne costs EUR {{ f2(c.f.eurPerTonne) }}.
          </li>
          <li>
            <strong>CO₂ content:</strong> one tonne of this coal contains {{ f2(c.f.gj) }} GJ of
            energy (6,000 kcal/kg × 4.1868 kJ/kcal). Burnt, it produces {{ f1(c.f.kgCo2) }} kg of
            CO₂ ({{ f2(c.f.gj) }} GJ × 94.6 kg CO₂/GJ, IPCC default for bituminous coal).
          </li>
          <li>
            <strong>Factor:</strong> {{ f1(c.f.kgCo2) }} kg CO₂ ÷ EUR {{ f2(c.f.eurPerTonne) }} =
            {{ f4(c.f.exact) }} kg CO₂ per euro, published rounded to
            <strong>{{ f2(c.f.perEuro) }} kg CO₂ per euro</strong>.
          </li>
        </ol>
      }

      <h2>Why coal?</h2>
      <p>
        Of the fossil fuels, coal has the highest carbon content per unit of energy, and on world
        markets it is one of the cheapest sources of energy. One euro of coal therefore carries far
        more CO₂ than one euro of crude oil or of almost any product. For most goods and services
        the factor is well above their real footprint.
      </p>
      <p>
        This is intentional. The factor is meant to be the least favourable option: a supplier that
        states its real CO₂ on the invoice almost always passes on less than the factor would
        attribute to it. Not taking part should never pay off.
      </p>
      <p>
        The factor is a price-based approximation, not a physical constant. Because it follows the
        price of coal, it falls when coal becomes more expensive and rises when coal becomes
        cheaper, even though the carbon content of a tonne stays the same. Updating it every month
        keeps it in line with current market prices.
      </p>

      <h2>What it means for exporting countries – and their companies</h2>
      <p>
        The factor is also an incentive for countries outside the EU. Once a country introduces the
        Standard, its companies can state their real CO₂, and their EU customers no longer have to
        apply the factor to their invoices.
      </p>
      <p>
        But no company has to wait for its country. If, for example, an oil-exporting country does
        not join, a company there can still apply the Standard on its own. Every invoice it receives
        – electricity, fuel, materials, equipment, services – is either issued by a partner that
        applies the Standard or booked at the substitution factor. The company adds its own direct
        emissions and states the total on its invoices. Even so, it passes on less CO₂ than if its
        customers had to apply the factor to its whole invoice: the wages it pays (human work is not
        a CO₂ source) and its profit are not purchases, so they carry no CO₂. The more of its
        suppliers apply the Standard, the lower its total becomes.
      </p>

      @if (history().length > 1) {
        <h2>Earlier values</h2>
        <table class="data">
          <thead>
            <tr>
              <th>Month</th>
              <th>Coal (USD/t)</th>
              <th>USD/EUR</th>
              <th>kg CO₂ per euro</th>
              <th>Applies to</th>
            </tr>
          </thead>
          <tbody>
            @for (h of history(); track h.m.month) {
              <tr>
                <td>{{ h.name }}</td>
                <td>{{ f1(h.m.coalUsdPerTonne) }}</td>
                <td>{{ f4(h.m.usdPerEur) }}</td>
                <td>{{ f2(h.f.perEuro) }}</td>
                <td>{{ h.applies }}</td>
              </tr>
            }
          </tbody>
        </table>
      }

      <h2>Sources</h2>
      <ul class="sources">
        <li>
          <a
            href="https://www.worldbank.org/en/research/commodity-markets"
            target="_blank"
            rel="noopener"
            >World Bank Commodities Price Data (The Pink Sheet)</a
          >
          – monthly average price of Australian thermal coal (f.o.b. Newcastle, 6,000 kcal/kg)
        </li>
        <li>
          <a
            href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html"
            target="_blank"
            rel="noopener"
            >European Central Bank – euro reference exchange rates (USD)</a
          >
        </li>
        <li>
          <a
            href="https://www.ipcc-nggip.iges.or.jp/public/2006gl/vol2.html"
            target="_blank"
            rel="noopener"
            >IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Vol. 2, Ch. 1, Table
            1.4</a
          >
          – default CO₂ emission factor of bituminous coal (94.6 t CO₂/TJ)
        </li>
      </ul>
    </app-article>
  `,
})
export class Substitution {
  private readonly months = signal<MonthInput[]>([]);
  protected readonly error = signal(false);
  protected readonly history = computed(() =>
    this.months().map((m) => ({
      m,
      f: factorFor(m),
      name: monthName(m.month),
      applies: nextMonth(m.month),
    })),
  );
  protected readonly current = computed(() => this.history()[0]);

  protected f0 = (v: number) => fmt(v, 0);
  protected f1 = (v: number) => fmt(v, 1);
  protected f2 = (v: number) => fmt(v, 2);
  protected f4 = (v: number) => fmt(v, 4);

  constructor() {
    fetchText('assets/data/substitution-factor.json')
      .then((t) =>
        this.months.set(
          (JSON.parse(t).months as MonthInput[]).sort((a, b) => b.month.localeCompare(a.month)),
        ),
      )
      .catch(() => this.error.set(true));
  }
}
