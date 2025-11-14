-- Auto-generated MySQL schema from the provided ERD image
-- Engine/charset settings
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Drop and recreate database (optional)
DROP DATABASE IF EXISTS econ_mgmt;
CREATE DATABASE econ_mgmt CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE econ_mgmt;

-- Helper: standard timestamp default
-- Note: dates in the ERD are modeled as DATE; adjust to DATETIME if needed.

-- =======================
-- Core reference tables
-- =======================
CREATE TABLE COUNTRY (
  Name VARCHAR(100) NOT NULL,
  Population BIGINT NULL,
  Area DECIMAL(18,2) NULL,
  Government VARCHAR(100) NULL,
  PRIMARY KEY (Name)
) ENGINE=InnoDB;

-- We keep City.Id as the primary key, but also enforce a unique key on (CountryName, CityName)
-- because several tables in the ERD reference those columns directly.
CREATE TABLE CITY (
  CountryName VARCHAR(100) NOT NULL,
  CityName VARCHAR(120) NOT NULL,
  Area DECIMAL(18,2) NULL,
  Population BIGINT NULL,
  RegistrationId INT UNSIGNED NULL,
  PRIMARY KEY (CountryName, CityName),
  CONSTRAINT fk_city_country FOREIGN KEY (CountryName) REFERENCES COUNTRY(Name)
) ENGINE=InnoDB;

CREATE TABLE ECONOMICPERIOD (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  PeriodStart DATE NOT NULL,
  PeriodEnd DATE NOT NULL,
  HolidayCount INT UNSIGNED DEFAULT 0,
  PRIMARY KEY (Id)
) ENGINE=InnoDB;

CREATE TABLE REGISTRATION (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  RegistrationType VARCHAR(80) NOT NULL,
  Status VARCHAR(40) NULL,
  RegistrationDate DATE NULL,
  EconomicPeriodId INT UNSIGNED NULL,
  PRIMARY KEY (Id),
  CONSTRAINT fk_registration_period FOREIGN KEY (EconomicPeriodId)
    REFERENCES ECONOMICPERIOD(Id)
) ENGINE=InnoDB;

CREATE TABLE ECONOMICINDICATOR (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  GDP DECIMAL(18,2) NULL,
  AvgWage DECIMAL(18,2) NULL,
  UnemploymentRate DECIMAL(5,2) NULL,
  GDPperCapita DECIMAL(18,2) NULL,
  EconomicPeriodId INT UNSIGNED NULL,
  CountryName VARCHAR(100) NULL,
  CityName VARCHAR(120) NULL,
  PRIMARY KEY (Id),
  CONSTRAINT fk_econindicator_period FOREIGN KEY (EconomicPeriodId)
    REFERENCES ECONOMICPERIOD(Id),
  CONSTRAINT fk_econindicator_city FOREIGN KEY (CountryName, CityName)
    REFERENCES CITY(CountryName, CityName)
) ENGINE=InnoDB;

CREATE TABLE SECTOR (
  Name VARCHAR(120) NOT NULL,
  LaborIntensity DECIMAL(10,4) NULL,
  CapitalIntensity DECIMAL(10,4) NULL,
  IndustryCode VARCHAR(40) NULL,
  CodeSystem VARCHAR(40) NULL,
  EconomicIndicatorId INT UNSIGNED NULL,
  PRIMARY KEY (Name),
  CONSTRAINT fk_sector_indicator FOREIGN KEY (EconomicIndicatorId)
    REFERENCES ECONOMICINDICATOR(Id)
) ENGINE=InnoDB;

-- =======================
-- Business domain tables
-- =======================
CREATE TABLE POLICY (
  Title VARCHAR(200) NOT NULL,
  Summary TEXT NULL,
  ProposedDate DATE NULL,
  Status VARCHAR(40) NULL,
  PRIMARY KEY (Title)
) ENGINE=InnoDB;

