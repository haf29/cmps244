export type CityRow = {
  name: string;
  country: string;
  population: string;
};

export const mockCities: CityRow[] = [
  { name: "Riga", country: "Latvia", population: "605k" },
  { name: "Mumbai", country: "India", population: "20.9M" },
  { name: "San Francisco", country: "USA", population: "808k" },
  { name: "Baku", country: "Azerbaijan", population: "2.2M" },
  { name: "Nairobi", country: "Kenya", population: "4.3M" },
];
