export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  filters: string[];
  accentTint: string;
  visualTheme: 'thynaa' | 'iskcon' | 'scaler' | 'google' | 'trainity' | 'handloom' | 'bequirky';
  summary: string;
  highlights: { label: string; value: string }[];
  problem: string;
  role: string;
  workedOn: string[];
  approach: string;
  outcomes: {
    individual: string[];
    teamContext: string;
  };
  skills: string[];
  statusLabel: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  designation: string;
  type: 'Business & Startups' | 'Leadership & Community';
  badge: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  outcome: string;
}

export interface SkillNode {
  id: string;
  name: string;
  shortLabel: string;
  category: 'Business & Strategy' | 'Operations & Management' | 'Data & Analytics' | 'Technology & Digital';
  clusterCode: string;
  description: string;
  appliedIn: string;
  q: number;
  r: number;
}

export interface AchievementItem {
  id: string;
  metric: string;
  denominator: string;
  title: string;
  detail: string;
}

export const CONTACT_INFO = {
  name: 'Amitesh Kumar',
  initials: 'AK',
  email: 'amitesh.kumar2027@mastersunion.org',
  phone: '+91 7209804402',
  phoneHref: 'tel:+917209804402',
  linkedin: 'https://www.linkedin.com/in/amiteshku',
  linkedinLabel: 'linkedin.com/in/amiteshku',
  location: 'India · PGP at Masters’ Union, Gurugram',
  hometown: 'Madhubani, Mithila',
};

export const HERO_SPECS = [
  { label: 'BASED IN INDIA', sub: 'Gurugram · Madhubani', angle: -155, radius: 1.04 },
  { label: 'MASTERS’ UNION', sub: 'PGP ’26–Present', angle: -128, radius: 1.0 },
  { label: 'B.TECH CSE', sub: 'Univ. of Allahabad · 8.6', angle: -52, radius: 1.0 },
  { label: 'MITHILA ROOTS', sub: 'Originally from Madhubani', angle: -24, radius: 1.06 },
  { label: '0 → 1 BUILDER', sub: 'Startups & Ops', angle: 8, radius: 1.08 },
  { label: 'DATA MINDSET', sub: 'Excel · SQL · Power BI', angle: 34, radius: 1.02 },
  { label: 'YOGA & MEDITATION', sub: 'Daily practice · AoL', angle: 146, radius: 1.05 },
  { label: 'HOME COOK', sub: 'Exploring cuisines', angle: 174, radius: 1.06 },
  { label: 'CONSUMER CURIOSITY', sub: 'Business models & tech', angle: 118, radius: 1.02 },
];

