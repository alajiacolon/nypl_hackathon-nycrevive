import { RoleProfile } from '../types';

export const ROLE_PROFILES: RoleProfile[] = [
  {
    id: 'it-support-specialist',
    title: 'IT Support Specialist',
    category: 'Technology',
    description: 'Provides technical assistance, hardware/software troubleshooting, and desktop support to end users across an organization.',
    coreCompetencies: [
      'Technical Troubleshooting',
      'Windows & macOS Administration',
      'Microsoft 365 / Active Directory',
      'End-User Support & Empathy',
      'Ticketing Systems (ServiceNow / Jira / Zendesk)',
      'Hardware & Peripheral Diagnostics',
      'Network Connectivity (TCP/IP, DNS, VPN)',
      'Incident Resolution & Escalation',
      'Knowledge Base Documentation',
      'User Onboarding & Provisioning'
    ],
    keyResponsibilities: [
      'Diagnosing and resolving tier 1/2 hardware, software, and network inquiries',
      'Configuring workstations, deploying standard software images, and managing user permissions',
      'Documenting recurring technical issues and authoring step-by-step resolution guides',
      'Maintaining asset inventories and facilitating seamless employee onboarding/offboarding'
    ],
    transferableStrengthsToHighlight: [
      'Customer service, active listening, and calm de-escalation',
      'Systematic problem-solving and diagnostic methodology',
      'Clear technical documentation and user training ability',
      'Experience with enterprise software tools, permissions, and security hygiene'
    ]
  },
  {
    id: 'systems-administrator',
    title: 'Systems Administrator',
    category: 'Technology',
    description: 'Manages, configures, and maintains server infrastructure, operating systems, identity access, and organizational network reliability.',
    coreCompetencies: [
      'Server Administration (Windows / Linux)',
      'Active Directory & Group Policy (GPO)',
      'Cloud Identity & Access (Entra ID / Azure AD / IAM)',
      'Virtualization (VMware, Hyper-V, Proxmox)',
      'Backup, Recovery & Business Continuity',
      'Patch Management & Security Hardening',
      'Network Protocols (DHCP, DNS, VLAN, VPN)',
      'Bash & PowerShell Scripting',
      'System Monitoring & Uptime Assurance'
    ],
    keyResponsibilities: [
      'Administering enterprise server infrastructure and maintaining 99.9%+ operational uptime',
      'Implementing automated backup routines, disaster recovery drills, and routine patch cycles',
      'Managing identity provisioning, role-based access control (RBAC), and security policies',
      'Monitoring system performance metrics and proactively resolving capacity bottlenecks'
    ],
    transferableStrengthsToHighlight: [
      'Infrastructure maintenance, configuration consistency, and root-cause analysis',
      'Automating repetitive administrative tasks via scripts',
      'Strict adherence to compliance, security standards, and backup integrity',
      'Cross-departmental technical collaboration and outage response leadership'
    ]
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    category: 'Technology',
    description: 'Bridges software development and IT operations through automation, CI/CD pipelines, containerization, and cloud infrastructure.',
    coreCompetencies: [
      'CI/CD Pipelines (GitHub Actions, GitLab CI, Jenkins)',
      'Cloud Platforms (AWS, Azure, GCP)',
      'Infrastructure as Code (Terraform, CloudFormation)',
      'Containerization (Docker, Kubernetes)',
      'Linux System Administration',
      'Scripting & Automation (Python, Bash, Go)',
      'Observability & Monitoring (Datadog, Prometheus, Grafana)',
      'Site Reliability Engineering (SRE) Principles',
      'Security & DevSecOps Best Practices'
    ],
    keyResponsibilities: [
      'Architecting and maintaining resilient continuous integration and automated deployment pipelines',
      'Provisioning and managing scalable cloud infrastructure using declarative code',
      'Collaborating with engineering teams to optimize containerized service delivery and zero-downtime releases',
      'Implementing alerting, distributed logging, and incident response runbooks'
    ],
    transferableStrengthsToHighlight: [
      'System automation and eliminating manual toil',
      'Version control discipline and reproducible environment management',
      'Performance tuning, bottleneck elimination, and observability',
      'Bridging communication gaps between engineering, IT, and operations'
    ]
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    category: 'Technology',
    description: 'Designs, codes, tests, and maintains applications and services to solve business problems and deliver robust digital user experiences.',
    coreCompetencies: [
      'Software Architecture & Algorithms',
      'Modern Programming Languages (TypeScript, Python, Java, C#, Go)',
      'RESTful & GraphQL API Integration',
      'Git Version Control & Code Reviews',
      'Relational & NoSQL Databases (PostgreSQL, MongoDB, SQL)',
      'Unit, Integration & End-to-End Testing',
      'Debugging & Root Cause Diagnostics',
      'Agile / Scrum Collaboration',
      'Clean Code & Refactoring Standards'
    ],
    keyResponsibilities: [
      'Developing responsive, maintainable, and high-performance software features according to specifications',
      'Writing test suites and participating in rigorous peer code reviews to ensure quality',
      'Debugging complex runtime anomalies, fixing edge-case defects, and profiling memory/latency',
      'Integrating third-party APIs, authentication providers, and database queries'
    ],
    transferableStrengthsToHighlight: [
      'Analytical problem solving, algorithmic reasoning, and logic modeling',
      'Translating product and business requirements into concrete technical implementations',
      'Continuous learning and rapid adoption of frameworks, languages, and tools',
      'Modular architecture design and quality assurance discipline'
    ]
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    category: 'Business & Management',
    description: 'Analyzes business processes, elicits requirements from stakeholders, and formulates data-driven strategies to improve organizational efficiency.',
    coreCompetencies: [
      'Requirements Elicitation & Documentation',
      'Process Flow Mapping (BPMN, UML, Visio)',
      'Stakeholder Interviews & Alignment',
      'Gap Analysis & Feasibility Studies',
      'Data Analysis & Reporting (Excel, SQL, Tableau, Power BI)',
      'User Story Authoring & Acceptance Criteria',
      'User Acceptance Testing (UAT) Coordination',
      'Cross-Functional Workshop Facilitation',
      'Cost-Benefit & ROI Analysis'
    ],
    keyResponsibilities: [
      'Conducting interviews and discovery sessions to define comprehensive functional and business requirements',
      'Modeling current-state vs. future-state operational workflows to eliminate waste and redundancies',
      'Collaborating with development and QA teams to ensure deliverables fulfill business objectives',
      'Leading user acceptance testing cycles and delivering executive status summaries'
    ],
    transferableStrengthsToHighlight: [
      'Synthesizing complex, ambiguous problems into structured, actionable specifications',
      'Clear written and verbal communication bridging technical and non-technical stakeholders',
      'Quantitative data analysis to justify business recommendations',
      'Facilitating consensus among divergent departmental priorities'
    ]
  },
  {
    id: 'technical-project-coordinator',
    title: 'Technical Project Coordinator',
    category: 'Technology',
    description: 'Coordinates technical projects, sprint milestones, engineering documentation, and cross-team dependencies to ensure on-time delivery.',
    coreCompetencies: [
      'Technical Project Tracking & Milestone Management',
      'Agile / Scrum / Kanban Frameworks',
      'Jira, Confluence & Asana Administration',
      'Sprint Planning & Backlog Refinement Support',
      'Cross-Functional Engineering Communication',
      'Technical Documentation & Release Notes',
      'Impediment & Blocker Resolution',
      'Risk & Dependency Tracking',
      'Quality Assurance Coordination'
    ],
    keyResponsibilities: [
      'Tracking daily engineering tasks, sprint velocity, and cross-functional project deliverables',
      'Facilitating standups, sprint retrospectives, and status syncs with technical leads',
      'Maintaining detailed project documentation, architectural decision logs, and release schedules',
      'Identifying project bottlenecks early and executing risk mitigation action items'
    ],
    transferableStrengthsToHighlight: [
      'Organizing multidimensional timelines and prioritizing competing demands',
      'Translating technical engineering status into transparent executive briefings',
      'Proactive bottleneck removal and follow-through with task owners',
      'Rigorous documentation and process discipline'
    ]
  },
  {
    id: 'project-coordinator',
    title: 'Project Coordinator',
    category: 'Business & Management',
    description: 'Assists project managers by organizing schedules, tracking budgets, facilitating meetings, and coordinating administrative deliverables.',
    coreCompetencies: [
      'Schedule Management & Timeline Tracking',
      'Budget & Resource Monitoring',
      'Meeting Facilitation & Action Item Tracking',
      'Stakeholder Communication & Status Reporting',
      'Vendor & Contract Coordination',
      'Project Management Software (Smartsheet, Trello, MS Project)',
      'Risk & Issue Logs Maintenance',
      'Deliverable Quality Control',
      'Change Request Documentation'
    ],
    keyResponsibilities: [
      'Tracking project milestones, critical path dependencies, and resource allocations',
      'Preparing agenda materials, recording precise meeting minutes, and enforcing action-item accountability',
      'Compiling weekly and monthly progress reports for project leadership and sponsors',
      'Coordinating logistics, vendor quotes, procurement orders, and sign-offs'
    ],
    transferableStrengthsToHighlight: [
      'Exceptional organization, time management, and multi-tasking abilities',
      'Clear, empathetic stakeholder communication and follow-up diplomacy',
      'Diligent tracking of budgets, expenses, and timeline variances',
      'Calm adaptability when project priorities shift'
    ]
  },
  {
    id: 'customer-success-specialist',
    title: 'Customer Success Specialist',
    category: 'Business & Management',
    description: 'Builds long-term relationships with clients, drives product adoption, maximizes customer retention, and ensures customer value realization.',
    coreCompetencies: [
      'Client Onboarding & Training',
      'Relationship & Account Management',
      'Product Adoption & Value Realization',
      'Customer Retention & Churn Mitigation',
      'CRM & Success Platforms (Salesforce, HubSpot, Gainsight)',
      'Quarterly Business Reviews (QBRs)',
      'Customer Advocacy & Feedback Loops',
      'Escalation Management & Conflict Resolution',
      'Customer Health Score Monitoring'
    ],
    keyResponsibilities: [
      'Leading onboarding workflows for new accounts to accelerate time-to-value and feature adoption',
      'Conducting regular check-ins and strategic reviews to identify expansion opportunities and risks',
      'Partnering with product and support teams to resolve complex customer issues swiftly',
      'Analyzing user engagement metrics to proactively intervene with at-risk accounts'
    ],
    transferableStrengthsToHighlight: [
      'Relationship-building, consultative listening, and client empathy',
      'Ability to explain complex systems in simple, value-oriented terms',
      'Proactive account risk identification and de-escalation',
      'Data-driven client success tracking and presentation skills'
    ]
  },
  {
    id: 'elevator-technician',
    title: 'Elevator Technician',
    category: 'Operations & Trades',
    description: 'Installs, inspects, maintains, and repairs electrical, mechanical, and hydraulic elevator, escalator, and moving walkway systems.',
    coreCompetencies: [
      'Mechanical & Hydraulic Troubleshooting',
      'Electrical Schematic & Blueprint Reading',
      'Safety Code Compliance (ASME A17.1 / NYC DOB Codes)',
      'Preventive Maintenance Routines',
      'Motor, Gearbox & Cable Diagnostics',
      'Cab, Door & Interlock Mechanism Repair',
      'Emergency Dispatch & Trapped Passenger Response',
      'Diagnostic Multimeters & Precision Tooling',
      'Detailed Service Log Documentation'
    ],
    keyResponsibilities: [
      'Conducting periodic safety inspections and preventative maintenance on traction and hydraulic elevators',
      'Reading complex electrical schematics to diagnose circuit faults, relay failures, and controller errors',
      'Overhauling brakes, hoist cables, door operators, guide rails, and motor assemblies',
      'Completing mandatory municipal safety checklists and logging work orders in accordance with NYC regulations'
    ],
    transferableStrengthsToHighlight: [
      'Rigorous physical and electrical diagnostic discipline',
      'Uncompromising commitment to occupational safety standards and life-safety protocols',
      'Hands-on mastery of mechanical assemblies, motors, and hydraulic systems',
      'Calm, methodical decision-making in high-pressure emergency scenarios'
    ]
  },
  {
    id: 'hvac-technician',
    title: 'HVAC technician',
    category: 'Operations & Trades',
    description: 'Installs, services, and troubleshoots heating, ventilation, air conditioning, and refrigeration equipment in residential and commercial buildings.',
    coreCompetencies: [
      'Heating & Cooling System Diagnostics',
      'Refrigerant Recovery & Charging (EPA 608 Compliance)',
      'Electrical Circuit Troubleshooting & Schematics',
      'Compressor, Fan & Blower Motor Repair',
      'Ductwork, Airflow & Static Pressure Measurement',
      'Thermostat & Building Automation Controls',
      'Brazing, Soldering & Piping Fabrication',
      'Preventive Seasonal Maintenance',
      'Customer Communication & System Optimization'
    ],
    keyResponsibilities: [
      'Diagnosing performance failures in boilers, furnaces, chillers, heat pumps, and split systems',
      'Measuring airflow, static pressures, refrigerant subcooling/superheat, and electrical draw',
      'Performing leak checks, evacuating systems, and recharging refrigerants safely according to EPA rules',
      'Explaining equipment repair options and energy-efficiency recommendations to building owners'
    ],
    transferableStrengthsToHighlight: [
      'Systematic mechanical and electrical fault tracing',
      'Compliance with environmental, building, and electrical codes',
      'Safe handling of pressurized gases, high voltages, and specialized hand/power tools',
      'Client-facing service communication and maintenance advising'
    ]
  },
  {
    id: 'claims-adjuster',
    title: 'Claims Adjuster',
    category: 'Business & Management',
    description: 'Investigates insurance claims, evaluates property or casualty damages, determines policy coverage, and negotiates equitable settlements.',
    coreCompetencies: [
      'Claim Investigation & Evidence Gathering',
      'Insurance Policy Coverage Interpretation',
      'Damage Estimation & Repair Cost Modeling',
      'Negotiation & Settlement Agreement Structuring',
      'Claimant & Witness Interviewing',
      'Fraud Detection & Investigation Protocols',
      'State Insurance Regulations & Compliance',
      'Detailed Case File Documentation',
      'Empathetic Customer Communication Under Stress'
    ],
    keyResponsibilities: [
      'Reviewing first notice of loss (FNOL), inspecting physical damage, and obtaining police/medical reports',
      'Analyzing policy contracts to confirm coverage parameters, deductibles, and liability limits',
      'Calculating repair estimates, replacement values, and fair settlement proposals',
      'Negotiating settlements with claimants and attorneys while maintaining strict documentation trails'
    ],
    transferableStrengthsToHighlight: [
      'Investigative rigor, fact-checking, and objective evidence evaluation',
      'Interpreting legal contracts, policies, and regulatory guidelines',
      'Empathetic communication with individuals experiencing property loss or distress',
      'Firm, fair negotiation and budget-conscious cost evaluation'
    ]
  },
  {
    id: 'sales-consultant',
    title: 'Sales Consultant',
    category: 'Sales & Real Estate',
    description: 'Engages prospective clients, uncovers needs, presents tailored solution proposals, and secures commercial or consumer sales agreements.',
    coreCompetencies: [
      'Consultative & Value-Based Selling',
      'Lead Qualification & Prospecting',
      'Client Discovery & Needs Assessment',
      'Product Demonstrations & Pitch Presentations',
      'CRM Pipeline Management (Salesforce, HubSpot)',
      'Objection Handling & Value Framing',
      'Contract Negotiation & Closing Strategies',
      'Revenue Quota Attainment & Forecasting',
      'Long-Term Client Relationship Building'
    ],
    keyResponsibilities: [
      'Initiating outreach and qualifying inbound leads to establish high-converting pipeline opportunities',
      'Conducting in-depth discovery sessions to identify customer pain points and business goals',
      'Delivering persuasive solution presentations customized to prospective client requirements',
      'Negotiating terms, overcoming pricing objections, and guiding contracts to final signature'
    ],
    transferableStrengthsToHighlight: [
      'Active listening and aligning solutions to customer emotional/financial motivators',
      'Resilience, goal orientation, and metric-driven work ethic',
      'Persuasive storytelling and public presentation confidence',
      'Pipeline discipline, follow-up tenacity, and relationship nurturing'
    ]
  },
  {
    id: 'project-manager',
    title: 'Project Manager',
    category: 'Business & Management',
    description: 'Leads full project lifecycles from scope definition through planning, budget management, cross-functional execution, and successful delivery.',
    coreCompetencies: [
      'End-to-End Project Lifecycle Governance',
      'Scope, Timeline & Schedule Management',
      'Budget Management & P&L Accountability',
      'Risk Identification & Mitigation Planning',
      'Cross-Functional Team Leadership',
      'Stakeholder Management & Executive Briefings',
      'Methodologies (Agile, Scrum, Waterfall, Hybrid)',
      'KPI & Milestone Tracking',
      'Vendor & Contract Negotiation'
    ],
    keyResponsibilities: [
      'Defining project scope, charter, baseline schedules, resource plans, and key deliverables',
      'Managing project budgets, tracking burn rates, and preventing unplanned scope creep',
      'Leading multidisciplinary teams through complex execution phases with high morale and accountability',
      'Conducting risk assessments and implementing proactive contingency measures'
    ],
    transferableStrengthsToHighlight: [
      'Strategic vision coupled with meticulous operational execution',
      'Leadership presence, team empowerment, and conflict mediation',
      'Accountability for budgets, deadlines, and quality benchmarks',
      'Clear executive communication and change management leadership'
    ]
  },
  {
    id: 'real-estate-associate',
    title: 'Real Estate Associate',
    category: 'Sales & Real Estate',
    description: 'Guides clients through buying, selling, and leasing properties, conducting comparative market analyses and closing transactions.',
    coreCompetencies: [
      'Client Representation (Buyers, Sellers, Renters)',
      'Comparative Market Analysis (CMA)',
      'Contract Negotiation & Real Estate Disclosure Laws',
      'Property Marketing & Open House Management',
      'MLS Database & Listing Platforms',
      'Lead Generation, Networking & Follow-Up',
      'Escrow, Appraisal & Closing Coordination',
      'Local NYC Neighborhood & Zoning Insights',
      'Client Consultation & Financial Qualification'
    ],
    keyResponsibilities: [
      'Guiding clients through property tours, neighborhood evaluations, and market price dynamics',
      'Conducting thorough comparative market analyses to advise on competitive pricing and offer strategies',
      'Drafting purchase, lease, and counter-offer contracts adhering to state real estate regulations',
      'Coordinating with attorneys, lenders, inspectors, and title companies to ensure frictionless closings'
    ],
    transferableStrengthsToHighlight: [
      'High-touch relationship management and emotional intelligence during major financial transactions',
      'Market research, valuation modeling, and local geographic trends awareness',
      'Contract negotiation and attention to legal compliance details',
      'Entrepreneurial drive, personal branding, and tireless client advocacy'
    ]
  },
  {
    id: 'recruiter',
    title: 'Recruiter',
    category: 'Business & Management',
    description: 'Manages full-cycle talent acquisition, sourcing candidates, conducting interviews, partnering with hiring managers, and closing offers.',
    coreCompetencies: [
      'Full-Cycle Talent Acquisition & Sourcing',
      'Candidate Sourcing (LinkedIn Recruiter, Boolean Search)',
      'Competency-Based Interviewing & Screening',
      'Job Description Optimization',
      'Hiring Manager Partnership & Advisory',
      'Applicant Tracking Systems (Greenhouse, Lever, Workday)',
      'Offer Negotiation, Compensation & Closing',
      'Diversity, Equity & Inclusion (DEI) Recruiting',
      'Candidate Experience & Employer Branding'
    ],
    keyResponsibilities: [
      'Sourcing top-tier passive and active talent across multiple search channels and professional networks',
      'Conducting behavioral and skills-based screening interviews to evaluate candidate role alignment',
      'Advising hiring managers on talent market trends, compensation benchmarks, and interview scorecards',
      'Extending competitive job offers, negotiating terms, and ensuring a stellar candidate journey'
    ],
    transferableStrengthsToHighlight: [
      'Assessing human potential, competency evaluation, and behavioral interviewing',
      'Consultative advising with departmental leaders on staffing strategy',
      'High-volume pipeline management and meticulous ATS tracking',
      'Persuasive negotiation, salary alignment, and relationship retention'
    ]
  }
];

export function getRoleProfile(roleTitle: string): RoleProfile | undefined {
  return ROLE_PROFILES.find(
    r => r.title.toLowerCase().trim() === roleTitle.toLowerCase().trim() ||
         r.id.toLowerCase().trim() === roleTitle.toLowerCase().trim()
  );
}
