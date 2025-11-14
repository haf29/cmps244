-- Extended sample data set (~10 rows per table)
-- NOTE: Run on a fresh econ_mgmt schema to avoid primary-key conflicts.
USE econ_mgmt;

START TRANSACTION;

-- Countries
INSERT INTO COUNTRY (Name, Population, Area, Government) VALUES
  ('United States', 331000000, 9833520.00, 'Federal Presidential Republic'),
  ('Canada', 38000000, 9984670.00, 'Federal Parliamentary Democracy'),
  ('Mexico', 126000000, 1964375.00, 'Federal Presidential Republic'),
  ('Germany', 83000000, 357022.00, 'Federal Parliamentary Republic'),
  ('France', 67000000, 551695.00, 'Semi-Presidential Republic'),
  ('Japan', 125000000, 377975.00, 'Constitutional Monarchy'),
  ('Australia', 25700000, 7692024.00, 'Federal Parliamentary Democracy'),
  ('Brazil', 212000000, 8515767.00, 'Federal Presidential Republic'),
  ('India', 1380000000, 3287263.00, 'Federal Parliamentary Republic'),
  ('South Korea', 51700000, 100210.00, 'Presidential Republic');

-- Economic periods (2020-2029)
INSERT INTO ECONOMICPERIOD (PeriodStart, PeriodEnd, HolidayCount) VALUES
  ('2020-01-01','2020-12-31',10),
  ('2021-01-01','2021-12-31',11),
  ('2022-01-01','2022-12-31',10),
  ('2023-01-01','2023-12-31',11),
  ('2024-01-01','2024-12-31',11),
  ('2025-01-01','2025-12-31',10),
  ('2026-01-01','2026-12-31',11),
  ('2027-01-01','2027-12-31',10),
  ('2028-01-01','2028-12-31',11),
  ('2029-01-01','2029-12-31',10);

-- Occupations
INSERT INTO OCCUPATION (Title, Salary, YearsOfExperience, PhysicalIntensityScore, CognitiveIntensityScore) VALUES
  ('Software Engineer', 95000.00, 3, 2.50, 8.75),
  ('Data Analyst', 72000.00, 2, 2.00, 7.20),
  ('Marketing Manager', 88000.00, 5, 3.20, 7.40),
  ('Civil Engineer', 92000.00, 6, 4.10, 7.80),
  ('Healthcare Administrator', 90000.00, 7, 2.30, 7.90),
  ('Teacher', 55000.00, 8, 3.00, 6.50),
  ('Financial Analyst', 85000.00, 4, 2.40, 8.20),
  ('Manufacturing Supervisor', 76000.00, 9, 4.60, 6.90),
  ('Logistics Coordinator', 68000.00, 5, 3.80, 6.80),
  ('Renewable Energy Specialist', 99000.00, 4, 3.50, 8.60);

-- Policies
INSERT INTO POLICY (Title, Summary, ProposedDate, Status) VALUES
  ('Infrastructure Investment Act 2024', 'Boost transportation and broadband networks', '2024-03-15', 'Approved'),
  ('Tax Reform 2024', 'Adjust corporate tax brackets', '2024-05-01', 'Proposed'),
  ('Green Energy Initiative', 'Subsidize renewable projects', '2024-07-01', 'Proposed'),
  ('Digital Literacy Program', 'Fund nationwide digital skills training', '2023-09-01', 'Active'),
  ('Healthcare Modernization Bill', 'Upgrade hospital infrastructure', '2022-04-12', 'Approved'),
  ('Manufacturing Resilience Plan', 'Incentivize domestic production', '2023-01-20', 'Active'),
  ('Smart City Blueprint', 'Deploy sensors and open data platforms', '2025-02-10', 'Draft'),
  ('Agricultural Innovation Grant', 'Support precision farming pilots', '2022-10-05', 'Approved'),
  ('Education Equity Act', 'Close funding gaps between districts', '2021-08-18', 'Active'),
  ('Urban Mobility Challenge', 'Expand public transit options', '2023-05-22', 'Proposed');

-- Citizens
INSERT INTO CITIZEN (FName, MName, LName, DOB) VALUES
  ('John','Michael','Smith','1985-06-20'),
  ('Alice','K.','Brown','1990-02-12'),
  ('Carlos',NULL,'Lopez','1978-11-05'),
  ('Sofia','Isabella','Martinez','1992-01-30'),
  ('Lukas',NULL,'Schneider','1987-04-14'),
  ('Claire','Anne','Dubois','1989-09-01'),
  ('Hiro','Ken','Sato','1983-03-11'),
  ('Amelia','Rose','Clark','1995-07-19'),
  ('Ravi','Kumar','Patel','1988-12-02'),
  ('Min','Jae','Kim','1991-10-08');

-- Registrations (one per period for convenience)
INSERT INTO REGISTRATION (RegistrationType, Status, RegistrationDate, EconomicPeriodId) VALUES
  ('Business License','Active','2020-02-10',1),
  ('Trade Permit','Active','2021-02-12',2),
  ('Business License','Lapsed','2022-03-05',3),
  ('Industrial Permit','Active','2023-01-15',4),
  ('Business License','Active','2024-01-20',5),
  ('Technology License','Active','2025-02-08',6),
  ('Manufacturing License','Active','2026-02-14',7),
  ('Energy License','Active','2027-03-01',8),
  ('Service Permit','Active','2028-04-11',9),
  ('Export License','Active','2029-05-24',10);

