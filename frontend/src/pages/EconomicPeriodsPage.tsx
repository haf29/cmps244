import { CrudPage } from "../components/CrudPage";
import { mockPeriods } from "../data/mockPeriods";

export const EconomicPeriodsPage = () => {
  const columns = [
    { key: "id", label: "Period ID" },
    { key: "label", label: "Label" },
    { key: "year", label: "Year" },
    { key: "quarter", label: "Quarter / Month" },
  ];

  const data = mockPeriods.map((period) => ({
    id: period.id,
    label: period.label,
    year: period.year.toString(),
    quarter: period.quarter,
  }));

  return (
    <CrudPage
      title="Economic periods"
      description="Time periods used for revenue and indicator data."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Newest first", value: "year-desc" },
        { label: "Oldest first", value: "year-asc" },
      ]}
      filters={
        <label>
          Year
          <select>
            <option value="">All years</option>
            {[...new Set(mockPeriods.map((period) => period.year))].map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
      }
      insertFields={[
        { name: "label", label: "Label", placeholder: "2024 Q2" },
        { name: "year", label: "Year", type: "number" },
        { name: "quarter", label: "Quarter / Month", placeholder: "Q2" },
      ]}
      bulkLabels={{
        secondary: "Shift to new year",
      }}
      createRow={(values) => ({
        id: values.label ? values.label.replace(/\s+/g, "-").toUpperCase() : `P-${Date.now()}`,
        label: values.label || "New period",
        year: values.year || new Date().getFullYear().toString(),
        quarter: values.quarter || "Q1",
      })}
      sqlSnippet={`SELECT Id, Label, Year, Quarter
FROM ECONOMICPERIOD
ORDER BY Year DESC, Quarter DESC;`}
    />
  );
};
