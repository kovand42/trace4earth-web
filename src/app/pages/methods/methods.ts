import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../shared/article';

interface Row { name: string; what: string; unit: string; when: string; relation: string; link: string }

/**
 * New insight requested by the first-impression test: experts first look for how the approach
 * relates to established standards. Wording is deliberately factual and non-competitive.
 */
@Component({
  selector: 'app-methods',
  imports: [Article, RouterLink],
  template: `
    <app-article route="/existing-methods">
      <p class="lead">Trace4Earth does not replace existing climate accounting standards. It proposes a different <em>unit of accounting</em> — the individual invoice — and a fixed starting point — fossil carbon at extraction. This page explains what the established methods do, and where an invoice-based approach could complement them.</p>

      <h2>At a glance</h2>
      <div class="table-scroll">
        <table class="data methods">
          <thead><tr><th>Method</th><th>What it measures</th><th>Unit of accounting</th><th>How often</th><th>Relation to Trace4Earth</th></tr></thead>
          <tbody>
            @for (r of rows; track r.name) {
              <tr><th scope="row"><a [href]="r.link" target="_blank" rel="noopener">{{ r.name }}</a></th><td>{{ r.what }}</td><td>{{ r.unit }}</td><td>{{ r.when }}</td><td>{{ r.relation }}</td></tr>
            }
          </tbody>
        </table>
      </div>

      <h2>What is different about an invoice-based approach</h2>
      <dl class="defs">
        <dt>Transaction instead of report</dt>
        <dd>Existing methods produce reports for an organisation, a product study or a country, typically once a year. Trace4Earth attaches CO₂ to every transaction, so the value exists at the moment of purchase.</dd>
        <dt>One fixed starting point</dt>
        <dd>LCA-based footprints set their own system boundaries per study. Trace4Earth starts every chain at the same point — fossil carbon at extraction — so results are comparable by construction and nothing is counted twice: each company passes on what it received and adds only its own share.</dd>
        <dt>Accounting logic</dt>
        <dd>Like VAT, the system relies on what companies already do: issue and book invoices. Auditors can follow the CO₂ the same way they follow money.</dd>
        <dt>Consumption side</dt>
        <dd>National inventories under the UNFCCC count emissions where they occur. Consumption-based accounts estimate who causes them, but only at country level and with a delay of years. Trace4Earth would produce consumption-side data bottom-up, product by product.</dd>
      </dl>

      <h2>Where existing methods are ahead today</h2>
      <ul>
        <li><strong>Scope of gases and impacts.</strong> The GHG Protocol and ISO 14067 cover all greenhouse gases; PEF covers 16 environmental impact categories. Trace4Earth starts with fossil CO₂ only; methane, land use and other gases are later phases.</li>
        <li><strong>Maturity.</strong> These standards are established, widely used and referenced in regulation. Trace4Earth is an early-stage proposal that has not yet been tested in pilots.</li>
        <li><strong>No regulation needed to start.</strong> Companies can apply existing standards voluntarily today. An invoice-based system reaches its full value only when all companies in a chain apply it, which requires regulation.</li>
      </ul>

      <h2>How they could work together</h2>
      <ul>
        <li>CO₂ values on supplier invoices are <strong>primary, supplier-specific data</strong> for Scope 3 category 1 (purchased goods and services), which today is often estimated from spending.</li>
        <li>Companies reporting under the CSRD (ESRS E1) could use invoice data to make their Scope 3 figures more traceable and auditable.</li>
        <li>For imports, invoice values and the <a routerLink="/co2-substitution-factor">CO₂ substitution factor</a> address the same problem as CBAM — embedded emissions in imported goods — but for all goods, not only selected sectors.</li>
        <li>Product footprints according to ISO 14067 or PEF remain the right tool for detailed product design and eco-labelling decisions.</li>
      </ul>
      <p>We welcome review from experts on any of these points: <a href="mailto:info@trace4earth.com?subject=Methods%20review">info&#64;trace4earth.com</a>.</p>
    </app-article>
  `,
})
export class Methods {
  protected readonly rows: Row[] = [
    {
      name: 'GHG Protocol (Corporate & Scope 3 Standards)',
      what: 'Greenhouse gas emissions of an organisation: own operations (Scope 1), purchased energy (Scope 2), value chain (Scope 3)',
      unit: 'Organisation',
      when: 'Usually annual report',
      relation: 'Invoice CO₂ values could serve as primary supplier data for Scope 3',
      link: 'https://ghgprotocol.org/standards',
    },
    {
      name: 'ISO 14067',
      what: 'Carbon footprint of a product, based on life cycle assessment (ISO 14040/14044)',
      unit: 'Product study',
      when: 'Per study, updated occasionally',
      relation: 'Detailed product analysis; Trace4Earth applies one fixed boundary to every transaction',
      link: 'https://www.iso.org/standard/71206.html',
    },
    {
      name: 'EU Product Environmental Footprint (PEF)',
      what: '16 environmental impact categories of a product, with product-category rules',
      unit: 'Product category / product',
      when: 'Per study',
      relation: 'Broader than CO₂; Trace4Earth covers fossil CO₂ only, but at every purchase',
      link: 'https://green-forum.ec.europa.eu/environmental-footprint-methods_en',
    },
    {
      name: 'Consumption-based national accounts',
      what: 'Emissions caused by a country’s final consumption, estimated with multi-regional input–output models',
      unit: 'Country',
      when: 'Annual, published with a delay of years',
      relation: 'Same perspective (consumption), but Trace4Earth would build it bottom-up from transactions',
      link: 'https://www.oecd.org/en/topics/sub-issues/carbon-dioxide-emissions-embodied-in-international-trade.html',
    },
    {
      name: 'EU CBAM',
      what: 'Embedded emissions of imported cement, iron and steel, aluminium, fertilisers, electricity and hydrogen',
      unit: 'Importer / import declaration',
      when: 'Annual declaration',
      relation: 'Same goal for imports, limited to selected sectors; Trace4Earth covers all goods',
      link: 'https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en',
    },
  ];
}