CREATE TABLE POLICYIMPACT (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  Metric VARCHAR(120) NULL,
  Description TEXT NULL,
  ImplementationDate DATE NULL,
  Status VARCHAR(40) NULL,
  TargetValue DECIMAL(18,4) NULL,
  PolicyTitle VARCHAR(200) NULL,
  EconomicIndicatorId INT UNSIGNED NULL,
  PRIMARY KEY (Id),
  KEY (PolicyTitle),
  KEY (EconomicIndicatorId),
  CONSTRAINT fk_policyimpact_policy FOREIGN KEY (PolicyTitle) REFERENCES POLICY(Title),
  CONSTRAINT fk_policyimpact_indicator FOREIGN KEY (EconomicIndicatorId) REFERENCES ECONOMICINDICATOR(Id)
) ENGINE=InnoDB;

CREATE TABLE CITIZEN (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  FName VARCHAR(80) NOT NULL,
  MName VARCHAR(80) NULL,
  LName VARCHAR(80) NOT NULL,
  DOB DATE NULL,
  PRIMARY KEY (Id)
) ENGINE=InnoDB;

CREATE TABLE POLICYVOTE (
  PolicyTitle VARCHAR(200) NOT NULL,
  CitizenId INT UNSIGNED NOT NULL,
  Status VARCHAR(40) NULL,
  Feedback TEXT NULL,
  PRIMARY KEY (PolicyTitle, CitizenId),
  CONSTRAINT fk_policyvote_policy FOREIGN KEY (PolicyTitle) REFERENCES POLICY(Title),
  CONSTRAINT fk_policyvote_citizen FOREIGN KEY (CitizenId) REFERENCES CITIZEN(Id)
) ENGINE=InnoDB;

CREATE TABLE BUSINESS (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  Name VARCHAR(200) NOT NULL,
  CEOName VARCHAR(160) NULL,
  Size VARCHAR(40) NULL,
  LegalName VARCHAR(200) NULL,
  OwnershipType VARCHAR(80) NULL,
  SectorName VARCHAR(120) NULL,
  EconomicIndicatorId INT UNSIGNED NULL,
  RegistrationId INT UNSIGNED NULL,
  RevenueId INT UNSIGNED NULL, -- present in ERD; kept nullable to avoid circular FK usage
  PRIMARY KEY (Id),
  CONSTRAINT fk_business_sector FOREIGN KEY (SectorName) REFERENCES SECTOR(Name),
  CONSTRAINT fk_business_indicator FOREIGN KEY (EconomicIndicatorId) REFERENCES ECONOMICINDICATOR(Id),
  CONSTRAINT fk_business_registration FOREIGN KEY (RegistrationId) REFERENCES REGISTRATION(Id)
) ENGINE=InnoDB;

CREATE TABLE ESTABLISHMENT (
  BusinessId INT UNSIGNED NOT NULL,
  EstablishmentId INT UNSIGNED NOT NULL,
  ManagerName VARCHAR(160) NULL,
  Address VARCHAR(255) NULL,
  OpenedDate DATE NULL,
  Status VARCHAR(40) NULL,
  CountryName VARCHAR(100) NULL,
  CityName VARCHAR(120) NULL,
  PRIMARY KEY (BusinessId, EstablishmentId),
  CONSTRAINT fk_establishment_business FOREIGN KEY (BusinessId) REFERENCES BUSINESS(Id),
  CONSTRAINT fk_establishment_city FOREIGN KEY (CountryName, CityName) REFERENCES CITY(CountryName, CityName)
) ENGINE=InnoDB;

CREATE TABLE OCCUPATION (
  Title VARCHAR(160) NOT NULL,
  Salary DECIMAL(18,2) NULL,
  YearsOfExperience INT NULL,
  PhysicalIntensityScore DECIMAL(5,2) NULL,
  CognitiveIntensityScore DECIMAL(5,2) NULL,
  PRIMARY KEY (Title)
) ENGINE=InnoDB;