-- Cities (map directly to registrations above)
INSERT INTO CITY (CountryName, CityName, Area, Population, RegistrationId) VALUES
  ('United States','New York',783.80,8336817,1),
  ('Canada','Toronto',630.20,2930000,2),
  ('Mexico','Mexico City',1485.00,9200000,3),
  ('Germany','Berlin',891.80,3669491,4),
  ('France','Paris',105.40,2148000,5),
  ('Japan','Tokyo',2194.00,13960000,6),
  ('Australia','Sydney',12367.70,5312000,7),
  ('Brazil','Sao Paulo',1521.00,12252023,8),
  ('India','Mumbai',603.40,12478447,9),
  ('South Korea','Seoul',605.20,9776000,10);

-- Education per occupation
INSERT INTO EDUCATION (OccupationTitle, Education) VALUES
  ('Software Engineer','BSc Computer Science'),
  ('Data Analyst','BSc Statistics'),
  ('Marketing Manager','MBA Marketing'),
  ('Civil Engineer','BEng Civil Engineering'),
  ('Healthcare Administrator','Master of Health Admin'),
  ('Teacher','BA Education'),
  ('Financial Analyst','BBA Finance'),
  ('Manufacturing Supervisor','BS Industrial Engineering'),
  ('Logistics Coordinator','BBA Supply Chain'),
  ('Renewable Energy Specialist','MS Renewable Energy');

-- Skills per occupation
INSERT INTO SKILL (OccupationTitle, Skill) VALUES
  ('Software Engineer','Python'),
  ('Data Analyst','SQL & BI Tools'),
  ('Marketing Manager','Campaign Strategy'),
  ('Civil Engineer','Structural Design'),
  ('Healthcare Administrator','Hospital Operations'),
  ('Teacher','Curriculum Planning'),
  ('Financial Analyst','Valuation Modeling'),
  ('Manufacturing Supervisor','Lean Management'),
  ('Logistics Coordinator','Route Optimization'),
  ('Renewable Energy Specialist','Grid Integration');

-- Policy votes (citizens mapped 1:1 to policies)
INSERT INTO POLICYVOTE (PolicyTitle, CitizenId, Status, Feedback) VALUES
  ('Infrastructure Investment Act 2024',1,'Approved','Essential for competitiveness'),
  ('Tax Reform 2024',2,'Opposed','Needs stronger SME relief'),
  ('Green Energy Initiative',3,'Approved','Creates clean jobs'),
  ('Digital Literacy Program',4,'Approved','Upskilling is critical'),
  ('Healthcare Modernization Bill',5,'Approved','Hospitals need modernization'),
  ('Manufacturing Resilience Plan',6,'Approved','Protect domestic production'),
  ('Smart City Blueprint',7,'Approved','Tokyo can be a model city'),
  ('Agricultural Innovation Grant',8,'Approved','Supports rural entrepreneurs'),
  ('Education Equity Act',9,'Approved','Addresses funding gaps'),
  ('Urban Mobility Challenge',10,'Approved','Transit must be expanded');

-- Economic indicators (align with cities/periods)
INSERT INTO ECONOMICINDICATOR (GDP, AvgWage, UnemploymentRate, GDPperCapita, EconomicPeriodId, CountryName, CityName) VALUES
  (1750000000000.00,65000.00,3.80,52800.00,1,'United States','New York'),
  (320000000000.00,52000.00,5.30,45000.00,2,'Canada','Toronto'),
  (120000000000.00,15000.00,4.20,9500.00,3,'Mexico','Mexico City'),
  (190000000000.00,48000.00,4.50,47000.00,4,'Germany','Berlin'),
  (210000000000.00,51000.00,5.10,49000.00,5,'France','Paris'),
  (520000000000.00,62000.00,2.40,60000.00,6,'Japan','Tokyo'),
  (180000000000.00,58000.00,4.90,57000.00,7,'Australia','Sydney'),
  (230000000000.00,22000.00,6.20,18000.00,8,'Brazil','Sao Paulo'),
  (260000000000.00,19000.00,5.80,15000.00,9,'India','Mumbai'),
  (310000000000.00,42000.00,3.50,41000.00,10,'South Korea','Seoul');

-- Sectors
INSERT INTO SECTOR (Name, LaborIntensity, CapitalIntensity, IndustryCode, CodeSystem, EconomicIndicatorId) VALUES
  ('Technology',0.65,0.82,'51','NAICS',1),
  ('Finance',0.40,0.30,'52','NAICS',2),
  ('Manufacturing',0.72,0.64,'31-33','NAICS',3),
  ('Automotive',0.60,0.70,'336','NAICS',4),
  ('Aerospace',0.55,0.85,'3364','NAICS',5),
  ('Healthcare',0.68,0.50,'62','NAICS',6),
  ('Energy',0.58,0.88,'221','NAICS',7),
  ('Agriculture',0.80,0.35,'11','NAICS',8),
  ('Services',0.50,0.40,'54','NAICS',9),
  ('Electronics',0.62,0.78,'334','NAICS',10);

