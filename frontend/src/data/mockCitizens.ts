export type CitizenRow = {
  id: string;
  ageBand: string;
  region: string;
  gender: string;
};

export const mockCitizens: CitizenRow[] = [
  { id: "C-1001", ageBand: "25-34", region: "North", gender: "Female" },
  { id: "C-1008", ageBand: "35-44", region: "South", gender: "Male" },
  { id: "C-1014", ageBand: "18-24", region: "East", gender: "Female" },
  { id: "C-1023", ageBand: "45-54", region: "West", gender: "Male" },
];
