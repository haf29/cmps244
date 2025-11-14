import { useMemo, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid, YAxis } from "recharts";
import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { policyVotingData } from "../../data/analyticsData";
import { regions } from "../../data/options";

const policies = Array.from(new Set(policyVotingData.map((row) => row.policy)));

export const PolicyVotingBreakdownPage = () => {
  const [policy, setPolicy] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState<"rate" | "approve">("rate");

  const filtered = useMemo(() => {
    return policyVotingData
      .filter((row) => (policy ? row.policy === policy : true))
      .filter((row) => (region ? row.region === region : true))
      .map((row) => ({
        ...row,
        approvalRate: Number((row.approve / (row.approve + row.oppose)) * 100),
      }))
      .sort((a, b) => {
        if (sort === "rate") {
          return b.approvalRate - a.approvalRate;
        }
        return b.approve - a.approve;
      });
  }, [policy, region, sort]);

  const chartData = useMemo(() => {
    return filtered.reduce<Record<string, { region: string; approvalRate: number }>>((acc, row) => {
      acc[row.region] = {
        region: row.region,
        approvalRate: row.approvalRate,
      };
      return acc;
    }, {});
  }, [filtered]);

  const table = (
    <table>
      <thead>
        <tr>
          <th>Policy</th>
          <th>Age band</th>
          <th>Region</th>
          <th>Approve</th>
          <th>Oppose</th>
          <th>Approval rate</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((row, index) => (
          <tr key={`${row.policy}-${row.ageBand}-${row.region}-${index}`}>
            <td>{row.policy}</td>
            <td>{row.ageBand}</td>
            <td>{row.region}</td>
            <td>{row.approve}</td>
            <td>{row.oppose}</td>
            <td>{row.approvalRate.toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Policy voting by age and region"
      description="Combine POLICY, POLICYVOTE, and CITIZEN to see who supports which reforms."
      filters={
        <div className="filter-group">
          <label>
            Policy
            <select value={policy} onChange={(event) => setPolicy(event.target.value)}>
              <option value="">All policies</option>
              {policies.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            Region
            <select value={region} onChange={(event) => setRegion(event.target.value)}>
              <option value="">All regions</option>
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort
            <select value={sort} onChange={(event) => setSort(event.target.value as "rate" | "approve")}>
              <option value="rate">Approval rate</option>
              <option value="approve">Approve count</option>
            </select>
          </label>
        </div>
      }
      chart={
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={Object.values(chartData)}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
            <XAxis dataKey="region" />
            <YAxis />
            <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
            <Bar dataKey="approvalRate" fill="#34d399" />
          </BarChart>
        </ResponsiveContainer>
      }
      table={table}
      sqlSnippet={`SELECT pol.Title, cit.AgeBand, cit.Region,
SUM(CASE WHEN vote.Decision = 'Approve' THEN 1 ELSE 0 END) AS ApproveCount,
SUM(CASE WHEN vote.Decision = 'Oppose' THEN 1 ELSE 0 END) AS OpposeCount
FROM POLICYVOTE AS vote
JOIN POLICY AS pol ON pol.Id = vote.PolicyId
JOIN CITIZEN AS cit ON cit.Id = vote.CitizenId
GROUP BY pol.Title, cit.AgeBand, cit.Region
ORDER BY ApproveCount DESC;`}
    />
  );
};
