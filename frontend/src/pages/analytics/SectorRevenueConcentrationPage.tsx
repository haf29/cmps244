import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { sectorRevenueShareData } from "../../data/analyticsData";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";

export const SectorRevenueConcentrationPage = () => {
  const table = (
    <table>
      <thead>
        <tr>
          <th>Sector</th>
          <th>Total revenue (USD)</th>
          <th>Share %</th>
          <th>Rank</th>
        </tr>
      </thead>
      <tbody>
        {sectorRevenueShareData.map((row) => (
          <tr key={row.sector}>
            <td>{row.sector}</td>
            <td>${row.revenue.toLocaleString()}M</td>
            <td>{row.share}%</td>
            <td>{row.rank}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Revenue share per sector"
      description="Summarize SECTOR, BUSINESS, and REVENUE to find dominant industries."
      chart={
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={sectorRevenueShareData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
            <XAxis dataKey="sector" />
            <Tooltip formatter={(value: number, name: string) => (name === "share" ? `${value}%` : `$${value}M`)} />
            <Bar dataKey="share" fill="#fbbf24" />
          </BarChart>
        </ResponsiveContainer>
      }
      table={table}
      sqlSnippet={`SELECT s.Name, SUM(r.RevenueUSD) AS RevenueUSD,
       SUM(r.RevenueUSD) / SUM(SUM(r.RevenueUSD)) OVER () * 100 AS SharePercent,
       RANK() OVER (ORDER BY SUM(r.RevenueUSD) DESC) AS RankOrder
FROM SECTOR AS s
JOIN BUSINESS AS b ON b.SectorName = s.Name
JOIN REVENUE AS r ON r.BusinessId = b.Id
GROUP BY s.Name
ORDER BY RevenueUSD DESC;`}
    />
  );
};
