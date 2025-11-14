import { CrudPage } from "../components/CrudPage";
import { mockCities } from "../data/mockCities";

export const CitiesPage = () => {
  const columns = [
    { key: "name", label: "City" },
    { key: "country", label: "Country" },
    { key: "population", label: "Population" },
  ];

  const data = mockCities.map((city) => ({
    name: city.name,
    country: city.country,
    population: city.population,
  }));

  return (
    <CrudPage
      title="Cities"
      description="Cities where businesses and workers are located."
      columns={columns}
      data={data}
      sortOptions={[
        { label: "Name A–Z", value: "name-asc" },
        { label: "Population high → low", value: "population-desc" },
      ]}
      insertFields={[
        { name: "cityName", label: "City name", placeholder: "Tallinn" },
        { name: "country", label: "Country", placeholder: "Estonia" },
        { name: "population", label: "Population", type: "number", placeholder: "450000" },
      ]}
      bulkLabels={{
        secondary: "Update population figures",
      }}
      createRow={(values) => ({
        name: values.cityName || "New city",
        country: values.country || "Unknown",
        population: values.population
          ? Number(values.population).toLocaleString()
          : "0",
      })}
      bulkEditColumnKey="population"
      sqlSnippet={`SELECT CityName, CountryName, Population
FROM CITY
ORDER BY CityName;`}
    />
  );
};
