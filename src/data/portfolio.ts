import type {
  NavLink,
  Service,
  SkillCategory,
  ExperienceItem,
  DashboardProject,
  PersonalProjectData,
  PersonalInfo,
} from '../types';

import dashboard1 from '../assets/dashboards/dashboard-1.png';
import dashboard2 from '../assets/dashboards/dashboard-2.png';
import dashboard3 from '../assets/dashboards/dashboard-3.png';
import dashboard4 from '../assets/dashboards/dashboard-4.png';

import project1 from '../assets/project/project-1.jpg';
import project2 from '../assets/project/project-2.jpg';
import project3 from '../assets/project/project-3.jpg';
import project4 from '../assets/project/project-4.jpg';

import profilePhoto from '../assets/profile/profile.jpg';

/**
 * ---------------------------------------------------------------------------
 * PERSONAL / RESUME INFO
 * All facts below come directly from the supplied resume.
 * Home address was intentionally omitted; only city/country is shown.
 * ---------------------------------------------------------------------------
 */
export const personalInfo: PersonalInfo = {
  name: 'Kim Oliver A. Malicdem',
  title: 'Business Intelligence Analyst | Data & Risk Analytics',
  summary:
    'Business Intelligence Analyst with 2+ years turning 10K+ row transactional datasets into revenue, risk, and operational decisions. I build executive Power BI and Looker Studio dashboards, automate recurring reporting, and strengthen fraud detection through behavioral risk analysis.',
  email: 'malicdemkimoliver@gmail.com',
  phone: '0949 988 0035',
  location: 'Bataan, Philippines',
  linkedin: 'https://linkedin.com/in/kim-malicdem-4460681a7',
  github: 'https://github.com/malicdemkimoliver-sketch',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  photo: profilePhoto,
};

/**
 * ---------------------------------------------------------------------------
 * NAVIGATION
 * ---------------------------------------------------------------------------
 */