CREATE TABLE EDUCATION (
  OccupationTitle VARCHAR(160) NOT NULL,
  Education VARCHAR(160) NOT NULL,
  PRIMARY KEY (OccupationTitle, Education),
  CONSTRAINT fk_education_occupation FOREIGN KEY (OccupationTitle) REFERENCES OCCUPATION(Title)
) ENGINE=InnoDB;

CREATE TABLE SKILL (
  OccupationTitle VARCHAR(160) NOT NULL,
  Skill VARCHAR(160) NOT NULL,
  PRIMARY KEY (OccupationTitle, Skill),
  CONSTRAINT fk_skill_occupation FOREIGN KEY (OccupationTitle) REFERENCES OCCUPATION(Title)
) ENGINE=InnoDB;

CREATE TABLE EMPLOYEE (
  SSN VARCHAR(20) NOT NULL,
  FName VARCHAR(80) NOT NULL,
  LName VARCHAR(80) NOT NULL,
  Gender ENUM('M','F','Other') NULL,
  Salary DECIMAL(18,2) NULL,
  StartingDate DATE NULL,
  Number VARCHAR(40) NULL,
  Mail VARCHAR(160) NULL,
  DOB DATE NULL,
  BusinessId INT UNSIGNED NULL,
  EstablishmentId INT UNSIGNED NULL,
  OccupationTitle VARCHAR(160) NULL,
  PRIMARY KEY (SSN),
  CONSTRAINT fk_employee_establishment FOREIGN KEY (BusinessId, EstablishmentId)
    REFERENCES ESTABLISHMENT(BusinessId, EstablishmentId),
  CONSTRAINT fk_employee_occupation FOREIGN KEY (OccupationTitle)
    REFERENCES OCCUPATION(Title)
) ENGINE=InnoDB;

CREATE TABLE JOBOFFERING (
  BusinessId INT UNSIGNED NOT NULL,
  EstablishmentId INT UNSIGNED NOT NULL,
  OccupationTitle VARCHAR(160) NOT NULL,
  PRIMARY KEY (BusinessId, EstablishmentId, OccupationTitle),
  CONSTRAINT fk_joboffer_establishment FOREIGN KEY (BusinessId, EstablishmentId)
    REFERENCES ESTABLISHMENT(BusinessId, EstablishmentId),
  CONSTRAINT fk_joboffer_occupation FOREIGN KEY (OccupationTitle)
    REFERENCES OCCUPATION(Title)
) ENGINE=InnoDB;

CREATE TABLE EMPLOYEETRACK (
  ESSN VARCHAR(20) NOT NULL,
  EconomicPeriodId INT UNSIGNED NOT NULL,
  Status VARCHAR(40) NULL,
  PRIMARY KEY (ESSN, EconomicPeriodId),
  CONSTRAINT fk_employeetrack_employee FOREIGN KEY (ESSN) REFERENCES EMPLOYEE(SSN),
  CONSTRAINT fk_employeetrack_period FOREIGN KEY (EconomicPeriodId) REFERENCES ECONOMICPERIOD(Id)
) ENGINE=InnoDB;

CREATE TABLE REVENUE (
  Id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  RevenueUSD DECIMAL(18,2) NULL,
  RevenueLocal DECIMAL(18,2) NULL,
  Currency VARCHAR(16) NULL,
  FXRate DECIMAL(18,6) NULL,
  BusinessId INT UNSIGNED NULL,
  EconomicPeriodId INT UNSIGNED NULL,
  CountryName VARCHAR(100) NULL,
  CityName VARCHAR(120) NULL,
  ESSN VARCHAR(20) NULL,
  PRIMARY KEY (Id),
  CONSTRAINT fk_revenue_business FOREIGN KEY (BusinessId) REFERENCES BUSINESS(Id),
  CONSTRAINT fk_revenue_period FOREIGN KEY (EconomicPeriodId) REFERENCES ECONOMICPERIOD(Id),
  CONSTRAINT fk_revenue_city FOREIGN KEY (CountryName, CityName) REFERENCES CITY(CountryName, CityName),
  CONSTRAINT fk_revenue_employee FOREIGN KEY (ESSN) REFERENCES EMPLOYEE(SSN)
) ENGINE=InnoDB;

