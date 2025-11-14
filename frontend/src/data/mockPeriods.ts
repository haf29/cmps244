export type PeriodRow = {
  id: string;
  label: string;
  year: number;
  quarter: string;
};

export const mockPeriods: PeriodRow[] = [
  { id: "P-2023Q1", label: "2023 Q1", year: 2023, quarter: "Q1" },
  { id: "P-2023Q2", label: "2023 Q2", year: 2023, quarter: "Q2" },
  { id: "P-2023Q3", label: "2023 Q3", year: 2023, quarter: "Q3" },
  { id: "P-2023Q4", label: "2023 Q4", year: 2023, quarter: "Q4" },
  { id: "P-2024Q1", label: "2024 Q1", year: 2024, quarter: "Q1" },
];
