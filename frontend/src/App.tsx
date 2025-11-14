import type { ReactNode } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { BusinessesPage } from "./pages/BusinessesPage";
import { EmployeesPage } from "./pages/EmployeesPage";
import { EstablishmentsPage } from "./pages/EstablishmentsPage";
import { SectorsPage } from "./pages/SectorsPage";
import { CitiesPage } from "./pages/CitiesPage";
import { EconomicPeriodsPage } from "./pages/EconomicPeriodsPage";
import { EconomicIndicatorsPage } from "./pages/EconomicIndicatorsPage";
import { RegistrationsPage } from "./pages/RegistrationsPage";
import { RevenueRecordsPage } from "./pages/RevenueRecordsPage";
import { PoliciesPage } from "./pages/PoliciesPage";
import { CitizensPage } from "./pages/CitizensPage";
import { PolicyVotesPage } from "./pages/PolicyVotesPage";
import { PolicyImpactsPage } from "./pages/PolicyImpactsPage";
import { SectorImpactsPage } from "./pages/SectorImpactsPage";
import { BusinessRevenuePage } from "./pages/analytics/BusinessRevenuePage";
import { BusinessRegistrationHistoryPage } from "./pages/analytics/BusinessRegistrationHistoryPage";
import { EmployeeEstablishmentPage } from "./pages/analytics/EmployeeEstablishmentPage";
import { PolicyVotingBreakdownPage } from "./pages/analytics/PolicyVotingBreakdownPage";
import { PolicyImpactDensityPage } from "./pages/analytics/PolicyImpactDensityPage";
import { LaborStressPage } from "./pages/analytics/LaborStressPage";
import { SectorRevenueConcentrationPage } from "./pages/analytics/SectorRevenueConcentrationPage";
import { ComplianceBacklogPage } from "./pages/analytics/ComplianceBacklogPage";
import { SqlReferencePage } from "./pages/SqlReferencePage";

type NavNode = {
  label: string;
  path: string;
  children?: NavNode[];
};

const NAV_TREE: NavNode[] = [
  { label: "Dashboard", path: "/dashboard" },
  {
    label: "Data & CRUD",
    path: "/data-crud",
    children: [
      { label: "Businesses", path: "/data-crud/businesses" },
      { label: "Employees", path: "/data-crud/employees" },
      { label: "Establishments", path: "/data-crud/establishments" },
      { label: "Sectors", path: "/data-crud/sectors" },
      { label: "Cities", path: "/data-crud/cities" },
      { label: "Economic periods", path: "/data-crud/economic-periods" },
      { label: "Economic indicators", path: "/data-crud/economic-indicators" },
      { label: "Registrations", path: "/data-crud/registrations" },
      { label: "Revenue records", path: "/data-crud/revenue-records" },
      { label: "Policies", path: "/data-crud/policies" },
      { label: "Citizens", path: "/data-crud/citizens" },
      { label: "Policy votes", path: "/data-crud/policy-votes" },
      { label: "Policy impacts", path: "/data-crud/policy-impacts" },
      { label: "Sector impacts", path: "/data-crud/sector-impacts" },
    ],
  },
  {
    label: "Joins & Analytics",
    path: "/analytics",
    children: [
      { label: "Business revenue by period", path: "/analytics/business-revenue" },
      {
        label: "Business registration history",
        path: "/analytics/business-registration-history",
      },
      {
        label: "Employee & establishment view",
        path: "/analytics/employee-establishment-view",
      },
      { label: "Policy voting breakdown", path: "/analytics/policy-voting-breakdown" },
      {
        label: "Policy impact vs sector revenue",
        path: "/analytics/policy-impact-vs-sector-revenue",
      },
      { label: "Labor stress by city", path: "/analytics/labor-stress-by-city" },
      {
        label: "Sector revenue concentration",
        path: "/analytics/sector-revenue-concentration",
      },
      { label: "Compliance backlog", path: "/analytics/compliance-backlog" },
    ],
  },
  { label: "SQL reference / Help", path: "/sql-reference" },
];

type FlatNavItem = {
  label: string;
  path: string;
  depth: number;
};

const flattenNav = (nodes: NavNode[], depth = 0): FlatNavItem[] =>
  nodes.flatMap((node) => [
    { label: node.label, path: node.path, depth },
    ...(node.children ? flattenNav(node.children, depth + 1) : []),
  ]);

const NAV_ITEMS = flattenNav(NAV_TREE);

const ROUTE_COMPONENTS: Record<string, ReactNode> = {
  "/data-crud/businesses": <BusinessesPage />,
  "/data-crud/employees": <EmployeesPage />,
  "/data-crud/establishments": <EstablishmentsPage />,
  "/data-crud/sectors": <SectorsPage />,
  "/data-crud/cities": <CitiesPage />,
  "/data-crud/economic-periods": <EconomicPeriodsPage />,
  "/data-crud/economic-indicators": <EconomicIndicatorsPage />,
  "/data-crud/registrations": <RegistrationsPage />,
  "/data-crud/revenue-records": <RevenueRecordsPage />,
  "/data-crud/policies": <PoliciesPage />,
  "/data-crud/citizens": <CitizensPage />,
  "/data-crud/policy-votes": <PolicyVotesPage />,
  "/data-crud/policy-impacts": <PolicyImpactsPage />,
  "/data-crud/sector-impacts": <SectorImpactsPage />,
  "/analytics/business-revenue": <BusinessRevenuePage />,
  "/analytics/business-registration-history": <BusinessRegistrationHistoryPage />,
  "/analytics/employee-establishment-view": <EmployeeEstablishmentPage />,
  "/analytics/policy-voting-breakdown": <PolicyVotingBreakdownPage />,
  "/analytics/policy-impact-vs-sector-revenue": <PolicyImpactDensityPage />,
  "/analytics/labor-stress-by-city": <LaborStressPage />,
  "/analytics/sector-revenue-concentration": <SectorRevenueConcentrationPage />,
  "/analytics/compliance-backlog": <ComplianceBacklogPage />,
  "/sql-reference": <SqlReferencePage />,
};

const PageShell = ({ title }: { title: string }) => (
  <div className="page-shell">
    <h1>{title}</h1>
  </div>
);

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Economic Management SQL Lab</h1>
        <p>Manage businesses, workers, policies and revenues, while learning CRUD, joins, grouping and sorting.</p>
      </header>
      <div className="app-body">
        <aside className="sidebar">
          <nav>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""} depth-${item.depth}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            {NAV_ITEMS.map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={ROUTE_COMPONENTS[item.path] ?? <PageShell title={item.label} />}
              />
            ))}
            <Route path="*" element={<PageShell title="Not found" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