-- Policy impacts (map to economic indicators)
INSERT INTO POLICYIMPACT (Metric, Description, ImplementationDate, Status, TargetValue, PolicyTitle, EconomicIndicatorId) VALUES
  ('GDP Growth Rate','Expected GDP growth from infrastructure', '2024-06-01','In Progress',2.50,'Infrastructure Investment Act 2024',1),
  ('Tax Revenue','Forecast revenue change','2025-09-01','Planned',1.20,'Tax Reform 2024',2),
  ('Renewable Capacity','Megawatts of renewable build','2025-10-01','Planned',500.00,'Green Energy Initiative',3),
  ('Digital Literacy','Residents trained','2023-12-01','Active',100000.00,'Digital Literacy Program',4),
  ('Hospital Bed Count','New beds added','2024-01-01','Approved',2500.00,'Healthcare Modernization Bill',5),
  ('Domestic Output Index','Increase in domestic sourcing','2023-09-01','Active',8.00,'Manufacturing Resilience Plan',6),
  ('Sensor Coverage','Smart devices deployed','2026-06-15','Draft',10000.00,'Smart City Blueprint',7),
  ('Crop Yield','Yield per hectare','2024-11-01','Approved',5.50,'Agricultural Innovation Grant',8),
  ('Student Funding','USD per pupil','2022-09-01','Active',1200.00,'Education Equity Act',9),
  ('Transit Capacity','Additional riders supported','2025-04-01','Proposed',75000.00,'Urban Mobility Challenge',10);

-- Businesses (RevenueId filled later)
INSERT INTO BUSINESS (Name, CEOName, Size, LegalName, OwnershipType, SectorName, EconomicIndicatorId, RegistrationId, RevenueId) VALUES
  ('TechCorp Solutions','Sarah Johnson','Medium','TechCorp Solutions LLC','Private','Technology',1,1,NULL),
  ('Maple Financial Group','Olivia Turner','Large','Maple Financial Group Inc.','Public','Finance',2,2,NULL),
  ('Azteca Manufacturing','Javier Ortega','Large','Azteca Manufacturing SA','Private','Manufacturing',3,3,NULL),
  ('Berlin AutoWorks','Klara Vogel','Large','Berlin AutoWorks GmbH','Private','Automotive',4,4,NULL),
  ('Paris AeroTech','Luc Moreau','Medium','Paris AeroTech SAS','Public','Aerospace',5,5,NULL),
  ('Tokyo Health Services','Naomi Fujita','Large','Tokyo Health Services KK','Public','Healthcare',6,6,NULL),
  ('Sydney Energy Grid','Noah Campbell','Medium','Sydney Energy Grid Pty Ltd','Private','Energy',7,7,NULL),
  ('Sao Paulo AgroTech','Fernanda Costa','Medium','Sao Paulo AgroTech LTDA','Private','Agriculture',8,8,NULL),
  ('Mumbai Service Collective','Priya Shah','Small','Mumbai Service Collective LLP','Private','Services',9,9,NULL),
  ('Seoul Electronics Hub','Minho Park','Large','Seoul Electronics Hub Co.','Public','Electronics',10,10,NULL);

-- Establishments (one per business)
INSERT INTO ESTABLISHMENT (BusinessId, EstablishmentId, ManagerName, Address, OpenedDate, Status, CountryName, CityName) VALUES
  (1,1,'Michael Chen','123 Broadway Ave','2020-01-15','Active','United States','New York'),
  (2,1,'Daniel Fraser','100 King St W','2018-06-01','Active','Canada','Toronto'),
  (3,1,'Jorge Ramirez','Av. Insurgentes Sur 200','2015-09-20','Active','Mexico','Mexico City'),
  (4,1,'Anna Becker','Unter den Linden 10','2017-04-05','Active','Germany','Berlin'),
  (5,1,'Camille Bernard','18 Rue de Rivoli','2019-07-11','Active','France','Paris'),
  (6,1,'Haruto Tanaka','1-1 Marunouchi','2016-03-12','Active','Japan','Tokyo'),
  (7,1,'Emily Nguyen','200 George St','2021-05-18','Active','Australia','Sydney'),
  (8,1,'Ricardo Lima','Rua Augusta 1550','2014-11-09','Active','Brazil','Sao Paulo'),
  (9,1,'Anika Rao','Bandra Kurla Complex','2022-02-10','Active','India','Mumbai'),
  (10,1,'Yuna Choi','Gangnam-daero 432','2015-08-25','Active','South Korea','Seoul');

-- Job offerings
INSERT INTO JOBOFFERING (BusinessId, EstablishmentId, OccupationTitle) VALUES
  (1,1,'Software Engineer'),
  (2,1,'Financial Analyst'),
  (3,1,'Manufacturing Supervisor'),
  (4,1,'Civil Engineer'),
  (5,1,'Marketing Manager'),
  (6,1,'Healthcare Administrator'),
  (7,1,'Renewable Energy Specialist'),
  (8,1,'Logistics Coordinator'),
  (9,1,'Teacher'),
  (10,1,'Data Analyst');
