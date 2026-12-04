/**
 * Services catalog for STIROX Technologies Pvt. Ltd.
 * Concise, scannable, business-first copy.
 */
export const services = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Core Engineering",
    icon: "Code2",
    shortDescription:
      "Software engineered around your exact workflows and scale.",
    seoTitle: "Custom Software Development Services | STIROX Technologies",
    seoDescription:
      "Custom software development services by STIROX Technologies. Scalable, secure platforms tailored to your business operations.",
    heroHeadline: "Software Built Around How Your Business Works",
    overview:
      "Off-the-shelf tools rarely fit specialized operations. We design and build custom software from the ground up—giving you full ownership, clean integrations, and room to grow.",
    businessBenefits: [
      "Eliminates manual workarounds across disconnected tools.",
      "Full source-code and intellectual property ownership.",
      "Modular architecture ready for future expansion.",
      "Clean integration with existing databases and APIs.",
    ],
    capabilities: [
      "Custom enterprise portals & internal tools",
      "Multi-tenant SaaS platforms",
      "Legacy system modernization",
      "Role-based access & audit logging",
      "Automated testing & CI/CD setup",
      "Complete technical documentation",
    ],
    technologies: ["Node.js", "NestJS", "Python", "Java", "Next.js", "PostgreSQL", "Docker", "AWS"],
    approach: [
      { step: "01", title: "Workflow Audit", description: "Map operations, edge cases, and integrations." },
      { step: "02", title: "Architecture", description: "Define clean modules, schemas, and security." },
      { step: "03", title: "Engineering", description: "Ship tested features in transparent sprints." },
      { step: "04", title: "Rollout & Care", description: "Deploy smoothly with monitoring and support." },
    ],
    faqs: [
      {
        question: "When should we choose custom software over packaged SaaS?",
        answer:
          "When core workflows need custom logic, tools create data silos, or you want full IP ownership without per-seat licensing escalations.",
      },
      {
        question: "Can you integrate with our existing software?",
        answer:
          "Yes. We build clean API bridges and migrate legacy data without interrupting live operations.",
      },
    ],
    relatedSlugs: ["api-development", "cloud-solutions", "software-maintenance-support"],
  },
  {
    slug: "web-development",
    title: "Website Design & Development",
    shortTitle: "Website Development",
    category: "Digital Experience",
    icon: "Globe",
    shortDescription:
      "Fast, SEO-engineered corporate and brand websites.",
    seoTitle: "Website Development Company | STIROX Technologies",
    seoDescription:
      "STIROX Technologies builds fast, responsive, SEO-ready corporate websites engineered for clarity and conversion.",
    heroHeadline: "Websites Built for Speed, Clarity, and Search",
    overview:
      "Your website shapes first impressions with buyers and partners. We pair sharp visual design with Next.js performance, clean semantics, and technical SEO.",
    businessBenefits: [
      "Fast page loads and strong Core Web Vitals.",
      "Built-in technical SEO and structured schema.",
      "Consistent responsiveness across desktop and mobile.",
      "Easy content updates without engineering bottlenecks.",
    ],
    capabilities: [
      "Corporate & product marketing websites",
      "Next.js SSR & static architecture",
      "Technical SEO, sitemaps & schema markup",
      "Intentional, lightweight motion",
      "Headless CMS integration",
      "Analytics & conversion tracking",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "HTML5", "JavaScript"],
    approach: [
      { step: "01", title: "Positioning", description: "Align site structure with buyer intent." },
      { step: "02", title: "Design System", description: "Establish typography, spacing, and hierarchy." },
      { step: "03", title: "Frontend Build", description: "Engineer responsive, accessible pages." },
      { step: "04", title: "SEO Launch", description: "Verify metadata, speed, and indexing." },
    ],
    faqs: [
      {
        question: "How do you optimize websites for search and AI discovery?",
        answer:
          "We use clean semantic HTML, fast server rendering, structured JSON-LD schema, and clear, direct service copy.",
      },
    ],
    relatedSlugs: ["ui-ux-design", "web-application-development", "digital-marketing"],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    category: "Core Engineering",
    icon: "AppWindow",
    shortDescription:
      "SaaS products, client portals, and real-time web platforms.",
    seoTitle: "Web Application Development Services | STIROX Technologies",
    seoDescription:
      "Build scalable SaaS products, client portals, and interactive web applications with STIROX Technologies.",
    heroHeadline: "Reliable Web Applications for Daily Operations",
    overview:
      "From B2B portals to full SaaS products, we engineer browser applications with predictable state, secure APIs, and responsive interfaces.",
    businessBenefits: [
      "Instant browser access with zero client installation.",
      "Real-time dashboards and collaborative workflows.",
      "Enterprise authentication and role permissions.",
      "API-first backend ready for mobile expansion.",
    ],
    capabilities: [
      "Multi-tenant SaaS engineering",
      "Customer, vendor & partner portals",
      "Live operational dashboards",
      "SSO, OAuth2 & role-based security",
      "Document workflows & audit trails",
      "Automated API & UI testing",
    ],
    technologies: ["React.js", "Next.js", "Angular", "Node.js", "NestJS", "PostgreSQL", "MongoDB"],
    approach: [
      { step: "01", title: "Data Modeling", description: "Define user roles, entities, and rules." },
      { step: "02", title: "Prototyping", description: "Validate core screens and flows early." },
      { step: "03", title: "Full-Stack Build", description: "Develop frontend and documented APIs." },
      { step: "04", title: "Load & Launch", description: "Verify security headers and concurrency." },
    ],
    faqs: [
      {
        question: "Can our internal web app expand into a SaaS product later?",
        answer:
          "Yes. We structure modular APIs and tenant-ready data models from the start when commercialization is planned.",
      },
    ],
    relatedSlugs: ["custom-software-development", "ui-ux-design", "api-development"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    category: "Core Engineering",
    icon: "Smartphone",
    shortDescription:
      "Smooth iOS and Android apps built for speed and offline use.",
    seoTitle: "Mobile App Development Company | STIROX Technologies",
    seoDescription:
      "iOS, Android, React Native, and Flutter mobile app development by STIROX Technologies.",
    heroHeadline: "Mobile Experiences Built for Everyday Reliability",
    overview:
      "Whether equipping field teams or launching a consumer app, we build iOS and Android applications that feel natural, sync reliably, and perform smoothly.",
    businessBenefits: [
      "Unified iOS and Android delivery with cross-platform code.",
      "Fluid 60fps gestures and native hardware support.",
      "Offline caching and background sync for field teams.",
      "Biometric login, push alerts, and secure storage.",
    ],
    capabilities: [
      "React Native & Flutter development",
      "Native Android & iOS engineering",
      "Field-force & consumer mobile apps",
      "Geolocation, camera, QR & payments",
      "Real-time API & Firebase sync",
      "App Store & Play Store deployment",
    ],
    technologies: ["React Native", "Flutter", "Android", "iOS", "Firebase", "Node.js", "REST APIs"],
    approach: [
      { step: "01", title: "Stack Selection", description: "Pick native or cross-platform for your goals." },
      { step: "02", title: "Mobile UX", description: "Design thumb-friendly navigation and states." },
      { step: "03", title: "Engineering", description: "Build screens, offline sync, and API links." },
      { step: "04", title: "Store Release", description: "Test across devices and publish cleanly." },
    ],
    faqs: [
      {
        question: "React Native, Flutter, or native iOS/Android?",
        answer:
          "React Native and Flutter cover most products faster with near-native performance; native fits hardware-intensive apps.",
      },
    ],
    relatedSlugs: ["ui-ux-design", "api-development", "cloud-solutions"],
  },
  {
    slug: "ai-ml-solutions",
    title: "AI & Machine Learning Solutions",
    shortTitle: "AI & ML Solutions",
    category: "Intelligence & Data",
    icon: "BrainCircuit",
    shortDescription:
      "Applied AI, private RAG assistants, and predictive workflows.",
    seoTitle: "AI Development Services & Machine Learning Solutions | STIROX",
    seoDescription:
      "Practical AI development services by STIROX Technologies—machine learning, Generative AI, RAG assistants, and intelligent document automation.",
    heroHeadline: "Practical AI Integrated Into Real Operations",
    overview:
      "AI matters when it saves time and sharpens decisions. We build private knowledge assistants, document extraction pipelines, and predictive models governed by strict data privacy.",
    businessBenefits: [
      "Automates document parsing and support triage.",
      "Forecasts demand, maintenance, and churn signals.",
      "Answers staff queries using verified internal data.",
      "Keeps proprietary data private with strict access rules.",
    ],
    capabilities: [
      "Private RAG enterprise knowledge assistants",
      "Automated invoice & document extraction",
      "Forecasting & anomaly detection models",
      "Natural language search & triage",
      "AI integration inside existing ERP/CRM",
      "Evaluation, guardrails & cost control",
    ],
    technologies: ["Python", "Artificial Intelligence", "Machine Learning", "Generative AI", "PostgreSQL", "AWS"],
    approach: [
      { step: "01", title: "Use-Case Audit", description: "Target workflows with clear time savings." },
      { step: "02", title: "Data & Guardrails", description: "Set privacy boundaries and accuracy benchmarks." },
      { step: "03", title: "Integration", description: "Embed AI directly inside operational software." },
      { step: "04", title: "Tuning", description: "Monitor accuracy and refine real-world output." },
    ],
    faqs: [
      {
        question: "How do you keep AI grounded in accurate company data?",
        answer:
          "We use Retrieval-Augmented Generation (RAG) tied to your curated documents with strict validation and zero-retention endpoints.",
      },
    ],
    relatedSlugs: ["data-analytics", "business-automation", "custom-software-development"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    shortTitle: "Business Automation",
    category: "Operations & Efficiency",
    icon: "Workflow",
    shortDescription:
      "Automate approvals, reporting, and cross-system syncs.",
    seoTitle: "Business Process Automation Services | STIROX Technologies",
    seoDescription:
      "Eliminate manual bottlenecks with STIROX Technologies business process automation across finance, sales, and operations.",
    heroHeadline: "Replace Manual Busywork With Reliable Automation",
    overview:
      "Teams lose hours copying spreadsheet data and chasing email approvals. We connect your tools with automated, auditable workflows that run cleanly in the background.",
    businessBenefits: [
      "Cuts data-entry errors and approval delays.",
      "Frees teams for higher-value customer work.",
      "Logs every automated action for clear oversight.",
      "Handles higher volume without extra headcount.",
    ],
    capabilities: [
      "Event-driven workflow orchestration",
      "Invoice, order & onboarding approvals",
      "Scheduled CRM, ERP & accounting sync",
      "Automated reports & SLA alerts",
      "Custom webhook & queue workers",
      "Exception handling dashboards",
    ],
    technologies: ["Node.js", "Python", "REST APIs", "Automation Tools", "PostgreSQL", "Docker"],
    approach: [
      { step: "01", title: "Process Mapping", description: "Spot manual handoffs and bottlenecks." },
      { step: "02", title: "Rule Design", description: "Define deterministic triggers and retries." },
      { step: "03", title: "Pipeline Build", description: "Connect systems cleanly via APIs and queues." },
      { step: "04", title: "Oversight", description: "Deploy execution logs and failure alerts." },
    ],
    faqs: [
      {
        question: "Where does automation deliver the quickest gains?",
        answer:
          "Invoice reconciliation, lead routing, order handoffs, onboarding checklists, and scheduled management reporting.",
      },
    ],
    relatedSlugs: ["ai-ml-solutions", "api-development", "erp-crm-development"],
  },
  {
    slug: "erp-crm-development",
    title: "ERP & CRM Development",
    shortTitle: "ERP & CRM",
    category: "Enterprise Systems",
    icon: "Layers",
    shortDescription:
      "Custom inventory, billing, and customer pipeline platforms.",
    seoTitle: "Custom ERP & CRM Development Services | STIROX Technologies",
    seoDescription:
      "Custom ERP and CRM software by STIROX Technologies built around your inventory, sales pipeline, and multi-branch workflows.",
    heroHeadline: "Unified ERP & CRM Systems Tailored to Your Operations",
    overview:
      "When spreadsheets break and generic ERPs feel bloated, we build modular ERP and CRM platforms matched to your inventory rules, billing, and sales pipeline.",
    businessBenefits: [
      "One source of truth across sales, stock, and finance.",
      "No unused bloat or escalating per-seat fees.",
      "Live visibility into margins, stock, and pipeline.",
      "Custom reports built for branch and executive teams.",
    ],
    capabilities: [
      "Inventory, procurement & order management",
      "Sales CRM, quoting & follow-up tracking",
      "Multi-branch & multi-warehouse support",
      "Tax-ready invoicing & ledger exports",
      "Role-based permissions & analytics",
      "Storefront, gateway & shipping sync",
    ],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Node.js", "Java", "AWS", "REST APIs"],
    approach: [
      { step: "01", title: "Discovery", description: "Align sales, operations, and finance teams." },
      { step: "02", title: "Data Design", description: "Structure clean transactional schemas." },
      { step: "03", title: "Phased Build", description: "Ship core modules first, then expand." },
      { step: "04", title: "Migration", description: "Cleanse legacy data and onboard teams." },
    ],
    faqs: [
      {
        question: "Can we roll out a custom ERP in phases?",
        answer:
          "Yes. Launching CRM or order management first, followed by inventory and finance, keeps operations smooth.",
      },
    ],
    relatedSlugs: ["custom-software-development", "business-automation", "data-analytics"],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Solutions",
    shortTitle: "E-Commerce",
    category: "Digital Commerce",
    icon: "ShoppingBag",
    shortDescription:
      "Fast B2C storefronts and B2B ordering portals built to convert.",
    seoTitle: "E-Commerce Website & Platform Development | STIROX Technologies",
    seoDescription:
      "High-converting B2C storefronts and B2B e-commerce portals engineered by STIROX Technologies.",
    heroHeadline: "Digital Commerce Engineered for Speed and Checkout Flow",
    overview:
      "We build custom B2C storefronts, B2B dealer portals, and marketplaces with instant catalog browsing, clean checkout, and live inventory sync.",
    businessBenefits: [
      "Sub-second browsing and mobile-first checkout.",
      "Live sync with warehouse inventory and ERPs.",
      "Flexible retail, wholesale, and subscription pricing.",
      "SEO-structured catalogs built for organic discovery.",
    ],
    capabilities: [
      "Headless D2C & B2B commerce platforms",
      "Payment gateway & tax integrations",
      "Fast catalog search & variant filters",
      "Order tracking, returns & alerts",
      "Dealer tier pricing & credit rules",
      "ERP & carrier fulfillment sync",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "PostgreSQL", "Payment Gateways", "AWS"],
    approach: [
      { step: "01", title: "Catalog Strategy", description: "Structure products, pricing, and checkout." },
      { step: "02", title: "Storefront UX", description: "Design crisp product and mobile cart flows." },
      { step: "03", title: "Integration", description: "Connect payments, tax, and order webhooks." },
      { step: "04", title: "Scale Check", description: "Verify fulfillment sync and peak load speed." },
    ],
    faqs: [
      {
        question: "Do you build B2B wholesale portals as well as retail stores?",
        answer:
          "Yes—including custom tier pricing, bulk order forms, credit limits, and approval workflows.",
      },
    ],
    relatedSlugs: ["web-development", "erp-crm-development", "digital-marketing"],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions & Integration",
    shortTitle: "Cloud & DevOps",
    category: "Infrastructure & Scale",
    icon: "Cloud",
    shortDescription:
      "AWS & Google Cloud architecture, Docker, and CI/CD pipelines.",
    seoTitle: "Cloud Solutions & DevOps Engineering | STIROX Technologies",
    seoDescription:
      "AWS and Google Cloud architecture, containerization, cloud migration, and CI/CD automation by STIROX Technologies.",
    heroHeadline: "Resilient Cloud Foundations Built for Uptime",
    overview:
      "We migrate fragile server setups to automated AWS and Google Cloud environments—using Docker, CI/CD, and smart resource sizing.",
    businessBenefits: [
      "Auto-scaling headroom for traffic spikes.",
      "Repeatable deployments without config drift.",
      "Automated encrypted backups and recovery.",
      "Right-sized cloud resources to trim waste.",
    ],
    capabilities: [
      "AWS & Google Cloud architecture",
      "Docker containerization & orchestration",
      "Automated CI/CD release pipelines",
      "VPC security & secrets management",
      "Centralized logs & uptime alerts",
      "Database high-availability setups",
    ],
    technologies: ["AWS", "Google Cloud", "Docker", "Git", "CI/CD", "PostgreSQL"],
    approach: [
      { step: "01", title: "Infra Audit", description: "Review latency, security, and cloud spend." },
      { step: "02", title: "Blueprint", description: "Design networks, scaling, and backup rules." },
      { step: "03", title: "Automation", description: "Containerize apps and automate CI/CD." },
      { step: "04", title: "Cutover", description: "Migrate cleanly with live observability." },
    ],
    faqs: [
      {
        question: "Can you help lower our existing cloud bills?",
        answer:
          "Yes. We audit idle compute, storage bloat, and heavy queries to optimize monthly spend.",
      },
    ],
    relatedSlugs: ["custom-software-development", "api-development", "software-maintenance-support"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    category: "Digital Experience",
    icon: "PenTool",
    shortDescription:
      "Clean interfaces, prototypes, and cohesive design systems.",
    seoTitle: "UI/UX Design Services | STIROX Technologies",
    seoDescription:
      "Product UI/UX design, interactive prototyping, and scalable design systems by STIROX Technologies.",
    heroHeadline: "Interfaces That Make Complex Workflows Effortless",
    overview:
      "Good design removes friction. We create clean user flows, accessible typography, interactive prototypes, and developer-ready component systems.",
    businessBenefits: [
      "Faster user onboarding and higher adoption.",
      "Consistent visual language across products.",
      "Early prototype validation before engineering.",
      "Accessible contrast and mobile ergonomics.",
    ],
    capabilities: [
      "User journeys & information architecture",
      "Wireframes & clickable prototypes",
      "Web & mobile interface design",
      "Reusable design systems & tokens",
      "Usability & conversion audits",
      "Clean developer handoff",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
    approach: [
      { step: "01", title: "User Goals", description: "Understand core tasks and friction points." },
      { step: "02", title: "Wireframes", description: "Define hierarchy and edge-case states." },
      { step: "03", title: "Visual Craft", description: "Apply type, contrast, and subtle motion." },
      { step: "04", title: "Systemize", description: "Build reusable tokenized UI components." },
    ],
    faqs: [
      {
        question: "Can you redesign an existing app's UI without rebuilding its backend?",
        answer:
          "Yes. We frequently modernize legacy frontends while connecting cleanly to existing APIs.",
      },
    ],
    relatedSlugs: ["web-development", "web-application-development", "mobile-app-development"],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "IT Consulting",
    category: "Strategy & Architecture",
    icon: "Compass",
    shortDescription:
      "Practical tech roadmaps, audits, and architecture advisory.",
    seoTitle: "IT Consulting & Digital Transformation Services | STIROX Technologies",
    seoDescription:
      "Technology roadmaps, architecture reviews, and digital transformation consulting by STIROX Technologies.",
    heroHeadline: "Clear Technical Strategy Before You Commit Budget",
    overview:
      "We help leadership evaluate build-vs-buy choices, audit existing systems, prioritize AI or cloud upgrades, and map realistic delivery phases.",
    businessBenefits: [
      "Phased roadmaps tied to real business milestones.",
      "Lower risk of costly rewrites or vendor lock-in.",
      "Objective evaluation of stacks and AI tooling.",
      "Clear blueprints ready for execution.",
    ],
    capabilities: [
      "Digital transformation roadmaps",
      "Codebase & architecture audits",
      "Stack selection & build-vs-buy advice",
      "Integration & security posture planning",
      "AI feasibility & pilot scoping",
      "Delivery governance advisory",
    ],
    technologies: ["Cloud Architecture", "AI Strategy", "Enterprise Systems", "Security", "CI/CD"],
    approach: [
      { step: "01", title: "System Audit", description: "Review tools, bottlenecks, and costs." },
      { step: "02", title: "Gap Analysis", description: "Identify security and scaling limits." },
      { step: "03", title: "Roadmap", description: "Sequence quick wins and core upgrades." },
      { step: "04", title: "Advisory", description: "Guide execution through launch." },
    ],
    faqs: [
      {
        question: "Can we start with consulting before committing to a full build?",
        answer:
          "Yes. Many teams start with a focused discovery and architecture blueprint first.",
      },
    ],
    relatedSlugs: ["custom-software-development", "cloud-solutions", "ai-ml-solutions"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    shortTitle: "Digital Marketing & SEO",
    category: "Growth & Visibility",
    icon: "TrendingUp",
    shortDescription:
      "Technical SEO, GEO visibility, and measurable growth.",
    seoTitle: "Technical SEO & Digital Marketing Services | STIROX Technologies",
    seoDescription:
      "Technical SEO, Generative Engine Optimization (GEO), structured schema, and digital growth campaigns by STIROX Technologies.",
    heroHeadline: "Search Visibility Rooted in Technical Excellence",
    overview:
      "We combine technical SEO, Generative Engine Optimization (GEO), clean schema markup, and targeted campaigns to bring qualified business leads.",
    businessBenefits: [
      "Stronger rankings built on speed and crawl health.",
      "Structured answers readable by search and AI tools.",
      "Clear attribution from traffic to real inquiries.",
      "Tight alignment between ads and landing pages.",
    ],
    capabilities: [
      "Technical SEO & Core Web Vitals",
      "GEO & JSON-LD structured data",
      "Intent-driven content architecture",
      "Landing page conversion tuning",
      "Search & performance campaigns",
      "Analytics & reporting",
    ],
    technologies: ["Next.js SEO", "JSON-LD Schema", "Google Analytics", "Search Console", "Core Web Vitals"],
    approach: [
      { step: "01", title: "Search Audit", description: "Check speed, indexation, and metadata." },
      { step: "02", title: "Topic Map", description: "Align pages with buyer questions." },
      { step: "03", title: "Execution", description: "Deploy clean structure, schema, and copy." },
      { step: "04", title: "Iterate", description: "Track leads and refine continuously." },
    ],
    faqs: [
      {
        question: "What is Generative Engine Optimization (GEO)?",
        answer:
          "Structuring company facts, semantic headings, and schema so AI-assisted search tools interpret your services accurately.",
      },
    ],
    relatedSlugs: ["web-development", "ecommerce-development", "data-analytics"],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics & Business Intelligence",
    shortTitle: "Data & BI",
    category: "Intelligence & Data",
    icon: "BarChart3",
    shortDescription:
      "Unified data pipelines and live executive BI dashboards.",
    seoTitle: "Data Analytics & Business Intelligence Services | STIROX",
    seoDescription:
      "Automated ETL pipelines and custom business intelligence dashboards built by STIROX Technologies.",
    heroHeadline: "Turn Scattered Data Into Clear Daily Decisions",
    overview:
      "Stop waiting days for manual spreadsheet rollups. We build automated data pipelines and clean BI dashboards that unify sales, finance, and operations.",
    businessBenefits: [
      "Replaces manual weekly spreadsheet reporting.",
      "Consistent KPI definitions across every branch.",
      "Instant drill-downs to transaction records.",
      "Clean data foundations for future ML models.",
    ],
    capabilities: [
      "Automated ETL/ELT data pipelines",
      "Executive & operational dashboards",
      "Warehouse modeling in PostgreSQL/cloud",
      "Revenue, stock & SLA tracking",
      "Data cleansing & deduplication",
      "Role-filtered reporting portals",
    ],
    technologies: ["Python", "PostgreSQL", "MySQL", "MongoDB", "Data Analytics", "Next.js", "AWS"],
    approach: [
      { step: "01", title: "KPI Alignment", description: "Define exact metrics and source feeds." },
      { step: "02", title: "Pipelines", description: "Extract, clean, and unify data automatically." },
      { step: "03", title: "Dashboards", description: "Build clear views with drill-downs." },
      { step: "04", title: "Governance", description: "Verify numbers against source systems." },
    ],
    faqs: [
      {
        question: "Can you unify data from multiple ERPs and spreadsheets?",
        answer:
          "Yes. Our pipelines combine SQL databases, API feeds, and structured sheets into one clean reporting layer.",
      },
    ],
    relatedSlugs: ["ai-ml-solutions", "erp-crm-development", "api-development"],
  },
  {
    slug: "api-development",
    title: "API Development & System Integration",
    shortTitle: "API & Integrations",
    category: "Core Engineering",
    icon: "PlugZap",
    shortDescription:
      "Secure REST APIs, payment gateways, and ERP/SaaS bridges.",
    seoTitle: "API Development & System Integration Services | STIROX",
    seoDescription:
      "REST APIs, payment gateway integrations, webhooks, and enterprise system bridges engineered by STIROX Technologies.",
    heroHeadline: "Reliable APIs Connecting Your Software Ecosystem",
    overview:
      "We build documented, versioned REST APIs and resilient middleware that keep payments, CRMs, ERPs, and shipping tools synchronized securely.",
    businessBenefits: [
      "Eliminates duplicate manual entry across tools.",
      "Retries and idempotency protect orders and payments.",
      "OpenAPI docs speed up mobile and partner builds.",
      "Strict auth, rate limits, and payload validation.",
    ],
    capabilities: [
      "Versioned REST APIs & OpenAPI specs",
      "Payment gateways & webhook handlers",
      "ERP, CRM & logistics integrations",
      "OAuth2, HMAC verification & rate limits",
      "Background queues & retry recovery",
      "Modern API layers over legacy DBs",
    ],
    technologies: ["Node.js", "NestJS", "Express.js", "Python", "REST APIs", "Payment Gateways", "PostgreSQL"],
    approach: [
      { step: "01", title: "Contract Map", description: "Align schemas, limits, and auth rules." },
      { step: "02", title: "Resilient Build", description: "Add validation, idempotency, and logging." },
      { step: "03", title: "Edge Testing", description: "Test timeouts, retries, and webhooks." },
      { step: "04", title: "Observability", description: "Ship docs with error and latency alerts." },
    ],
    faqs: [
      {
        question: "What happens if a third-party API goes down temporarily?",
        answer:
          "Queues, backoff retries, and dead-letter alerts ensure critical orders or payments are never silently dropped.",
      },
    ],
    relatedSlugs: ["custom-software-development", "business-automation", "cloud-solutions"],
  },
  {
    slug: "software-maintenance-support",
    title: "Software Maintenance & Support",
    shortTitle: "Maintenance & Support",
    category: "Infrastructure & Scale",
    icon: "ShieldCheck",
    shortDescription:
      "Ongoing monitoring, security patches, and feature care.",
    seoTitle: "Software Maintenance & Technical Support Services | STIROX",
    seoDescription:
      "Proactive uptime monitoring, dependency patching, performance tuning, and ongoing support by STIROX Technologies.",
    heroHeadline: "Dependable Ongoing Engineering After Launch",
    overview:
      "Software needs continuous care to stay fast and secure. We handle uptime monitoring, dependency patching, bug fixes, and steady feature updates.",
    businessBenefits: [
      "Catches latency or uptime issues before users do.",
      "Regular security updates and framework patches.",
      "Predictable engineering bandwidth for improvements.",
      "Clear communication and release discipline.",
    ],
    capabilities: [
      "Uptime, error & latency monitoring",
      "Security & dependency patching",
      "Database query & index tuning",
      "Rapid root-cause debugging",
      "Incremental feature enhancements",
      "Backup & recovery verification",
    ],
    technologies: ["Next.js", "Node.js", "Python", "AWS", "Google Cloud", "Docker", "Git"],
    approach: [
      { step: "01", title: "Onboarding", description: "Audit repositories, infra, and alerts." },
      { step: "02", title: "Stabilize", description: "Patch vulnerabilities and resolve debt." },
      { step: "03", title: "Routine Care", description: "Run scheduled updates and health checks." },
      { step: "04", title: "Evolve", description: "Ship new improvements smoothly." },
    ],
    faqs: [
      {
        question: "Can you maintain software built by a previous vendor?",
        answer:
          "Yes. We start with a structured codebase audit to document dependencies and take clean ownership.",
      },
    ],
    relatedSlugs: ["cloud-solutions", "custom-software-development", "it-consulting"],
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}
