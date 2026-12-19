export type ProjectCategory = 'backend' | 'security';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface PortfolioProject {
  id:
    | 'job-tracker-api'
    | 'bank-account-system'
    | 'ethernaut-security-research'
    | 'smart-contract-protocols';
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured?: boolean;
  metric: string;
  stack: string[];
  summary: string;
  architectureLayers: string[];
  details: {
    heading: string;
    body: string;
  }[];
  primaryUrl: string;
  primaryLinkLabel: string;
  extraLinks?: ProjectLink[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl: string;
  credentialLabel: string;
}

export interface VolunteerPhase {
  role: string;
  duration: string;
  scope: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Samyak Narnaware',
  role: 'Software Engineer',
  location: 'Mumbai, India',
  headline: 'Backend systems built for correctness, security, and clarity.',
  subheadline:
    'Software engineer building Go and Python backends backed by PostgreSQL, Docker, and high-coverage test suites. Bringing vulnerability research discipline from 30+ smart contract exploits and 5+ years leading pre-release QA.',
  email: 'sammynarnaware@gmail.com',
  githubUrl: 'https://github.com/Sammmmx',
  linkedinUrl: 'https://www.linkedin.com/in/samyak-narnaware',
  resumeUrl: '/assets/aistudio/Samyak_s_Resume_SE_1_ebe67dee.pdf',
  resumeFileName: 'Samyak_Narnaware_Resume.pdf',
};

export const PROOF_METRICS = [
  {
    value: '~90%',
    label: 'PostgreSQL & Go test coverage',
    context: 'Unit, HTTP handler & integration suites',
  },
  {
    value: '30+',
    label: 'Ethernaut exploits documented',
    context: 'Reentrancy, access control & DoS fixes',
  },
  {
    value: '200+',
    label: 'Smart contract unit tests',
    context: 'Slither-verified w3-kit & Solidity protocols',
  },
  {
    value: '1.2B+',
    label: 'Visits on game led in QA',
    context: '5+ yrs · 30+ tester team at CTStudios',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'job-tracker-api',
    index: 'A',
    title: 'Job Application Tracker API',
    subtitle: 'Layered REST backend in Go with PostgreSQL, CI & Docker',
    category: 'backend',
    categoryLabel: 'Backend Systems',
    featured: true,
    metric: '~90% test coverage',
    stack: ['Go', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
    summary:
      'Production-structured REST API for tracking job applications with multi-field filtering, pagination, parameterized SQL, panic recovery, graceful shutdown, and automated PostgreSQL integration testing.',
    architectureLayers: [
      'HTTP Handler & Middleware',
      'Service Interface Layer',
      'Repository (database/sql)',
      'PostgreSQL + Migrations',
    ],
    details: [
      {
        heading: 'API & Querying',
        body: 'Full CRUD plus partial updates (PATCH) with filtering across company, role, status, job type, and date ranges alongside cursor-safe pagination.',
      },
      {
        heading: 'Layered Architecture',
        body: 'Separated cleanly into handler, service, and repository packages. The service depends on a repository interface, enabling fast unit testing with an in-memory fake.',
      },
      {
        heading: 'Security & Edge Cases',
        body: 'Enforces strict input validation, parameterized SQL queries, request body size limits, wrapped Go errors mapped to consistent JSON responses, structured logging, panic-recovery middleware, environment-based config, and graceful shutdown.',
      },
      {
        heading: 'Testing & CI/CD',
        body: 'Reaches ~90% coverage across unit, HTTP handler, and real PostgreSQL integration tests. GitHub Actions runs go fmt, go vet, build, and race-detector tests against Postgres, paired with versioned golang-migrate schemas and one-command Docker Compose startup.',
      },
    ],
    primaryUrl: 'https://github.com/Sammmmx/Job-Application-Tracker',
    primaryLinkLabel: 'View Repository',
  },
  {
    id: 'bank-account-system',
    index: 'B',
    title: 'Bank Account System',
    subtitle: 'Object-oriented terminal ledger with atomic Decimal transfers',
    category: 'backend',
    categoryLabel: 'Backend Systems',
    featured: false,
    metric: 'All-or-nothing transfers',
    stack: ['Python', 'OOP', 'Decimal', 'Dataclasses'],
    summary:
      'Composition-driven terminal banking engine featuring polymorphic month-end processing, strict Decimal arithmetic with banker’s rounding, and atomic money transfers backed by custom domain exceptions.',
    architectureLayers: [
      'Bank & Customer Composition',
      'Abstract Account Base',
      'Savings & Checking Subclasses',
      'Immutable Statement Ledger',
    ],
    details: [
      {
        heading: 'Polymorphic Account Design',
        body: 'Built around an abstract Account base class with SavingsAccount (interest accrual, withdrawal cap) and CheckingAccount (overdraft limit, monthly fee). Month-end processing dispatches polymorphically with zero if/elif type switching.',
      },
      {
        heading: 'Exact Monetary Precision',
        body: 'Uses Python Decimal instead of floating-point numbers, explicitly rejecting inputs with extra decimal places rather than silently rounding them, while applying banker’s rounding to interest calculations.',
      },
      {
        heading: 'Atomic Transfers & Invariants',
        body: 'Validates both accounts and transfer amounts before mutating any state so refused transfers leave balances untouched. Custom exceptions derive from BankError and account balances remain private and read-only.',
      },
      {
        heading: 'Extensible Composition',
        body: 'Models Bank, Customer, Account, and Transaction through composition, recording every mutation into an account statement. Adding a new account type requires a single subclass with zero changes to Bank.',
      },
    ],
    primaryUrl: 'https://github.com/Sammmmx/Banking-system',
    primaryLinkLabel: 'View Repository',
  },
  {
    id: 'ethernaut-security-research',
    index: 'C',
    title: 'Ethernaut Exploits & Aave v4 Bounty',
    subtitle: 'Smart contract vulnerability research & attack documentation',
    category: 'security',
    categoryLabel: 'Security & Smart Contracts',
    featured: false,
    metric: '30+ exploits analyzed',
    stack: ['Solidity', 'Foundry', 'Security Research', 'Sherlock'],
    summary:
      'Systematic exploitation and remediation writeups across 30+ OpenZeppelin Ethernaut challenges—covering reentrancy, access control, and denial-of-service—alongside participation in the Aave Labs v4 Open Bounty on Sherlock.',
    architectureLayers: [
      'Attack Surface Analysis',
      'Exploit Proof-of-Concept',
      'Invariant Verification',
      'Hardened Remediation',
    ],
    details: [
      {
        heading: '30+ Ethernaut Challenges',
        body: 'Analyzed and exploited over thirty OpenZeppelin Ethernaut contracts spanning reentrancy, broken access control, storage collisions, delegatecall pitfalls, and denial-of-service vectors.',
      },
      {
        heading: 'Attack-to-Fix Documentation',
        body: 'Documented every vulnerability’s root cause, step-by-step exploit mechanics, and concrete defensive pattern so each study translates directly into safer production architecture.',
      },
      {
        heading: 'Competitive Audit Exposure',
        body: 'Participated in the Aave Labs v4 Open Bounty on Sherlock, reviewing complex DeFi protocol mechanics through a threat-modeling and invariant-first lens.',
      },
    ],
    primaryUrl: 'https://github.com/Sammmmx/Ethernaut-Exploits',
    primaryLinkLabel: 'View Exploits Repo',
  },
  {
    id: 'smart-contract-protocols',
    index: 'D',
    title: 'Solidity Protocols & w3-kit Open Source',
    subtitle: 'Slither-verified contracts, MultiSig, Auctions & Staking',
    category: 'security',
    categoryLabel: 'Security & Smart Contracts',
    featured: true,
    metric: '200+ combined tests',
    stack: ['Solidity', 'Slither', 'Foundry', 'Hardhat'],
    summary:
      'Open-source contract contributions to w3-kit/contracts with 60+ unit tests and documentation, plus three end-to-end Solidity protocols—MultiSig Wallet, Nexus Auctions, and Artemis Staking—verified with 140+ tests.',
    architectureLayers: [
      'w3-kit Open Source (60+ Tests)',
      'MultiSig Wallet Governance',
      'Nexus Auctions Protocol',
      'Artemis Staking Vault',
    ],
    details: [
      {
        heading: 'Open-Source Contribution (w3-kit/contracts)',
        body: 'Contributed Slither-verified EVM contracts accompanied by 60+ unit tests and developer documentation to the open-source w3-kit/contracts library.',
      },
      {
        heading: 'MultiSig Wallet',
        body: 'Threshold-based multi-signature execution contract enforcing deterministic owner confirmations, replay safety, and clean authorization boundaries.',
      },
      {
        heading: 'Nexus Auctions & Artemis Staking',
        body: 'Engineered auction settlement and staking reward protocols in Solidity with over 140 automated tests across the protocol suite and static analysis validation via Slither.',
      },
    ],
    primaryUrl: 'https://github.com/Sammmmx/Open-Source-Contribution',
    primaryLinkLabel: 'Open Source Summary',
    extraLinks: [
      {
        label: 'w3-kit MultiSig',
        url: 'https://github.com/w3-kit/contracts/tree/main/evm/multisig',
      },
      {
        label: 'Nexus Auctions',
        url: 'https://github.com/Sammmmx/Nexus-Auctions',
      },
      {
        label: 'Artemis Staking',
        url: 'https://github.com/Sammmmx/Staking',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages & Tools',
    items: ['Python', 'Go (Golang)', 'Java', 'TypeScript', 'Solidity', 'VS Code', 'Foundry', 'Hardhat'],
  },
  {
    category: 'Backend Engineering',
    items: [
      'Go net/http',
      'REST API Design',
      'Layered Architecture',
      'Routing & Middleware',
      'JSON & Input Validation',
      'Wrapped Error Handling',
      'Context & Graceful Shutdown',
    ],
  },
  {
    category: 'Python & OOP',
    items: [
      'Abstraction & Polymorphism',
      'Inheritance & Encapsulation',
      'Composition Modeling',
      'Custom Exceptions',
      'Dunder Methods',
      'Dataclasses & Decimal',
    ],
  },
  {
    category: 'Databases',
    items: [
      'PostgreSQL',
      'SQL',
      'Go database/sql',
      'Parameterized Queries',
      'Migrations (golang-migrate)',
      'Pagination & Indexing',
    ],
  },
  {
    category: 'Security',
    items: [
      'Input Validation',
      'Parameterized Queries',
      'Request Size Limits',
      'Static Analysis (Slither)',
      'Vulnerability Research',
    ],
  },
  {
    category: 'Testing & DevOps',
    items: [
      'Docker & Docker Compose',
      'GitHub Actions (CI)',
      'Table-Driven Tests',
      'HTTP Handler Testing',
      'Integration Testing',
      'Git',
    ],
  },
  {
    category: 'AI Engineering Tools',
    items: [
      'Agentic IDEs (Antigravity, Cursor, Claude Code, Copilot)',
      'LLM APIs from Code',
      'Prompt Engineering',
      'Claude / ChatGPT / Gemini Workflows',
    ],
  },
];

export const VOLUNTEER_EXPERIENCE = {
  organization: 'CTStudios',
  product: 'The Mimic',
  platform: 'Roblox',
  scaleMetric: '1.2B+ Visits · 30+ Testers',
  totalTenure: '5+ Years Volunteer',
  summary:
    'Long-term volunteer contributor promoted from pre-release QA Tester to QA Lead for The Mimic—a flagship survival-horror title on Roblox with over 1.2 billion visits. Alongside 3 other QA Leads, I help oversee a 30+ member QA team. While manual product QA rather than code testing, this five-year commitment shaped my testing-first habits, structured bug reporting, people leadership, and confidentiality discipline.',
  phases: [
    {
      role: 'QA Lead',
      duration: '3+ Years · Current Role',
      scope: '30+ Tester Team Operations, Hiring Interviews & Confidentiality',
      highlights: [
        'Collaborate with 3 other QA Leads to supervise activity and evaluate performance across a 30+ member QA team during pre-release chapter cycles.',
        'Co-conduct annual hiring interviews alongside my 3 fellow QA Leads to vet and onboard reliable new testers.',
        'Manage high-trust confidentiality incidents including pre-release leak response and resolve internal QA team conflicts.',
      ],
    },
    {
      role: 'QA Tester',
      duration: '~2 Years · Initial Role',
      scope: 'Pre-Release Playtesting, Triage & Product Feedback',
      highlights: [
        'Playtested unreleased story chapters and developer updates prior to public launches to uncover gameplay and progression blockers.',
        'Authored clear, standardized bug reports and triaged reproducible issues directly for the game developer.',
        'Provided structured update feedback and gameplay feature suggestions to improve player experience ahead of launch.',
      ],
    },
  ] as VolunteerPhase[],
  transferableSignals: [
    {
      title: 'Sustained Ownership',
      detail: '5+ continuous years promoted into a 4-lead team guiding 30+ testers on a 1.2B+ visit title.',
    },
    {
      title: 'Confidentiality & Trust',
      detail: 'Hands-on experience managing pre-release leaks and sensitive unlaunched content.',
    },
    {
      title: 'Structured Bug Triage',
      detail: 'Habitual edge-case hunting and clear reproduction steps that carry into backend QA.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Amity University',
    period: '2024 – Dec 2026',
    note: 'Graduate computer science and software engineering coursework',
  },
  {
    degree: 'Bachelor of Arts (BA)',
    institution: 'Mumbai University IDOL',
    period: '2020 – 2023',
    note: 'Undergraduate degree completed in Mumbai',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Programming with Google Go Specialization (3 Courses)',
    issuer: 'Coursera · UC Irvine',
    credentialUrl: 'https://coursera.org/verify/specialization/8YY7V5UZGKYB',
    credentialLabel: 'Verify on Coursera',
  },
  {
    title: 'Google AI Fundamentals Certificate',
    issuer: 'Google · Credly',
    credentialUrl:
      'https://www.credly.com/badges/bd292d7d-09db-42b6-aff1-7ceca606200d/linked_in_profile',
    credentialLabel: 'Verify on Credly',
  },
  {
    title: 'Ethereum Blockchain Developer Bootcamp with Solidity',
    issuer: 'Udemy · SuperDataScience',
    credentialUrl:
      'https://www.udemy.com/certificate/UC-f413329d-8d8d-4238-b950-3040a9048b9f/',
    credentialLabel: 'Verify on Udemy',
  },
];
