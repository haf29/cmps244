export type RevenueRow = {
  business: string;
  period: string;
  sector: string;
  amount: number;
};

export const mockRevenue: RevenueRow[] = [
  { business: "Baltic Logistics", period: "2023 Q4", sector: "Logistics", amount: 4200000 },
  { business: "Nexen Energy Labs", period: "2023 Q4", sector: "Energy", amount: 5100000 },
  { business: "Metro Agro Foods", period: "2023 Q4", sector: "Agriculture", amount: 2300000 },
  { business: "Elliott Consulting", period: "2023 Q4", sector: "Services", amount: 3200000 },
];
