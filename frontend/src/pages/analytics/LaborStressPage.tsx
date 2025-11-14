import { useMemo, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid, YAxis } from "recharts";
import { AnalyticsLayout } from "../../components/AnalyticsLayout";
import { laborStressData } from "../../data/analyticsData";

const countries = Array.from(new Set(laborStressData.map((row) => row.country)));

export const LaborStressPage = () => {
  const [country, setCountry] = useState("");

  const filtered = useMemo(() => {
    return laborStressData
      .filter((row) => (country ? row.country === country : true))
      .sort((a, b) => b.stressDelta - a.stressDelta);
  }, [country]);

  const table = (
    <table>
      <thead>
        <tr>
          <th>City</th>
          <th>Country</th>
          <th>Avg wage</th>
          <th>Avg unemployment</th>
          <th>Gap vs national</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((row) => (
          <tr key={row.city}>
            <td>{row.city}</td>
            <td>{row.country}</td>
            <td>${row.avgWage.toLocaleString()}</td>
            <td>{row.avgUnemployment}%</td>
            <td>{row.stressDelta.toFixed(2)} pp</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <AnalyticsLayout
      title="Metros with unemployment above national average"
      description="Join ECONOMICINDICATOR and CITY to highlight labor stress."
      filters={
        <label>
          Country
          <select value={country} onChange={(event) => setCountry(event.target.value)}>
            <option value="">All countries</option>
            {countries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      }
      chart={
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
            <XAxis dataKey="city" />
            <YAxis />
            <Tooltip formatter={(value: number) => `${value.toFixed(2)} pp`} />
            <Bar dataKey="stressDelta" fill="#f87171" />
          </BarChart>
        </ResponsiveContainer>
      }
      table={table}
      sqlSnippet={`WITH national_avg AS (
    SELECT AVG(UnemploymentRate) AS AvgUnemployment
    FROM ECONOMICINDICATOR
)
SELECT c.CityName, c.CountryName, AVG(ei.AvgWage) AS AvgWage, AVG(ei.UnemploymentRate) AS AvgRate,
       AVG(ei.UnemploymentRate) - na.AvgUnemployment AS StressDelta
FROM ECONOMICINDICATOR AS ei
JOIN CITY AS c ON c.CityName = ei.CityName
CROSS JOIN national_avg AS na
GROUP BY c.CityName, c.CountryName, na.AvgUnemployment
HAVING AVG(ei.UnemploymentRate) > na.AvgUnemployment
ORDER BY StressDelta DESC;`}
    />
  );
};
