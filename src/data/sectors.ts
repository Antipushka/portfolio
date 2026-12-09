export const sectorNames = {
  realEstate: 'Real Estate',
  sports: 'Sports',
  hospitality: 'Hospitality',
  ecommerce: 'E-commerce',
  fintech: 'Fintech',
  saas: 'SaaS',
  consulting: 'Consulting',
  aviation: 'Aviation',
  culture: 'Culture',
} as const;

export type SectorName = (typeof sectorNames)[keyof typeof sectorNames];
