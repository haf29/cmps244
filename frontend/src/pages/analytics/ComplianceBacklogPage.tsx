import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { complianceBacklogData } from "../../data/analyticsData";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Legend, CartesianGrid } from "recharts";

export const ComplianceBacklogPage = () => {
  const table = (
    <table>
      <thead>
        <tr>
          <th>Registration type</th>
          <th>Status</th>
          <th>Total registrations</th>
          <th>Pending</th>
          <th>Approved</th>
          <th>Businesses linked</th>
        </tr>
      </thead>
      <tbody>
        {complianceBacklogData.map((row) => (
          <tr key={row.registrationType}>
            <td>{row.registrationType}</td>
            <td>{row.status}</td>
            <td>{row.registrationCount}</td>
            <td>{row.pendingCount}</td>
            <td>{row.approvedCount}</td>
            <td>{row.businessesLinked}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Compliance backlog by registration type"
      description="Highlight pending queues by aggregating REGISTRATION and BUSINESS."
      chart={
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={complianceBacklogData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
            <XAxis dataKey="registrationType" />
            <Tooltip />
            <Legend />
            <Bar dataKey="pendingCount" fill="#fb7185" name="Pending" />
            <Bar dataKey="approvedCount" fill="#4ade80" name="Approved" />
          </BarChart>
        </ResponsiveContainer>
      }
      table={table}
      sqlSnippet={`SELECT reg.RegistrationType, reg.Status,
COUNT(reg.Id) AS RegistrationCount,
SUM(CASE WHEN reg.Status = 'Pending' THEN 1 ELSE 0 END) AS PendingCount,
SUM(CASE WHEN reg.Status = 'Approved' THEN 1 ELSE 0 END) AS ApprovedCount,
COUNT(DISTINCT b.Id) AS BusinessesLinked
FROM REGISTRATION AS reg
LEFT JOIN BUSINESS AS b ON b.RegistrationId = reg.Id
GROUP BY reg.RegistrationType, reg.Status
ORDER BY PendingCount DESC;`}
    />
  );
};
