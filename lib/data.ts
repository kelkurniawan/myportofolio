export const personalInfo = {
  name: "Michael",
  fullName: "Michael Kurniawan",
  roles: ["Quality Assurance Engineer", "Full-Stack Developer", "AI-Augmented Builder"],
  email: "michael.kurniawann21@gmail.com",
  phone: "+62 857-9487-0825",
  location: "Jakarta, Indonesia",
  linkedin: "https://linkedin.com/in/kelkurniawan",
  github: "https://github.com/kelkurniawan",
  summary:
    "Results-driven QA Engineer and Full-Stack Developer with hands-on experience in end-to-end software quality assurance for fintech products. Skilled in test automation, API testing, CI/CD pipeline management, and UAT lifecycle governance. Additionally builds production-grade full-stack applications independently — bridging technical and business teams across fintech, SaaS, and capital markets domains.",
};

export const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "2", label: "SaaS Products Built" },
  { value: "3", label: "Companies" },
  { value: "20+", label: "Tech Stack" },
];

export const skillGroups = [
  {
    category: "Test Automation",
    icon: "FlaskConical",
    color: "from-violet-500 to-purple-600",
    items: ["Playwright", "JMeter", "Katalon Studio", "Manual Testing", "TDD", "Performance Testing"],
  },
  {
    category: "API & QA Methods",
    icon: "Zap",
    color: "from-cyan-500 to-blue-600",
    items: ["Postman", "REST API", "Swagger/OpenAPI", "SIT", "UAT", "Regression Testing"],
  },
  {
    category: "Frontend Development",
    icon: "Monitor",
    color: "from-blue-500 to-indigo-600",
    items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vite"],
  },
  {
    category: "Backend Development",
    icon: "Server",
    color: "from-emerald-500 to-teal-600",
    items: ["FastAPI (Python)", "Node.js / Express", "SQLAlchemy", "Prisma", "Pydantic v2"],
  },
  {
    category: "Databases",
    icon: "Database",
    color: "from-orange-500 to-amber-600",
    items: ["PostgreSQL", "pgvector", "MySQL", "SQLite", "Supabase", "Redis"],
  },
  {
    category: "AI & LLM Integration",
    icon: "Brain",
    color: "from-pink-500 to-rose-600",
    items: ["Claude API", "Gemini API", "OpenAI Embeddings", "Groq", "RAG Pipelines", "Streaming"],
  },
  {
    category: "CI/CD & DevOps",
    icon: "GitBranch",
    color: "from-indigo-500 to-violet-600",
    items: ["GitHub Actions", "Docker Compose", "Vercel", "Caddy", "Git", "CI/CD Pipeline"],
  },
  {
    category: "Payments & Auth",
    icon: "CreditCard",
    color: "from-teal-500 to-cyan-600",
    items: ["Stripe", "Xendit", "Supabase Auth", "Clerk", "MFA / OTP", "JWT"],
  },
  {
    category: "Infrastructure",
    icon: "Shield",
    color: "from-red-500 to-orange-600",
    items: ["SSH / Linux", "Fortinet WAF", "Sentry", "BullMQ", "Prometheus-ready APIs", "Log Monitoring"],
  },
];

export const experiences = [
  {
    company: "PT Sucor Sekuritas",
    location: "Jakarta, Indonesia",
    role: "Quality Assurance Engineer",
    period: "2023 – Present",
    current: true,
    description:
      "Leading QA operations for a top Indonesian securities firm — covering test automation, SIT/UAT governance, API testing, CI/CD pipeline maintenance, and AI-augmented workflows.",
    highlights: [
      "Design and execute test strategies: functional, regression, integration, and performance across IDX mock schedules",
      "Implement automated test suites using Playwright (E2E), JMeter (load), and Katalon Studio",
      "Own SIT gateway before UAT; govern full UAT lifecycle — coordination, defects, sign-off, and production approval",
      "Conduct API testing for E-IPO, RDN account openings (Mandiri, CIMB, MNC), and eForm third-party integrations",
      "Maintain CI/CD pipeline and monitor infrastructure via SSH, SQL, and Fortinet WAF",
      "Leverage Claude & Gemini AI to accelerate test case generation, bug analysis, and documentation",
    ],
    tags: ["Playwright", "JMeter", "Katalon", "Postman", "SQL", "CI/CD", "Figma", "Jira"],
  },
  {
    company: "PT Sistema Datapilar",
    location: "Jakarta, Indonesia",
    role: "Project Management Intern",
    period: "Sep 2022 – Mar 2023",
    current: false,
    description:
      "Contributed to enterprise identity management (CIAM ForgeRock) across all Agile SDLC phases from design to delivery.",
    highlights: [
      "Produced MoM, project logs, timelines, and WBS updates in Microsoft Project and Odoo",
      "Created use case and activity diagrams to visualize user requirements",
      "Prepared decision-support comparison documents for project leadership",
    ],
    tags: ["Agile", "Microsoft Project", "Odoo", "CIAM", "ForgeRock"],
  },
  {
    company: "PT Vidio Dot Com",
    location: "Jakarta, Indonesia",
    role: "Front-End Web Engineer Intern",
    period: "Feb 2022 – Jul 2022",
    current: false,
    description:
      "Shipped UI features for vidio.com and Vidio Lite in an Agile/TDD pair-programming environment using React.js.",
    highlights: [
      "Developed static campaign pages and implemented feature attribution for performance analysis",
      "Resolved UI bugs: color library, layout issues, and notification routing",
    ],
    tags: ["React.js", "Git", "Docker", "Linux", "Figma"],
  },
];