-- Impacts and tracking
CREATE TABLE SECTORTRACK (
  SectorName VARCHAR(120) NOT NULL,
  EconomicPeriodId INT UNSIGNED NOT NULL,
  Status VARCHAR(40) NULL,
  PRIMARY KEY (SectorName, EconomicPeriodId),
  KEY (EconomicPeriodId),
  CONSTRAINT fk_sectortrack_sector FOREIGN KEY (SectorName) REFERENCES SECTOR(Name),
  CONSTRAINT fk_sectortrack_period FOREIGN KEY (EconomicPeriodId) REFERENCES ECONOMICPERIOD(Id)
) ENGINE=InnoDB;

CREATE TABLE BUSINESSIMPACT (
  BusinessId INT UNSIGNED NOT NULL,
  PolicyImpactId INT UNSIGNED NOT NULL,
  PRIMARY KEY (BusinessId, PolicyImpactId),
  CONSTRAINT fk_businessimpact_business FOREIGN KEY (BusinessId) REFERENCES BUSINESS(Id),
  CONSTRAINT fk_businessimpact_policyimpact FOREIGN KEY (PolicyImpactId) REFERENCES POLICYIMPACT(Id)
) ENGINE=InnoDB;

CREATE TABLE REVENUEIMPACT (
  RevenueId INT UNSIGNED NOT NULL,
  PolicyImpactId INT UNSIGNED NOT NULL,
  PRIMARY KEY (RevenueId, PolicyImpactId),
  CONSTRAINT fk_revenueimpact_revenue FOREIGN KEY (RevenueId) REFERENCES REVENUE(Id),
  CONSTRAINT fk_revenueimpact_policyimpact FOREIGN KEY (PolicyImpactId) REFERENCES POLICYIMPACT(Id)
) ENGINE=InnoDB;

CREATE TABLE SECTORIMPACT (
  SectorName VARCHAR(120) NOT NULL,
  PolicyImpactId INT UNSIGNED NOT NULL,
  PRIMARY KEY (SectorName, PolicyImpactId),
  KEY (PolicyImpactId),
  CONSTRAINT fk_sectorimpact_sector FOREIGN KEY (SectorName) REFERENCES SECTOR(Name),
  CONSTRAINT fk_sectorimpact_policyimpact FOREIGN KEY (PolicyImpactId) REFERENCES POLICYIMPACT(Id)
) ENGINE=InnoDB;

CREATE TABLE ESTABLISHMENTIMPACT (
  BusinessId INT UNSIGNED NOT NULL,
  EstablishmentId INT UNSIGNED NOT NULL,
  PolicyImpactId INT UNSIGNED NOT NULL,
  PRIMARY KEY (BusinessId, EstablishmentId, PolicyImpactId),
  KEY (PolicyImpactId),
  CONSTRAINT fk_estimpact_establishment FOREIGN KEY (BusinessId, EstablishmentId)
    REFERENCES ESTABLISHMENT(BusinessId, EstablishmentId),
  CONSTRAINT fk_estimpact_policyimpact FOREIGN KEY (PolicyImpactId)
    REFERENCES POLICYIMPACT(Id)
) ENGINE=InnoDB;

CREATE TABLE CITYOFFICIALS (
  FName VARCHAR(80) NOT NULL,
  LName VARCHAR(80) NOT NULL,
  CountryName VARCHAR(100) NOT NULL,
  CityName VARCHAR(120) NOT NULL,
  Position VARCHAR(120) NOT NULL,
  PRIMARY KEY (FName, LName, CountryName, CityName),
  CONSTRAINT fk_cityofficials_city FOREIGN KEY (CountryName, CityName)
    REFERENCES CITY(CountryName, CityName)
) ENGINE=InnoDB;

