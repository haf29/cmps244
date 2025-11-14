export type PolicyImpactRow = {
  policy: string;
  sector: string;
  targetValue: number;
  period: string;
};

export const mockPolicyImpacts: PolicyImpactRow[] = [
  { policy: "Green Port Logistics", sector: "Logistics", targetValue: 1200, period: "2024" },
  { policy: "Grid Modernization Fund", sector: "Energy", targetValue: 2100, period: "2024" },
  { policy: "Export Acceleration", sector: "Manufacturing", targetValue: 950, period: "2023" },
];
