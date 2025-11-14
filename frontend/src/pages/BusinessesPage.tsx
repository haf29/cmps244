import { CrudPage } from "../components/CrudPage";
import { mockBusinesses } from "../data/mockBusinesses";
import { sectorOptions, cityOptions } from "../data/options";

export const BusinessesPage = () => {
  const columns = [
    { key: "id", label: "Business ID" },
    { key: "name", label: "Business name" },
    { key: "sector", label: "Sector" },
    { key: "city", label: "City" },
    { key: "status", label: "Registration status" },
  ];

  const badge = (status: string) => (
    <span className={`badge ${status.toLowerCase()}`}>{status}</span>
  );

  const data = mockBusinesses.map((business) => ({
    id: business.id,
    name: business.name,
    sector: business.sector,
    city: business.city,
    status: badge(business.status),
  }));

  return (
    <CrudPage
      title="Businesses registry"
      description="List of registered businesses, their sector, and location."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Name A–Z", value: "name-asc" },
        { label: "Name Z–A", value: "name-desc" },
        { label: "Sector", value: "sector" },
        { label: "City", value: "city" },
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
        </div>
      }
      insertFields={[
        { name: "name", label: "Business name", placeholder: "Baltic Logistics" },
        {
          name: "sector",
          label: "Sector",
          type: "select",
          options: sectorOptions.map((sector) => ({ label: sector, value: sector })),
        },
        {
          name: "city",
          label: "City",
          type: "select",
          options: cityOptions.map((city) => ({ label: city, value: city })),
        },
        { name: "registration", label: "Registration number" },
        { name: "foundingYear", label: "Founding year", type: "number" },
      ]}
      bulkLabels={{
        secondary: "Change sector of selected",
      }}
      createRow={(values) => ({
        id: `B-${Math.floor(Math.random() * 9000 + 1000)}`,
        name: values.name || "New business",
        sector: values.sector || "—",
        city: values.city || "—",
        status: badge("Pending"),
      })}
      editColumnKey="name"
      bulkEditColumnKey="status"
      sqlSnippet={`SELECT b.Id, b.BusinessName, b.SectorName, b.CityName, reg.Status
FROM BUSINESS AS b
LEFT JOIN REGISTRATION AS reg ON reg.Id = b.RegistrationId
ORDER BY b.BusinessName;`}
    />
  );
};