-- Employees
INSERT INTO EMPLOYEE (SSN, FName, LName, Gender, Salary, StartingDate, Number, Mail, DOB, BusinessId, EstablishmentId, OccupationTitle) VALUES
  ('123-45-6789','Emily','Rodriguez','F',98000.00,'2023-03-01','555-0123','emily.rodriguez@techcorp.com','1992-08-15',1,1,'Software Engineer'),
  ('222-33-4444','Liam','Morgan','M',86000.00,'2022-04-15','416-555-0199','liam.morgan@maplefinancial.com','1990-05-22',2,1,'Financial Analyst'),
  ('333-44-5555','Isabella','Reyes','F',78000.00,'2021-05-10','55-555-0001','isabella.reyes@azteca.com','1988-09-10',3,1,'Manufacturing Supervisor'),
  ('444-55-6666','Felix','Hartmann','M',90000.00,'2020-11-01','49-30-555-0101','felix.hartmann@berlinauto.de','1985-02-14',4,1,'Civil Engineer'),
  ('555-66-7777','Camille','Girard','F',94000.00,'2019-07-07','33-1-555-0202','camille.girard@parisaero.fr','1989-01-05',5,1,'Marketing Manager'),
  ('666-77-8888','Daichi','Ito','M',97000.00,'2018-06-14','81-3-555-0303','daichi.ito@tokyohealth.jp','1987-04-04',6,1,'Healthcare Administrator'),
  ('777-88-9999','Harper','Wilson','F',93000.00,'2021-02-18','61-2-555-0404','harper.wilson@sydneyenergy.au','1991-06-21',7,1,'Renewable Energy Specialist'),
  ('888-99-0000','Mateus','Oliveira','M',72000.00,'2020-09-29','55-11-555-0505','mateus.oliveira@agrotech.br','1993-03-12',8,1,'Logistics Coordinator'),
  ('999-00-1111','Kavya','Sharma','F',61000.00,'2022-01-17','91-22-555-0606','kavya.sharma@mumbaiservice.in','1994-10-30',9,1,'Teacher'),
  ('111-22-3333','Seojin','Lee','Other',88000.00,'2019-12-05','82-2-555-0707','seojin.lee@seoulhub.kr','1990-11-25',10,1,'Data Analyst');

-- Employee tracking (map each employee to a unique period)
INSERT INTO EMPLOYEETRACK (ESSN, EconomicPeriodId, Status) VALUES
  ('123-45-6789',1,'Active'),
  ('222-33-4444',2,'Active'),
  ('333-44-5555',3,'Active'),
  ('444-55-6666',4,'Active'),
  ('555-66-7777',5,'Active'),
  ('666-77-8888',6,'Active'),
  ('777-88-9999',7,'Active'),
  ('888-99-0000',8,'Active'),
  ('999-00-1111',9,'Active'),
  ('111-22-3333',10,'Active');

-- Revenues (one per business / economic period pairing)
INSERT INTO REVENUE (RevenueUSD, RevenueLocal, Currency, FXRate, BusinessId, EconomicPeriodId, CountryName, CityName, ESSN) VALUES
  (2500000.00,2500000.00,'USD',1.000000,1,1,'United States','New York','123-45-6789'),
  (2550000.00,3400000.00,'CAD',0.750000,2,2,'Canada','Toronto','222-33-4444'),
  (1450000.00,24650000.00,'MXN',17.000000,3,3,'Mexico','Mexico City','333-44-5555'),
  (1800000.00,1650000.00,'EUR',0.920000,4,4,'Germany','Berlin','444-55-6666'),
  (1950000.00,1790000.00,'EUR',0.920000,5,5,'France','Paris','555-66-7777'),
  (3200000.00,342000000.00,'JPY',107.000000,6,6,'Japan','Tokyo','666-77-8888'),
  (2100000.00,3150000.00,'AUD',1.500000,7,7,'Australia','Sydney','777-88-9999'),
  (1750000.00,8750000.00,'BRL',5.000000,8,8,'Brazil','Sao Paulo','888-99-0000'),
  (1300000.00,107900000.00,'INR',83.000000,9,9,'India','Mumbai','999-00-1111'),
  (2600000.00,3380000000.00,'KRW',1300.000000,10,10,'South Korea','Seoul','111-22-3333');

-- Update businesses with their first revenue row
UPDATE BUSINESS b
JOIN (
  SELECT BusinessId, MIN(Id) AS RevenueRowId
  FROM REVENUE
  GROUP BY BusinessId
) r ON r.BusinessId = b.Id
SET b.RevenueId = r.RevenueRowId;

-- Sector tracking (assign each to a relevant period)
INSERT INTO SECTORTRACK (SectorName, EconomicPeriodId, Status) VALUES
  ('Technology',1,'Growing'),
  ('Finance',2,'Stable'),
  ('Manufacturing',3,'Recovering'),
  ('Automotive',4,'Expanding'),
  ('Aerospace',5,'Innovating'),
  ('Healthcare',6,'Growing'),
  ('Energy',7,'Transitioning'),
  ('Agriculture',8,'Modernizing'),
  ('Services',9,'Expanding'),
  ('Electronics',10,'Surging');

-- Business impacts (direct map Business -> PolicyImpact)
INSERT INTO BUSINESSIMPACT (BusinessId, PolicyImpactId) VALUES
  (1,1),(2,2),(3,3),(4,4),(5,5),(6,6),(7,7),(8,8),(9,9),(10,10);

-- Revenue impacts
INSERT INTO REVENUEIMPACT (RevenueId, PolicyImpactId) VALUES
  (1,1),(2,2),(3,3),(4,4),(5,5),(6,6),(7,7),(8,8),(9,9),(10,10);

-- Sector impacts
INSERT INTO SECTORIMPACT (SectorName, PolicyImpactId) VALUES
  ('Technology',1),('Finance',2),('Manufacturing',3),('Automotive',4),('Aerospace',5),('Healthcare',6),('Energy',7),('Agriculture',8),('Services',9),('Electronics',10);

-- Establishment impacts
INSERT INTO ESTABLISHMENTIMPACT (BusinessId, EstablishmentId, PolicyImpactId) VALUES
  (1,1,1),(2,1,2),(3,1,3),(4,1,4),(5,1,5),(6,1,6),(7,1,7),(8,1,8),(9,1,9),(10,1,10);

