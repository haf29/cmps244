import { useMemo, useState } from "react";
import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { registrationHistoryData } from "../../data/analyticsData";

const statusOptions = ["Pending", "Approved"];

export const BusinessRegistrationHistoryPage = () => {
  const [status, setStatus] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const filtered = useMemo(() => {
    return registrationHistoryData
      .filter((row) => (status ? row.status === status : true))
      .filter((row) => (typeFilter ? row.type.toLowerCase().includes(typeFilter.toLowerCase()) : true))
      .sort((a, b) => b.daysPending - a.daysPending);
  }, [status, typeFilter]);

  const table = (
    <table>
      <thead>
        <tr>
          <th>Business</th>
          <th>Type</th>
          <th>Status</th>
          <th>Submitted</th>
          <th>Approved</th>
          <th>Days pending</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((row) => (
          <tr key={`${row.business}-${row.type}`}>
            <td>{row.business}</td>
            <td>{row.type}</td>
            <td>
              <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span>
            </td>
            <td>{row.submitted}</td>
            <td>{row.approved ?? "—"}</td>
            <td>{row.daysPending}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Registration history & bottlenecks"
      description="Measure delays by joining BUSINESS and REGISTRATION records."
      filters={
        <div className="filter-group">
          <label>
            Status
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label>
            Type
            <input value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} placeholder="Search type" />
          </label>
        </div>
      }
      table={table}
      sqlSnippet={`SELECT b.BusinessName, reg.RegistrationType, reg.Status, reg.SubmittedDate, reg.ApprovedDate,
DATEDIFF(COALESCE(reg.ApprovedDate, CURRENT_DATE), reg.SubmittedDate) AS DaysPending
FROM REGISTRATION AS reg
JOIN BUSINESS AS b ON b.RegistrationId = reg.Id
ORDER BY DaysPending DESC;`}
    />
  );
};
