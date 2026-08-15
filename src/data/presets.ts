import { SamplePreset } from '../types';

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'devops-to-itsupport',
    label: 'DevOps Engineer → IT Support Specialist',
    currentRole: 'DevOps Engineer',
    targetRole: 'IT Support Specialist',
    tagline: 'Leverages cloud scripting, infrastructure diagnostics, and release coordination for enterprise desktop & systems support.',
    name: 'Marcus Vance',
    contactInfo: 'marcus.vance@email.com | (212) 555-0184 | New York, NY | linkedin.com/in/marcus-vance',
    workExperience: `Cloud Infrastructure & DevOps Engineer | Apex Financial Technologies | New York, NY | 2021 – Present
- Maintained hybrid infrastructure across Azure and on-premise Windows/Linux environments, ensuring 99.95% system availability.
- Automated daily system maintenance and user access provisioning scripts using PowerShell and Bash, cutting manual onboarding time by 40%.
- Served as Tier 3 escalation point for engineering teams experiencing system outages, VPN connectivity blocks, and credential access failures.
- Authored 35+ step-by-step technical guides and incident runbooks in Confluence for cross-functional staff.
- Administered Microsoft Entra ID (Azure AD), managing security groups, multi-factor authentication policies, and software licensing.

Systems Deployment Specialist | MetroTech Solutions | Brooklyn, NY | 2018 – 2021
- Configured and deployed 200+ developer workstations and virtual machine environments with standardized OS images and security patches.
- Diagnosed recurring hardware, software driver, and network latency issues reported by remote staff via Jira Service Desk.
- Conducted hands-on technical walkthroughs and office onboarding sessions for 60+ new hires annually.`,
    skills: `Operating Systems: Windows 10/11, Windows Server, Linux (Ubuntu/CentOS), macOS
Cloud & Identity: Microsoft 365, Azure Active Directory / Entra ID, Multi-Factor Authentication (MFA), Group Policy
Support & Troubleshooting: Hardware diagnostics, TCP/IP, DNS, DHCP, VPN configurations, Jira Service Desk, Zendesk
Scripting & Tools: PowerShell, Bash, Git, Confluence Documentation, Remote Desktop (RDP)`,
    education: `B.S. in Information Systems | Brooklyn College, CUNY | 2018
CompTIA Security+ Certified (2020)
Microsoft Certified: Azure Fundamentals (AZ-900)`
  },
  {
    id: 'retailmgr-to-projcoord',
    label: 'Retail Store Manager → Project Coordinator',
    currentRole: 'Retail Store Manager',
    targetRole: 'Project Coordinator',
    tagline: 'Translates high-volume store operations, team scheduling, and vendor budgeting into structured project milestone execution.',
    name: 'Elena Rostova',
    contactInfo: 'elena.rostova@email.com | (646) 555-0291 | Queens, NY | linkedin.com/in/elena-rostova',
    workExperience: `Store General Manager | Beacon Lifestyle Apparel | Manhattan, NY | 2020 – Present
- Directed all daily operational workflows, staffing schedules, and cross-departmental logistics for a flagship retail venue generating $4.2M annually.
- Managed an operating budget of $850K, tracking expense variances and achieving 98.5% budget adherence across 4 consecutive fiscal years.
- Coordinated multi-phase store remodel and POS technology rollout across 3 locations, managing vendor timelines, contractors, and material deliveries on schedule.
- Facilitated weekly operational alignment meetings with department leads, recording action items and holding team leads accountable to deadlines.
- Implemented a digital inventory tracking system that reduced supply discrepancies by 22% in the first 6 months.

Assistant Store Manager & Team Lead | Urban Outfitters | New York, NY | 2017 – 2020
- Supervised shift operations, coordinated task assignments for 25+ associates, and resolved customer escalations with high satisfaction ratings.
- Created monthly employee schedules and optimized shift allocations using Deputy and Excel spreadsheets.
- Maintained detailed vendor communication logs and verified receipt of weekly commercial freight shipments.`,
    skills: `Project Management & Coordination: Milestone Tracking, Resource Scheduling, Action-Item Governance, Vendor Logistics, Budget Tracking
Tools: Microsoft Excel (VLOOKUP, Pivot Tables), Asana, Trello, Slack, G-Suite, POS Systems
Soft Skills: Cross-functional communication, stakeholder negotiation, de-escalation, meeting facilitation, process improvement`,
    education: `B.A. in Business Communications | Queens College, CUNY | 2017
Project Management Essentials Certificate | Baruch College Continuing Studies (2022)`
  },
  {
    id: 'restaurant-to-bizanalyst',
    label: 'Restaurant GM → Business Analyst',
    currentRole: 'Restaurant General Manager',
    targetRole: 'Business Analyst',
    tagline: 'Transforms operational cost modeling, supply chain analytics, and workflow optimization into business requirements analysis.',
    name: 'David Chen',
    contactInfo: 'david.chen@email.com | (718) 555-0143 | Staten Island, NY | linkedin.com/in/david-chen-ops',
    workExperience: `Operations & General Manager | Hudson Culinary Group | New York, NY | 2019 – Present
- Analyzed weekly sales, labor cost ratios, and food inventory variance data across 3 dining concepts to deliver actionable margin improvements.
- Designed and documented standard operating procedures (SOPs) for kitchen inventory ordering, reducing perishable waste by 18% ($65K annual savings).
- Partnered with POS software vendor to map functional requirements for custom table-turn reporting and automated supplier purchase orders.
- Gathered feedback from front-of-house and kitchen teams to identify process bottlenecks and created step-by-step workflow diagrams.
- Prepared monthly financial and operational presentations for executive owners detailing cost-benefit analysis of new kitchen equipment.

Assistant General Manager | Mercer Hospitality | New York, NY | 2016 – 2019
- Monitored daily labor hour allocations and sales figures, using Excel models to forecast staffing needs based on seasonal traffic patterns.
- Conducted user training for 40+ staff members on new digital reservation and table management systems.`,
    skills: `Analysis & Modeling: Process Mapping (Workflow Diagrams), Requirements Gathering, Cost-Benefit Analysis, KPI Tracking, Gap Analysis
Data Tools: Microsoft Excel (Advanced: Data Modeling, Lookups, What-If Analysis), Tableau, Google Sheets, SQL Basics
Methodologies: Operational SOPs, User Acceptance Testing (UAT), Stakeholder Presentations, Problem Solving`,
    education: `B.S. in Hospitality Management & Minor in Economics | New York University (NYU) | 2016
Google Data Analytics Professional Certificate | Coursera (2023)`
  },
  {
    id: 'educator-to-recruiter',
    label: 'High School Educator → Recruiter',
    currentRole: 'High School Educator',
    targetRole: 'Recruiter',
    tagline: 'Applies candidate assessment, structured interviewing, communication, and talent development to full-cycle recruiting.',
    name: 'Jasmine Morales',
    contactInfo: 'jasmine.morales@email.com | (917) 555-0372 | Bronx, NY | linkedin.com/in/jasmine-morales-talent',
    workExperience: `Lead High School Educator & Department Coordinator | NYC Department of Education | Bronx, NY | 2019 – Present
- Evaluated performance and learning milestones for 140+ students annually through structured assessment rubrics and one-on-one reviews.
- Chaired department hiring committee, screening 50+ applicant portfolios, designing standardized interview questions, and recommending finalist candidates.
- Partnered with school administration and external community organizations to coordinate career day fairs and corporate mentoring partnerships.
- Facilitated high-stakes parent-teacher conferences and mediation sessions, aligning diverse stakeholders around student achievement plans.
- Authored individualized progress reports and maintained comprehensive student academic tracking databases in compliance with state standards.

Community Outreach Coordinator | Harlem Educational Activities Fund | New York, NY | 2017 – 2019
- Recruited and onboarded 45+ volunteer tutors from top NYC universities and corporate partners each semester.
- Conducted initial phone screens and informational interviews with prospective volunteers to assess fit and program commitment.`,
    skills: `Talent & Recruiting: Candidate Screening, Structured Behavioral Interviewing, Assessment Rubrics, Sourcing & Outreach, Stakeholder Alignment
Communication: Active Listening, Public Presentation, Conflict Resolution, Consultative Advising
Tools: Google Workspace, Microsoft Office, Applicant Tracking System (ATS) fundamentals, LinkedIn Networking`,
    education: `M.S. in Education | Fordham University | 2019
B.A. in Psychology & Communications | Hunter College, CUNY | 2017`
  },
  {
    id: 'autotech-to-hvac',
    label: 'Automotive Technician → HVAC Technician',
    currentRole: 'Automotive Technician',
    targetRole: 'HVAC technician',
    tagline: 'Directly transfers complex electrical schematic reading, mechanical diagnostics, refrigerant handling, and preventative maintenance.',
    name: 'Antonio Rossi',
    contactInfo: 'antonio.rossi@email.com | (347) 555-0918 | Brooklyn, NY | (347) 555-0918',
    workExperience: `Senior Automotive Diagnostic Technician | Kings County Auto Center | Brooklyn, NY | 2019 – Present
- Diagnosed complex mechanical, electrical, and electronic control malfunctions on 400+ vehicles annually using computerized scan tools and multimeters.
- Performed precision repairs on automotive air conditioning and climate control systems, including compressor replacements, condenser leak testing, and refrigerant evacuation/recharging.
- Read wiring schematics and circuit diagrams to trace intermittent electrical shorts, sensor failures, and relay malfunctions.
- Maintained thorough digital work orders documenting diagnostic procedures, component replacements, and customer recommendations.
- Enforced strict shop safety protocols, handling hazardous fluids, pressurized gases, and high-voltage hybrid electrical circuits safely.

Mechanical Repair Specialist | Liberty Fleet Services | Queens, NY | 2016 – 2019
- Conducted preventative maintenance inspections on commercial fleet vehicles, servicing cooling systems, belt drives, pumps, and electrical systems.
- Tested component pressures, vacuum lines, and motor actuators with analog gauges and specialized hand tools.`,
    skills: `Technical Diagnostics: Electrical Schematics & Circuit Tracing, Digital Multimeters, Pressure Testing, Vacuum Systems, Motor & Compressor Diagnostics
Refrigeration & Cooling: Refrigerant Recovery & Charging, Leak Detection, Climate Control Systems, Heat Exchange Principles
Safety & Tools: EPA Handling Standards, Mechanical Fabrication, Power Tools, Torque Specs, Preventative Maintenance Protocols`,
    education: `A.A.S. in Automotive & Mechanical Technology | CUNY Bronx Community College | 2016
EPA Section 609 MVAC Refrigerant Certification (2018)
OSHA 30-Hour Construction & General Industry Safety Card`
  }
];
