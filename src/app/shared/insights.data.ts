export interface InsightMeta {
  route: string;
  title: string;
  summary: string;
  tags: string[];
  level: 'Introductory' | 'Intermediate' | 'Technical';
  minutes: number;
}

/** Single source for the Insights list and for "related reading" links. Order = reading order. */
export const INSIGHTS: InsightMeta[] = [
  {
    route: '/solution-high-level',
    title: 'Solution overview: CO₂ travels on invoices',
    summary:
      'A plastic phone case, followed in five steps from the oil well to the customer. Every company adds only its own share and passes one CO₂ total on its invoice — like VAT.',
    tags: ['solution', 'invoice'],
    level: 'Introductory',
    minutes: 6,
  },
  {
    route: '/co2-substitution-factor',
    title: 'CO₂ substitution factor: when an invoice carries no CO₂ data',
    summary:
      'What happens if a supplier — for example outside the EU — does not state CO₂ on its invoice? A monthly factor based on the price and carbon content of coal fills the gap.',
    tags: ['solution', 'invoice', 'data'],
    level: 'Intermediate',
    minutes: 5,
  },
  {
    route: '/existing-methods',
    title: 'How Trace4Earth relates to existing methods',
    summary:
      'GHG Protocol, ISO 14067, the EU Product Environmental Footprint, consumption-based national accounts and CBAM: what each does, and where an invoice-based approach fits.',
    tags: ['methodology', 'regulation'],
    level: 'Intermediate',
    minutes: 7,
  },
  {
    route: '/models',
    title: 'The models behind our methodology',
    summary:
      'Can fossil fuel extraction alone explain the rise of CO₂ in the atmosphere? Our initial model, how well it fits the measurements, and what it does not yet include.',
    tags: ['data', 'emission', 'methodology'],
    level: 'Technical',
    minutes: 8,
  },
  {
    route: '/ced-analysis',
    title: 'Consumption–Emission Discrepancy (CED) analysis',
    summary:
      'Which countries consume more than they emit, and which produce for others? A country-level indicator of carbon leakage — with its limitations stated.',
    tags: ['data', 'consumption', 'emission'],
    level: 'Technical',
    minutes: 10,
  },
];

export const ALL_TAGS = [...new Set(INSIGHTS.flatMap((i) => i.tags))].sort();