export const PROJECT_FILTERS = ['All', 'Strategy', 'Operations', 'Growth', 'Analytics', 'Content'] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'thynaa-healthy-naturally',
    index: '01',
    title: 'Thynaa Healthy Naturally',
    subtitle: 'Natural Farming Startup · Founder’s Office & Community',
    year: '2025–26',
    category: 'Strategy · Growth · Operations',
    filters: ['Strategy', 'Growth', 'Operations'],
    accentTint: '#9fb856',
    visualTheme: 'thynaa',
    summary:
      'Worked closely with the founding team of a natural farming startup across Founder’s Office execution, customer insights, community building, outreach, and 0 → 1 market pilot delivery.',
    highlights: [
      { value: '0 → 1', label: 'Market pilot' },
      { value: '300+', label: 'Families onboarded' },
      { value: '500+', label: 'Customer insights' },
    ],
    problem:
      'As an early-stage natural farming venture moving from concept to recurring household demand, Thynaa needed structured pilot execution, clearer customer profiles, and a repeatable path from first-touch curiosity to ongoing subscriptions.',
    role: 'Founder’s Office Associate (Feb ’26–Apr ’26) & Community Manager Intern (Jun ’25–Jan ’26)',
    workedOn: [
      'Owned end-to-end execution of a 300-family product pilot under the founders, covering customer acquisition and onboarding.',
      'Converted 500+ prospect insights gathered across 10+ workshops into structured customer profiles for pain-point-based targeting.',
      'Ran one-on-one product demos with trial kit recipients to convert interest into recurring subscriptions while capturing field feedback.',
      'Managed engagement in a 2,000+ member community and executed 10+ community events reaching 600+ prospects.',
      'Analyzed CRM purchase history to identify non-subscription buyers and support targeted cross-sell outreach.',
    ],
    approach:
      'Anchored decisions on direct household conversations rather than assumptions. Paired grassroots community workshops with disciplined feedback tracking and CRM segmentation so every pilot cohort informed the next round of messaging and onboarding.',
    outcomes: {
      individual: [
        'Directly owned pilot onboarding and customer tracking across 300 families supporting the 0 → 1 launch.',
        'Synthesized 500+ prospect insights from 10+ workshops into actionable buyer personas.',
        'Converted ~15% of 100+ trial kit recipients into subscribers through one-on-one demos.',
        'Lifted cross-sell conversion by ~15% using CRM purchase history and need analysis.',
      ],
      teamContext:
        'All pilot and community growth outcomes were delivered closely alongside Thynaa’s founding team and operational staff; the 2,000+ community reflects the collective platform sustained during my tenure.',
    },
    skills: ['0 → 1 Execution', 'Customer Insights', 'GTM Strategy', 'CRM Analysis', 'Community Growth', 'Founder’s Office'],
    statusLabel: 'STARTUP · LIVE PILOT',
  },
  {
    id: 'iskcon-prayagraj-mahakumbh',
    index: '02',
    title: 'ISKCON Prayagraj — Mahakumbh 2025',
    subtitle: 'High-Volume Front Office & Crisis Operations',
    year: '2025',
    category: 'Operations · Execution · Stakeholder Coordination',
    filters: ['Operations'],
    accentTint: '#c8a85c',
    visualTheme: 'iskcon',
    summary:
      'Led front-office operations during Mahakumbh 2025, supporting guest accommodation, reception flow, OTA coordination, and rapid cross-functional issue resolution under intense daily demand.',
    highlights: [
      { value: '630+', label: 'Accommodation capacity' },
      { value: '40+', label: 'Team coordinated' },
      { value: '150 → ~20', label: 'Daily unresolved complaints' },
    ],
    problem:
      'Mahakumbh 2025 created extreme, continuous arrival pressure across guest check-ins, room allocations, and service requests. Without structured tracking, unresolved guest complaints stacked up daily across departments.',
    role: 'Front Office Lead Intern (Jan ’25–Feb ’25)',
    workedOn: [
      'Ran front-office operations covering 630+ accommodations alongside a 40+ person team.',
      'Maintained near ~100% occupancy pacing across the two-month festival window.',
      'Designed a centralized complaint tracker connecting reception intake with departmental resolution loops.',
      'Coordinated guest experience workflows, reception logistics, and OTA booking alignment across teams.',
    ],
    approach:
      'Replaced reactive word-of-mouth escalations with simple, visible accountability. Logged incoming issues into a single tracker, incorporated direct feedback from departments on bottlenecks, and prioritized turnaround over blame.',
    outcomes: {
      individual: [
        'Designed and implemented the complaint tracking workflow linking reception and service departments.',
        'Helped reduce daily unresolved complaints from 150+ down to ~20.',
      ],
      teamContext:
        'Sustaining near ~100% occupancy across 630+ accommodations over two months required coordinated daily execution across the full 40+ person operations team and temple management.',
    },
    skills: ['Operations Management', 'Crisis Response', 'Stakeholder Coordination', 'Process Design', 'Team Execution'],
    statusLabel: 'EVENT OPS · COMPLETED',
  },
  {
    id: 'scaler-content-review',
    index: '03',
    title: 'Scaler',
    subtitle: 'Technical Content Quality & Workflow Optimization',
    year: '2022–24',
    category: 'Content · Process Optimization · Execution',
    filters: ['Content', 'Operations'],
    accentTint: '#8ba870',
    visualTheme: 'scaler',
    summary:
      'Reviewed and published technical learning modules as a Technical Content Reviewer & Publisher, improving editorial accuracy, SEO alignment, and personal publishing throughput.',
    highlights: [
      { value: '400+', label: 'Modules reviewed & published' },
      { value: '~25%', label: 'Review time reduction' },
      { value: 'SEO', label: 'Quality & learner UX' },
    ],
    problem:
      'Scaling technical learning content demands both factual precision and consistent publishing speed. Manual, ad-hoc editing slowed turnaround while risking formatting and SEO inconsistencies.',
    role: 'Technical Content Reviewer & Publisher (Dec ’22–Mar ’24, Remote)',
    workedOn: [
      'Reviewed and published 400+ technical learning modules spanning core engineering topics.',
      'Audited technical accuracy, structure, SEO readiness, and overall readability for learners.',
      'Refined my personal editing and QA checklist to eliminate repetitive revision loops.',
    ],
    approach:
      'Standardized recurring checks into a streamlined sequence—validating technical logic first, then structure/formatting, and finally SEO metadata—so quality stayed high while cycle time dropped.',
    outcomes: {
      individual: [
        'Individually reviewed and published 400+ technical learning modules.',
        'Reduced personal editing and publishing turnaround time by ~25% without compromising quality standards.',
      ],
      teamContext:
        'Part of Scaler’s wider content publishing team; the ~25% efficiency gain specifically reflects optimization of my own personal review workflow.',
    },
    skills: ['Technical Content Review', 'Process Optimization', 'SEO', 'Quality Assurance', 'Editorial Discipline'],
    statusLabel: 'EDTECH · COMPLETED',
  },
  {
    id: 'google-search-lab',
    index: '04',
    title: 'Google Search Lab',
    subtitle: 'Search Notes · User Intent & Quality Evaluation',
    year: '2023–24',
    category: 'Research · User Intent · Quality',
    filters: ['Content', 'Strategy'],
    accentTint: '#b4c97a',
    visualTheme: 'google',
    summary:
      'Contributed to Google’s Search Notes project in Gurugram, creating and evaluating user-focused submissions against strict intent relevance, accuracy, and compliance standards.',
    highlights: [
      { value: '300+', label: 'Search Notes submissions' },
      { value: '3rd', label: 'Fastest contributor' },
      { value: 'High', label: 'Quality & compliance' },
    ],
    problem:
      'Surfacing helpful community notes directly inside Search requires sharp judgment on what users actually need—balancing speed of contribution with strict accuracy and trust guidelines.',
    role: 'Search Project Contributor (Dec ’23–Mar ’24, Gurugram)',
    workedOn: [
      'Created and reviewed 300+ Search Notes submissions across diverse user query intents.',
      'Evaluated factual clarity, source usefulness, and compliance with project quality benchmarks.',
      'Calibrated concise, high-signal writing that answered the underlying search intent directly.',
    ],
    approach:
      'Focused on pattern recognition across query types: identify the core ambiguity a searcher faces, draft clear supporting context, verify compliance, and move cleanly to the next query.',
    outcomes: {
      individual: [
        'Completed 300+ Search Notes submissions individually.',
        'Recognized as the 3rd fastest contributor in the cohort while maintaining high quality and compliance standards.',
      ],
      teamContext:
        'Independent individual contributor working within Google Search Lab’s structured quality framework and broader contributor cohort.',
    },
    skills: ['User Intent Research', 'Content Evaluation', 'Quality Benchmarks', 'Analytical Judgment', 'Execution Speed'],
    statusLabel: 'RESEARCH · COMPLETED',
  },
  {
    id: 'trainity-data-analytics',
    index: '05',
    title: 'Trainity — Data Analytics',
    subtitle: 'Applied Business Intelligence & KPI Dashboards',
    year: '2024',
    category: 'Analytics · Business Intelligence',
    filters: ['Analytics'],
    accentTint: '#7d9b6f',
    visualTheme: 'trainity',
    summary:
      'Completed a structured live analytics program covering multi-table business datasets, SQL querying, Python analysis, and interactive stakeholder dashboards.',
    highlights: [
      { value: '20+', label: 'Datasets analyzed' },
      { value: '8', label: 'Interactive dashboards' },
      { value: '97%', label: 'Score across 8 projects' },
    ],
    problem:
      'Raw operational datasets rarely yield clear decisions on their own. Across eight business scenarios, the challenge was turning fragmented spreadsheets and tables into concise, decision-ready KPI views.',
    role: 'Data Analytics Virtual Intern (May ’24–Jun ’24, Remote)',
    workedOn: [
      'Cleaned, joined, and analyzed 20+ datasets using Excel, SQL, Python, and Power BI.',
      'Built 8 interactive dashboards tracking core KPIs, trends, and performance bottlenecks.',
      'Translated quantitative findings into structured recommendations across all 8 project briefs.',
    ],
    approach:
      'Started every brief by defining the business question before writing a single query—validating data hygiene, slicing metrics by relevant segments, and designing uncluttered dashboards meant for quick reading.',
    outcomes: {
      individual: [
        'Scored 97% overall across all 8 individual analytics projects.',
        'Analyzed 20+ datasets and delivered 8 interactive dashboards independently.',
      ],
      teamContext:
        'Individual project portfolio evaluated under Trainity’s mentorship and rubric across realistic business datasets.',
    },
    skills: ['Microsoft Excel', 'SQL', 'Python', 'Power BI', 'KPI Tracking', 'Dashboarding'],
    statusLabel: 'ANALYTICS · COMPLETED',
  },
  {
    id: 'shivam-handloom',
    index: '06',
    title: 'Shivam Handloom',
    subtitle: 'Family Wholesale Business · Demand & Working Capital',
    year: '2020–Now',
    category: 'Strategy · Supply Chain · Operations',
    filters: ['Strategy', 'Operations', 'Growth'],
    accentTint: '#a6966b',
    visualTheme: 'handloom',
    summary:
      'Supported day-to-day operations, seasonal demand forecasting, credit policy shifts, and SKU expansion inside our family wholesale business in Madhubani.',
    highlights: [
      { value: '600+', label: 'SKUs forecasted' },
      { value: '~25%', label: 'Revenue growth (24L→30L)' },
      { value: '21–35d', label: 'Payment cycle (from 45–60d)' },
    ],
    problem:
      'Traditional wholesale retail cycles faced two recurring pressures: unpredictable seasonal inventory build-up and slow retailer payment cycles (45–60 days) that tied up working capital.',
    role: 'Business Operations, Sales Forecasting & Supply Chain (2020–Present, Madhubani)',
    workedOn: [
      'Forecasted seasonal demand across 600+ SKUs using retailer insights and historical order trends.',
      'Introduced flexible credit terms to incentivize faster collections from retail partners.',
      'Supported expansion into a 250 sq. ft. facility and diversification with 50+ new SKUs.',
    ],
    approach:
      'Combined ground-level conversations with repeat retailers and structured tracking of fast- vs slow-moving inventory, freeing cash flow before funding SKU diversification.',
    outcomes: {
      individual: [
        'Built seasonal forecasting and credit-term adjustments directly alongside family leadership.',
        'Helped shorten payment cycles from 45–60 days to 21–35 days, freeing ~₹3L in working capital.',
      ],
      teamContext:
        'Family-run wholesale enterprise; revenue growth (~₹24L to ₹30L, ~25%) and ~₹4L incremental expansion sales reflect the combined family business effort.',
    },
    skills: ['Demand Forecasting', 'Working Capital', 'Vendor Coordination', 'Supply Chain', 'Business Development'],
    statusLabel: 'FAMILY BUSINESS · ONGOING',
  },
  {
    id: 'be-quirky-venture',
    index: '07',
    title: 'Be-Quirky',
    subtitle: 'Dropshipping Venture · Founding Team Build',
    year: '2026',
    category: 'Growth · Execution · Entrepreneurship',
    filters: ['Growth', 'Strategy'],
    accentTint: '#c2d86e',
    visualTheme: 'bequirky',
    summary:
      'Co-built a student-led dropshipping venture at Masters’ Union as part of an 8-member founding team, spanning online sales and an offline campus pop-up stall.',
    highlights: [
      { value: '₹2L+', label: 'Dropshipping revenue' },
      { value: '₹40K+', label: 'Offline sales in 1 day' },
      { value: '8', label: 'Founding team members' },
    ],
    problem:
      'Validate product-market demand quickly in a live dropshipping sprint—converting attention into actual orders across both digital storefronts and face-to-face retail.',
    role: 'Founding Team Member (Aug ’26–Sep ’26, Gurugram)',
    workedOn: [
      'Collaborated inside the 8-member founding team to launch, market, and fulfill Be-Quirky orders.',
      'Executed offline stall selling and customer discovery during the Dropshipping Mela.',
    ],
    approach:
      'Tested fast across channels—pairing online acquisition with hands-on stall merchandising to understand what drove immediate buyer conversions.',
    outcomes: {
      individual: [
        'Contributed to end-to-end execution across venture launch, storefront operations, and live stall selling.',
      ],
      teamContext:
        '₹2Lakh+ total dropshipping revenue and ₹40K+ single-day offline stall sales are collective founding-team outcomes achieved by the 8-member Be-Quirky team.',
    },
    skills: ['0 → 1 Venture', 'Customer Acquisition', 'Retail Execution', 'Team Ownership'],
    statusLabel: 'VENTURE · SPRINT COMPLETED',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'be-quirky',
    index: '01',
    company: 'Be-Quirky',
    designation: 'Dropshipping Venture — Founding Team',
    type: 'Business & Startups',
    badge: 'Venture',
    duration: 'Aug ’26 – Sep ’26',
    location: 'Gurugram',
    description: 'Co-built a live dropshipping venture inside an 8-member founding team spanning digital and offline retail.',
    responsibilities: [
      'Contributed across product execution, online storefront operations, and live sales.',
      'Helped run the Be-Quirky stall at the Dropshipping Mela beyond online channels.',
    ],
    skills: ['Entrepreneurship', 'GTM Execution', 'Retail Sales'],
    outcome: '₹2Lakh+ team dropshipping revenue; ₹40K+ offline sales in a single day.',
  },
  {
    id: 'thynaa-fo',
    index: '02',
    company: 'Thynaa Healthy Naturally',
    designation: 'Founder’s Office Associate',
    type: 'Business & Startups',
    badge: 'Experience',
    duration: 'Feb ’26 – Apr ’26',
    location: 'Ghaziabad',
    description: 'Strategic execution and operations directly alongside the founders during Thynaa’s 0 → 1 launch phase.',
    responsibilities: [
      'Owned 300-family product pilot execution covering customer acquisition and onboarding.',
      'Turned 500+ prospect insights across 10+ workshops into customer profiles for pain-point-based targeting.',
      'Ran one-on-one demos for 100+ trial kit recipients while capturing structured pilot feedback.',
    ],
    skills: ['Founder’s Office', '0 → 1 Launch', 'Customer Insights', 'Operations'],
    outcome: 'Converted ~15% of 100+ trial kit recipients into subscribers.',
  },
  {
    id: 'thynaa-cm',
    index: '03',
    company: 'Thynaa Healthy Naturally',
    designation: 'Community Manager Intern',
    type: 'Business & Startups',
    badge: 'Internship',
    duration: 'Jun ’25 – Jan ’26',
    location: 'Ghaziabad',
    description: 'Owned community engagement, customer acquisition events, and CRM-backed cross-sell initiatives.',
    responsibilities: [
      'Managed customer experience and engagement across a 2,000+ member community.',
      'Executed 10+ community events engaging 600+ prospects.',
      'Used CRM purchase history and need analysis to target non-subscription buyers.',
    ],
    skills: ['Community Growth', 'Zoho CRM', 'Customer Engagement'],
    outcome: 'Lifted cross-sell conversion by ~15% through targeted CRM outreach.',
  },
  {
    id: 'iskcon-prayagraj',
    index: '04',
    company: 'ISKCON Prayagraj',
    designation: 'Front Office Lead Intern',
    type: 'Business & Startups',
    badge: 'Internship',
    duration: 'Jan ’25 – Feb ’25',
    location: 'Prayagraj',
    description: 'High-pressure front-office operations, crisis management, and stakeholder coordination during Mahakumbh 2025.',
    responsibilities: [
      'Ran front-office operations across 630+ accommodations with a 40+ person team.',
      'Maintained reception flow, OTA coordination, and departmental alignment during peak demand.',
      'Designed a complaint tracker incorporating feedback across departments.',
    ],
    skills: ['Operations', 'Crisis Management', 'Stakeholder Coordination'],
    outcome: 'Near ~100% occupancy over 2 months; daily unresolved complaints cut from 150+ to ~20.',
  },
  {
    id: 'art-of-living',
    index: '05',
    company: 'Art of Living Foundation',
    designation: 'Community Volunteer',
    type: 'Leadership & Community',
    badge: 'Social Impact',
    duration: 'Aug ’24 – Present',
    location: 'Multi-city',
    description: 'Supporting large-scale Mahakumbh digital operations and facilitating mindfulness and stress-management sessions.',
    responsibilities: [
      'Managed volunteers and event operations for large-scale initiatives serving 100,000+ attendees.',
      'Organized 30+ mindfulness, yoga, and stress-management sessions.',
      'Facilitated de-stress workshops at libraries and corporate organizations engaging 500+ participants.',
    ],
    skills: ['Volunteer Coordination', 'Community Building', 'Facilitation'],
    outcome: '30+ mindfulness sessions organized; 500+ workshop participants engaged.',
  },
  {
    id: 'trainity',
    index: '06',
    company: 'Trainity',
    designation: 'Data Analytics Virtual Intern',
    type: 'Business & Startups',
    badge: 'Internship',
    duration: 'May ’24 – Jun ’24',
    location: 'Remote',
    description: 'Applied business analytics and dashboarding across multi-source operational datasets.',
    responsibilities: [
      'Analyzed 20+ datasets using Excel, SQL, Python, and Power BI.',
      'Built 8 interactive dashboards enabling stakeholder visibility into KPIs and trends.',
    ],
    skills: ['Excel', 'SQL', 'Python', 'Power BI', 'KPI Dashboarding'],
    outcome: 'Scored 97% across 8 analytics projects.',
  },
  {
    id: 'google-search-lab',
    index: '07',
    company: 'Google Search Lab',
    designation: 'Search Project Contributor',
    type: 'Business & Startups',
    badge: 'Project',
    duration: 'Dec ’23 – Mar ’24',
    location: 'Gurugram',
    description: 'User intent evaluation and quality-checked Search Notes content contributions.',
    responsibilities: [
      'Created and reviewed 300+ Search Notes submissions against compliance standards.',
      'Evaluated user intent clarity and trustworthiness across diverse search queries.',
    ],
    skills: ['User Intent', 'Research', 'Quality Review'],
    outcome: 'Recognized as the 3rd fastest contributor while upholding quality standards.',
  },
  {
    id: 'devfest-prayagraj',
    index: '08',
    company: 'DevFest Prayagraj',
    designation: 'Core Team Member',
    type: 'Leadership & Community',
    badge: 'Leadership',
    duration: 'Oct ’23 – Dec ’23',
    location: 'Prayagraj',
    description: 'Go-to-market outreach and event execution for the city’s first Google-backed DevFest.',
    responsibilities: [
      'Led GTM promotion across 10+ colleges driving ticket registrations.',
      'Coordinated volunteers across event operations and speaker sessions.',
    ],
    skills: ['GTM Execution', 'Event Ops', 'Volunteer Leadership'],
    outcome: '100% ticket occupancy with seamless delivery for 300+ attendees.',
  },
  {
    id: 'scaler',
    index: '09',
    company: 'Scaler',
    designation: 'Technical Content Reviewer & Publisher',
    type: 'Business & Startups',
    badge: 'Freelance',
    duration: 'Dec ’22 – Mar ’24',
    location: 'Remote',
    description: 'Technical content QA, SEO refinement, and publishing workflow optimization for engineering learners.',
    responsibilities: [
      'Reviewed and published 400+ technical learning modules.',
      'Streamlined personal editing and publishing process while maintaining quality standards.',
    ],
    skills: ['Technical Review', 'SEO', 'Process Optimization'],
    outcome: 'Reduced personal editing and publishing time by ~25%.',
  },
  {
    id: 'gdsc',
    index: '10',
    company: 'Google Developer Student Club (GDSC)',
    designation: 'Social Media Lead',
    type: 'Leadership & Community',
    badge: 'Leadership',
    duration: 'Aug ’22 – Aug ’23',
    location: 'Prayagraj',
    description: 'Selected among 60+ applicants to lead a 4-member volunteer team driving campus technical events.',
    responsibilities: [
      'Drove full execution of 15+ technical campus events and outreach campaigns.',
      'Resolved volunteer coordination conflicts with equitable task allocation.',
    ],
    skills: ['Team Leadership', 'Communication', 'Execution'],
    outcome: '100% delivery within 24 hours across 15+ events.',
  },
  {
    id: 'shivam-handloom',
    index: '11',
    company: 'Shivam Handloom (Family Wholesale Business)',
    designation: 'Business Operations, Sales Forecasting & Supply Chain',
    type: 'Business & Startups',
    badge: 'Ongoing',
    duration: '2020 – Present',
    location: 'Madhubani',
    description: 'Hands-on operational ownership across SKU forecasting, credit cycles, and business expansion.',
    responsibilities: [
      'Forecasted demand across 600+ SKUs using retailer insights and seasonal trends.',
      'Shortened retailer payment cycles via flexible credit terms to free working capital.',
      'Supported 250 sq. ft. facility expansion and 50+ SKU diversification.',
    ],
    skills: ['Demand Forecasting', 'Supply Chain', 'Working Capital', 'Sales'],
    outcome: '~25% revenue growth (~₹24L → ₹30L), ~₹3L cash freed, ~₹4L extra expansion sales.',
  },
];

