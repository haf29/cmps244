-- Required CRUD+SELECT snippets for assignment deliverable
-- Each block now follows a consistent visual layout for quick scanning.

/* ========================================================================== *
   1) BUSINESS
   ========================================================================== */

-- INSERT ▸ seed a consulting business tied to the Services sector in Mumbai.
INSERT INTO BUSINESS (
    Name,
    CEOName,
    Size,
    LegalName,
    OwnershipType,
    SectorName,
    EconomicIndicatorId,
    RegistrationId,
    RevenueId
)
VALUES (
    'Baltic Logistics',
    'Eva Novak',
    'Medium',
    'Baltic Logistics OU',
    'Private',
    'Services',
    (SELECT Id FROM ECONOMICINDICATOR WHERE CountryName = 'India' AND CityName = 'Mumbai' LIMIT 1),
    (SELECT Id FROM REGISTRATION WHERE RegistrationType = 'Service Permit' LIMIT 1),
    NULL
);

-- UPDATE ▸ switch to the 2029 export license record.
UPDATE BUSINESS
SET RegistrationId = (
        SELECT Id
        FROM REGISTRATION
        WHERE RegistrationType = 'Export License'
        LIMIT 1
    )
WHERE Name = 'Baltic Logistics';

-- DELETE ▸ clean up the sandbox record after testing.
DELETE FROM BUSINESS
WHERE Name = 'Baltic Logistics';

-- SELECT ▸ show top five businesses by total USD revenue (view provides aggregation).
SELECT
    b.Id,
    b.Name,
    COALESCE(v.TotalRevenueUSD, 0) AS TotalRevenueUSD
FROM BUSINESS AS b
LEFT JOIN vw_business_period_revenue AS v
    ON v.BusinessId = b.Id
ORDER BY TotalRevenueUSD DESC
LIMIT 5;

/* ========================================================================== *
   2) EMPLOYEE
   ========================================================================== */

-- INSERT ▸ add a contract teacher for Mumbai Service Collective.
INSERT INTO EMPLOYEE (
    SSN,
    FName,
    LName,
    Gender,
    Salary,
    StartingDate,
    Number,
    Mail,
    DOB,
    BusinessId,
    EstablishmentId,
    OccupationTitle
)
VALUES (
    '222-11-0000',
    'Dev',
    'Arora',
    'M',
    58000.00,
    '2024-09-01',
    '91-22-555-1111',
    'dev.arora@mumbaiservice.in',
    '1995-02-27',
    (SELECT Id FROM BUSINESS WHERE Name = 'Mumbai Service Collective' LIMIT 1),
    1,
    'Teacher'
);

-- UPDATE ▸ retention raise.
UPDATE EMPLOYEE
SET Salary = Salary * 1.05
WHERE SSN = '222-11-0000';

-- DELETE ▸ remove temporary contract record.
DELETE FROM EMPLOYEE
WHERE SSN = '222-11-0000';

-- SELECT ▸ top earners and their businesses.
SELECT
    e.SSN,
    e.FName,
    e.LName,
    e.Salary,
    b.Name AS BusinessName
FROM EMPLOYEE AS e
JOIN BUSINESS AS b
    ON b.Id = e.BusinessId
ORDER BY e.Salary DESC
LIMIT 5;

/* ========================================================================== *
   3) POLICY
   ========================================================================== */

-- INSERT ▸ introduce a water security policy.
INSERT INTO POLICY (
    Title,
    Summary,
    ProposedDate,
    Status
)
VALUES (
    'Water Security Strategy',
    'Expand smart metering and leak prevention',
    '2025-08-01',
    'Draft'
);

-- UPDATE ▸ mark as active after debate.
UPDATE POLICY
SET Status = 'Active'
WHERE Title = 'Water Security Strategy';

-- DELETE ▸ remove if the committee rejects it.
DELETE FROM POLICY
WHERE Title = 'Water Security Strategy';

-- SELECT ▸ most recent policy proposals.
SELECT
    Title,
    Status,
    ProposedDate
FROM POLICY
ORDER BY ProposedDate DESC
LIMIT 5;

/* ========================================================================== *
   4) REVENUE
   ========================================================================== */

-- INSERT ▸ log supplemental revenue for TechCorp Solutions in 2024.
INSERT INTO REVENUE (
    RevenueUSD,
    RevenueLocal,
    Currency,
    FXRate,
    BusinessId,
    EconomicPeriodId,
    CountryName,
    CityName,
    ESSN
)
VALUES (
    2750000.00,
    2750000.00,
    'USD',
    1.000000,
    (SELECT Id FROM BUSINESS WHERE Name = 'TechCorp Solutions' LIMIT 1),
    (SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart = '2024-01-01' LIMIT 1),
    'United States',
    'New York',
    '123-45-6789'
);

