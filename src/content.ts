import profileData from "./data/profile.json";
import laamDashboard from "./assets/work/laam-dashboard/dashboard.webp";
import laamFiltered from "./assets/work/laam-dashboard/filtered.webp";
import laamInsights from "./assets/work/laam-dashboard/product-insights.webp";
import fiscalflowHome from "./assets/work/fiscalflow/home.webp";
import fiscalflowWorkspace from "./assets/work/fiscalflow/workspace.webp";
import fiscalflowSettings from "./assets/work/fiscalflow/settings.webp";
import fiscalflowAudit from "./assets/work/fiscalflow/audit-review.webp";
import fiscalflowDemo from "./assets/work/fiscalflow/demo.mp4";
import fiscalflowDemoPoster from "./assets/work/fiscalflow/demo-poster.jpg";
import xrefRequests from "./assets/work/xref/requests.png";
import xrefCandidate from "./assets/work/xref/candidate.png";
import xrefCandidateSurveys from "./assets/work/xref/candidate-surveys.png";
import xrefCreateSend from "./assets/work/xref/create-send.png";
import xrefMobileCollect from "./assets/work/xref/mobile-collect.png";
import xrefReviewReport from "./assets/work/xref/review-report.png";
import xrefInsights from "./assets/work/xref/insights-enps.png";
import cheetayDemo from "./assets/work/cheetay/demo.mp4";
import cheetayDemoPoster from "./assets/work/cheetay/demo-poster.jpg";
import cheetayServices from "./assets/work/cheetay/services-hero.webp";
import cheetayHome from "./assets/work/cheetay/home.png";
import cheetayCart from "./assets/work/cheetay/cart.png";
import cheetayCheckout from "./assets/work/cheetay/checkout.png";
import cheetayProcessing from "./assets/work/cheetay/processing.png";
import cheetayRewards from "./assets/work/cheetay/rewards.png";
import cheetayMissions from "./assets/work/cheetay/missions.png";
import cheetayShopWin from "./assets/work/cheetay/shop-win.png";

export const profile = profileData;

export type DayVisual = "standup" | "plan" | "code" | "ai" | "review" | "deploy";

export type DayBeat = {
  id: string;
  time: string;
  /** Minutes since midnight, drives the clock. */
  minutes: number;
  title: string;
  body: string;
  visual: DayVisual;
  tech?: string[];
};

export const dayInLife: DayBeat[] = [
  {
    id: "standup",
    time: "09:30",
    minutes: 9 * 60 + 30,
    title: "Standup",
    body: "Quick sync. What shipped, what is blocked, what is next. I pick up the ticket that moves the product most and move it to In progress.",
    visual: "standup",
  },
  {
    id: "plan",
    time: "10:00",
    minutes: 10 * 60,
    title: "Deep work: planning",
    body: "Phone away. I sketch the FastAPI endpoints, the data model and the failure cases before writing code. A short design note saves a long review.",
    visual: "plan",
    tech: ["FastAPI", "Django"],
  },
  {
    id: "build",
    time: "12:30",
    minutes: 12 * 60 + 30,
    title: "Building",
    body: "Small commits, tests alongside. Python on the backend, React on the front, wired through typed contracts.",
    visual: "code",
    tech: ["Python", "React"],
  },
  {
    id: "ai",
    time: "14:00",
    minutes: 14 * 60,
    title: "AI pipeline",
    body: "Debugging a LangGraph agent or a RAG pipeline. I trace a bad answer back to retrieval, fix the chunking, then re-run the eval set.",
    visual: "ai",
    tech: ["LangGraph", "RAG", "LangChain"],
  },
  {
    id: "review",
    time: "16:00",
    minutes: 16 * 60,
    title: "PR review",
    body: "I review teammates' pull requests with specific, kind comments, then address the ones on mine.",
    visual: "review",
  },
  {
    id: "deploy",
    time: "17:30",
    minutes: 17 * 60 + 30,
    title: "Deploy",
    body: "Merge, let CI run the checks, watch the rollout and the logs. If something looks off, I roll back first and investigate after.",
    visual: "deploy",
    tech: ["CI/CD"],
  },
];

export type ArchitectureNode = {
  id: string;
  label: string;
  detail: string;
};

export type CaseArchitecture = {
  summary: string;
  flow: string;
  nodes: ArchitectureNode[];
};

export type CaseScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type CaseVideo = {
  src: string;
  caption: string;
  poster?: string;
  playbackRate?: number;
  orientation?: "landscape" | "portrait";
};

export type WorkCase = {
  id: string;
  title: string;
  context: string;
  status?: string;
  outcomes: string[];
  tech: string;
  href?: string;
  video?: CaseVideo;
  screenshots?: CaseScreenshot[];
  architecture?: CaseArchitecture;
};

