import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { businessRevenueData } from "../../data/analyticsData";
import { businessOptions } from "../../data/options";

export const BusinessRevenuePage = () => {
  const [selectedBusiness, setSelectedBusiness] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");

  const years = Array.from(new Set(businessRevenueData.map((row) => row.year)));

  const filtered = useMemo(() => {
    return businessRevenueData.filter((row) => {
      const matchesBusiness = selectedBusiness ? row.business === selectedBusiness : true;
      const matchesYear = selectedYear ? row.year.toString() === selectedYear : true;
      return matchesBusiness && matchesYear;
    });
  }, [selectedBusiness, selectedYear]);

  const table = (
    <table>
      <thead>
        <tr>
          <th>Business</th>
          <th>Period</th>
          <th>Revenue (USD)</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((row, index) => (
          <tr key={`${row.business}-${row.period}-${index}`}>
            <td>{row.business}</td>
            <td>{row.period}</td>
            <td>${(row.revenue * 1_000_000).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Business revenue timeline"
      description="Join BUSINESS, REVENUE, and ECONOMICPERIOD to track how each business performs over time."
      filters={
        <div className="filter-group">
          <label>
            Business
            <select value={selectedBusiness} onChange={(event) => setSelectedBusiness(event.target.value)}>
              <option value="">All businesses</option>
              {businessOptions.map((business) => (
                <option key={business} value={business}>
                  {business}
                </option>
              ))}
            </select>
          </label>
          <label>
            Year
            <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)}>
              <option value="">All years</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      chart={
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
            <XAxis dataKey="period" />
            <YAxis tickFormatter={(value) => `$${value}M`} />
            <Tooltip formatter={(value: number) => `$${value}M`} />
            <Line type="monotone" dataKey="revenue" stroke="#38bdf8" strokeWidth={3} dot />
          </LineChart>
        </ResponsiveContainer>
      }
      table={table}
      sqlSnippet={`SELECT b.BusinessName, ep.Label AS Period, r.RevenueUSD
FROM REVENUE AS r
JOIN BUSINESS AS b ON b.Id = r.BusinessId
JOIN ECONOMICPERIOD AS ep ON ep.Id = r.EconomicPeriodId
ORDER BY ep.Year, ep.Sequence;`}
    />
  );
};