-- Link Business.RevenueId to Revenue(Id) now that REVENUE exists (optional, nullable)
ALTER TABLE BUSINESS
  ADD CONSTRAINT fk_business_revenue FOREIGN KEY (RevenueId) REFERENCES REVENUE(Id);

-- Add the City -> Registration relationship (column existed earlier)
ALTER TABLE CITY
  ADD KEY (RegistrationId),
  ADD CONSTRAINT fk_city_registration FOREIGN KEY (RegistrationId) REFERENCES REGISTRATION(Id);

-- =======================
-- Targeted indexes
-- =======================
-- Speed up dashboards that filter indicators by period and geographic scope.
CREATE INDEX idx_econindicator_period_city
  ON ECONOMICINDICATOR (EconomicPeriodId, CountryName, CityName);

-- Provide a covering index for sector-based business searches (sector reports, licensing audits).
CREATE INDEX idx_business_sector_registration
  ON BUSINESS (SectorName, RegistrationId);

-- Workforce analytics frequently group employees by business and role.
CREATE INDEX idx_employee_business_role
  ON EMPLOYEE (BusinessId, OccupationTitle);

-- Revenue trend widgets filter by period first, then business.
CREATE INDEX idx_revenue_period_business
  ON REVENUE (EconomicPeriodId, BusinessId);

-- =======================
-- Reporting / analytic views
-- =======================
-- Snapshot of economic indicators per city and period for BI tools.
CREATE OR REPLACE VIEW vw_city_economic_overview AS
SELECT
  ci.CountryName,
  ci.CityName,
  ci.Population,
  ci.Area,
  ep.Id AS EconomicPeriodId,
  ep.PeriodStart,
  ep.PeriodEnd,
  ei.GDP,
  ei.AvgWage,
  ei.UnemploymentRate,
  ei.GDPperCapita
FROM CITY ci
JOIN ECONOMICINDICATOR ei
  ON ei.CountryName = ci.CountryName AND ei.CityName = ci.CityName
JOIN ECONOMICPERIOD ep
  ON ep.Id = ei.EconomicPeriodId;

-- Aggregated business revenue per economic period for financial reporting.
CREATE OR REPLACE VIEW vw_business_period_revenue AS
SELECT
  b.Id AS BusinessId,
  b.Name AS BusinessName,
  b.SectorName,
  ep.Id AS EconomicPeriodId,
  ep.PeriodStart,
  ep.PeriodEnd,
  SUM(r.RevenueUSD) AS TotalRevenueUSD,
  SUM(r.RevenueLocal) AS TotalRevenueLocal
FROM BUSINESS b
JOIN REVENUE r
  ON r.BusinessId = b.Id
JOIN ECONOMICPERIOD ep
  ON ep.Id = r.EconomicPeriodId
GROUP BY b.Id, b.Name, b.SectorName, ep.Id, ep.PeriodStart, ep.PeriodEnd;

-- High-level policy support stats consumed by civic engagement dashboards.
CREATE OR REPLACE VIEW vw_policy_support AS
SELECT
  p.Title AS PolicyTitle,
  p.Status AS PolicyStatus,
  COUNT(pv.CitizenId) AS TotalVotes,
  SUM(CASE WHEN pv.Status = 'Approved' THEN 1 ELSE 0 END) AS Approvals,
  SUM(CASE WHEN pv.Status = 'Opposed' THEN 1 ELSE 0 END) AS Oppositions
FROM POLICY p
LEFT JOIN POLICYVOTE pv
  ON pv.PolicyTitle = p.Title
GROUP BY p.Title, p.Status;

SET FOREIGN_KEY_CHECKS = 1;