-- UPDATE ▸ adjust FX rate when the dollar strengthens.
UPDATE REVENUE
SET FXRate = 0.98
WHERE BusinessId = (SELECT Id FROM BUSINESS WHERE Name = 'TechCorp Solutions' LIMIT 1)
  AND EconomicPeriodId = (SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart = '2024-01-01' LIMIT 1)
ORDER BY Id DESC
LIMIT 1;

-- DELETE ▸ drop the supplemental row post reconciliation.
DELETE FROM REVENUE
WHERE BusinessId = (SELECT Id FROM BUSINESS WHERE Name = 'TechCorp Solutions' LIMIT 1)
  AND EconomicPeriodId = (SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart = '2024-01-01' LIMIT 1)
ORDER BY Id DESC
LIMIT 1;

-- SELECT ▸ latest revenue entries with business context.
SELECT
    r.Id,
    b.Name AS BusinessName,
    r.RevenueUSD,
    ep.PeriodStart,
    ep.PeriodEnd
FROM REVENUE AS r
JOIN BUSINESS AS b
    ON b.Id = r.BusinessId
JOIN ECONOMICPERIOD AS ep
    ON ep.Id = r.EconomicPeriodId
ORDER BY r.Id DESC
LIMIT 5;

/* ========================================================================== *
   ADVANCED ANALYTICS QUERIES
   ========================================================================== */

/* -------------------------------------------------------------------------- *
   5) REGIONAL WAGE VS EMPLOYMENT STRESS
   Highlight cities whose unemployment trends sit above the national average,
   yet still post relatively high wages (potential structural mismatches).
 * -------------------------------------------------------------------------- */
WITH national_avg AS (
    SELECT AVG(UnemploymentRate) AS AvgUnemployment
    FROM ECONOMICINDICATOR
)
SELECT
    ci.CountryName,
    ci.CityName,
    AVG(ei.AvgWage) AS AvgWageUSD,
    AVG(ei.UnemploymentRate) AS AvgUnemploymentRate,
    AVG(ei.UnemploymentRate) - na.AvgUnemployment AS StressDelta
FROM ECONOMICINDICATOR AS ei
JOIN CITY AS ci
    ON ci.CountryName = ei.CountryName
   AND ci.CityName = ei.CityName
JOIN ECONOMICPERIOD AS ep
    ON ep.Id = ei.EconomicPeriodId
CROSS JOIN national_avg AS na
GROUP BY ci.CountryName, ci.CityName, na.AvgUnemployment
HAVING AVG(ei.UnemploymentRate) > na.AvgUnemployment
ORDER BY StressDelta DESC, AvgWageUSD DESC
LIMIT 10;

/* -------------------------------------------------------------------------- *
   6) SECTOR PROFIT CONCENTRATION
   Quantify revenue share captured by each sector to flag concentration risk.
 * -------------------------------------------------------------------------- */
SELECT
    s.Name AS SectorName,
    SUM(r.RevenueUSD) AS SectorRevenueUSD,
    SUM(r.RevenueUSD) / NULLIF(SUM(SUM(r.RevenueUSD)) OVER (), 0) AS RevenueShare
FROM SECTOR AS s
JOIN BUSINESS AS b
    ON b.SectorName = s.Name
JOIN REVENUE AS r
    ON r.BusinessId = b.Id
GROUP BY s.Name
HAVING SUM(r.RevenueUSD) > 0
ORDER BY RevenueShare DESC;

/* -------------------------------------------------------------------------- *
   7) POLICY IMPACT ADOPTION LAG
   Measure average time from policy proposal to impact implementation.
 * -------------------------------------------------------------------------- */
SELECT
    p.Title AS PolicyTitle,
    COUNT(pi.Id) AS ImpactCount,
    AVG(DATEDIFF(pi.ImplementationDate, p.ProposedDate)) AS AvgDaysToImplement
FROM POLICY AS p
JOIN POLICYIMPACT AS pi
    ON pi.PolicyTitle = p.Title
WHERE p.Status = 'Active'
GROUP BY p.Title
HAVING AvgDaysToImplement IS NOT NULL
ORDER BY AvgDaysToImplement DESC;

/* -------------------------------------------------------------------------- *
   8) BUSINESS COMPLIANCE GAPS
   Group businesses by registration tier and surface at-risk populations.
 * -------------------------------------------------------------------------- */
