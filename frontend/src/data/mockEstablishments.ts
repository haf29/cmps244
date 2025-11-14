export type EstablishmentRow = {
  id: string;
  business: string;
  address: string;
  city: string;
  type: string;
};

export const mockEstablishments: EstablishmentRow[] = [
  {
    id: "EST-201",
    business: "Baltic Logistics",
    address: "45 Freeport Rd",
    city: "Riga",
    type: "Warehouse",
  },
  {
    id: "EST-214",
    business: "Nexen Energy Labs",
    address: "Plot 33 Energy Park",
    city: "Mumbai",
    type: "R&D Lab",
  },
  {
    id: "EST-232",
    business: "Metro Agro Foods",
    address: "12 Harvest Lane",
    city: "Nairobi",
    type: "Processing Plant",
  },
];
