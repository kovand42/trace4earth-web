import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../shared/article';

interface Step {
  actor: string;
  title: string;
  body: string[];
  invoice: string;
  direct: boolean;
  end?: boolean;
}

/**
 * Solution overview. The former 3329×332 px flowchart image (unreadable on small screens)
 * is replaced by an HTML flow with large, selectable text that wraps on mobile.
 */
@Component({
  selector: 'app-solution',
  imports: [Article, RouterLink],
  template: `
    <app-article route="/solution-high-level">
      <p class="lead">
        Emissions travel with the product on invoices. Each actor adds only the emissions it causes
        — energy, equipment, transport, or a new CO₂ source such as a chemical reaction — and passes
        one updated total downstream. The result is a transparent, auditable chain that mirrors
        financial accounting.
      </p>

      <h2>The proposal</h2>
      <p>
        We propose to use existing financial accounting and invoicing systems to follow the CO₂ cost
        of products and services. Each invoice should show the CO₂ of the item. Goods and services
        have many components, from raw materials to marketing and transport. A company that only
        assembles parts and does marketing finds its CO₂ on the invoices it receives from its
        suppliers.
      </p>
      <p>
        CO₂ is attached to the first transaction where it arises — already at gas and oil extraction
        and coal mining. Companies add up these amounts to calculate the CO₂ on their own invoices.
        The total grows with each step in the supply chain, and every company hands on all the CO₂
        it has received and added.
      </p>
      <p>
        Tracking invoices is enough, because that system already works across the whole economy. To
        make every company follow the same rules, the approach would need to be introduced as EU
        regulation — and later globally.
      </p>
      <h2 id="axioms">Four axioms</h2>
      <p>The accounting rules follow from four axioms.</p>
      <dl class="defs">
        <dt>1. Only individuals matter</dt>
        <dd>
          Every act of consumption – and therefore every emission – ultimately serves people. No
          company, government or system consumes for itself; people do. In the accounts, CO₂
          therefore ends up with the final consumer, like the price. Responsibility for reducing it
          is shared along the whole chain.
        </dd>
        <dt>2. Invoices are the trace</dt>
        <dd>
          What people buy, they are responsible for. Every transaction is tracked, because it is the
          clearest record of human-induced impact.
        </dd>
        <dt>3. Natural human existence is not traced</dt>
        <dd>
          Emissions that result simply from being alive – breathing, body heat – are excluded. We
          count the emissions caused by choices, not by life itself. Human work itself is not a CO₂
          source.
        </dd>
        <dt>4. Trace CO₂ from its source</dt>
        <dd>
          Every tonne of CO₂ has a starting point. At the very first step – coal mining, oil and gas
          extraction – we calculate the amount of CO₂ that could reach the atmosphere. This amount
          is then passed on along the entire supply chain.
        </dd>
      </dl>

      <p class="callout">
        <strong>Technical note.</strong> “Direct emissions” means that a new CO₂ source arises: CO₂
        from chemical reactions, or CO₂ inherent in the raw material itself. Extracted natural gas
        and mined coal carry a theoretical maximum CO₂ potential; by-products such as flaring at the
        well also count as direct emissions. All other (indirect) emissions are handled via
        invoices.
      </p>

      <h2>Example: a plastic phone case in five steps</h2>
      <p>Select a step to see what happens there and what appears on the invoice.</p>
      <ol class="flow" role="tablist" aria-label="Supply chain steps">
        @for (s of steps; track $index; let i = $index) {
          <li>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="active() === i"
              [class.on]="active() === i"
              (click)="active.set(i)"
            >
              <span class="n">{{ i + 1 }}</span>
              <span class="actor">{{ s.actor }}</span>
              @if (s.direct) {
                <span class="pill">new CO₂ source</span>
              } @else if (s.end) {
                <span class="pill soft">sees the total</span>
              } @else {
                <span class="pill soft">adds own share</span>
              }
            </button>
          </li>
        }
      </ol>
      @let s = steps[active()];
      <div class="step-panel" role="tabpanel">
        <h3>Step {{ active() + 1 }} of 5 · {{ s.title }}</h3>
        @for (p of s.body; track $index) {
          <p>{{ p }}</p>
        }
        <p class="invoice-line"><strong>Invoice:</strong> {{ s.invoice }}</p>
        <div class="step-nav">
          <button
            type="button"
            class="btn ghost"
            [disabled]="active() === 0"
            (click)="active.set(active() - 1)"
          >
            ← Previous
          </button>
          <button
            type="button"
            class="btn ghost"
            [disabled]="active() === steps.length - 1"
            (click)="active.set(active() + 1)"
          >
            Next →
          </button>
        </div>
      </div>

      <h2>What appears on the invoice</h2>
      <p>
        One CO₂e total for the delivered quantity — for example
        <strong>184.6 kg CO₂e per 1,000 kg</strong>. The customer does not need to trace anything
        back to the mine: they see one total value on the invoice or receipt.
      </p>
      <p>
        If a supplier does not state CO₂ on its invoice — for example a company outside the EU — the
        buyer applies the <a routerLink="/co2-substitution-factor">CO₂ substitution factor</a>, so
        nothing drops out of the chain.
      </p>

      <h2>What it means for companies</h2>
      <p>
        Companies integrate CO₂ tracking into their existing invoicing and accounting systems: the
        relevant emissions are captured at each stage and reflected in the invoices they issue.
      </p>
      <p>
        At company level, the CO₂ balance should end at zero. Unlike money, where companies seek
        profit, the goal here is to hand on the updated CO₂ total with the products. Through sales,
        the company assigns all CO₂ it has received and added to its products and passes it on — no
        positive or negative balance should persist. This follows from the first axiom,
        <a routerLink="." fragment="axioms">“Only individuals matter”</a>.
      </p>
      <p>
        A zero balance is an accounting rule, not a release from responsibility. It shows where in
        the chain CO₂ accumulates, so each company can cut its own increment and choose lower-carbon
        suppliers.
      </p>
      <figure class="media">
        <img
          src="assets/videos/solution_co2_balance_flow.gif"
          alt="Animation: CO₂ enters a company with purchase invoices and leaves with sales invoices, so the company balance returns to zero."
          loading="lazy"
        />
        <figcaption>
          The company CO₂ balance: what comes in on purchase invoices goes out on sales invoices.
        </figcaption>
      </figure>

      <h2>Why this approach</h2>
      <dl class="defs">
        <dt>Transparent</dt>
        <dd>Every product and service lists its CO₂e, based on the same regulation.</dd>
        <dt>Comparable</dt>
        <dd>The same accounting rules apply to every actor, like VAT or cost accounting.</dd>
        <dt>Auditable</dt>
        <dd>An audit can reveal all steps, as in financial accounting.</dd>
        <dt>Scalable</dt>
        <dd>
          The same approach can later be applied to other greenhouse gases; no new system is
          required.
        </dd>
        <dt>No special expertise</dt>
        <dd>
          Because it builds on existing financial accounting, accountants can run it after short
          training.
        </dd>
      </dl>

      <h2>Open questions we are working on</h2>
      <ul>
        <li>
          Allocation rules for shared equipment, by-products and services with no physical product.
        </li>
        <li>
          How carbon that is permanently kept out of the atmosphere (e.g. in recycled materials)
          should be credited.
        </li>
        <li>Transition rules while only part of the economy applies the standard.</li>
      </ul>
      <p>
        If you can help with any of these,
        <a href="mailto:info@trace4earth.com?subject=Solution%20review">write to us</a>.
      </p>

      <p class="tldr">
        <strong>In short:</strong> treat CO₂ like a cost that travels with the product. Each actor
        adds only its own increment, carries the rest, and prints the updated total on the invoice.
        The chain ends at the customer with one consistent, comparable number.
      </p>
    </app-article>
  `,
})
export class Solution {
  protected readonly active = signal(0);
  protected readonly steps: Step[] = [
    {
      actor: 'Extraction',
      title: 'Oil or gas extraction and transport to the refinery',
      direct: true,
      body: [
        'Phone cases are made of polycarbonate (PC), polypropylene (PP) or thermoplastic polyurethane (TPU), produced from crude oil or natural gas.',
        'Extraction is a direct CO₂ source: the raw material inherently contains carbon. Methane released as a by-product and burned (flaring) is converted to CO₂ and also counts here.',
        'The crude oil or gas is moved to the refinery by pipeline, tanker truck, rail or ship; transport adds its fuel and equipment share.',
      ],
      invoice: 'one CO₂e total for the extracted and delivered quantity is created and passed on.',
    },
    {
      actor: 'Refining',
      title: 'Refining into petrochemicals and transport to the plant',
      direct: false,
      body: [
        'The refinery converts crude oil or natural gas into feedstocks (e.g. naphtha, ethane, propane) and then into the petrochemicals used for PC, PP or TPU. The pellets are shipped to the phone-case plant by truck, rail or ship.',
        'No new CO₂ source arises, but purchased electricity and steam and the allocated share of equipment are added.',
      ],
      invoice:
        'carries the upstream total, adds the refinery’s own share and the transport, and issues one updated CO₂e total.',
    },
    {
      actor: 'Manufacturing',
      title: 'Manufacturing, packaging and transport to the retailer',
      direct: false,
      body: [
        'The plant moulds the material into cases, finishes and packages them, and ships them to a store or an e-commerce warehouse.',
        'No new CO₂ source arises, but the allocated equipment and operations are added.',
      ],
      invoice:
        'sums all incoming totals plus the plant’s own share and transport, and issues one updated CO₂e total for the batch.',
    },
    {
      actor: 'Retail',
      title: 'Retailer',
      direct: false,
      body: [
        'The retailer sells the phone cases to customers. The CO₂ of its equipment and operations (electricity, heating, etc.) is added on top of the previous total.',
      ],
      invoice: 'contains all CO₂ from the entire supply chain, including the retailer’s own share.',
    },
    {
      actor: 'Customer',
      title: 'Final purchase by the customer',
      direct: false,
      end: true,
      body: [
        'The customer buys the product. This is the end of the trace: the product has reached its final consumer.',
        'The receipt shows one clear CO₂e value, so the customer can see — and compare — the footprint of the purchase.',
      ],
      invoice: 'the receipt shows the full supply-chain CO₂e as one number.',
    },
  ];
}
