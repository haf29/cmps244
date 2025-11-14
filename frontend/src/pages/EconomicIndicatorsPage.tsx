import { CrudPage } from "../components/CrudPage";
import { mockIndicators } from "../data/mockIndicators";
import { cityOptions } from "../data/options";
import { mockPeriods } from "../data/mockPeriods";

export const EconomicIndicatorsPage = () => {
  const columns = [
    { key: "city", label: "City" },
    { key: "period", label: "Period" },
    { key: "unemployment", label: "Unemployment rate (%)" },
    { key: "wage", label: "Average wage (USD)" },
  ];

  const data = mockIndicators.map((indicator) => ({
    city: indicator.city,
    period: indicator.period,
    unemployment: `${indicator.unemployment}%`,
    wage: `$${indicator.wage.toLocaleString()}`,
  }));

  return (
    <CrudPage
      title="City-level economic indicators"
      description="Unemployment and wage data per city and period."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Unemployment high → low", value: "unemployment-desc" },
        { label: "Avg wage high → low", value: "wage-desc" },
        { label: "City", value: "city" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            City
            <select>
              <option value="">All cities</option>
              {cityOptions.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>
          <label>
            Period
            <select>
              <option value="">All periods</option>
              {mockPeriods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      insertFields={[
        {
          name: "city",
          label: "City",
          type: "select",
          options: cityOptions.map((city) => ({ label: city, value: city })),
        },
        {
          name: "period",
          label: "Period",
          type: "select",
          options: mockPeriods.map((period) => ({ label: period.label, value: period.label })),
        },
        { name: "unemployment", label: "Unemployment rate (%)", type: "number" },
        { name: "wage", label: "Average wage (USD)", type: "number" },
      ]}
      bulkLabels={{
        secondary: "Adjust wage inflation",
      }}
      createRow={(values) => ({
        city: values.city || "New city",
        period: values.period || "New period",
        unemployment: values.unemployment ? `${values.unemployment}%` : "0%",
        wage: values.wage ? `$${Number(values.wage).toLocaleString()}` : "$0",
      })}
      bulkEditColumnKey="wage"
      sqlSnippet={`SELECT c.CityName, ep.Label AS Period, ei.UnemploymentRate, ei.AvgWage
FROM ECONOMICINDICATOR AS ei
JOIN CITY AS c ON c.CityName = ei.CityName
JOIN ECONOMICPERIOD AS ep ON ep.Id = ei.EconomicPeriodId
ORDER BY ep.Year DESC, c.CityName;`}
    />
  );
};