export const EDUCATION = [
  {
    school: 'Masters’ Union',
    degree: 'PGP in Human Resources & Organizational Strategy',
    note: 'Awarded the Pankaj Bansal Scholarship for Young Leaders',
    duration: '2026 – Present',
    location: 'Gurugram',
  },
  {
    school: 'University of Allahabad',
    degree: 'B.Tech — Computer Science & Engineering',
    note: '8.6 / 10 (Top 5% of batch) · Media Lead, Google DSC (1/200+ students)',
    duration: '2021 – 2025',
    location: 'Prayagraj',
  },
  {
    school: 'Sanskar Bharti Global School',
    degree: 'CBSE Class XII & Class X',
    note: 'Foundational schooling in Mithila',
    duration: '2018 – 2020',
    location: 'Madhubani',
  },
];

export const SKILL_NODES: SkillNode[] = [
  // Business & Strategy (Cluster 01)
  { id: 'bs-1', name: 'Business Strategy', shortLabel: 'Biz\nStrategy', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Breaking ambiguous business goals into structured priorities, trade-offs, and measurable execution plans.', appliedIn: 'Thynaa 0 → 1 pilot & Shivam Handloom expansion', q: 0, r: 0 },
  { id: 'bs-2', name: 'Growth Strategy', shortLabel: 'Growth\nStrategy', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Designing acquisition funnels, community touchpoints, and retention loops grounded in customer behavior.', appliedIn: 'Thynaa community growth & Be-Quirky launch', q: 1, r: 0 },
  { id: 'bs-3', name: 'Go-to-Market Execution', shortLabel: 'GTM\nExecution', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Taking offerings from zero to active buyers through channel testing, messaging, and disciplined follow-through.', appliedIn: 'Thynaa pilot launch & DevFest Prayagraj (10+ colleges)', q: 0, r: 1 },
  { id: 'bs-4', name: 'Business Development', shortLabel: 'Biz\nDev', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Building outreach pipelines, retail relationships, and new revenue opportunities.', appliedIn: 'Shivam Handloom diversification & trial demos', q: 1, r: 1 },
  { id: 'bs-5', name: 'Customer Acquisition', shortLabel: 'Customer\nAcq.', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Converting cold prospects into first-time users via workshops, demos, and targeted campaigns.', appliedIn: '300-family pilot & 600+ workshop prospects', q: 2, r: 0 },
  { id: 'bs-6', name: 'Market Research', shortLabel: 'Market\nResearch', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Synthesizing field observations, competitor patterns, and user queries to surface opportunities.', appliedIn: 'Google Search Lab & Thynaa buyer profiling', q: 0, r: 2 },
  { id: 'bs-7', name: 'Customer Insights', shortLabel: 'Customer\nInsights', category: 'Business & Strategy', clusterCode: '01 · BIZ', description: 'Turning qualitative interviews and purchase records into crisp pain-point segments.', appliedIn: '500+ insights across 10+ Thynaa workshops', q: 1, r: 2 },

  // Operations & Management (Cluster 02)
  { id: 'op-1', name: 'Operations Management', shortLabel: 'Ops\nMgmt', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Running daily service workflows reliably under changing volume and tight deadlines.', appliedIn: 'ISKCON Mahakumbh 630+ accommodations', q: 0, r: 0 },
  { id: 'op-2', name: 'Process Optimization', shortLabel: 'Process\nOpt.', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Identifying bottlenecks in repetitive workflows and building lighter checklists or trackers.', appliedIn: 'Scaler (~25% faster) & complaint tracker', q: 1, r: 0 },
  { id: 'op-3', name: 'Stakeholder Management', shortLabel: 'Stake-\nholders', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Aligning founders, volunteers, departments, and guests around clear expectations and updates.', appliedIn: 'ISKCON, Thynaa founders & Art of Living', q: 0, r: 1 },
  { id: 'op-4', name: 'Vendor Coordination', shortLabel: 'Vendor\nCoord.', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Coordinating suppliers, schedules, and credit terms to maintain continuity and cash flow.', appliedIn: 'Shivam Handloom wholesale operations', q: 1, r: 1 },
  { id: 'op-5', name: 'Demand Forecasting', shortLabel: 'Demand\nForecast', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Estimating seasonal SKU movement from historical demand and retailer conversations.', appliedIn: '600+ SKUs forecasted at Shivam Handloom', q: 2, r: 0 },
  { id: 'op-6', name: 'CRM Management', shortLabel: 'CRM\nMgmt', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Tracking customer histories and segmenting non-subscribers for timely follow-ups.', appliedIn: 'Zoho CRM cross-sell outreach at Thynaa', q: 0, r: 2 },
  { id: 'op-7', name: 'Project Management', shortLabel: 'Project\nMgmt', category: 'Operations & Management', clusterCode: '02 · OPS', description: 'Keeping multi-person initiatives moving with equitable tasks, crisp deadlines, and ownership.', appliedIn: 'GDSC (15+ events), DevFest & Be-Quirky', q: 1, r: 2 },

  // Data & Analytics (Cluster 03)
  { id: 'da-1', name: 'Microsoft Excel', shortLabel: 'Excel', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Structured spreadsheets, pivot analysis, trackers, and operational forecasting models.', appliedIn: 'Trainity projects & Shivam Handloom SKU logs', q: 0, r: 0 },
  { id: 'da-2', name: 'SQL', shortLabel: 'SQL', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Writing relational queries to extract, join, and slice multi-table operational datasets.', appliedIn: 'Trainity analytics briefs (20+ datasets)', q: 1, r: 0 },
  { id: 'da-3', name: 'Python', shortLabel: 'Python', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Data cleaning, exploratory analysis, and quick automation scripts rooted in a B.Tech CSE foundation.', appliedIn: 'Trainity projects & CSE coursework', q: 0, r: 1 },
  { id: 'da-4', name: 'Power BI', shortLabel: 'Power BI', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Building clean interactive dashboards that turn raw numbers into readable business views.', appliedIn: '8 interactive dashboards at Trainity', q: 1, r: 1 },
  { id: 'da-5', name: 'Data Analysis', shortLabel: 'Data\nAnalysis', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Connecting trends, anomalies, and segments directly back to practical operating decisions.', appliedIn: 'Trainity (97% score) & CRM segmentation', q: 2, r: 0 },
  { id: 'da-6', name: 'KPI Tracking', shortLabel: 'KPI\nTracking', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Defining lightweight metrics that keep teams focused on throughput, resolution, and conversion.', appliedIn: 'Complaint resolution tracker & pilot conversion', q: 0, r: 2 },
  { id: 'da-7', name: 'Dashboarding', shortLabel: 'Dash-\nboards', category: 'Data & Analytics', clusterCode: '03 · DATA', description: 'Designing uncluttered visual summaries tailored for non-technical stakeholders.', appliedIn: 'Trainity BI deliverables', q: 1, r: 2 },

  // Technology & Digital (Cluster 04)
  { id: 'td-1', name: 'Technical Content Review', shortLabel: 'Tech\nReview', category: 'Technology & Digital', clusterCode: '04 · TECH', description: 'Auditing engineering tutorials and documentation for technical clarity, accuracy, and learner flow.', appliedIn: '400+ modules published at Scaler', q: 0, r: 0 },
  { id: 'td-2', name: 'SEO', shortLabel: 'SEO', category: 'Technology & Digital', clusterCode: '04 · TECH', description: 'Structuring headlines, intent alignment, and metadata so content surfaces accurately for learners.', appliedIn: 'Scaler publishing & Google Search Lab', q: 1, r: 0 },
  { id: 'td-3', name: 'Canva', shortLabel: 'Canva', category: 'Technology & Digital', clusterCode: '04 · TECH', description: 'Creating crisp event collateral, social creatives, and quick presentation decks.', appliedIn: 'GDSC Social Media Lead & workshop assets', q: 0, r: 1 },
  { id: 'td-4', name: 'Digital Tools', shortLabel: 'Digital\nTools', category: 'Technology & Digital', clusterCode: '04 · TECH', description: 'Comfortable assembling modern productivity, CRM, and AI-assisted workflows quickly.', appliedIn: 'Daily startup execution & rapid prototyping', q: 1, r: 1 },
  { id: 'td-5', name: 'Basic Technical Understanding', shortLabel: 'Tech\nFound.', category: 'Technology & Digital', clusterCode: '04 · TECH', description: 'B.Tech CSE grounding that helps bridge conversations smoothly between business and engineering teams.', appliedIn: 'University of Allahabad (8.6/10) & Scaler', q: 0, r: 2 },
];

export const ABOUT_CYCLE = [
  { key: 'THINK', title: 'Think', desc: 'Frame the real problem before jumping to solutions. Question assumptions and map constraints.' },
  { key: 'BUILD', title: 'Build', desc: 'Start lean and practical — trackers, scripts, pilots, or SOPs that get things moving fast.' },
  { key: 'TEST', title: 'Test', desc: 'Put work in front of real users, families, or teams and watch where friction actually shows up.' },
  { key: 'LEARN', title: 'Learn', desc: 'Capture field feedback honestly, examine the numbers, and refine what didn’t land.' },
  { key: 'SCALE', title: 'Scale', desc: 'Turn what works into repeatable systems others can run reliably beyond day one.' },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ctf',
    metric: 'TOP 5',
    denominator: '1,000+ participants',
    title: 'Capture the Flag (CTF) Security Contest',
    detail: 'University-level cybersecurity problem-solving competition.',
  },
  {
    id: 'infosec',
    metric: 'TOP 100',
    denominator: '5,000+ applicants',
    title: 'Information Security Conference Scholarship',
    detail: 'Selected nationally for scholarship funding and conference attendance.',
  },
  {
    id: 'hackathon',
    metric: '1ST',
    denominator: '1,000+ participants',
    title: 'One-Night Website Development Hackathon',
    detail: 'Led a 4-member team from idea to working product overnight.',
  },
  {
    id: 'aptitude',
    metric: '3RD',
    denominator: '3,000+ participants',
    title: 'University-Level Aptitude Competition',
    detail: 'Analytical reasoning podium finish at the annual college fest.',
  },
];