export const selectedWork: WorkCase[] = [
  {
    id: "memogent",
    title: "MemogentAI (FiscalFlow)",
    context: "AI-powered financial due diligence from Excel databooks",
    outcomes: [
      "Built an Excel-first ingest and RAG pipeline that audits spreadsheets, extracts tables, and indexes evidence for grounded generation.",
      "Orchestrated multi-section FDD report generation with LangChain and LangGraph: plan, draft, persona review, and quality gates before assembly.",
      "Designed human-in-the-loop approve / edit / reject interrupts so analysts stay in control of every critical step.",
    ],
    tech: "Python · FastAPI · LangChain · LangGraph · LanceDB · RAG · React · Tauri",
    href: "https://github.com/FiscalFlowHQ/fiscalflow-ui",
    video: {
      src: fiscalflowDemo,
      poster: fiscalflowDemoPoster,
      caption: "Desktop walkthrough — FiscalFlow FDD workspace",
    },
    screenshots: [
      {
        src: fiscalflowHome,
        alt: "FiscalFlow desktop home with New FDD run and sessions list",
        caption: "Home — start a new FDD run",
      },
      {
        src: fiscalflowWorkspace,
        alt: "FiscalFlow run workspace with pipeline, chat, databook upload, and composer",
        caption: "Workspace — pipeline, chat, and composer",
      },
      {
        src: fiscalflowSettings,
        alt: "FiscalFlow settings for API connection and LLM providers",
        caption: "Settings — API connection and providers",
      },
      {
        src: fiscalflowAudit,
        alt: "FiscalFlow Excel Auditor review mode for spreadsheet errors",
        caption: "Excel Auditor — review and fix errors",
      },
    ],
    architecture: {
      summary:
        "Local-first desktop app plus FastAPI engine: upload a databook, retrieve evidence, generate sections with gated review, then export the report.",
      flow: "Workspace → API → Ingest & RAG → Document orchestrator → Section engine ↔ Human-in-the-loop → Assemble & export",
      nodes: [
        {
          id: "desktop",
          label: "Desktop Workspace",
          detail:
            "Tauri + React run UI: upload databooks, watch SSE progress on a pipeline rail, review drafts and evidence, then export Markdown / PPTX / PDF.",
        },
        {
          id: "api",
          label: "API Gateway",
          detail:
            "FastAPI sessions and documents over REST, plus SSE streams. Pure transport: the graph owns generation; the API validates, streams, and resumes HITL.",
        },
        {
          id: "ingest",
          label: "Ingest & RAG",
          detail:
            "Audit Excel for reference errors, extract tables into a structured catalog, then embed chunks into a local LanceDB hybrid store (dense + BM25).",
        },
        {
          id: "orchestrator",
          label: "Document Orchestrator",
          detail:
            "Outer LangGraph on LangChain: global plan, sequential section loop, cross-section review, and final document assembly with durable state keyed by thread.",
        },
        {
          id: "section",
          label: "Section Engine",
          detail:
            "Inner chain per section: retrieve → compress evidence → outline → draft → multi-persona critique → polish → claims → quality gate.",
        },
        {
          id: "hitl",
          label: "Human-in-the-Loop",
          detail:
            "Gated plan and review interrupts at global, section, and step tiers. One resume contract: approve, edit, or reject, then the stream continues.",
        },
      ],
    },
  },
  {
    id: "laam-analytics",
    title: "LAAM Analytics",
    context:
      "Buyer-behaviour analytics for a fashion marketplace — server-side SQL aggregates with a React dashboard",
    outcomes: [
      "Built a Django API that computes every aggregate in SQLite (sales over time, top products/brands, market-basket co-occurrence with confidence and lift) — the browser never receives raw order rows.",
      "Shipped a filterable React dashboard with half-open date ranges, brand drill-down, paginated products, and a product-insights drawer for frequently-bought-together analysis.",
      "Documented measured query performance (EXPLAIN + timings), caching, Docker Compose, and 122 backend tests pinned to independently verified seed numbers.",
    ],
    tech: "Django · DRF · SQLite · React · Vite · TypeScript · TanStack Query · Recharts · Docker",
    href: "https://github.com/ansab-rehman/buyer-analytics",
    screenshots: [
      {
        src: laamDashboard,
        alt: "LAAM Analytics overview with KPIs, sales chart, top brands and products",
        caption: "Overview — KPIs, sales over time, brands, and products",
      },
      {
        src: laamFiltered,
        alt: "LAAM Analytics filtered to Junaid Jamshed for Oct 2025–Mar 2026",
        caption: "Brand drill-down with a date range",
      },
      {
        src: laamInsights,
        alt: "Product insights drawer showing frequently bought together with lift",
        caption: "Product insights — co-purchases, confidence, and lift",
      },
    ],
  },
  {
    id: "cheetay-admin",
    title: "Cheetay Admin App",
    context: "Internal operations platform · Cheetay Logistics",
    outcomes: [
      "Built a centralized admin for products, inventory, deals, CMS content, and operational workflows.",
      "Gave marketing and operations teams a single surface for day-to-day control instead of fragmented tools.",
    ],
    tech: "Django · Jinja · AJAX · Python · CSS · JS · HTML5",
  },
  {
    id: "sentiment",
    title: "Sentiment Analysis System",
    context: "Social media sentiment classification tool",
    outcomes: [
      "Retrieved and classified tweets and social posts as positive, negative, or neutral with NLP techniques.",
      "Surfaced trend insights so teams could read public sentiment without manual review.",
    ],
    tech: "Python · Django · NLP",
  },
];

