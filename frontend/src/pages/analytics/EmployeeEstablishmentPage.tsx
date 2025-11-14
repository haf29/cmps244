import { useMemo, useState } from "react";
import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { employeeEstablishmentData } from "../../data/analyticsData";
import { businessOptions, cityOptions } from "../../data/options";

export const EmployeeEstablishmentPage = () => {
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");
  const [sort, setSort] = useState<"wage" | "business">("wage");

  const filtered = useMemo(() => {
    return employeeEstablishmentData
      .filter((row) => (business ? row.business === business : true))
      .filter((row) => (city ? row.city === city : true))
      .sort((a, b) => {
        if (sort === "wage") {
          return b.wage - a.wage;
        }
        return a.business.localeCompare(b.business);
      });
  }, [business, city, sort]);

  const table = (
    <table>
      <thead>
        <tr>
          <th>Employee</th>
          <th>Business</th>
          <th>Establishment</th>
          <th>City</th>
          <th>Monthly wage</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((row) => (
          <tr key={`${row.employee}-${row.business}`}>
            <td>{row.employee}</td>
            <td>{row.business}</td>
            <td>{row.establishment}</td>
            <td>{row.city}</td>
            <td>${row.wage.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Employees by business and establishment"
      description="Join EMPLOYEE, BUSINESS, and ESTABLISHMENT to understand worker placement."
      filters={
        <div className="filter-group">
          <label>
            Business
            <select value={business} onChange={(event) => setBusiness(event.target.value)}>
              <option value="">All businesses</option>
              {businessOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label>
            City
            <select value={city} onChange={(event) => setCity(event.target.value)}>
              <option value="">All cities</option>
              {cityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort
            <select value={sort} onChange={(event) => setSort(event.target.value as "wage" | "business")}>
              <option value="wage">Wage high → low</option>
              <option value="business">Business A–Z</option>
            </select>
          </label>
        </div>
      }
      table={table}
      sqlSnippet={`SELECT e.FullName, b.BusinessName, est.AddressLine, est.CityName, e.MonthlyWage
FROM EMPLOYEE AS e
JOIN BUSINESS AS b ON b.Id = e.BusinessId
JOIN ESTABLISHMENT AS est ON est.BusinessId = b.Id
ORDER BY e.MonthlyWage DESC;`}
    />
  );
};
