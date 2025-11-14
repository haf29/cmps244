export type BusinessRow = {
  id: string;
  name: string;
  sector: string;
  city: string;
  status: "Active" | "Pending" | "Suspended";
};

export const mockBusinesses: BusinessRow[] = [
  { id: "B-1021", name: "Baltic Logistics", sector: "Logistics", city: "Riga", status: "Active" },
  { id: "B-1044", name: "Nexen Energy Labs", sector: "Energy", city: "Mumbai", status: "Pending" },
  { id: "B-1078", name: "Elliott Consulting", sector: "Services", city: "San Francisco", status: "Active" },
  { id: "B-1103", name: "Caspian Textiles", sector: "Manufacturing", city: "Baku", status: "Suspended" },
  { id: "B-1112", name: "Metro Agro Foods", sector: "Agriculture", city: "Nairobi", status: "Active" },
];
