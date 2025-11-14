export type SectorRow = {
  name: string;
  description: string;
  businessCount: number;
};

export const mockSectors: SectorRow[] = [
  { name: "Logistics", description: "Freight, warehousing, distribution", businessCount: 12 },
  { name: "Energy", description: "Energy generation + storage", businessCount: 8 },
  { name: "Manufacturing", description: "Factories and assembly", businessCount: 15 },
  { name: "Services", description: "Consulting, finance, IT", businessCount: 20 },
];