SELECT
    COALESCE(reg.RegistrationType, 'Unregistered') AS RegistrationType,
    COALESCE(reg.Status, 'Missing') AS RegistrationStatus,
    COUNT(*) AS BusinessTotal,
    SUM(CASE WHEN reg.Status = 'Active' THEN 1 ELSE 0 END) AS ActiveBusinesses,
    SUM(CASE WHEN reg.Status <> 'Active' OR reg.Status IS NULL THEN 1 ELSE 0 END) AS AtRiskBusinesses
FROM BUSINESS AS b
LEFT JOIN REGISTRATION AS reg
    ON reg.Id = b.RegistrationId
GROUP BY COALESCE(reg.RegistrationType, 'Unregistered'), COALESCE(reg.Status, 'Missing')
HAVING AtRiskBusinesses > 0
ORDER BY AtRiskBusinesses DESC, RegistrationType;

/* -------------------------------------------------------------------------- *
   9) REVENUE VS EMPLOYMENT EFFICIENCY
   Pull the five most and least efficient businesses based on revenue per FTE.
 * -------------------------------------------------------------------------- */
WITH business_perf AS (
    SELECT
        b.Id,
        b.Name,
        SUM(r.RevenueUSD) AS TotalRevenueUSD,
        COUNT(DISTINCT e.SSN) AS Headcount,
        SUM(r.RevenueUSD) / NULLIF(COUNT(DISTINCT e.SSN), 0) AS RevenuePerEmployee
    FROM BUSINESS AS b
    JOIN REVENUE AS r
        ON r.BusinessId = b.Id
    LEFT JOIN EMPLOYEE AS e
        ON e.BusinessId = b.Id
    GROUP BY b.Id, b.Name
    HAVING COUNT(DISTINCT e.SSN) >= 50
),
ranked AS (
    SELECT
        bp.*,
        DENSE_RANK() OVER (ORDER BY RevenuePerEmployee DESC) AS HighRank,
        DENSE_RANK() OVER (ORDER BY RevenuePerEmployee ASC) AS LowRank
    FROM business_perf AS bp
)
SELECT
    Id AS BusinessId,
    Name AS BusinessName,
    TotalRevenueUSD,
    Headcount,
    RevenuePerEmployee,
    CASE
        WHEN HighRank <= 5 THEN 'Top Performer'
        WHEN LowRank <= 5 THEN 'Bottom Performer'
    END AS PerformanceBand
FROM ranked
WHERE HighRank <= 5 OR LowRank <= 5
ORDER BY RevenuePerEmployee DESC;

/* -------------------------------------------------------------------------- *
   10) POLICY SUPPORT BY AGE BAND
   Break down policy vote sentiment across coarse demographic cohorts.
 * -------------------------------------------------------------------------- */
SELECT
    p.Title AS PolicyTitle,
    CASE
        WHEN TIMESTAMPDIFF(YEAR, c.DOB, CURDATE()) < 30 THEN 'Under 30'
        WHEN TIMESTAMPDIFF(YEAR, c.DOB, CURDATE()) BETWEEN 30 AND 49 THEN '30-49'
        WHEN TIMESTAMPDIFF(YEAR, c.DOB, CURDATE()) BETWEEN 50 AND 64 THEN '50-64'
        ELSE '65+'
    END AS AgeBand,
    COUNT(*) AS TotalVotes,
    SUM(CASE WHEN pv.Status = 'Approved' THEN 1 ELSE 0 END) AS Approvals,
    SUM(CASE WHEN pv.Status = 'Opposed' THEN 1 ELSE 0 END) AS Oppositions,
    ROUND(
        SUM(CASE WHEN pv.Status = 'Approved' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0) * 100,
        2
    ) AS ApprovalRatePct
FROM POLICY AS p
JOIN POLICYVOTE AS pv
    ON pv.PolicyTitle = p.Title
JOIN CITIZEN AS c
    ON c.Id = pv.CitizenId
GROUP BY p.Title, AgeBand
ORDER BY p.Title, ApprovalRatePct DESC;

/* -------------------------------------------------------------------------- *
   11) ECONOMIC PERIOD HOLIDAY EFFECTS
   Correlate holiday counts with aggregate and per-business revenue.
 * -------------------------------------------------------------------------- */
SELECT
    ep.Id AS EconomicPeriodId,
    ep.PeriodStart,
    ep.PeriodEnd,
    ep.HolidayCount,
    SUM(r.RevenueUSD) AS TotalRevenueUSD,
    COUNT(DISTINCT r.BusinessId) AS BusinessCount,
    SUM(r.RevenueUSD) / NULLIF(COUNT(DISTINCT r.BusinessId), 0) AS AvgRevenuePerBusiness,
    CASE
        WHEN ep.HolidayCount > 0 THEN SUM(r.RevenueUSD) / ep.HolidayCount
        ELSE NULL
    END AS RevenuePerHolidayDay