-- City officials
INSERT INTO CITYOFFICIALS (FName, LName, CountryName, CityName, Position) VALUES
  ('Eric','Adams','United States','New York','Mayor'),
  ('John','Tory','Canada','Toronto','Mayor'),
  ('Claudia','Sheinbaum','Mexico','Mexico City','Mayor'),
  ('Franziska','Giffey','Germany','Berlin','Governing Mayor'),
  ('Anne','Hidalgo','France','Paris','Mayor'),
  ('Yuriko','Koike','Japan','Tokyo','Governor'),
  ('Clover','Moore','Australia','Sydney','Lord Mayor'),
  ('Ricardo','Nunes','Brazil','Sao Paulo','Mayor'),
  ('Eknath','Shinde','India','Mumbai','Chief Minister'),
  ('Oh','Se-hoon','South Korea','Seoul','Mayor');

-- ====================================================================== *
-- Phase 2 expansion: ensure every table has broader coverage
-- ====================================================================== */

-- Countries (additional set)
INSERT INTO COUNTRY (Name, Population, Area, Government) VALUES
  ('United Kingdom',67800000,243610.00,'Constitutional Monarchy'),
  ('Spain',47350000,505990.00,'Parliamentary Constitutional Monarchy'),
  ('Italy',59550000,301340.00,'Parliamentary Republic'),
  ('China',1402000000,9596961.00,'Single-Party Socialist Republic'),
  ('South Africa',59310000,1221037.00,'Parliamentary Republic');

-- Economic periods (2030-2034)
INSERT INTO ECONOMICPERIOD (PeriodStart, PeriodEnd, HolidayCount) VALUES
  ('2030-01-01','2030-12-31',12),
  ('2031-01-01','2031-12-31',11),
  ('2032-01-01','2032-12-31',12),
  ('2033-01-01','2033-12-31',11),
  ('2034-01-01','2034-12-31',12);

-- Occupations (added to widen workforce options)
INSERT INTO OCCUPATION (Title, Salary, YearsOfExperience, PhysicalIntensityScore, CognitiveIntensityScore) VALUES
  ('Urban Planner',90000.00,7,2.80,8.10),
  ('Supply Chain Analyst',78000.00,4,3.40,7.30),
  ('Cybersecurity Specialist',110000.00,6,2.10,9.10),
  ('Renewable Project Manager',98000.00,5,3.00,8.40),
  ('Hospitality Director',87000.00,8,3.60,7.90);

-- Policies (global initiatives)
INSERT INTO POLICY (Title, Summary, ProposedDate, Status) VALUES
  ('Port Modernization Plan','Digitize customs and expand berths','2030-03-01','Draft'),
  ('Carbon Dividend Act','Return carbon revenues to citizens','2031-04-18','Proposed'),
  ('Circular Economy Accord','Mandate recycling targets','2032-02-14','Draft'),
  ('AI Workforce Upskilling','Scholarships for AI retraining','2033-05-10','Planned'),
  ('Tourism Resilience Package','Support destinations during shocks','2034-01-25','Proposed');

-- Citizens (new registrants)
INSERT INTO CITIZEN (FName, MName, LName, DOB) VALUES
  ('Amir','N.','Farouk','1981-03-14'),
  ('Lucia','Maria','Garcia','1993-07-22'),
  ('Giovanni','L.','Rossi','1986-11-30'),
  ('Mei','Ling','Zhao','1990-09-12'),
  ('Naledi','P.','Khumalo','1984-05-05');

