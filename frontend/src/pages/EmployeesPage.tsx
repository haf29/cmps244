import { CrudPage } from "../components/CrudPage";
import { mockEmployees } from "../data/mockEmployees";
import { businessOptions, contractOptions } from "../data/options";

export const EmployeesPage = () => {
  const columns = [
    { key: "id", label: "Employee ID" },
    { key: "name", label: "Full name" },
    { key: "business", label: "Business" },
    { key: "wage", label: "Monthly wage" },
    { key: "contract", label: "Contract type" },
  ];

  const data = mockEmployees.map((employee) => ({
    id: employee.id,
    name: employee.name,
    business: employee.business,
    wage: employee.wage,
    contract: employee.contract,
  }));

  return (
    <CrudPage
      title="Employees"
      description="Workers employed by registered businesses."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Wage high → low", value: "wage-desc" },
        { label: "Wage low → high", value: "wage-asc" },
        { label: "Name A–Z", value: "name-asc" },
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
            Contract type
            <select>
              <option value="">Any contract</option>
              {contractOptions.map((contract) => (
                <option key={contract} value={contract}>
                  {contract}
                </option>
              ))}
            </select>
          </label>
          <label>
            Minimum wage
            <input type="number" placeholder="3,000" />
          </label>
        </div>
      }
      insertFields={[
        { name: "fullName", label: "Full name", placeholder: "Isha Verma" },
        {
          name: "businessId",
          label: "Business",
          type: "select",
          options: businessOptions.map((business) => ({ label: business, value: business })),
        },
        { name: "monthlyWage", label: "Monthly wage (USD)", type: "number" },
        {
          name: "contractType",
          label: "Contract type",
          type: "select",
          options: contractOptions.map((contract) => ({ label: contract, value: contract })),
        },
        { name: "role", label: "Role / Title", placeholder: "Operations Lead" },
      ]}
      bulkEditColumnKey="contract"
      createRow={(values) => ({
        id: `E-${Math.floor(Math.random() * 900 + 100)}`,
        name: values.fullName || "New employee",
        business: values.businessId || "—",
        wage: values.monthlyWage ? `$${Number(values.monthlyWage).toLocaleString()}` : "$0",
        contract: values.contractType || "Full-time",
      })}
      sqlSnippet={`SELECT e.Id, e.FullName, b.BusinessName, e.MonthlyWage, e.ContractType
FROM EMPLOYEE AS e
JOIN BUSINESS AS b ON b.Id = e.BusinessId
ORDER BY e.MonthlyWage DESC;`}
      bulkFooter={
        <div className="bulk-note">
          This demonstrates UPDATE and DELETE using <code>WHERE employee_id IN (...)</code>.
        </div>
      }
    />
  );
};
