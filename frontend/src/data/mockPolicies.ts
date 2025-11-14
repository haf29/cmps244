export type PolicyRow = {
  title: string;
  category: string;
  status: string;
  startDate: string;
  endDate: string;
};

export const mockPolicies: PolicyRow[] = [
  {
    title: "Green Port Logistics",
    category: "Jobs",
    status: "Active",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
  {
    title: "Grid Modernization Fund",
    category: "Energy",
    status: "Draft",
    startDate: "2024-03-01",
    endDate: "2025-03-01",
  },
  {
    title: "Export Acceleration",
    category: "Logistics",
    status: "Completed",
    startDate: "2023-01-01",
    endDate: "2023-12-31",
  },
];
