import { CrudPage } from "../components/CrudPage";
import { mockSectorImpacts } from "../data/mockSectorImpacts";
import { sectorOptions } from "../data/options";

export const SectorImpactsPage = () => {
  const columns = [
    { key: "sector", label: "Sector" },
    { key: "period", label: "Period" },
    { key: "laborShare", label: "Labor share %" },
    { key: "gdpShare", label: "GDP share %" },
  ];

  const data = mockSectorImpacts.map((impact) => ({
    sector: impact.sector,
    period: impact.period,
    laborShare: `${impact.laborShare}%`,
    gdpShare: `${impact.gdpShare}%`,
  }));

  return (
    <CrudPage
      title="Sector performance indicators"
      description="Labor share and GDP share per sector and period."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Labor share", value: "labor" },
        { label: "GDP share", value: "gdp" },
        { label: "Sector", value: "sector" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            Sector
            <select>
              <option value="">All sectors</option>
              {sectorOptions.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </label>
          <label>
            Period
            <input placeholder="2023" />
          </label>
        </div>
      }
      insertFields={[
        {
          name: "sector",
          label: "Sector",
          type: "select",
          options: sectorOptions.map((sector) => ({ label: sector, value: sector })),
        },
        { name: "period", label: "Period", placeholder: "2023" },
        { name: "laborShare", label: "Labor share (%)", type: "number" },
        { name: "gdpShare", label: "GDP share (%)", type: "number" },
      ]}
      bulkLabels={{
        secondary: "Adjust targets",
      }}
      createRow={(values) => ({
        sector: values.sector || "Sector",
        period: values.period || "2024",
        laborShare: values.laborShare ? `${values.laborShare}%` : "0%",
        gdpShare: values.gdpShare ? `${values.gdpShare}%` : "0%",
      })}
      bulkEditColumnKey="laborShare"
      sqlSnippet={`SELECT SectorName, Period, LaborSharePercent, GDPSharePercent
FROM SECTORIMPACT
ORDER BY Period DESC, SectorName;`}
    />
  );
};
