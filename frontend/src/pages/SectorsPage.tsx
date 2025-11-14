import { CrudPage } from "../components/CrudPage";
import { mockSectors } from "../data/mockSectors";

export const SectorsPage = () => {
  const columns = [
    { key: "name", label: "Sector" },
    { key: "description", label: "Description" },
    { key: "businessCount", label: "Businesses" },
  ];

  const data = mockSectors.map((sector) => ({
    name: sector.name,
    description: sector.description,
    businessCount: sector.businessCount,
  }));

  return (
    <CrudPage
      title="Economic sectors"
      description="Classification of businesses by sector."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Name A–Z", value: "name-asc" },
        { label: "Business count", value: "business-count" },
      ]}
      insertFields={[
        { name: "name", label: "Sector name", placeholder: "Manufacturing" },
        { name: "description", label: "Description", placeholder: "Factories and assembly" },
      ]}
      bulkLabels={{
        secondary: "Merge sectors",
      }}
      createRow={(values) => ({
        name: values.name || "New sector",
        description: values.description || "Description pending",
        businessCount: 0,
      })}
      bulkEditColumnKey="description"
      sqlSnippet={`SELECT s.Name, s.Description, COUNT(b.Id) AS BusinessCount
FROM SECTOR AS s
LEFT JOIN BUSINESS AS b ON b.SectorName = s.Name
GROUP BY s.Name, s.Description
ORDER BY s.Name;`}
    />
  );
};