export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Dashboards', href: '#dashboards' },
  { label: 'Personal Project', href: '#personal-project' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

/**
 * ---------------------------------------------------------------------------
 * ABOUT
 * ---------------------------------------------------------------------------
 */
export const aboutParagraphs: string[] = [
  'I am a Business Intelligence Analyst who works at the intersection of data, risk, and operations. Over the past two years I have analyzed 10K+ row transactional datasets to surface the revenue, retention, and conversion trends that shape pricing and operational decisions.',
  'My approach starts with the business question, not the tool: I clean and model the data in SQL and Python, then translate it into executive dashboards in Power BI and Looker Studio that leadership can act on without needing to interpret raw numbers themselves.',
  'Alongside dashboarding, I automate the recurring reporting work that eats analyst time, and I apply the same analytical rigor to fraud and risk review, flagging suspicious transaction patterns before they become losses.',
];

export const aboutHighlights: string[] = [
  'Automated recurring reporting workflows in Python, cutting manual reporting time by 30% (~10 hours/week)',
  'Built executive Power BI and Looker Studio dashboards tracking GMV, conversion, retention, and profitability KPIs',
  'Reviewed 30-50 KYC and transaction cases daily, reducing fraud-related losses by 40-50% through behavioral analysis',
  'Increased fraud detection accuracy by 20% by refining risk-scoring criteria',
];

/**
 * ---------------------------------------------------------------------------
 * SERVICES (stakeholder-facing, generated from resume-supported skills)
 * ---------------------------------------------------------------------------
 */
export const services: Service[] = [
  {
    icon: 'LayoutDashboard',
    title: 'Business Intelligence Dashboards',
    description:
      'Turn disconnected operational data into clear KPI dashboards that help leadership monitor performance and make faster decisions.',
    outcome: 'Improve visibility into revenue, conversion, and retention KPIs',
    tools: ['Power BI', 'Looker Studio', 'Tableau'],
  },
  {
    icon: 'Repeat',
    title: 'Reporting Process Automation',
    description:
      'Replace manual, spreadsheet-driven reporting with automated Python workflows that run on schedule and eliminate entry errors.',
    outcome: 'Reduce manual reporting work and free up analyst time',
    tools: ['Python', 'Pandas', 'Automation scripting'],
  },
  {
    icon: 'Database',
    title: 'SQL Data Analysis & Modeling',
    description:
      'Query and model large transactional datasets using window functions, CASE logic, and multi-table joins to answer business questions accurately.',
    outcome: 'Create a single source of truth for revenue and operational data',
    tools: ['SQL', 'PostgreSQL', 'MySQL', 'Trino/Pinot'],
  },
  {
    icon: 'ShieldAlert',
    title: 'Fraud & Risk Detection',
    description:
      'Analyze behavioral and transaction patterns to flag high-risk accounts earlier and strengthen fraud-review workflows.',
    outcome: 'Reduce fraud-related losses and repeat escalations',
    tools: ['Risk Scoring', 'KYC Review', 'Behavioral Analysis'],
  },
  {
    icon: 'Sparkles',
    title: 'Data Cleaning & Transformation',
    description:
      'Clean and structure messy transactional data so it is reliable enough to drive pricing and operational decisions.',
    outcome: 'Improve data quality and trust in reported numbers',
    tools: ['Python', 'SQL', 'Excel (Advanced)'],
  },
  {
    icon: 'FileBarChart2',
    title: 'Executive Reporting',
    description:
      'Package analysis into concise, decision-ready reports and dashboards built specifically for leadership audiences.',
    outcome: 'Support faster, better-informed business decisions',
    tools: ['Power BI', 'Looker Studio', 'Google Sheets'],
  },
  {
    icon: 'TrendingUp',
    title: 'KPI & Funnel Analytics',
    description:
      'Track the full funnel from signup to first deposit to retention, so stakeholders can see exactly where performance shifts.',
    outcome: 'Detect unusual performance changes earlier',
    tools: ['KPI Tracking', 'Funnel Analytics', 'Revenue & Conversion Analysis'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * DASHBOARD PORTFOLIO
 * Titles/context are informed by the visible content of each screenshot.
 * ---------------------------------------------------------------------------
 */
export const dashboardProjects: DashboardProject[] = [
  {
    id: 'market-performance',
    image: dashboard1,
    title: 'Market & Financial Performance Dashboard',
    context:
      'Executive view of deposit and withdrawal activity, cash flow, and sign-up-to-deposit conversion trends over a monthly reporting window.',
    focus: [
      'Wallet activity: deposits, withdrawals, redeposit rate',
      'Bet performance: turnover, margin, net profit',
      'New sign-ups, first-time deposits, and conversion rate KPIs',
    ],
    tools: ['Looker Studio'],
  },
  {
    id: 'web-traffic-engagement',
    image: dashboard2,
    title: 'Web Traffic and Engagement Dashboard',
    context:
      'Annual site analytics view built to help stakeholders understand where traffic comes from and how engaged those visitors are.',
    focus: [
      'Sessions, engagement rate, and engagement per view',
      'Traffic by channel group and bounce rate',
      'Audience breakdown by region, country, age, and gender',
    ],
    tools: ['Looker Studio', 'Google Analytics 4'],
  },
  {
    id: 'competitive-brand-analysis',
    image: dashboard3,
    title: 'Competitive Brand Analysis',
    context:
      'Comparative dashboard tracking turnover by game type and vendor across competing brands, with filters for brand, vendor, and game type.',
    focus: [
      'Turnover trends by game type over time',
      'Month-over-month change by game type and vendor',
      'Cross-brand performance comparison',
    ],
    tools: ['Looker Studio'],
  },
  {
    id: 'business-performance',
    image: dashboard4,
    title: 'Business KPI and Operational Performance',
    context:
      'Full-year operational dashboard tracking the sign-up-to-deposit funnel alongside deposit/withdrawal cash flow and turnover.',
    focus: [
      'New sign-ups, first-time deposits, and conversion rate (CVR)',
      'Deposit and withdrawal amount trends',
      'Deposit, bet, and casino/sport counts with margin and net profit',
    ],
    tools: ['Looker Studio'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * FEATURED PERSONAL PROJECT
 * Content is based directly on what is shown in the supplied screenshots.
 * Any figure not visible in the screenshots is marked [Add detail].
 * ---------------------------------------------------------------------------
 */
export const personalProject: PersonalProjectData = {
  title: 'Gydrenzin — VLR Comp Builder',
  tagline:
    'A data-driven web tool that scores Valorant team compositions against real VCT professional match data.',
  problem:
    'Competitive Valorant teams and casual squads often pick team compositions by instinct rather than by checking how those agent combinations actually perform at the professional level.',
  dataSource:
    'Match, pick-rate, and win-rate data drawn from VCT (Valorant Champions Tour) professional play, refreshed on a per-season basis.',
  objectives: [
    'Let users assemble a 5-agent composition for a chosen map',
    'Score that composition against real pro-play patterns rather than opinion',
    'Surface the current agent meta per map so picks stay up to date',
  ],
  methodology: [
    'Collect and structure agent pick-rate and win-rate data by map and role',
    'Build a scoring model that weights role balance, map fit, agent synergy, utility coverage, and attack/defense strength',
    'Translate the score into a 0-100 "Comp Score" with a letter grade and a per-category breakdown',
    'Layer in suggestion logic that recommends a fitting agent when a composition is incomplete',
  ],
  tools: ['Python', 'SQL', 'Web Scraping', 'Data Automation'],
  analysisAreas: [
    'Role balance across a 5-agent composition',
    'Map-specific agent fit',
    'Agent synergy scoring',
    'Utility coverage and attack/defense strength',
    'Season-by-season meta tiering (S tier through C tier) per map',
  ],
  findings: [
    'The scoring model produced a 0-100 "Comp Score" (shown in the demo scoring 94/S, "Tournament Ready") broken into six weighted categories: role balance, map fit, agent synergy, utility coverage, attack strength, and defense strength.',
    'Meta tiering is generated per map rather than as one global list, since agent strength shifts significantly by map.',
  ],
  recommendations: [
    '[Add detail: any planned next features, such as expanding tiering to additional maps or adding historical trend tracking]',
  ],
  images: [
    { src: project2, alt: 'Gydrenzin landing page introducing the VLR Comp Builder tool' },
    { src: project1, alt: 'Comp Score result screen showing a 94/S tournament-ready composition score' },
    { src: project3, alt: 'Comp Builder interface for selecting a 5-agent Valorant team composition' },
    { src: project4, alt: 'Meta Tracker screen showing S-tier through C-tier agent rankings per map' },
  ],
  liveUrl: 'https://vlrcompbuilder.vercel.app',
};

/**
 * ---------------------------------------------------------------------------
 * EXPERIENCE
 * ---------------------------------------------------------------------------
 */
export const experience: ExperienceItem[] = [
  {
    role: 'Risk & QA Analyst',
    company: 'Aurora Holdings',
    dates: 'Jan 2025 - Present',
    bullets: [
      'Review 30-50 KYC and transaction cases daily, identifying high-risk accounts and reducing fraud-related losses by 40-50% through behavioral and transaction-pattern analysis.',
      'Increased fraud detection accuracy by 20% by refining risk-scoring criteria and flagging suspicious transaction patterns earlier in the review cycle.',
      'Partnered with operations and compliance teams to redesign fraud-review workflows, reducing repeat escalations and strengthening risk-mitigation controls.',
    ],
    tech: ['Risk Scoring', 'KYC Review', 'Behavioral Analysis'],
  },
  {
    role: 'Data Analyst',
    company: 'Central One PH',
    dates: 'Feb 2024 - Dec 2024',
    bullets: [
      'Analyzed 10K+ row transactional datasets daily in SQL and Python, surfacing revenue and retention trends that informed pricing and operational decisions.',
      'Automated recurring reporting workflows in Python, cutting manual reporting time by 30% (approx. 10 hours/week) and eliminating manual entry errors.',
      'Built executive Power BI and Looker Studio dashboards using advanced SQL (window functions, CASE logic, multi-table joins) to track GMV, conversion, retention, and profitability KPIs for leadership.',
    ],
    tech: ['SQL', 'Python', 'Power BI', 'Looker Studio'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * SKILLS
 * ---------------------------------------------------------------------------
 */
export const skillCategories: SkillCategory[] = [
  {
    category: 'Business Intelligence',
    skills: ['Power BI', 'Looker Studio', 'Tableau', 'Executive Reporting', 'KPI Tracking'],
  },
  {
    category: 'Data Analysis',
    skills: ['Revenue & Conversion Analysis', 'Funnel Analytics (NSU → FTD → Retention)', 'Trend Analysis'],
  },
  {
    category: 'Programming & Automation',
    skills: ['Python (Pandas, Automation, Web Scraping, Flet, Tkinter)', 'Data Automation'],
  },
  {
    category: 'Databases & SQL',
    skills: ['SQL Data Modeling', 'PostgreSQL', 'MySQL', 'Trino/Pinot'],
  },
  {
    category: 'Risk & Fraud',
    skills: ['Fraud & Risk Detection', 'KYC Review', 'Behavioral Risk Analysis'],
  },
  {
    category: 'Spreadsheet Solutions',
    skills: ['Excel (Advanced)', 'Google Sheets'],
  },
  {
    category: 'Stakeholder & Business Skills',
    skills: ['Requirements Gathering', 'Stakeholder Communication'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Google Workspace', 'Microsoft Office', 'Asana', 'Slack', 'CRM Platforms'],
  },
];

/**
 * ---------------------------------------------------------------------------
 * EDUCATION & CERTIFICATIONS
 * ---------------------------------------------------------------------------
 */
export const education = {
  school: 'Bataan Peninsula State University',
  dates: '2019 - 2023',
  degree: 'Bachelor of Science in Computer Science (Software Development)',
};

export const certifications: string[] = [
  'Microsoft Excel: BI with Power Query & DAX — Udemy, 2024',
  'Microsoft Office Associate — Certiport, 2023',
  'Computer Systems Servicing NC II — TESDA, 2024',
  'IT Specialist — Network Security & Cybersecurity — Certiport, 2022',
];

/**
 * ---------------------------------------------------------------------------
 * CONTACT / FORM CONFIG
 * ---------------------------------------------------------------------------
 */
export const contactConfig = {
  // Replace with a real Formspree endpoint (https://formspree.io) to accept
  // submissions without a backend, e.g. "https://formspree.io/f/xxxxxxx".
  // Leave empty to fall back to a mailto: link.
  formspreeEndpoint: '',
  availability: 'Open to BI Analyst, Data Analyst, and Risk Analytics roles and freelance dashboard projects.',
};
