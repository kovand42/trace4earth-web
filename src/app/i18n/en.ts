/**
 * English texts for the shell, Home and About pages.
 * Insight articles are English-only components (see pages/*); HU visitors get a short note there.
 */
export const EN = {
  nav: {
    method: 'Method',
    example: 'Worked example',
    research: 'Research',
    team: 'Team',
    cta: 'Review the method',
    draft: 'Draft framework · open for review',
    about: 'About us',
    insights: 'Insights',
    contact: 'Contact',
    menu: 'Menu',
    skip: 'Skip to content',
    linkedin: 'Trace4Earth on LinkedIn',
  },
  footer: {
    title: 'Challenge the method. Shape the standard.',
    text: 'Reviewers, pilot partners and policy teams: write to us.',
    tagline: 'An early-stage proposal for invoice-based CO₂ accounting.',
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    impressum: 'Impressum',
  },
  common: {
    englishOnly: '',
    illustrative: 'Illustrative values',
    readMore: 'Read more',
  },
  home: {
    mission: {
      kicker: 'Why Trace4Earth exists',
      title: 'So that every invoice carries a real CO₂ value.',
      body: 'Trace4Earth was founded so that accurate, verifiable information exists that assigns a real CO₂ value (later CO₂-equivalent) to every transaction and invoice — making the emissions behind every product and service transparent.',
      steps: [
        { k: 'Data', v: 'A real CO₂ value on every invoice, from extraction to the shop receipt.' },
        {
          k: 'Responsibility',
          v: 'Cutting emissions becomes the job of the supply chain: those who extract, produce, transport and sell.',
        },
        { k: 'Accountability', v: 'Consumers hold them to it, with decisions based on real data.' },
      ],
    },
    hero: {
      kicker: 'Consumption-side CO₂ accounting · draft proposal',
      title: 'CO₂ that travels with the invoice',
      lead: 'An audit-ready allocation framework that carries supply-chain emissions from extraction to the final receipt — built on the invoicing and accounting systems every company already runs.',
      ctaMethod: 'Read the methodology',
      ctaReviewer: 'Become an expert reviewer',
      note: 'Designed as a common accounting rule for every company, to be introduced through EU regulation. We are validating it with accounting, policy and energy-system experts before any pilot.',
    },
    scrollCue: 'How it works',
    invoice: {
      label: 'Illustrative invoice with a CO₂e column',
      head: 'Invoice · illustrative',
      no: 'No. 0001',
      colItem: 'Item',
      colPrice: 'Price',
      colCo2: 'CO₂e',
      lines: [
        { name: 'Phone case (PC)', price: '€ 14.90', co2: '2.60 kg' },
        { name: 'Delivery', price: '€ 4.90', co2: '0.40 kg' },
      ],
      total: 'Total',
      totalPrice: '€ 19.80',
      totalCo2: '3.00 kg',
      caption:
        "One CO₂e total per line, carried from the supplier's invoices plus this seller's own increment. The buyer never traces back to the mine. Values are illustrative.",
      noteTitle: 'Why no comparison?',
      note: "Published footprints can currently be off by as much as the value itself. Example: the French Agribalyse database lists a baguette at 0.78 kg CO₂e/kg; our own, unofficial estimate for a typical gas-fired bakery is about 1.0–1.2 kg, and EU studies of national breads range from 0.5 to 6.6 kg. Invoice-based figures would replace such averages with each producer's real data.",
    },
    facts: {
      label: 'Project status',
      items: [
        { k: 'Stage', v: 'Concept + initial model' },
        { k: 'Scope', v: 'CO₂ first, other GHGs later' },
        { k: 'Adoption path', v: 'EU regulation, then global' },
        { k: 'Looking for', v: 'Reviewers · pilots · policy dialogue' },
      ],
    },
    method: {
      kicker: 'Methodology at a glance',
      title: 'The rules, explained plainly',
      intro:
        'Every choice below is open for challenge. If you work in carbon accounting, LCA, audit or EU policy, we want to know where it breaks.',
      rules: [
        {
          k: 'System boundary',
          v: 'Fossil carbon is booked at the first transaction: the theoretical maximum CO₂ potential of extracted coal, oil and gas, plus direct process emissions (e.g. flaring, chemical reactions).',
        },
        {
          k: 'Allocation',
          v: 'Each actor adds only its own increment — direct emissions plus its share of energy, equipment and transport, all received on invoices — and passes one updated total downstream.',
        },
        {
          k: 'Company balance',
          v: 'Returns to zero, as an accounting rule: every tonne received or caused is passed on with products and services, so nothing is lost and nothing is counted twice. This does not release companies from responsibility. It shows where in the chain CO₂ accumulates, so each company can cut its own increment and choose lower-carbon suppliers.',
        },
        {
          k: 'Exclusions',
          v: 'Emissions of natural human existence (breathing, body heat). Human work itself is not counted as a CO₂ source.',
        },
        {
          k: 'Verification',
          v: 'Audit trail mirrors financial accounting: every figure traces to an invoice or a declared direct source.',
        },
        {
          k: 'Missing data',
          v: 'If an invoice carries no CO₂e value — for example from a supplier outside the EU, or one that does not apply the standard — the net invoice amount is multiplied by a monthly substitution factor: the CO₂ from burning the coal one euro buys. The factor is deliberately high (higher than most real footprints), so stating actual values pays off.',
          link: '/co2-substitution-factor',
          linkText: 'How the factor is calculated →',
        },
        {
          k: 'Relation to existing standards',
          v: 'Complements rather than replaces them. Invoice values would be primary, supplier-specific data for GHG Protocol Scope 3 (category 1) and CSRD / ESRS E1 reporting; ISO 14067 and PEF remain the tools for detailed product studies and labelling.',
          link: '/existing-methods',
          linkText: 'Full comparison →',
        },
      ],
    },
    limits: {
      title: 'Known limitations',
      // {placeholders} are filled in by pages/home/limits.ts from the same code as the linked articles.
      items: [
        {
          text: 'The initial model reproduces the year-to-year change in atmospheric CO₂ with a mean ratio of {mean} (range {min}–{max}, {modelFrom}–{modelTo}). Land use and traditional biomass are not yet included.',
          link: '/models',
          linkText: 'Model and data →',
        },
        {
          text: 'Global private consumption and CO₂ emissions correlate at r = {rLevel} ({cedFrom}–{cedTo}), but both series trend upward. Year-to-year changes, which remove the common trend, still correlate at r = {rDiff}. This supports, but does not prove, a causal link.',
          link: '/ced-analysis',
          linkText: 'Analysis →',
        },
        {
          text: 'Phase 1 counts CO₂ only. Fossil CO₂ along the food chain – fertiliser production, machinery, transport, processing – is included, but a large share of food emissions is methane and nitrous oxide from farming. Until these gases are added in a later phase, food footprints will be understated.',
        },
        {
          text: 'Consumption is measured in USD (World Bank private consumption), not physical material flows.',
        },
      ],
    },
    example: {
      kicker: 'Worked example · plastic phone case',
      title: 'Five actors, one number at the end',
      steps: [
        { title: 'Extraction', text: 'Crude oil or gas: carbon content and flaring booked here.' },
        { title: 'Transport', text: 'Pipeline, rail or ship adds fuel and equipment share.' },
        { title: 'Processing', text: 'Refining and moulding add energy and process emissions.' },
        { title: 'Retail', text: 'Distribution and store operations add their increment.' },
        { title: 'Customer', text: 'Sees one CO₂e total on the receipt, next to the price.' },
      ],
      more: 'Step through the full flowchart →',
    },
    work: {
      kicker: 'Work with us',
      title: 'Where you fit in',
      experts: {
        tag: 'Priority · experts & researchers',
        title: 'Stress-test the framework',
        text: 'Accounting and audit, LCA, energy-system and EU legal experts: review boundaries, allocation logic and auditability assumptions. We share the full model and data.',
        cta: 'Request the review pack',
        cta2: 'See the research',
      },
      companies: {
        tag: 'Companies',
        title: 'Pilot it on real invoices',
        text: 'Find hotspots, compare suppliers and make Scope 3 work auditable.',
        cta: 'Discuss a pilot →',
      },
      everyone: {
        tag: 'Everyone else',
        title: 'See it on your receipt, one day',
        text: 'A comparable CO₂ figure next to every price — no expertise needed.',
        cta: 'Follow progress on LinkedIn →',
      },
    },
    research: {
      kicker: 'Research',
      title: 'Read the evidence',
      minRead: 'min read',
      all: 'All research →',
      items: [
        {
          route: '/solution-high-level',
          kind: 'Method',
          title: 'Solution overview',
          text: 'How CO₂ is booked at extraction and passed along invoices, step by step.',
        },
        {
          route: '/models',
          kind: 'Model',
          title: 'Models behind our methods',
          text: 'Fossil extraction vs. atmospheric CO₂ change, with ocean and land absorption.',
        },
        {
          route: '/ced-analysis',
          kind: 'Analysis',
          title: 'Consumption–Emission Discrepancy',
          text: 'Which countries consume more than they emit, 1970–2023, and what that means for carbon leakage.',
        },
      ],
    },
    team: {
      kicker: 'Team',
      title: 'Accounting, data and engineering backgrounds',
      more: 'More about us →',
      members: [
        { name: 'Eörs Mezey', role: 'Managing Director & Project Manager' },
        { name: 'Wiweka Manuaba', role: 'Accounting & Strategic Setup' },
        { name: 'András Kovács', role: 'Technical Concept' },
        { name: 'László Tormási', role: 'Infrastructure & Database' },
        { name: 'Luca Kovács', role: 'Design & Communication' },
      ],
    },
  },
  about: {
    title: 'About Trace4Earth',
    lead: 'We make climate impact visible at the individual level — by embedding product and service footprints into invoices and receipts.',
    sub: 'Trace4Earth is building an audit-ready accounting framework that links consumption to real supply-chain emissions, so people can compare choices and organisations can act where it matters.',
    stage:
      'Status: early-stage proposal. We are looking for pilot partners, expert reviewers and policy dialogue.',
    video: {
      title: 'Our idea in one minute',
      label: 'Trace4Earth introduction video',
      caption: 'Introduction video with English captions.',
    },
    change: {
      title: 'From individual decisions to system change',
      p1: 'Most emissions exist because of what people need and buy. But individuals rarely see comparable, decision-ready data at the moment it matters.',
      p2: 'We change that by making the footprint visible where decisions happen: on invoices and receipts — the same way financial costs are visible today.',
    },
    get: [
      {
        tag: 'For individuals',
        title: 'What people get',
        points: [
          'Clear comparability between products and services',
          'A footprint tied to real supply-chain emissions (not vague claims)',
          'A basis for better choices — without needing to be an expert',
        ],
      },
      {
        tag: 'For companies',
        title: 'What companies get',
        points: [
          'Identify hotspots and compare suppliers',
          'Turn Scope 3 work into something more actionable and auditable',
        ],
      },
      {
        tag: 'For policymakers',
        title: 'What policymakers get',
        points: [
          'Standardised consumption-side signals that complement emission-side regulation',
          'Consistent evaluation across member states',
        ],
      },
    ],
    vision: {
      title: 'Vision',
      text: 'A world where the true climate impact of everything we buy and use — through its entire supply chain — is visible, trusted and shared down to each person, so that greenhouse gas responsibility becomes part of every decision.',
    },
    mission: {
      title: 'Mission',
      text: 'To create a standardised, scalable and audit-ready administrative framework that traces greenhouse gas emissions — starting with CO₂ — through the entire supply chain of products and services, and embeds the resulting footprint directly into invoices and receipts, similar to financial costs today.',
    },
    framework: {
      eyebrow: 'Framework overview',
      title: 'From supply chains to receipt-level visibility',
      deliverable:
        'Deliverable: standardised allocation rules + audit trail + an invoice/receipt-ready CO₂e output format.',
      todayTitle: 'Today',
      today: [
        {
          title: 'Reports, not transactions',
          text: 'Footprints live in reports and dashboards — not where purchases happen.',
        },
        {
          title: 'Inconsistent methods',
          text: 'Boundaries and assumptions differ, so results are not comparable.',
        },
        {
          title: 'Hard to verify',
          text: 'Claims are difficult to trace across suppliers and operations.',
        },
      ],
      withTitle: 'With Trace4Earth',
      with: [
        {
          title: 'Standardised rules',
          text: 'Consistent boundaries and allocation logic across products and services.',
        },
        {
          title: 'Audit-ready',
          text: 'Traceable data lineage and checks — built for verification, not marketing.',
        },
        {
          title: 'Invoice / receipt CO₂e',
          text: 'The footprint becomes visible next to the financial cost — at the decision moment.',
        },
      ],
    },
    who: {
      title: 'Who we are',
      p1: 'We are building Trace4Earth as a standards-grade framework — designed with the discipline of accounting, the transparency needed for public trust and the scalability required for real-world adoption.',
      p2: 'Our backgrounds combine product and software engineering, accounting and auditing, infrastructure and data architecture, and climate accountability research. We focus on making measurement practical: consistent rules, clear boundaries and outputs people can actually use.',
    },
    valuesTitle: 'Values',
    values: [
      {
        title: 'Truth over convenience',
        text: 'We describe climate reality as it is, even when the numbers are uncomfortable.',
      },
      {
        title: 'Fairness',
        text: 'Climate responsibility must be shared fairly across everyone involved in creating and using products and services.',
      },
      {
        title: 'Responsibility',
        text: 'Long-term responsibility for people and planet. Consumers can make changes, producers can optimise.',
      },
      { title: 'Data-driven', text: 'We act and decide based on reliable data and information.' },
      {
        title: 'Independence',
        text: 'We protect our neutrality so that the framework cannot be bent to serve individual agendas or greenwashing.',
      },
    ],
    funding: {
      title: 'Funding',
      text: 'Trace4Earth is funded entirely by its five team members, from their own time and money. We have received no grants, investment or payment from any company, industry association or government body. Our running costs – company registration, accounting, domain, hosting and analytics – are paid by the founders. If this changes, we will say so here.',
    },
    principlesTitle: 'Principles',
    principles: [
      {
        title: 'Data & evidence first',
        text: 'If it cannot be traced, checked or audited, it does not belong in our framework.',
      },
      {
        title: 'Transparency by design',
        text: 'We make climate impact visible where people actually look: on invoices and receipts.',
      },
      {
        title: 'Shared responsibility',
        text: 'Every emission is tied to human needs; responsibility is shared fairly across producers, service providers, policymakers and consumers.',
      },
      {
        title: 'Discipline & consistency',
        text: 'Designed with the rigour of financial accounting: consistent rules, clear boundaries, deterministic results.',
      },
      {
        title: 'Independence & integrity',
        text: 'We stay neutral and method-focused — not to make anyone’s emissions look better than they are.',
      },
    ],
    work: {
      title: 'Work with us',
      p1: 'We are early-stage and intentionally rigorous. If you want to help validate a consumption-side, audit-ready approach, we would value your input.',
      p2: 'We especially welcome input from accounting and audit, EU legal and policy experts, and energy-system / fossil-fuel specialists — but this is not exclusive.',
      roles: [
        {
          title: 'Pilot partner',
          text: 'Test practicality with real constraints and help shape the framework.',
        },
        {
          title: 'Expert reviewer',
          text: 'Stress-test boundaries, allocation logic and auditability assumptions.',
        },
        {
          title: 'Policy / NGO dialogue',
          text: 'Explore how consumption-side feedback can complement regulation.',
        },
      ],
      contact: 'Contact us',
      insights: 'Start with Insights',
    },
    teamTitle: 'Meet the team',
    team: [
      { name: 'Eörs Mezey', role: 'Managing Director & Project Manager' },
      { name: 'Wiweka Manuaba', role: 'Accounting & Strategic Setup Advisor' },
      { name: 'András Kovács', role: 'Technical Concept Advisor' },
      { name: 'László Tormási', role: 'Infrastructure & Database Advisor' },
      { name: 'Luca Kovács', role: 'Design and Communication' },
    ],
    touch: {
      title: 'Get in touch',
      text: 'Want to collaborate, review our direction or explore a pilot? Reach out — we will share context and discuss fit.',
      cta: 'Contact us',
    },
  },
  insights: {
    title: 'Insights',
    lead: 'The methods, models and analyses behind Trace4Earth — written for readers who want to check our work.',
    filter: 'Filter by tag',
    all: 'All',
    open: 'Read',
  },
};
