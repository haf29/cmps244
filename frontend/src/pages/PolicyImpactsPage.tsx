import { CrudPage } from "../components/CrudPage";
import { mockPolicyImpacts } from "../data/mockPolicyImpacts";
import { sectorOptions } from "../data/options";
import { mockPolicies } from "../data/mockPolicies";

export const PolicyImpactsPage = () => {
  const columns = [
    { key: "policy", label: "Policy" },
    { key: "sector", label: "Sector" },
    { key: "targetValue", label: "Target value" },
    { key: "period", label: "Period" },
  ];

  const data = mockPolicyImpacts.map((impact) => ({
    policy: impact.policy,
    sector: impact.sector,
    targetValue: `${impact.targetValue.toLocaleString()} units`,
    period: impact.period,
  }));

  return (
    <CrudPage
      title="Policy impacts on sectors"
      description="Target values of each policy on each sector."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Target high → low", value: "target-desc" },
        { label: "Policy", value: "policy" },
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
            <input placeholder="2024" />
          </label>
        </div>
      }
      insertFields={[
        {
          name: "policy",
          label: "Policy",
          type: "select",
          options: mockPolicies.map((policy) => ({ label: policy.title, value: policy.title })),
        },
        {
          name: "sector",
          label: "Sector",
          type: "select",
          options: sectorOptions.map((sector) => ({ label: sector, value: sector })),
        },
        { name: "targetValue", label: "Target value", type: "number" },
        { name: "period", label: "Period", placeholder: "2024" },
      ]}
      bulkLabels={{
        secondary: "Scale targets",
      }}
      createRow={(values) => ({
        policy: values.policy || "Policy",
        sector: values.sector || "Sector",
        targetValue: values.targetValue ? `${values.targetValue} units` : "0",
        period: values.period || "2024",
      })}
      bulkEditColumnKey="targetValue"
      sqlSnippet={`SELECT pol.Title, si.SectorName, pi.TargetValue, ep.Label
FROM POLICYIMPACT AS pi
JOIN POLICY AS pol ON pol.Id = pi.PolicyId
JOIN SECTORIMPACT AS si ON si.PolicyImpactId = pi.Id
LEFT JOIN ECONOMICPERIOD AS ep ON ep.Id = pi.PeriodId
ORDER BY pi.TargetValue DESC;`}
    />
  );
};