export type TenureEntry = {
  id: string;
  range: string;
  company: string;
  title: string;
  summary?: string;
  linesHeading?: string;
  lines: string[];
  website?: string;
  /** Optional Visit website button color (hex). */
  websiteAccent?: string;
  video?: CaseVideo;
  screenshots?: CaseScreenshot[];
  galleryOrientation?: "landscape" | "portrait";
};

export const tenure: TenureEntry[] = [
  {
    id: "synora-tenure",
    range: "2026 — Present",
    company: "Synora Digitals",
    title: "Co-Founder",
    website: "https://synoradigitals.com/",
    summary:
      "Synora Digitals builds AI automation pipelines, custom internal tooling, and scalable workflow integrations that eliminate operational overhead for growing businesses.",
    linesHeading: "What I lead & build:",
    lines: [
      "System Architecture: Co-leading technical strategy, backend infrastructure, and API development for client builds.",
      "AI & Automations: Designing autonomous workflow agents and integration pipelines that automate complex operations.",
      "Client Delivery: Translating business requirements into production-grade software shipped on fast turnaround cycles.",
    ],
  },
  {
    id: "xref-tenure",
    range: "Dec 2023 to Present",
    company: "Xref",
    title: "Full Stack Engineer",
    website: "https://www.xref.com/",
    summary:
      "Xref is a SaaS HR technology company that helps organizations make better hiring decisions through automated reference checks, background screening, and recruitment workflow solutions. Its platform streamlines candidate verification, improves hiring efficiency, and helps employers reduce hiring risk.",
    linesHeading: "What I shipped:",
    lines: [
      "Led feature delivery and critical issue resolution across enterprise and recruiter platforms, improving product stability and enterprise workflow support.",
      "Increased automated test coverage from 45% to 80% across the Django backend and Angular frontend.",
      "Built AI-powered summaries in reference-check workflows to improve readability and cut manual review effort.",
      "Integrated a knowledge-base chatbot for internal information retrieval and user assistance.",
    ],
    screenshots: [
      {
        src: xrefRequests,
        alt: "Xref Requests page listing reference checks with status badges",
        caption: "Requests — reference checks at a glance",
      },
      {
        src: xrefCandidate,
        alt: "Xref candidate profile for Catherine Horne with survey activity",
        caption: "People — candidate profile and survey history",
      },
      {
        src: xrefCandidateSurveys,
        alt: "Xref candidate detail with expanded reference survey coverage",
        caption: "Candidate detail — reference coverage and referees",
      },
      {
        src: xrefCreateSend,
        alt: "Xref how it works create and send reference request flow",
        caption: "Create and send — recipients, survey, and settings",
      },
      {
        src: xrefMobileCollect,
        alt: "Xref mobile screens for adding references and answering questions",
        caption: "Collect — candidate and referee mobile flow",
      },
      {
        src: xrefReviewReport,
        alt: "Xref reference report with coverage, sentiment, and turnaround metrics",
        caption: "Review — reference report and sentiment",
      },
      {
        src: xrefInsights,
        alt: "Xref Insights dashboard showing Employee Net Promoter Score",
        caption: "Insights — Employee Net Promoter Score",
      },
    ],
  },
  {
    id: "cheetay-tenure",
    range: "Mar 2021 to Dec 2023",
    company: "Cheetay Logistics",
    title: "Software Engineer",
    summary:
      "Cheetay is a Pakistan-based on-demand delivery and e-commerce platform that provides food delivery, grocery delivery, and logistics services. It connects customers with restaurants and retailers through a mobile app while enabling businesses to efficiently manage online orders and last-mile deliveries.",
    linesHeading: "What I shipped:",
    lines: [
      "Delivered Elasticsearch indexing/search APIs, Redis caching, and Celery automation that cut latency in critical paths.",
      "Integrated Bank Alfalah payment gateway and production monitoring with Sentry and Elastic APM.",
      "Maintained backward-compatible APIs across logistics and ERP workflows.",
      "Built internal dashboards with Django templates and AJAX for operational management.",
    ],
    video: {
      src: cheetayDemo,
      poster: cheetayDemoPoster,
      caption: "Cheetay app walkthrough — grocery, cart, and checkout",
      playbackRate: 1.3,
      orientation: "portrait",
    },
    galleryOrientation: "portrait",
    screenshots: [
      {
        src: cheetayServices,
        alt: "Cheetay promotional graphic showing grocery, food, pharma, gifts, and donate services",
        caption: "Services — grocery, food, pharma, gifts, donate",
      },
      {
        src: cheetayHome,
        alt: "Cheetay home screen with service categories and promotions",
        caption: "Home — service categories and promos",
      },
      {
        src: cheetayCart,
        alt: "Cheetay grocery cart with cleaning products and checkout",
        caption: "Cart — grocery basket and subtotal",
      },
      {
        src: cheetayCheckout,
        alt: "Cheetay checkout screen with fees, address, and slide to order",
        caption: "Checkout — fees, address, and payment",
      },
      {
        src: cheetayProcessing,
        alt: "Cheetay order processing screen with estimated time",
        caption: "Order processing — confirmation wait",
      },
      {
        src: cheetayRewards,
        alt: "Cheetay rewards and VIP treats dashboard",
        caption: "Rewards — VIP treats and bazaar",
      },
      {
        src: cheetayMissions,
        alt: "Cheetay missions screen with Reckitt brand challenges",
        caption: "Missions — gamified purchase challenges",
      },
      {
        src: cheetayShopWin,
        alt: "Cheetay Shop and Win promotional banner",
        caption: "Campaign — Shop & Win",
      },
    ],
  },
];

