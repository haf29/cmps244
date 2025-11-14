export type LaborStressRow = {
  country: string;
  city: string;
  avg_wage_usd: number;
  avg_unemployment_rate: number;
  stress_delta: number;
};

export type SectorRevenue = {
  sector: string;
  revenue_usd: number;
};

export type ComplianceGap = {
  registration_type: string;
  registration_status: string;
  pending_count: number;
  approved_count: number;
  registration_count: number;
  businesses_linked: number;
};

export type PolicyTarget = {
  policy_title: string;
  sector_name: string;
  impact_count: number;
  target_value_sum: number;
  sector_revenue_usd: number | null;
  target_value_per_revenue: number | null;
};

export type SqlModule = {
  title: string;
  tables: string[];
  focus: string;
  actions: string[];
};
