export type EmployeeRow = {
  id: string;
  name: string;
  business: string;
  wage: string;
  contract: string;
};

export const mockEmployees: EmployeeRow[] = [
  { id: "E-441", name: "Isha Verma", business: "Baltic Logistics", wage: "$4,400", contract: "Full-time" },
  { id: "E-482", name: "Marco Ellis", business: "Nexen Energy Labs", wage: "$3,850", contract: "Contractor" },
  { id: "E-517", name: "Fatima Noor", business: "Metro Agro Foods", wage: "$4,050", contract: "Full-time" },
  { id: "E-601", name: "Chris Patel", business: "Elliott Consulting", wage: "$5,200", contract: "Full-time" },
  { id: "E-639", name: "Sara Gomez", business: "Caspian Textiles", wage: "$3,600", contract: "Seasonal" },
];
