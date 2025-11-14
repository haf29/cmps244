const crudSnippets = [
  {
    title: "Insert business",
    sql: `INSERT INTO BUSINESS (BusinessName, SectorName, CityName, RegistrationId)
VALUES ('Baltic Logistics', 'Logistics', 'Riga', 301);`,
  },
  {
    title: "Update employee wage",
    sql: `UPDATE EMPLOYEE
SET MonthlyWage = MonthlyWage * 1.05
WHERE Id = 517;`,
  },
  {
    title: "Delete sandbox registration",
    sql: `DELETE FROM REGISTRATION
WHERE RegistrationType = 'Test Permit' AND Status = 'Draft';`,
  },
];

const joinSnippets = [
  {
    title: "Business revenue timeline",
    sql: `SELECT b.BusinessName, ep.Label AS Period, r.RevenueUSD
FROM REVENUE AS r
JOIN BUSINESS AS b ON b.Id = r.BusinessId
JOIN ECONOMICPERIOD AS ep ON ep.Id = r.EconomicPeriodId
ORDER BY ep.Year, ep.Sequence;`,
  },
  {
    title: "Policy voting breakdown",
    sql: `SELECT pol.Title, cit.AgeBand, cit.Region,
SUM(CASE WHEN vote.Decision = 'Approve' THEN 1 ELSE 0 END) AS ApproveCount,
SUM(CASE WHEN vote.Decision = 'Oppose' THEN 1 ELSE 0 END) AS OpposeCount
FROM POLICYVOTE AS vote
JOIN POLICY AS pol ON pol.Id = vote.PolicyId
JOIN CITIZEN AS cit ON cit.Id = vote.CitizenId
GROUP BY pol.Title, cit.AgeBand, cit.Region;`,
  },
];

const groupingSnippets = [
  {
    title: "Sector revenue share",
    sql: `SELECT s.Name, SUM(r.RevenueUSD) AS RevenueUSD,
       SUM(r.RevenueUSD) / SUM(SUM(r.RevenueUSD)) OVER () * 100 AS SharePercent
FROM SECTOR AS s
JOIN BUSINESS AS b ON b.SectorName = s.Name
JOIN REVENUE AS r ON r.BusinessId = b.Id
GROUP BY s.Name;`,
  },
  {
    title: "Policy target density",
    sql: `WITH sector_revenue AS (
    SELECT b.SectorName, SUM(r.RevenueUSD) AS RevenueUSD
    FROM BUSINESS AS b
    JOIN REVENUE AS r ON r.BusinessId = b.Id
    GROUP BY b.SectorName
)
SELECT pol.PolicyTitle, si.SectorName, SUM(pi.TargetValue) AS TargetValue,
       sr.RevenueUSD, SUM(pi.TargetValue) / NULLIF(sr.RevenueUSD, 0) AS TargetPerRevenue
FROM POLICYIMPACT AS pi
JOIN POLICY AS pol ON pol.Id = pi.PolicyId
JOIN SECTORIMPACT AS si ON si.PolicyImpactId = pi.Id
JOIN sector_revenue AS sr ON sr.SectorName = si.SectorName
GROUP BY pol.PolicyTitle, si.SectorName, sr.RevenueUSD;`,
  },
  {
    title: "Labor stress by city",
    sql: `WITH national_avg AS (
    SELECT AVG(UnemploymentRate) AS AvgUnemployment
    FROM ECONOMICINDICATOR
)
SELECT c.CityName, c.CountryName, AVG(ei.AvgWage) AS AvgWage,
       AVG(ei.UnemploymentRate) - na.AvgUnemployment AS StressDelta
FROM ECONOMICINDICATOR AS ei
JOIN CITY AS c ON c.CityName = ei.CityName
CROSS JOIN national_avg AS na
GROUP BY c.CityName, c.CountryName, na.AvgUnemployment
HAVING AVG(ei.UnemploymentRate) > na.AvgUnemployment;`,
  },
];

const sortingSnippets = [
  {
    title: "Latest registrations",
    sql: `SELECT b.BusinessName, reg.RegistrationType, reg.Status, reg.SubmittedDate
FROM REGISTRATION AS reg
JOIN BUSINESS AS b ON b.RegistrationId = reg.Id
WHERE reg.Status = 'Pending'
ORDER BY reg.SubmittedDate DESC
LIMIT 25;`,
  },
  {
    title: "Top wages per business",
    sql: `SELECT e.FullName, b.BusinessName, e.MonthlyWage
FROM EMPLOYEE AS e
JOIN BUSINESS AS b ON b.Id = e.BusinessId
WHERE e.MonthlyWage >= 3000
ORDER BY e.MonthlyWage DESC;`,
  },
];

const Section = ({ title, items }: { title: string; items: { title: string; sql: string }[] }) => (
  <section className="reference-section">
    <h2>{title}</h2>
    <div className="reference-grid">
      {items.map((item) => (
        <article key={item.title}>
          <h3>{item.title}</h3>
          <pre>
            <code>{item.sql}</code>
          </pre>
        </article>
      ))}
    </div>
  </section>
);

export const SqlReferencePage = () => (
  <div className="reference-page">
    <header>
      <h1>SQL cheatsheet for this project</h1>
      <p>Use these snippets as a quick reminder of how to manipulate the econ_mgmt schema.</p>
    </header>
    <Section title="Basic CRUD" items={crudSnippets} />
    <Section title="Joins" items={joinSnippets} />
    <Section title="Grouping & aggregation" items={groupingSnippets} />
    <Section title="Sorting & filtering" items={sortingSnippets} />
  </div>
);
