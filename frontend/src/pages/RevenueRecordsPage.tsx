import { CrudPage } from "../components/CrudPage";
import { mockRevenue } from "../data/mockRevenue";
import { businessOptions, sectorOptions } from "../data/options";
import { mockPeriods } from "../data/mockPeriods";

export const RevenueRecordsPage = () => {
  const columns = [
    { key: "business", label: "Business" },
    { key: "period", label: "Period" },
    { key: "sector", label: "Sector" },
    { key: "amount", label: "Revenue (USD)" },
  ];

  const data = mockRevenue.map((record) => ({
    business: record.business,
    period: record.period,
    sector: record.sector,
    amount: `$${record.amount.toLocaleString()}`,
  }));

  return (
    <CrudPage
      title="Revenue by business & period"
      description="Reported revenue amounts per business per period."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Revenue high → low", value: "amount-desc" },
        { label: "Period", value: "period" },
        { label: "Business", value: "business" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            Business
            <select>
              <option value="">All businesses</option>
              {businessOptions.map((business) => (
                <option key={business} value={business}>
                  {business}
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
        </div>
      }
      insertFields={[
        {
          name: "businessId",
          label: "Business",
          type: "select",
          options: businessOptions.map((business) => ({ label: business, value: business })),
        },
        {
          name: "sector",
          label: "Sector",
          type: "select",
          options: sectorOptions.map((sector) => ({ label: sector, value: sector })),
        },
        {
          name: "period",
          label: "Period",
          type: "select",
          options: mockPeriods.map((period) => ({ label: period.label, value: period.label })),
        },
        { name: "amount", label: "Revenue (USD)", type: "number" },
      ]}
      bulkLabels={{
        secondary: "Reassign to new period",
      }}
      createRow={(values) => ({
        business: values.businessId || "—",
        period: values.period || "New period",
        sector: values.sector || "—",
        amount: values.amount ? `$${Number(values.amount).toLocaleString()}` : "$0",
      })}
      bulkEditColumnKey="period"
      sqlSnippet={`SELECT b.BusinessName, ep.Label AS Period, b.SectorName, r.RevenueUSD
FROM REVENUE AS r
JOIN BUSINESS AS b ON b.Id = r.BusinessId
JOIN ECONOMICPERIOD AS ep ON ep.Id = r.EconomicPeriodId
ORDER BY ep.Year DESC, r.RevenueUSD DESC;`}
    />
  );
};
