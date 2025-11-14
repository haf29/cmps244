import { CrudPage } from "../components/CrudPage";
import { mockPolicies } from "../data/mockPolicies";
import { policyCategories, policyStatuses } from "../data/options";

export const PoliciesPage = () => {
  const columns = [
    { key: "title", label: "Policy title" },
    { key: "category", label: "Category" },
    { key: "status", label: "Status" },
    { key: "startDate", label: "Start date" },
    { key: "endDate", label: "End date" },
  ];

  const data = mockPolicies.map((policy) => ({
    title: policy.title,
    category: policy.category,
    status: <span className={`badge ${policy.status.toLowerCase()}`}>{policy.status}</span>,
    startDate: policy.startDate,
    endDate: policy.endDate,
  }));

  return (
    <CrudPage
      title="Policies"
      description="Government policies under analysis."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Status", value: "status" },
        { label: "Start date", value: "startDate" },
        { label: "End date", value: "endDate" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            Category
            <select>
              <option value="">All categories</option>
              {policyCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select>
              <option value="">All statuses</option>
              {policyStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      insertFields={[
        { name: "title", label: "Policy title", placeholder: "Green Port Logistics" },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: policyCategories.map((category) => ({ label: category, value: category })),
        },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: policyStatuses.map((status) => ({ label: status, value: status })),
        },
        { name: "startDate", label: "Start date", type: "text", placeholder: "2024-01-01" },
        { name: "endDate", label: "End date", type: "text", placeholder: "2024-12-31" },
      ]}
      bulkLabels={{
        secondary: "Advance status",
      }}
      createRow={(values) => ({
        title: values.title || "New policy",
        category: values.category || "General",
        status: <span className={`badge ${(values.status || "Draft").toLowerCase()}`}>{values.status || "Draft"}</span>,
        startDate: values.startDate || new Date().toISOString().slice(0, 10),
        endDate: values.endDate || "—",
      })}
      editColumnKey="title"
      bulkEditColumnKey="status"
      sqlSnippet={`SELECT Title, Category, Status, StartDate, EndDate
FROM POLICY
ORDER BY StartDate DESC;`}
    />
  );
};