-- Registrations for new metro areas
INSERT INTO REGISTRATION (RegistrationType, Status, RegistrationDate, EconomicPeriodId) VALUES
  ('Logistics License','Active','2030-02-14',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2030-01-01' LIMIT 1)),
  ('Hospitality License','Active','2031-02-10',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2031-01-01' LIMIT 1)),
  ('Biotech Charter','Active','2032-03-08',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2032-01-01' LIMIT 1)),
  ('Telecom Spectrum Grant','Active','2033-03-20',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2033-01-01' LIMIT 1)),
  ('Consulting Accreditation','Active','2034-03-28',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1));

-- Cities tied to the new registrations
INSERT INTO CITY (CountryName, CityName, Area, Population, RegistrationId) VALUES
  ('United Kingdom','London',1572.00,9304000,(SELECT Id FROM REGISTRATION WHERE RegistrationType='Logistics License' LIMIT 1)),
  ('Spain','Barcelona',101.90,5585000,(SELECT Id FROM REGISTRATION WHERE RegistrationType='Hospitality License' LIMIT 1)),
  ('Italy','Milan',181.80,3265000,(SELECT Id FROM REGISTRATION WHERE RegistrationType='Biotech Charter' LIMIT 1)),
  ('China','Shanghai',6340.50,26320000,(SELECT Id FROM REGISTRATION WHERE RegistrationType='Telecom Spectrum Grant' LIMIT 1)),
  ('South Africa','Cape Town',2455.00,4618000,(SELECT Id FROM REGISTRATION WHERE RegistrationType='Consulting Accreditation' LIMIT 1));

-- Education entries for new occupations
INSERT INTO EDUCATION (OccupationTitle, Education) VALUES
  ('Urban Planner','Master of Urban Planning'),
  ('Supply Chain Analyst','BBA Supply Chain'),
  ('Cybersecurity Specialist','MS Cybersecurity'),
  ('Renewable Project Manager','MBA Sustainability'),
  ('Hospitality Director','BS Hospitality Management');

-- Skills associated with the new occupations
INSERT INTO SKILL (OccupationTitle, Skill) VALUES
  ('Urban Planner','Zoning Analysis'),
  ('Supply Chain Analyst','Demand Forecasting'),
  ('Cybersecurity Specialist','Threat Modeling'),
  ('Renewable Project Manager','Project Finance'),
  ('Hospitality Director','Guest Experience Design');

-- Additional policy votes
INSERT INTO POLICYVOTE (PolicyTitle, CitizenId, Status, Feedback) VALUES
  ('Port Modernization Plan',(SELECT Id FROM CITIZEN WHERE FName='Amir' AND LName='Farouk' LIMIT 1),'Approved','Ports must be future proof'),
  ('Carbon Dividend Act',(SELECT Id FROM CITIZEN WHERE FName='Lucia' AND LName='Garcia' LIMIT 1),'Approved','Makes climate policy fair'),
  ('Circular Economy Accord',(SELECT Id FROM CITIZEN WHERE FName='Giovanni' AND LName='Rossi' LIMIT 1),'Approved','Supports recycling cluster'),
  ('AI Workforce Upskilling',(SELECT Id FROM CITIZEN WHERE FName='Mei' AND LName='Zhao' LIMIT 1),'Approved','Needed for automation'),
  ('Tourism Resilience Package',(SELECT Id FROM CITIZEN WHERE FName='Naledi' AND LName='Khumalo' LIMIT 1),'Approved','Protects local jobs');

-- Economic indicators for the new metro areas
INSERT INTO ECONOMICINDICATOR (GDP, AvgWage, UnemploymentRate, GDPperCapita, EconomicPeriodId, CountryName, CityName) VALUES
  (610000000000.00,68000.00,3.40,55000.00,(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2030-01-01' LIMIT 1),'United Kingdom','London'),
  (220000000000.00,42000.00,7.10,39000.00,(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2031-01-01' LIMIT 1),'Spain','Barcelona'),
  (250000000000.00,53000.00,5.00,51000.00,(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2032-01-01' LIMIT 1),'Italy','Milan'),
  (800000000000.00,36000.00,4.20,30000.00,(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2033-01-01' LIMIT 1),'China','Shanghai'),
  (190000000000.00,28000.00,7.80,25000.00,(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1),'South Africa','Cape Town');

-- New sectors aligned to the indicators
INSERT INTO SECTOR (Name, LaborIntensity, CapitalIntensity, IndustryCode, CodeSystem, EconomicIndicatorId) VALUES
  ('Logistics',0.57,0.48,'48','NAICS',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='United Kingdom' AND CityName='London' LIMIT 1)),
  ('Hospitality',0.66,0.44,'72','NAICS',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='Spain' AND CityName='Barcelona' LIMIT 1)),
  ('Biotech',0.54,0.72,'3254','NAICS',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='Italy' AND CityName='Milan' LIMIT 1)),
  ('Telecommunications',0.41,0.83,'517','NAICS',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='China' AND CityName='Shanghai' LIMIT 1)),
  ('Consulting',0.35,0.20,'54','NAICS',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='South Africa' AND CityName='Cape Town' LIMIT 1));

-- Policy impacts tied to new policies
INSERT INTO POLICYIMPACT (Metric, Description, ImplementationDate, Status, TargetValue, PolicyTitle, EconomicIndicatorId) VALUES
  ('Port Throughput','Million TEUs handled post-upgrade','2030-07-01','Planned',3.40,'Port Modernization Plan',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='United Kingdom' AND CityName='London' LIMIT 1)),
  ('Carbon Refunds','USD billions returned to households','2031-10-01','Proposed',4.20,'Carbon Dividend Act',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='Spain' AND CityName='Barcelona' LIMIT 1)),
  ('Recycled Output','% of industrial feedstock recycled','2032-09-01','Draft',45.00,'Circular Economy Accord',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='Italy' AND CityName='Milan' LIMIT 1)),
  ('Workers Upskilled','Professionals completing AI training','2033-11-01','Planned',75000.00,'AI Workforce Upskilling',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='China' AND CityName='Shanghai' LIMIT 1)),
  ('Visitor Recovery','Share of pre-crisis arrivals restored','2034-08-01','Draft',0.90,'Tourism Resilience Package',(SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='South Africa' AND CityName='Cape Town' LIMIT 1));

-- Businesses leveraging the new sectors
INSERT INTO BUSINESS (Name, CEOName, Size, LegalName, OwnershipType, SectorName, EconomicIndicatorId, RegistrationId, RevenueId) VALUES
  ('Thames Logistics Network','Amelia Wright','Medium','Thames Logistics Ltd','Private','Logistics',
    (SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='United Kingdom' AND CityName='London' LIMIT 1),
    (SELECT Id FROM REGISTRATION WHERE RegistrationType='Logistics License' LIMIT 1),
    NULL),
  ('Barcelona Hospitality Group','Rafael Moreno','Medium','Barcelona Hospitality Cooperative','Cooperative','Hospitality',
    (SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='Spain' AND CityName='Barcelona' LIMIT 1),
    (SELECT Id FROM REGISTRATION WHERE RegistrationType='Hospitality License' LIMIT 1),
    NULL),
  ('Milan Biotech Labs','Chiara Bianchi','Small','Milan Biotech Labs SRL','Private','Biotech',
    (SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='Italy' AND CityName='Milan' LIMIT 1),
    (SELECT Id FROM REGISTRATION WHERE RegistrationType='Biotech Charter' LIMIT 1),
    NULL),
  ('Yangtze Telecom Services','Wei Chen','Large','Yangtze Telecom Services Co.','State-Owned','Telecommunications',
    (SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='China' AND CityName='Shanghai' LIMIT 1),
    (SELECT Id FROM REGISTRATION WHERE RegistrationType='Telecom Spectrum Grant' LIMIT 1),
    NULL),
  ('Cape Strategic Consulting','Lerato Moyo','Medium','Cape Strategic Consulting Pty Ltd','Private','Consulting',
    (SELECT Id FROM ECONOMICINDICATOR WHERE CountryName='South Africa' AND CityName='Cape Town' LIMIT 1),
    (SELECT Id FROM REGISTRATION WHERE RegistrationType='Consulting Accreditation' LIMIT 1),
    NULL);

-- Establishments for the new businesses
INSERT INTO ESTABLISHMENT (BusinessId, EstablishmentId, ManagerName, Address, OpenedDate, Status, CountryName, CityName) VALUES
  ((SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1),1,'Laura Nash','Docklands Distribution Center','2019-04-15','Open','United Kingdom','London'),
  ((SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1),1,'Mateo Soler','Passeig de Gracia 88','2020-06-01','Open','Spain','Barcelona'),
  ((SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1),1,'Alessia Conte','Via Torino 15','2021-02-20','Open','Italy','Milan'),
  ((SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1),1,'Liang Qiu','Pudong Operations Tower','2018-11-05','Open','China','Shanghai'),
  ((SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1),1,'Sipho Daniels','12 Adderley St','2022-01-12','Open','South Africa','Cape Town');

-- Job offerings
INSERT INTO JOBOFFERING (BusinessId, EstablishmentId, OccupationTitle) VALUES
  ((SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1),1,'Urban Planner'),
  ((SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1),1,'Hospitality Director'),
  ((SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1),1,'Renewable Project Manager'),
  ((SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1),1,'Cybersecurity Specialist'),
  ((SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1),1,'Supply Chain Analyst');

-- Employees aligned to those offerings
INSERT INTO EMPLOYEE (SSN, FName, LName, Gender, Salary, StartingDate, Number, Mail, DOB, BusinessId, EstablishmentId, OccupationTitle) VALUES
  ('555-12-3456','Layla','Grant','F',82000.00,'2023-06-01','44-20-1234-5678','layla.grant@thameslogistics.uk','1989-05-17',(SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1),1,'Urban Planner'),
  ('666-13-5791','Carlos','Esteve','M',91000.00,'2023-04-10','34-93-777-1122','carlos.esteve@bhospitality.es','1987-10-09',(SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1),1,'Hospitality Director'),
  ('777-24-6802','Serena','Greco','F',102000.00,'2023-07-18','39-02-555-8899','serena.greco@milanbiotech.it','1990-01-26',(SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1),1,'Renewable Project Manager'),
  ('888-35-7913','Haoran','Liu','M',115000.00,'2023-03-15','86-21-9999-1010','haoran.liu@yangtzetel.cn','1985-08-02',(SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1),1,'Cybersecurity Specialist'),
  ('999-46-8024','Ayanda','Smith','F',87000.00,'2023-05-05','27-21-202-9988','ayanda.smith@capestrategic.co.za','1988-12-12',(SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1),1,'Supply Chain Analyst');

-- Employee tracking entries
INSERT INTO EMPLOYEETRACK (ESSN, EconomicPeriodId, Status) VALUES
  ('555-12-3456',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2030-01-01' LIMIT 1),'Active'),
  ('666-13-5791',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2031-01-01' LIMIT 1),'Active'),
  ('777-24-6802',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2032-01-01' LIMIT 1),'On Assignment'),
  ('888-35-7913',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2033-01-01' LIMIT 1),'Active'),
  ('999-46-8024',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1),'Probation');

-- Revenue streams for the new businesses
INSERT INTO REVENUE (RevenueUSD, RevenueLocal, Currency, FXRate, BusinessId, EconomicPeriodId, CountryName, CityName, ESSN) VALUES
  (1850000.00,1500000.00,'GBP',0.810000,(SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1),(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2030-01-01' LIMIT 1),'United Kingdom','London','555-12-3456'),
  (1450000.00,1320000.00,'EUR',0.910000,(SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1),(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2031-01-01' LIMIT 1),'Spain','Barcelona','666-13-5791'),
  (1650000.00,1520000.00,'EUR',0.920000,(SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1),(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2032-01-01' LIMIT 1),'Italy','Milan','777-24-6802'),
  (3500000.00,24500000.00,'CNY',7.000000,(SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1),(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2033-01-01' LIMIT 1),'China','Shanghai','888-35-7913'),
  (1320000.00,23200000.00,'ZAR',17.600000,(SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1),(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1),'South Africa','Cape Town','999-46-8024');

-- Refresh revenue pointers for newly added businesses
UPDATE BUSINESS b
JOIN (
  SELECT BusinessId, MIN(Id) AS RevenueRowId
  FROM REVENUE
  GROUP BY BusinessId
) r ON r.BusinessId = b.Id
SET b.RevenueId = r.RevenueRowId;

-- Sector tracking for the new industries
INSERT INTO SECTORTRACK (SectorName, EconomicPeriodId, Status) VALUES
  ('Logistics',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2030-01-01' LIMIT 1),'Scaling'),
  ('Hospitality',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2031-01-01' LIMIT 1),'Rebounding'),
  ('Biotech',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2032-01-01' LIMIT 1),'Innovating'),
  ('Telecommunications',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2033-01-01' LIMIT 1),'Expanding'),
  ('Consulting',(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1),'Stabilizing');

-- Business / policy impact links
INSERT INTO BUSINESSIMPACT (BusinessId, PolicyImpactId) VALUES
  ((SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Port Modernization Plan' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Tourism Resilience Package' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Circular Economy Accord' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='AI Workforce Upskilling' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Carbon Dividend Act' LIMIT 1));

-- Revenue impact mapping
INSERT INTO REVENUEIMPACT (RevenueId, PolicyImpactId) VALUES
  ((SELECT Id FROM REVENUE WHERE BusinessId=(SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1) AND EconomicPeriodId=(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2030-01-01' LIMIT 1) LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Port Modernization Plan' LIMIT 1)),
  ((SELECT Id FROM REVENUE WHERE BusinessId=(SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1) AND EconomicPeriodId=(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2031-01-01' LIMIT 1) LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Tourism Resilience Package' LIMIT 1)),
  ((SELECT Id FROM REVENUE WHERE BusinessId=(SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1) AND EconomicPeriodId=(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2032-01-01' LIMIT 1) LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Circular Economy Accord' LIMIT 1)),
  ((SELECT Id FROM REVENUE WHERE BusinessId=(SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1) AND EconomicPeriodId=(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2033-01-01' LIMIT 1) LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='AI Workforce Upskilling' LIMIT 1)),
  ((SELECT Id FROM REVENUE WHERE BusinessId=(SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1) AND EconomicPeriodId=(SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1) LIMIT 1),(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Carbon Dividend Act' LIMIT 1));

-- Sector impacts (policy reach by sector)
INSERT INTO SECTORIMPACT (SectorName, PolicyImpactId) VALUES
  ('Logistics',(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Port Modernization Plan' LIMIT 1)),
  ('Hospitality',(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Tourism Resilience Package' LIMIT 1)),
  ('Biotech',(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Circular Economy Accord' LIMIT 1)),
  ('Telecommunications',(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='AI Workforce Upskilling' LIMIT 1)),
  ('Consulting',(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Carbon Dividend Act' LIMIT 1));

-- Establishment impacts
INSERT INTO ESTABLISHMENTIMPACT (BusinessId, EstablishmentId, PolicyImpactId) VALUES
  ((SELECT Id FROM BUSINESS WHERE Name='Thames Logistics Network' LIMIT 1),1,(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Port Modernization Plan' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Barcelona Hospitality Group' LIMIT 1),1,(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Tourism Resilience Package' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Milan Biotech Labs' LIMIT 1),1,(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Circular Economy Accord' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Yangtze Telecom Services' LIMIT 1),1,(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='AI Workforce Upskilling' LIMIT 1)),
  ((SELECT Id FROM BUSINESS WHERE Name='Cape Strategic Consulting' LIMIT 1),1,(SELECT Id FROM POLICYIMPACT WHERE PolicyTitle='Carbon Dividend Act' LIMIT 1));

-- City officials (new cities)
INSERT INTO CITYOFFICIALS (FName, LName, CountryName, CityName, Position) VALUES
  ('Sadiq','Khan','United Kingdom','London','Mayor'),
  ('Ada','Colau','Spain','Barcelona','Mayor'),
  ('Giuseppe','Sala','Italy','Milan','Mayor'),
  ('Gong','Zheng','China','Shanghai','Mayor'),
  ('Geordin','Hill-Lewis','South Africa','Cape Town','Mayor');

-- Maintenance update example
UPDATE POLICY
SET Status = 'Active'
WHERE Title IN ('Port Modernization Plan','AI Workforce Upskilling');

-- Delete example (insert + clean a temporary audit entry)
INSERT INTO EMPLOYEETRACK (ESSN, EconomicPeriodId, Status)
VALUES (
  '555-12-3456',
  (SELECT Id FROM ECONOMICPERIOD WHERE PeriodStart='2034-01-01' LIMIT 1),
  'AuditTrail'
);
DELETE FROM EMPLOYEETRACK
WHERE Status = 'AuditTrail';

-- Grouping + sorting example
SELECT
  SectorName,
  COUNT(*) AS BusinessCount
FROM BUSINESS
GROUP BY SectorName
ORDER BY BusinessCount DESC, SectorName ASC;

-- Join example with ordering
SELECT
  b.Name AS BusinessName,
  ci.CityName,
  r.RevenueUSD
FROM BUSINESS AS b
JOIN REVENUE AS r
  ON r.BusinessId = b.Id
JOIN CITY AS ci
  ON ci.CountryName = r.CountryName
 AND ci.CityName = r.CityName
ORDER BY r.RevenueUSD DESC
LIMIT 10;

-- Aggregated economic indicator snapshot
SELECT
  ei.CountryName,
  ei.CityName,
  AVG(ei.GDPperCapita) AS AvgGDPPerCapita,
  AVG(ei.UnemploymentRate) AS AvgUnemploymentRate
FROM ECONOMICINDICATOR AS ei
GROUP BY ei.CountryName, ei.CityName
HAVING AvgGDPPerCapita > 20000
ORDER BY AvgGDPPerCapita DESC;

COMMIT;