export const craft = {
  intro:
    "I work across the stack when the product needs it: APIs that stay maintainable, frontends that stay clear, and AI pipelines that earn trust in production.",
  groups: [
    {
      label: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "SQL"],
    },
    {
      label: "Frameworks",
      items: ["Django", "FastAPI", "React", "Angular"],
    },
    {
      label: "AI & data",
      items: ["RAG", "LangChain", "LangGraph", "NLP", "OCR", "Elasticsearch", "Redis", "OpenPyXL"],
    },
    {
      label: "Cloud & ops",
      items: ["Docker", "AWS", "Celery", "Git", "Pytest", "Sentry", "DataDog"],
    },
  ],
} as const;

export type Testimonial = {
  id: string;
  name: string;
  title: string;
  quote: string;
  profileUrl: string;
  date: string;
  gender: "male" | "female";
};

export const testimonialsHref =
  "https://www.linkedin.com/in/ansabrehman/details/recommendations/";

export const testimonials: Testimonial[] = [
  {
    id: "imran-shahid",
    name: "Imran Shahid",
    title: "Director of Engineering at Xref",
    date: "April 2026",
    profileUrl: "https://www.linkedin.com/in/ishahid/",
    gender: "male",
    quote:
      "Ansab is an exceptional Full Stack Engineer who brings deep expertise in Python (Django) and Angular to every project. He communicates with clarity, maintains full transparency, and is a reliable, detail-oriented collaborator — a significant asset to any high-performing engineering team.",
  },
  {
    id: "sharon-blesson",
    name: "Sharon Blesson",
    title: "Chief Technical Officer @ Xref (ASX:XF1)",
    date: "March 2026",
    profileUrl: "https://www.linkedin.com/in/sharon-b-43585423/",
    gender: "female",
    quote:
      "He consistently delivered high-quality work across multiple projects, with strong skills in Angular, JavaScript, and Python, plus solid backend and DevOps practices. I’d strongly recommend him for any full-stack engineering role.",
  },
  {
    id: "david-lloyd",
    name: "David Lloyd",
    title: "Principal Software Engineer at Xref",
    date: "March 2026",
    profileUrl: "https://www.linkedin.com/in/david-lloyd-3a6b21b9/",
    gender: "male",
    quote:
      "I worked with Ansab at Xref for three years and saw him grow into one of the key developers on our team. He is a very capable full-stack developer and a hard worker who cares about shipping quality code.",
  },
  {
    id: "maricar-maandal",
    name: "Maricar Maandal",
    title: "Project Manager",
    date: "March 2026",
    profileUrl: "https://www.linkedin.com/in/maricar-maandal-b989709a/",
    gender: "female",
    quote:
      "Ansab consistently delivered high-quality work as a full-stack engineer across multiple projects. His proactive mindset and commitment made him a valued member of the team.",
  },
  {
    id: "dean-pillon",
    name: "Dean Pillon",
    title: "Project Manager",
    date: "December 2024",
    profileUrl: "https://www.linkedin.com/in/dean-pillon-009762195/",
    gender: "male",
    quote:
      "Ansab is an exceptional developer with a professional approach and a strong commitment to quality. His problem-solving skills and dedication ensure outstanding results.",
  },
];
