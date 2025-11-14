import { CrudPage } from "../components/CrudPage";
import { mockEstablishments } from "../data/mockEstablishments";
import { businessOptions, cityOptions } from "../data/options";

export const EstablishmentsPage = () => {
  const columns = [
    { key: "id", label: "Establishment ID" },
    { key: "business", label: "Business" },
    { key: "address", label: "Address" },
    { key: "city", label: "City" },
    { key: "type", label: "Type" },
  ];

  const data = mockEstablishments.map((establishment) => ({
    id: establishment.id,
    business: establishment.business,
    address: establishment.address,
    city: establishment.city,
    type: establishment.type,
  }));

  return (
    <CrudPage
      title="Establishments & branches"
      description="Physical branches of each business."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Business", value: "business" },
        { label: "City", value: "city" },
        { label: "Type", value: "type" },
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
        {
          name: "businessId",
          label: "Business",
          type: "select",
          options: businessOptions.map((business) => ({ label: business, value: business })),
        },
        { name: "address", label: "Address", placeholder: "45 Freeport Rd" },
        {
          name: "city",
          label: "City",
          type: "select",
          options: cityOptions.map((city) => ({ label: city, value: city })),
        },
        { name: "type", label: "Establishment type", placeholder: "Warehouse" },
      ]}
      bulkLabels={{
        secondary: "Reassign to other city",
      }}
      createRow={(values) => ({
        id: `EST-${Math.floor(Math.random() * 900 + 100)}`,
        business: values.businessId || "—",
        address: values.address || "—",
        city: values.city || "—",
        type: values.type || "Branch",
      })}
      editColumnKey="address"
      bulkEditColumnKey="city"
      bulkFooter={
        <div className="bulk-note">
          Demonstrates multi-row updates on <code>ESTABLISHMENT</code> (changing city/type) and deletes.
        </div>
      }
      sqlSnippet={`SELECT est.Id, b.BusinessName, est.AddressLine, c.CityName, est.Type
FROM ESTABLISHMENT AS est
JOIN BUSINESS AS b ON b.Id = est.BusinessId
JOIN CITY AS c ON c.CityName = est.CityName OR c.Id = est.CityId
ORDER BY b.BusinessName;`}
    />
  );
};
