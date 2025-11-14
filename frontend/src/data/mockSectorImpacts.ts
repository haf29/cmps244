export type SectorImpactRow = {
  sector: string;
  period: string;
  laborShare: number;
  gdpShare: number;
};

export const mockSectorImpacts: SectorImpactRow[] = [
  { sector: "Logistics", period: "2023", laborShare: 14, gdpShare: 9 },
  { sector: "Energy", period: "2023", laborShare: 7, gdpShare: 12 },
  { sector: "Manufacturing", period: "2023", laborShare: 18, gdpShare: 16 },
  { sector: "Services", period: "2023", laborShare: 40, gdpShare: 47 },
];
