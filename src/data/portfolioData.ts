export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceTheme {
  heading: string;
  points: string[];
}

export interface ExperienceRole {
  id: string;
  company: string;
  title: string;
  subtitle: string;
  period: string;
  location: string;
  summary: string;
  highlights: { metric: string; caption: string }[];
  themes: ExperienceTheme[];
  allBullets: string[];
}

export type ProgramCategory =
  | 'All'
  | 'AI Infrastructure'
  | 'Supply Chain & DMS'
  | 'Governance & Reliability';

export interface ProgramCaseStudy {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: Exclude<ProgramCategory, 'All'>;
  headlineMetric: string;
  headlineMetricLabel: string;
  summary: string;
  challenge: string;
  execution: string[];
  outcomes: { value: string; description: string }[];
  stakeholders: string[];
  tools: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  detail?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  focus: string;
  items: string[];
}

export const PROFILE = {
  firstName: 'Sathya Deepthi',
  lastName: 'Yanepalli',
  brandMark: 'Sathya.',
  rolePrefix: 'Technical',
  rolePrimary: 'Program Manager',
  roleSecondary: '& Product Owner',
  location: 'Seattle, Washington',
  phone: '(616) 300-7429',
  phoneHref: 'tel:+16163007429',
  email: 'yanepallideepthi@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sathya-deepthi-yanepalli/',
  photoUrl: new URL('../assets/images/sathya_obsidian_studio_portrait_1795754549719.jpg', import.meta.url).href,
  resumePdfUrl: `${import.meta.env.BASE_URL}assets/aistudio/sathya_yanepalli_resume_eff62a34.pdf`,
  summary:
    'Technical program and product owner who turns AI infrastructure and supply chain platforms into shipped, reliable products. Runs programs across ML, platform, SRE, security, and finance teams, from capacity plans and launch gates to the metrics that prove a launch worked. Computer science background, comfortable in architecture reviews.',
  shortHeroBio:
    'Turning AI infrastructure and supply chain platforms into shipped, reliable products across ML, SRE, security, and finance.',
};