export const projects = [
  {
    id: 1,
    title: "SahamGue (IDX AI Trader)",
    subtitle: "Full-Stack AI Stock Analysis Platform",
    description:
      "Production-grade SaaS helping retail investors analyze IDX-listed stocks using multi-model AI. Built independently with full DevOps and deployment lifecycle.",
    longDescription:
      "Monorepo with React 19 frontend, Python FastAPI core API, and Node.js Express news microservice — all sharing a single PostgreSQL database behind Caddy reverse proxy. Features real-time market data, AI chart analysis, portfolio tracker with PnL, trade journal, watchlist alerts, and backtesting.",
    tags: ["React 19", "FastAPI", "Node.js", "PostgreSQL", "Docker", "Claude API", "Gemini API", "Xendit"],
    github: "https://github.com/kelkurniawan/idx-ai-trader--1-",
    live: null,
    status: "active",
    category: "SaaS Platform",
    highlights: [
      "Multi-model AI: Gemini 2.5 Pro for chart vision, Claude for news summarization, Groq for batch processing",
      "Full auth: Clerk OAuth + JWT + MFA (TOTP, Email OTP, WhatsApp OTP, SMS OTP)",
      "Payments: Xendit subscription billing (QRIS, VA, e-wallet) with webhook handling",
      "20+ table ERD across two ORM layers (SQLAlchemy + Prisma)",
    ],
  },
  {
    id: 2,
    title: "PropelRFP",
    subtitle: "AI-Powered RFP & Proposal Automation SaaS",
    description:
      "Multi-tenant SaaS enabling companies to win more contracts by automating proposal generation grounded in their winning history — built with Claude AI.",
    longDescription:
      "Next.js 16 App Router with TypeScript strict mode. Multi-tenant with per-org data isolation via Supabase RLS. Claude API for proposal drafting; OpenAI embeddings + pgvector for RAG-based knowledge retrieval. Stripe subscriptions + Playwright E2E tests.",
    tags: ["Next.js 16", "Claude API", "Supabase", "pgvector", "Stripe", "OpenAI Embeddings", "Playwright"],
    github: "https://github.com/kelkurniawan/propelrfp",
    live: null,
    status: "active",
    category: "SaaS Platform",
    highlights: [
      "Claude API (claude-sonnet) for proposal draft generation and section detection",
      "RAG pipeline: OpenAI embeddings (1,536-dim) + pgvector for knowledge retrieval",
      "Vercel Cron for document parse → chunk → embed pipeline",
      "Supabase Auth + Google OAuth + Stripe subscriptions with customer portal",
    ],
  },
];

export const education = [
  {
    school: "Universitas Bina Nusantara (BINUS)",
    location: "Jakarta, Indonesia",
    degree: "Bachelor of Information Technology",
    gpa: "3.50 / 4.00",
    period: "Aug 2019 – Jul 2024",
    highlights: [
      "Focused on Front-End Web Development, UI/UX Design, Project Management, and Business Technology",
      "Served as Freshman Partner mentor for incoming Binusian 2025 cohort",
    ],
  },
];

export const certifications = [
  {
    name: "Progate Node.js Web Development Path",
    issuer: "Progate",
    date: "May 2021",
    description: "HTML/CSS responsive design, JavaScript fundamentals, MySQL, and Node.js for web application development.",
  },
];
