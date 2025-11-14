export const businessRevenueData = [
  { business: "Baltic Logistics", period: "2023 Q1", year: 2023, revenue: 3.6 },
  { business: "Baltic Logistics", period: "2023 Q2", year: 2023, revenue: 3.9 },
  { business: "Baltic Logistics", period: "2023 Q3", year: 2023, revenue: 4.2 },
  { business: "Baltic Logistics", period: "2023 Q4", year: 2023, revenue: 4.4 },
  { business: "Nexen Energy Labs", period: "2023 Q1", year: 2023, revenue: 4.8 },
  { business: "Nexen Energy Labs", period: "2023 Q2", year: 2023, revenue: 5.1 },
  { business: "Nexen Energy Labs", period: "2023 Q3", year: 2023, revenue: 5.4 },
  { business: "Nexen Energy Labs", period: "2023 Q4", year: 2023, revenue: 5.7 },
  { business: "Metro Agro Foods", period: "2023 Q3", year: 2023, revenue: 2.1 },
  { business: "Metro Agro Foods", period: "2023 Q4", year: 2023, revenue: 2.3 },
];

export const registrationHistoryData = [
  {
    business: "Baltic Logistics",
    type: "Export license",
    status: "Approved",
    submitted: "2024-01-04",
    approved: "2024-01-29",
    daysPending: 25,
  },
  {
    business: "Nexen Energy Labs",
    type: "Environmental clearance",
    status: "Pending",
    submitted: "2024-02-12",
    approved: null,
    daysPending: 45,
  },
  {
    business: "Metro Agro Foods",
    type: "Tax registration",
    status: "Approved",
    submitted: "2024-02-01",
    approved: "2024-02-15",
    daysPending: 14,
  },
  {
    business: "Elliott Consulting",
    type: "Professional license",
    status: "Pending",
    submitted: "2024-03-10",
    approved: null,
    daysPending: 30,
  },
];

export const employeeEstablishmentData = [
  {
    employee: "Isha Verma",
    business: "Baltic Logistics",
    establishment: "45 Freeport Rd",
    city: "Riga",
    wage: 4400,
  },
  {
    employee: "Marco Ellis",
    business: "Nexen Energy Labs",
    establishment: "Plot 33 Energy Park",
    city: "Mumbai",
    wage: 3850,
  },
  {
    employee: "Fatima Noor",
    business: "Metro Agro Foods",
    establishment: "12 Harvest Lane",
    city: "Nairobi",
    wage: 4050,
  },
  {
    employee: "Chris Patel",
    business: "Elliott Consulting",
    establishment: "Market Street 88",
    city: "San Francisco",
    wage: 5200,
  },
];

export const policyVotingData = [
  {
    policy: "Green Port Logistics",
    ageBand: "25-34",
    region: "North",
    approve: 120,
    oppose: 30,
  },
  {
    policy: "Green Port Logistics",
    ageBand: "35-44",
    region: "South",
    approve: 95,
    oppose: 55,
  },
  {
    policy: "Grid Modernization Fund",
    ageBand: "25-34",
    region: "North",
    approve: 80,
    oppose: 40,
  },
  {
    policy: "Grid Modernization Fund",
    ageBand: "35-44",
    region: "West",
    approve: 60,
    oppose: 70,
  },
];

export const policyTargetDensityData = [
  {
    policy: "Green Port Logistics",
    sector: "Logistics",
    targetValue: 1200,
    sectorRevenue: 4200,
  },
  {
    policy: "Grid Modernization Fund",
    sector: "Energy",
    targetValue: 2100,
    sectorRevenue: 5100,
  },
  {
    policy: "Export Acceleration",
    sector: "Manufacturing",
    targetValue: 950,
    sectorRevenue: 3800,
  },
];

export const laborStressData = [
  { city: "Riga", country: "Latvia", avgWage: 2800, avgUnemployment: 5.2, stressDelta: 1.4 },
  { city: "Mumbai", country: "India", avgWage: 1400, avgUnemployment: 7.8, stressDelta: 3.1 },
  { city: "San Francisco", country: "USA", avgWage: 5600, avgUnemployment: 4.1, stressDelta: 0.6 },
  { city: "Nairobi", country: "Kenya", avgWage: 1200, avgUnemployment: 9.3, stressDelta: 4.2 },
];

export const sectorRevenueShareData = [
  { sector: "Logistics", revenue: 4200, share: 28, rank: 2 },
  { sector: "Energy", revenue: 5100, share: 34, rank: 1 },
  { sector: "Manufacturing", revenue: 3800, share: 25, rank: 3 },
  { sector: "Services", revenue: 2300, share: 13, rank: 4 },
];

export const complianceBacklogData = [
  {
    registrationType: "Export license",
    status: "Pending",
    registrationCount: 32,
    pendingCount: 28,
    approvedCount: 4,
    businessesLinked: 18,
  },
  {
    registrationType: "Tax registration",
    status: "Approved",
    registrationCount: 42,
    pendingCount: 6,
    approvedCount: 36,
    businessesLinked: 30,
  },
  {
    registrationType: "Environmental clearance",
    status: "Pending",
    registrationCount: 21,
    pendingCount: 19,
    approvedCount: 2,
    businessesLinked: 15,
  },
];