export const HERO_METRICS: ImpactMetric[] = [
  {
    value: '38% → 72%',
    label: 'GPU Fleet Utilization',
    context: 'Launch-tied demand forecasting, reserved/on-demand mix & second cloud provider',
  },
  {
    value: '45%',
    label: 'Lower Inference Cost',
    context: 'FinOps model routing, caching & batching with zero drop in eval scores',
  },
  {
    value: '92%',
    label: 'On-Time Milestones',
    context: 'Aligned 6 cross-functional teams via dependency maps & unified RAID governance',
  },
  {
    value: '600+',
    label: 'Dealerships Powered',
    context: 'Vehicle & spare parts supply chain platform with 90% dealer adoption in 2 quarters',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'skyline',
    company: 'Skyline Infrastructure',
    title: 'Technical Program Manager',
    subtitle: 'AI Infrastructure',
    period: 'May 2025 – Present',
    location: 'Seattle, WA',
    summary:
      'Leading the multi-quarter AI infrastructure program across 6 teams (ML, platform, SRE, security, and finance) to scale LLM capabilities from early prototypes to resilient, org-wide production.',
    highlights: [
      { metric: '38% → 72%', caption: 'GPU utilization lift' },
      { metric: '-45%', caption: 'Inference cost per request' },
      { metric: '-60%', caption: 'Mid-quarter re-plans' },
      { metric: '-50%', caption: 'Model serving MTTR' },
    ],
    themes: [
      {
        heading: 'Capacity, Resilience & Multi-Region Launch',
        points: [
          'Solved an industry-wide GPU shortage threatening two launches by building a launch-tied demand forecast, reserved/on-demand mix, and second cloud provider, lifting utilization from 38% to 72%.',
          'Eliminated single-vendor risk after a model-provider outage by driving a multi-provider architecture with automatic fallback, negotiated rate limits, and quarterly failover tests.',
          'Launched a multi-region inference platform on Kubernetes with readiness gates, load tests, and failover drills, going live in 2 regions on schedule within p95 latency SLO.',
        ],
      },
      {
        heading: 'Inference FinOps & Self-Serve Platform Scale',
        points: [
          'Partnered with engineering leads on inference FinOps—balancing model routing, caching, and batching against quality—cutting cost per request 45% with no drop in evaluation scores.',
          'Defined requirements and adoption rollout for a self-serve model deployment platform (templates, quotas, guardrails), scaling to 8 product teams and freeing SRE from one-off deployments.',
          'Ran WBRs and MBRs for VP-level leadership on core KPIs (GPU utilization, cost per request, p95 latency, eval pass rate) tracked in SQL and Tableau to guide quarterly investment calls.',
        ],
      },
      {
        heading: 'AI Governance, Reliability & Cross-Org Alignment',
        points: [
          'Owned the AI governance framework—evaluation gates, red-team reviews, PII redaction, and SOC 2 control mapping—clearing every enterprise security review on the first pass.',
          'Led quarterly capacity planning across ML, platform, and SRE to cut mid-quarter re-plans 60%, and aligned 6 teams through dependency maps and one RAID log to land 92% of milestones on time.',
          'Brokered error budgets to resolve an ML vs. SRE release standoff, unblocking two stalled launches, while building incident triage and SLO runbooks that cut MTTR 50% and high-severity defects 55%.',
          'Standardized launch readiness checklists, design reviews, and post-launch retros across the platform org, and mentored 2 TPMs.',
        ],
      },
    ],
    allBullets: [
      'Lead the AI infrastructure program across 6 teams (ML, platform, SRE, security, finance), setting the multi-quarter strategy that took Skyline’s LLM features from prototype to org-wide production.',
      'Solved an industry-wide GPU shortage that put two launches at risk by building a demand forecast tied to the launch calendar, a reserved/on-demand mix, and a second cloud provider, lifting utilization from 38% to 72%.',
      'Solved single-vendor risk exposed when a model-provider outage took AI features offline, driving a multi-provider architecture with automatic fallback, negotiated rate limits, and quarterly failover tests.',
      'Launched a multi-region inference platform on Kubernetes with readiness gates, load tests, and regional failover drills, going live in 2 regions on schedule within p95 latency SLO.',
      'Drove inference FinOps strategy with engineering leads, trading off model routing, caching, and batching against quality, cutting cost per request 45% with no drop in evaluation scores.',
      'Set the requirements and adoption plan for a self-serve model deployment platform (templates, quotas, guardrails), scaling it to 8 product teams and freeing SRE from one-off deployments.',
      'Owned the AI governance framework: evaluation gates, red-team reviews, PII redaction, and SOC 2 control mapping, clearing every enterprise security review on the first pass.',
      'Ran WBRs and MBRs for VP-level engineering and product leadership on a program KPI set (GPU utilization, cost per request, p95 latency, eval pass rate) tracked in SQL and Tableau, shaping quarterly investment calls.',
      'Led quarterly capacity planning across ML, platform, and SRE, matching team bandwidth and GPU budget to the roadmap and cutting mid-quarter re-plans 60%.',
      'Aligned 6 teams on launch dates through dependency maps, one RAID log, and weekly syncs, landing 92% of milestones on time.',
      'Resolved a standoff between ML and SRE over release speed versus stability by brokering error budgets that set when releases could ship, unblocking two stalled launches.',
      'Built incident and defect management for model serving (SLOs, runbooks, Jira severity triage, SLA timers), cutting MTTR 50% and open high-severity defects 55%.',
      'Standardized launch readiness checklists, design reviews, and post-launch retros across the platform org, and mentored 2 TPMs.',
    ],
  },
  {
    id: 'jmpl',
    company: 'JMPL (Maruti Suzuki)',
    title: 'Product Manager Technical',
    subtitle: 'Dealer & Customer Supply Chain',
    period: 'Jan 2021 – Jul 2023',
    location: 'India',
    summary:
      'Led product strategy and technical execution for the end-to-end supply chain platform moving vehicles and spare parts from manufacturing plants and warehouses to 600+ dealerships with live customer visibility.',
    highlights: [
      { metric: '-30%', caption: 'Chronic dealer stockouts' },
      { metric: '6 → 3 days', caption: 'Parts order-to-delivery' },
      { metric: '-40%', caption: 'Order status support calls' },
      { metric: '90%', caption: 'Dealer adoption in 2 quarters' },
    ],
    themes: [
      {
        heading: 'Demand-Based Allocation & Inventory Optimization',
        points: [
          'Led product strategy for the supply chain platform distributing vehicles and spare parts across 600+ dealerships nationwide.',
          'Solved chronic dealer stockouts—where dealers over-ordered fast-moving parts while slow models sat on lots—by launching demand-based allocation that cut stockouts 30% and aged vehicle inventory 20%.',
          'Launched dealer parts ordering in the DMS with real-time warehouse stock visibility and API integrations to logistics partners, halving order-to-delivery lead time from 6 to 3 days.',
        ],
      },
      {
        heading: 'Customer Visibility, PRDs & Regional Rollouts',
        points: [
          'Closed the booking-to-delivery visibility gap driving customer complaints by launching live order tracking with delivery ETAs in the customer app, reducing "where is my car" calls by 40%.',
          'Authored PRDs, requirements, and quarterly roadmaps across vehicle allocation, parts ordering, and delivery tracking; negotiated engineering bandwidth and guided sprint planning and UAT.',
          'Tracked adoption, order accuracy, and delivery time in Power BI to steer each subsequent quarter’s roadmap, achieving 90% dealer adoption within two quarters through pilot programs and training.',
        ],
      },
    ],
    allBullets: [
      'Led product strategy for the supply chain platform moving vehicles and spare parts from plants and warehouses to 600+ dealerships, and giving customers live order and delivery tracking.',
      'Solved chronic dealer stockouts, where dealers over-ordered fast-moving parts while slow models sat on lots, by launching demand-based allocation that cut stockouts 30% and aged vehicle inventory 20%.',
      'Solved the booking-to-delivery visibility gap behind most customer complaints by launching live order tracking with delivery ETAs in the app, cutting “where is my car” calls 40%.',
      'Defined product requirements, PRDs, and timelines for vehicle allocation, parts ordering, and delivery tracking, setting scope and release dates with engineering leadership each quarter.',
      'Negotiated team bandwidth with engineering managers each quarter and worked with developers through sprint planning and UAT, so committed features matched real capacity.',
      'Launched dealer parts ordering in the DMS with real-time warehouse stock and API integration to logistics partners, cutting parts order-to-delivery from 6 to 3 days.',
      'Tracked every launched feature against its success metrics (adoption, order accuracy, delivery time) in Power BI, and used results to reset the next quarter’s roadmap.',
      'Ran launches with dealer operations, logistics, and support teams through pilot dealers, training, and regional rollout, reaching 90% dealer adoption within two quarters.',
    ],
  },
];

