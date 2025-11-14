export type RegistrationRow = {
  id: string;
  business: string;
  type: string;
  status: "Pending" | "Approved" | "Rejected";
  submitted: string;
  approved?: string;
};

export const mockRegistrations: RegistrationRow[] = [
  {
    id: "REG-901",
    business: "Baltic Logistics",
    type: "Export License",
    status: "Approved",
    submitted: "2024-01-04",
    approved: "2024-01-29",
  },
  {
    id: "REG-912",
    business: "Nexen Energy Labs",
    type: "Environmental Clearance",
    status: "Pending",
    submitted: "2024-02-12",
  },
  {
    id: "REG-920",
    business: "Metro Agro Foods",
    type: "Tax Registration",
    status: "Approved",
    submitted: "2024-02-01",
    approved: "2024-02-15",
  },
];
