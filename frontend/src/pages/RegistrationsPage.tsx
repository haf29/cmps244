import { CrudPage } from "../components/CrudPage";
import { mockRegistrations } from "../data/mockRegistrations";
import { businessOptions } from "../data/options";

export const RegistrationsPage = () => {
  const columns = [
    { key: "id", label: "Registration ID" },
    { key: "business", label: "Business" },
    { key: "type", label: "Type" },
    { key: "status", label: "Status" },
    { key: "submitted", label: "Submitted" },
    { key: "approved", label: "Approved" },
  ];

  const data = mockRegistrations.map((registration) => ({
    id: registration.id,
    business: registration.business,
    type: registration.type,
    status: <span className={`badge ${registration.status.toLowerCase()}`}>{registration.status}</span>,
    submitted: registration.submitted,
    approved: registration.approved ?? "—",
  }));

  return (
    <CrudPage
      title="Business registrations"
      description="Licensing and registration records for businesses."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Most recent", value: "submitted-desc" },
        { label: "Oldest", value: "submitted-asc" },
        { label: "Status", value: "status" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            Status
            <select>
              <option value="">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </label>
          <label>
            Type
            <input placeholder="Export license" />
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
        { name: "type", label: "Registration type", placeholder: "Export License" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["Pending", "Approved", "Rejected"].map((status) => ({ label: status, value: status })),
        },
        { name: "submitted", label: "Submitted date", type: "text", placeholder: "2024-02-01" },
        { name: "approved", label: "Approved date", type: "text", placeholder: "2024-02-15" },
      ]}
      bulkLabels={{
        secondary: "Update status",
      }}
      createRow={(values) => ({
        id: `REG-${Math.floor(Math.random() * 900 + 100)}`,
        business: values.businessId || "—",
        type: values.type || "Registration",
        status: <span className="badge pending">Pending</span>,
        submitted: values.submitted || new Date().toISOString().slice(0, 10),
        approved: values.approved || "—",
      })}
      editColumnKey="type"
      bulkEditColumnKey="status"
      sqlSnippet={`SELECT reg.Id, b.BusinessName, reg.RegistrationType, reg.Status, reg.SubmittedDate, reg.ApprovedDate
FROM REGISTRATION AS reg
JOIN BUSINESS AS b ON b.RegistrationId = reg.Id OR b.Id = reg.BusinessId
ORDER BY reg.SubmittedDate DESC;`}
    />
  );
};