FROM ECONOMICPERIOD AS ep
LEFT JOIN REVENUE AS r
    ON r.EconomicPeriodId = ep.Id
GROUP BY ep.Id, ep.PeriodStart, ep.PeriodEnd, ep.HolidayCount
ORDER BY ep.HolidayCount DESC, AvgRevenuePerBusiness ASC
LIMIT 10;

/* -------------------------------------------------------------------------- *
   12) POLICY IMPACT ON SECTORS
   Compare cumulative target values with each sector's revenue footprint.
 * -------------------------------------------------------------------------- */
WITH sector_revenue AS (
    SELECT
        b.SectorName,
        SUM(r.RevenueUSD) AS SectorRevenueUSD
    FROM BUSINESS AS b
    JOIN REVENUE AS r
        ON r.BusinessId = b.Id
    GROUP BY b.SectorName
)
SELECT
    pi.PolicyTitle,
    si.SectorName,
    COUNT(DISTINCT pi.Id) AS ImpactCount,
    SUM(pi.TargetValue) AS TargetValueSum,
    sr.SectorRevenueUSD,
    SUM(pi.TargetValue) / NULLIF(sr.SectorRevenueUSD, 0) AS TargetValuePerRevenue
FROM POLICYIMPACT AS pi
JOIN SECTORIMPACT AS si
    ON si.PolicyImpactId = pi.Id
LEFT JOIN sector_revenue AS sr
    ON sr.SectorName = si.SectorName
GROUP BY pi.PolicyTitle, si.SectorName, sr.SectorRevenueUSD
HAVING TargetValueSum IS NOT NULL
ORDER BY TargetValuePerRevenue DESC;

/* -------------------------------------------------------------------------- *
   13) REGISTRATION PIPELINE BOTTLENECKS
   Surface registration categories where pending cases outnumber approvals.
 * -------------------------------------------------------------------------- */
SELECT
    reg.RegistrationType,
    COALESCE(reg.Status, 'Unknown') AS RegistrationStatus,
    ep.PeriodStart,
    COUNT(reg.Id) AS RegistrationCount,
    SUM(CASE WHEN reg.Status = 'Pending' THEN 1 ELSE 0 END) AS PendingCount,
    SUM(CASE WHEN reg.Status = 'Approved' THEN 1 ELSE 0 END) AS ApprovedCount,
    COUNT(DISTINCT b.Id) AS BusinessesLinked
FROM REGISTRATION AS reg
LEFT JOIN ECONOMICPERIOD AS ep
    ON ep.Id = reg.EconomicPeriodId
LEFT JOIN BUSINESS AS b
    ON b.RegistrationId = reg.Id
GROUP BY reg.RegistrationType, COALESCE(reg.Status, 'Unknown'), ep.PeriodStart
HAVING PendingCount > ApprovedCount
ORDER BY PendingCount DESC, ep.PeriodStart DESC;

/* -------------------------------------------------------------------------- *
   14) SECTOR LABOR SHARE VS GDP CONTRIBUTION
   Benchmark each sector's workforce footprint against GDP-linked output.
 * -------------------------------------------------------------------------- */
WITH sector_mix AS (
    SELECT
        s.Name AS SectorName,
        COUNT(DISTINCT e.SSN) AS Headcount,
        SUM(r.RevenueUSD) AS SectorRevenueUSD,
        AVG(ei.GDP) AS LinkedGDP
    FROM SECTOR AS s
    LEFT JOIN BUSINESS AS b
        ON b.SectorName = s.Name
    LEFT JOIN EMPLOYEE AS e
        ON e.BusinessId = b.Id
    LEFT JOIN REVENUE AS r
        ON r.BusinessId = b.Id
    LEFT JOIN ECONOMICINDICATOR AS ei
        ON ei.Id = s.EconomicIndicatorId
    GROUP BY s.Name
    HAVING COUNT(DISTINCT e.SSN) > 0
       AND SUM(r.RevenueUSD) > 0
)
SELECT
    SectorName,
    Headcount,
    SectorRevenueUSD,
    LinkedGDP,
    SectorRevenueUSD / NULLIF(Headcount, 0) AS RevenuePerEmployee,
    SectorRevenueUSD / NULLIF(LinkedGDP, 0) AS RevenueToGDPRatio
FROM sector_mix
ORDER BY RevenueToGDPRatio DESC;
