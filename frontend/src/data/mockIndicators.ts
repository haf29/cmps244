export type IndicatorRow = {
  city: string;
  period: string;
  unemployment: number;
  wage: number;
};

export const mockIndicators: IndicatorRow[] = [
  { city: "Riga", period: "2023 Q4", unemployment: 5.2, wage: 2800 },
  { city: "Mumbai", period: "2023 Q4", unemployment: 7.8, wage: 1400 },
  { city: "San Francisco", period: "2023 Q4", unemployment: 4.1, wage: 5600 },
  { city: "Nairobi", period: "2023 Q4", unemployment: 9.3, wage: 1200 },
];
