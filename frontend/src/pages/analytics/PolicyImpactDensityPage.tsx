import { useMemo, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";
import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { policyTargetDensityData } from "../../data/analyticsData";
import { sectorOptions } from "../../data/options";
import { mockPolicies } from "../../data/mockPolicies";

export const PolicyImpactDensityPage = () => {
  const [policy, setPolicy] = useState("");
  const [sector, setSector] = useState("");

  const filtered = useMemo(() => {
    return policyTargetDensityData
      .filter((row) => (policy ? row.policy === policy : true))
      .filter((row) => (sector ? row.sector === sector : true))
      .map((row) => ({
        ...row,
        ratio: row.targetValue / row.sectorRevenue,
      }))
      .sort((a, b) => b.ratio - a.ratio);
  }, [policy, sector]);

  const table = (
    <table>
      <thead>
        <tr>
          <th>Policy</th>
          <th>Sector</th>
          <th>Total target value</th>
          <th>Sector revenue (USD)</th>
          <th>Target value per USD</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((row) => (
          <tr key={`${row.policy}-${row.sector}`}>
            <td>{row.policy}</td>
            <td>{row.sector}</td>
            <td>{row.targetValue.toLocaleString()}</td>
            <td>${row.sectorRevenue.toLocaleString()}M</td>
            <td>{(row.ratio * 100).toFixed(2)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Target value density by sector"
      description="Compare POLICYIMPACT targets against sector revenue output."
      filters={
        <div className="filter-group">
          <label>
            Policy
            <select value={policy} onChange={(event) => setPolicy(event.target.value)}>
              <option value="">All policies</option>
              {mockPolicies.map((item) => (
                <option key={item.title} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sector
            <select value={sector} onChange={(event) => setSector(event.target.value)}>
              <option value="">All sectors</option>
              {sectorOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      chart={
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
            <XAxis dataKey="sector" />
            <Tooltip formatter={(value: number) => `${(value as number * 100).toFixed(2)}%`} />
            <Bar dataKey="ratio" fill="#818cf8" />
          </BarChart>
        </ResponsiveContainer>
      }
      table={table}
      sqlSnippet={`WITH sector_revenue AS (
    SELECT b.SectorName, SUM(r.RevenueUSD) AS RevenueUSD
    FROM BUSINESS AS b
    JOIN REVENUE AS r ON r.BusinessId = b.Id
    GROUP BY b.SectorName
)
SELECT pol.PolicyTitle, si.SectorName, SUM(pi.TargetValue) AS TargetValue,
       sr.RevenueUSD, SUM(pi.TargetValue) / NULLIF(sr.RevenueUSD, 0) AS TargetPerRevenue
FROM POLICYIMPACT AS pi
JOIN POLICY AS pol ON pol.Id = pi.PolicyId
JOIN SECTORIMPACT AS si ON si.PolicyImpactId = pi.Id
JOIN sector_revenue AS sr ON sr.SectorName = si.SectorName
GROUP BY pol.PolicyTitle, si.SectorName, sr.RevenueUSD
ORDER BY TargetPerRevenue DESC;`}
    />
  );
};