export const PROGRAM_CASE_STUDIES: ProgramCaseStudy[] = [
  {
    id: 'multi-region-inference',
    title: 'Multi-Region LLM Inference & GPU Capacity Strategy',
    organization: 'Skyline Infrastructure',
    period: '2025 – Present',
    category: 'AI Infrastructure',
    headlineMetric: '38% → 72%',
    headlineMetricLabel: 'GPU Utilization Lift',
    summary:
      'Engineered launch-tied GPU capacity forecasting, multi-cloud failover, and a 2-region Kubernetes inference launch within p95 latency SLO.',
    challenge:
      'An industry-wide GPU shortage jeopardized two flagship AI launches, while a single model-provider outage previously took production LLM features completely offline.',
    execution: [
      'Built a quarterly GPU demand forecast tied directly to the product launch calendar, balancing reserved capacity, on-demand pools, and a secondary cloud provider.',
      'Drove a multi-provider inference architecture featuring automatic fallback routing, negotiated rate limits, and recurring quarterly failover drills.',
      'Managed end-to-end Kubernetes launch readiness across 2 regions with load testing, production readiness gates, and p95 latency verification.',
    ],
    outcomes: [
      { value: '38% → 72%', description: 'Increase in overall GPU fleet utilization' },
      { value: '2 Regions', description: 'Live on schedule within strict p95 latency SLO' },
      { value: '-60%', description: 'Reduction in disruptive mid-quarter roadmap re-plans' },
    ],
    stakeholders: ['ML Engineering', 'Platform Infrastructure', 'SRE', 'Finance'],
    tools: ['Kubernetes', 'AWS', 'SQL', 'Tableau', 'Capacity Forecasting'],
  },
  {
    id: 'inference-finops',
    title: 'LLM Inference FinOps & Unit Economics Program',
    organization: 'Skyline Infrastructure',
    period: '2025 – Present',
    category: 'AI Infrastructure',
    headlineMetric: '-45%',
    headlineMetricLabel: 'Cost Per Request',
    summary:
      'Partnered with engineering and finance leads to optimize inference unit economics through model routing, caching, and request batching.',
    challenge:
      'Scaling LLM features from prototype to org-wide production risked unsustainable compute spend without rigorous cost-versus-quality guardrails.',
    execution: [
      'Evaluated engineering trade-offs across intelligent model routing, semantic/response caching, and dynamic request batching against benchmark evaluation suites.',
      'Established a shared program KPI framework tracking cost per request, GPU utilization, p95 latency, and eval pass rate in SQL and Tableau.',
      'Presented findings in VP-level WBRs and MBRs to directly shape quarterly cloud and compute investment decisions.',
    ],
    outcomes: [
      { value: '45%', description: 'Reduction in inference cost per request' },
      { value: '0%', description: 'Regression in model evaluation quality scores' },
      { value: 'VP-Level', description: 'WBR/MBR metric cadence informing quarterly budgets' },
    ],
    stakeholders: ['Engineering Leads', 'ML Evaluation', 'Finance', 'VP Leadership'],
    tools: ['FinOps', 'SQL', 'Tableau', 'Model Routing', 'Evaluation Gates'],
  },
  {
    id: 'ai-governance-self-serve',
    title: 'Self-Serve Model Deployment & AI Governance Framework',
    organization: 'Skyline Infrastructure',
    period: '2025 – Present',
    category: 'Governance & Reliability',
    headlineMetric: '100%',
    headlineMetricLabel: 'First-Pass Security Clearance',
    summary:
      'Scaled a guarded self-serve deployment platform to 8 product teams while embedding SOC 2, PII redaction, and red-team launch gates.',
    challenge:
      'One-off SRE deployments bottlenecked product velocity, while enterprise customers required airtight security, privacy, and compliance validation for every AI launch.',
    execution: [
      'Defined product requirements and phased adoption strategy for a self-serve model deployment platform featuring standardized templates, compute quotas, and safety guardrails.',
      'Architected and owned the AI governance workflow incorporating automated evaluation gates, red-team reviews, PII redaction checks, and SOC 2 control mapping.',
      'Standardized launch readiness checklists, architecture design reviews, and post-launch retrospectives across the entire platform organization.',
    ],
    outcomes: [
      { value: '8 Teams', description: 'Onboarded to self-serve model deployments' },
      { value: '1st Pass', description: 'Cleared every enterprise security review without rework' },
      { value: '2 TPMs', description: 'Mentored on governance standards and launch execution' },
    ],
    stakeholders: ['Product Teams (8)', 'Information Security', 'SRE', 'Platform Org'],
    tools: ['AI Governance', 'SOC 2 Mapping', 'PII Redaction', 'Confluence', 'Jira'],
  },
  {
    id: 'model-serving-reliability',
    title: 'Error-Budget Governance & Model Serving Reliability',
    organization: 'Skyline Infrastructure',
    period: '2025 – Present',
    category: 'Governance & Reliability',
    headlineMetric: '-50%',
    headlineMetricLabel: 'Incident MTTR Reduction',
    summary:
      'Resolved ML vs. SRE release friction with error budgets and established end-to-end incident triage, SLOs, and defect SLAs.',
    challenge:
      'Competing priorities between ML release velocity and SRE production stability stalled two major launches and left high-severity serving defects lingering.',
    execution: [
      'Brokered an objective error-budget agreement defining quantitative reliability thresholds governing when ML model releases could ship automatically versus pause for hardening.',
      'Built model-serving incident and defect management from the ground up: explicit SLOs, operational runbooks, Jira severity triage protocols, and SLA timers.',
      'Maintained unified dependency maps, a single cross-org RAID log, and crisp weekly syncs across 6 partner teams.',
    ],
    outcomes: [
      { value: '50%', description: 'Faster Mean Time to Resolution (MTTR)' },
      { value: '55%', description: 'Drop in open high-severity model-serving defects' },
      { value: '92%', description: 'Program milestones landed on committed launch dates' },
    ],
    stakeholders: ['ML Teams', 'Site Reliability Engineering', 'Platform Leads'],
    tools: ['SLOs & Error Budgets', 'Jira Triage', 'RAID Logs', 'Runbooks'],
  },
  {
    id: 'demand-based-allocation',
    title: 'Demand-Based Vehicle & Parts Allocation Platform',
    organization: 'JMPL (Maruti Suzuki)',
    period: '2021 – 2023',
    category: 'Supply Chain & DMS',
    headlineMetric: '-30%',
    headlineMetricLabel: 'Dealer Stockouts Cut',
    summary:
      'Replaced manual dealership ordering guesswork with demand-driven allocation across 600+ dealerships, trimming aged inventory and stockouts.',
    challenge:
      'Dealers routinely over-ordered fast-moving spare parts while slower-moving vehicle trims lingered on lots, tying up working capital and frustrating customers.',
    execution: [
      'Owned product strategy, PRDs, and quarterly release scopes for the vehicle allocation and inventory distribution modules.',
      'Negotiated engineering team bandwidth each quarter and partnered closely with developers across sprint planning, gap analysis, and UAT.',
      'Orchestrated phased rollouts with dealer operations, logistics, and support via pilot dealerships and hands-on training, tracking adoption in Power BI.',
    ],
    outcomes: [
      { value: '30%', description: 'Reduction in chronic dealer stockouts' },
      { value: '20%', description: 'Decrease in aged dealership vehicle inventory' },
      { value: '90%', description: 'Dealer network adoption achieved within two quarters' },
    ],
    stakeholders: ['600+ Dealerships', 'Supply Chain Operations', 'Engineering', 'Support'],
    tools: ['PRDs', 'Power BI', 'Inventory Allocation', 'UAT', 'Agile Delivery'],
  },
  {
    id: 'dms-live-tracking',
    title: 'Real-Time DMS Parts Ordering & Live Delivery Tracking',
    organization: 'JMPL (Maruti Suzuki)',
    period: '2021 – 2023',
    category: 'Supply Chain & DMS',
    headlineMetric: '6 → 3 Days',
    headlineMetricLabel: 'Parts Order-to-Delivery',
    summary:
      'Connected dealer DMS ordering to real-time warehouse stock and logistics APIs while giving car buyers live delivery ETA tracking.',
    challenge:
      'Disconnected warehouse visibility slowed spare-parts fulfillment to 6 days, while a booking-to-delivery blind spot flooded support teams with "where is my car" inquiries.',
    execution: [
      'Launched real-time dealer parts ordering inside the Dealer Management System (DMS) integrated directly with live warehouse stock and third-party logistics APIs.',
      'Shipped customer-facing live order tracking with milestone updates and delivery ETAs in the mobile/web booking experience.',
      'Measured order accuracy, fulfillment lead time, and feature adoption in Power BI to prioritize subsequent roadmap iterations.',
    ],
    outcomes: [
      { value: '50%', description: 'Faster parts order-to-delivery cycle (6 days down to 3)' },
      { value: '40%', description: 'Reduction in "where is my car" support calls' },
      { value: '600+', description: 'Dealerships connected to live warehouse stock' },
    ],
    stakeholders: ['Logistics Partners', 'Dealer Service Centers', 'Customer Support', 'Engineering'],
    tools: ['DMS', 'Logistics APIs', 'Power BI', 'Figma', 'User Stories'],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'Grand Valley State University',
    degree: 'Master of Science, Computer Science',
    location: 'Grand Rapids, MI',
  },
  {
    institution: 'Reva University',
    degree: "Bachelor's in Computer Science",
    location: 'Bengaluru, India',
    detail: 'GPA: 9.8 / 10',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'program-management',
    title: 'Program Management',
    focus: 'Multi-team execution & executive governance',
    items: [
      'Program governance',
      'Roadmaps',
      'OKRs',
      'WBRs / MBRs',
      'RAID logs',
      'Critical path',
      'Launch readiness',
    ],
  },
  {
    id: 'leadership-process',
    title: 'Leadership & Process',
    focus: 'Cross-functional alignment & operational rigor',
    items: [
      'Stakeholder management',
      'Cross-team alignment',
      'Conflict resolution',
      'Process improvement',
      'Defect tracking',
    ],
  },
  {
    id: 'planning-metrics',
    title: 'Planning & Metrics',
    focus: 'Capacity modeling & quantitative accountability',
    items: [
      'Capacity planning',
      'Bandwidth allocation',
      'KPI design',
      'Metrics tracking',
      'Risk management',
      'Executive reporting',
    ],
  },
  {
    id: 'product-management',
    title: 'Product Management',
    focus: 'Discovery to shipped platform adoption',
    items: [
      'Requirements',
      'PRDs',
      'User stories',
      'Timelines',
      'Prioritization',
      'Feature launches',
      'Gap analysis',
      'A/B testing',
    ],
  },
  {
    id: 'ai-supply-chain',
    title: 'AI & Supply Chain',
    focus: 'Domain architecture & infrastructure systems',
    items: [
      'LLMs',
      'Model serving',
      'GPU capacity',
      'AI governance',
      'FinOps',
      'Kubernetes',
      'AWS',
      'Inventory',
      'Logistics',
      'DMS',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Analytics',
    focus: 'Data querying, BI reporting & delivery stacks',
    items: [
      'SQL',
      'Python',
      'Tableau',
      'Power BI',
      'Jira',
      'Confluence',
      'Smartsheet',
      'MS Project',
      'Asana',
      'Figma',
      'Miro',
    ],
  },
];
