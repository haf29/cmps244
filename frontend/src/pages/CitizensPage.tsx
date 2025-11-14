import { CrudPage } from "../components/CrudPage";
import { mockCitizens } from "../data/mockCitizens";
import { ageBands, genders, regions } from "../data/options";

export const CitizensPage = () => {
  const columns = [
    { key: "id", label: "Citizen ID" },
    { key: "ageBand", label: "Age band" },
    { key: "region", label: "Region" },
    { key: "gender", label: "Gender" },
  ];

  const data = mockCitizens.map((citizen) => ({
    id: citizen.id,
    ageBand: citizen.ageBand,
    region: citizen.region,
    gender: citizen.gender,
  }));

  return (
    <CrudPage
      title="Citizens sample"
      description="Sample of citizens used to simulate voting behavior."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Age band", value: "age" },
        { label: "Region", value: "region" },
      ]}
      filters={
        <div className="filter-group">
          <label>
            Region
            <select>
              <option value="">All regions</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>
          <label>
            Age band
            <select>
              <option value="">All ages</option>
              {ageBands.map((band) => (
                <option key={band} value={band}>
                  {band}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
      insertFields={[
        { name: "citizenId", label: "Citizen ID", placeholder: "C-1040" },
        {
          name: "ageBand",
          label: "Age band",
          type: "select",
          options: ageBands.map((band) => ({ label: band, value: band })),
        },
        {
          name: "region",
          label: "Region",
          type: "select",
          options: regions.map((region) => ({ label: region, value: region })),
        },
        {
          name: "gender",
          label: "Gender",
          type: "select",
          options: genders.map((gender) => ({ label: gender, value: gender })),
        },
      ]}
      bulkLabels={{
        secondary: "Assign to demographic cohort",
      }}
      createRow={(values) => ({
        id: values.citizenId || `C-${Math.floor(Math.random() * 9000 + 1000)}`,
        ageBand: values.ageBand || "18-24",
        region: values.region || "North",
        gender: values.gender || "Female",
      })}
      sqlSnippet={`SELECT Id, AgeBand, Region, Gender
FROM CITIZEN
ORDER BY AgeBand;`}
    />
  );
};
