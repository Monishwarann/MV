export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  accent: string;
  capabilities: string[];
  technologies: string[];
  outcomes: string[];
}

export interface AICapability {
  number: string;
  title: string;
  items: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  shortDesc: string;
  challenge: string;
  solution: string;
  techHighlights: string[];
  accent: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  accent: string;
  items: { name: string; role: string }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface DemoProject {
  id: string;
  label: "DEMONSTRATION PROJECT" | "CONCEPT ARCHITECTURE";
  title: string;
  category:
    | "Web Development"
    | "Mobile Applications"
    | "AI Solutions"
    | "Enterprise Software"
    | "Automation"
    | "Business Intelligence";
  industry: string;
  description: string;
  stack: string[];
  architectureNotes: string[];
  gradient: string;
}

export interface Differentiator {
  number: string;
  title: string;
  description: string;
  accent: string;
}

export const CORE_VALUES = [
  {
    title: "Innovation",
    description:
      "Continuously adopting AI, cloud-native architectures, and modern frameworks to deliver competitive advantage.",
  },
  {
    title: "Quality",
    description:
      "Rigorous code reviews, automated testing, and high-availability engineering standards on every release.",
  },
  {
    title: "Transparency",
    description:
      "Clear project roadmaps, honest communication, and full visibility across every sprint and milestone.",
  },
  {
    title: "Customer Success",
    description:
      "Measuring our engineering impact by your operational efficiency, user adoption, and business growth.",
  },
  {
    title: "Continuous Learning",
    description:
      "Staying ahead of evolving AI models, security standards, and enterprise software patterns.",
  },
  {
    title: "Technical Excellence",
    description:
      "Clean, modular, maintainable codebases engineered to scale without costly rewrites.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "software-development",
    code: "01",
    title: "Software Development",
    shortDesc:
      "Custom enterprise software, ERP, CRM, and workflow management systems engineered around your exact business operations.",
    longDesc:
      "We design and build bespoke software systems tailored to your operational workflows—prioritizing scalable architecture, enterprise security, long-term maintainability, and high performance.",
    accent: "#146EFF",
    capabilities: [
      "Custom Software Development",
      "Enterprise Software",
      "Desktop Applications",
      "Business Management Systems",
      "ERP Development",
      "CRM Development",
      "Workflow Management Systems",
      "Legacy Software Modernization",
      "Software Integration",
      "API Development",
    ],
    technologies: ["TypeScript", "Node.js", "Python", "Java", ".NET", "PostgreSQL", "Docker"],
    outcomes: [
      "Unified multi-department operations",
      "Reduced manual data entry and errors",
      "Secure, maintainable enterprise codebase",
    ],
  },
  {
    slug: "website-development",
    code: "02",
    title: "Website Development",
    shortDesc:
      "Modern, responsive, and high-performance corporate websites, e-commerce storefronts, and custom web platforms.",
    longDesc:
      "Your website is your digital flagship. We engineer fast, SEO-friendly, visually unforgettable websites built on modern frontend frameworks and clean semantic markup.",
    accent: "#00C8FF",
    capabilities: [
      "Corporate Websites",
      "Business Websites",
      "Portfolio Websites",
      "E-commerce Websites",
      "Landing Pages",
      "Dynamic Websites",
      "CMS Development",
      "Custom Web Platforms",
      "Website Redesign",
      "SEO-Friendly Development",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS"],
    outcomes: [
      "Sub-second page transitions & Core Web Vitals",
      "Search-engine ready semantic structure",
      "Distinctive brand authority across devices",
    ],
  },
  {
    slug: "web-application-development",
    code: "03",
    title: "Web Application Development",
    shortDesc:
      "Powerful browser-based SaaS platforms, admin dashboards, customer portals, and real-time enterprise web apps.",
    longDesc:
      "We build interactive, data-intensive web applications capable of handling complex user roles, real-time updates, and third-party API ecosystems with zero friction.",
    accent: "#7928CA",
    capabilities: [
      "SaaS Applications",
      "Admin Dashboards",
      "Customer Portals",
      "Enterprise Web Applications",
      "Booking Platforms",
      "E-commerce Platforms",
      "Management Dashboards",
      "Real-Time Web Applications",
      "Third-Party API Integration",
    ],
    technologies: ["React", "Next.js", "Angular", "Vue.js", "Node.js", "Python", "Java", ".NET"],
    outcomes: [
      "Role-based access & real-time telemetry",
      "Seamless third-party payment & API sync",
      "High-concurrency cloud-ready architecture",
    ],
  },
  {
    slug: "mobile-app-development",
    code: "04",
    title: "Mobile App Development",
    shortDesc:
      "Native and cross-platform Android & iOS applications with fluid UI/UX, real-time tracking, and offline resilience.",
    longDesc:
      "From consumer-facing mobile products to enterprise field apps, we deliver fast, intuitive Android and iOS experiences backed by reliable cloud APIs and push notifications.",
    accent: "#A855F7",
    capabilities: [
      "Android App Development",
      "iOS App Development",
      "Cross-Platform Applications",
      "Business Applications",
      "E-commerce Mobile Apps",
      "Social Networking Applications",
      "Education Applications",
      "On-Demand Applications",
      "Real-Time Tracking Applications",
      "Mobile App UI/UX Design",
      "API Integration",
      "Push Notifications",
      "App Maintenance and Updates",
    ],
    technologies: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase", "Android Studio", "Xcode"],
    outcomes: [
      "60fps native-grade animations and gestures",
      "Unified or native iOS & Android delivery",
      "App Store & Play Store deployment readiness",
    ],
  },
  {
    slug: "ai-development",
    code: "05",
    title: "Artificial Intelligence (AI) Development",
    shortDesc:
      "Intelligent chatbots, generative AI, LLM RAG systems, computer vision, voice AI, and predictive machine learning.",
    longDesc:
      "We develop intelligent AI-powered solutions that automate processes, analyze information, improve productivity, and create smarter digital experiences.",
    accent: "#00C8FF",
    capabilities: [
      "AI Chatbot Development",
      "Generative AI Development",
      "Machine Learning",
      "Large Language Model Integration",
      "Computer Vision",
      "AI Automation",
      "Voice AI Development",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "OpenAI APIs",
      "Gemini API",
      "LangChain",
      "Hugging Face",
      "Vector Databases",
      "FastAPI",
      "Scikit-learn",
    ],
    outcomes: [
      "Automated customer & internal knowledge workflows",
      "Grounded RAG systems over private business data",
      "Measurable productivity gains across teams",
    ],
  },
  {
    slug: "java-development",
    code: "06",
    title: "Java Development",
    shortDesc:
      "Mission-critical enterprise Java applications, Spring Boot microservices, and high-throughput REST APIs.",
    longDesc:
      "Built for organizations requiring rock-solid concurrency, strict type safety, and enterprise-grade backend reliability powered by Java and Spring Boot.",
    accent: "#146EFF",
    capabilities: [
      "Enterprise Java Applications",
      "Spring Boot Development",
      "Backend Development",
      "REST API Development",
      "Microservices Architecture",
      "Database Integration",
      "Application Maintenance",
    ],
    technologies: ["Java", "Spring Boot", "Hibernate", "Maven", "REST APIs", "PostgreSQL", "Docker"],
    outcomes: [
      "High-throughput microservice resilience",
      "Clean domain-driven backend architecture",
      "Seamless enterprise database connectivity",
    ],
  },
  {
    slug: "database-development",
    code: "07",
    title: "Database Development",
    shortDesc:
      "High-integrity database architecture, SQL optimization, zero-downtime migrations, and resilient backup strategies.",
    longDesc:
      "Data is the foundation of every digital product. We design normalized, indexed, and fault-tolerant database systems across relational and NoSQL engines.",
    accent: "#7928CA",
    capabilities: [
      "Database Architecture",
      "Database Design",
      "SQL Development",
      "Database Optimization",
      "Database Migration",
      "Data Integration",
      "Database Administration",
      "Backup and Recovery",
    ],
    technologies: ["MySQL", "PostgreSQL", "Microsoft SQL Server", "MongoDB", "Firebase", "Oracle Database"],
    outcomes: [
      "Faster query execution & indexing efficiency",
      "Zero-data-loss migration pipelines",
      "Automated backup & disaster recovery",
    ],
  },
  {
    slug: "dotnet-development",
    code: "08",
    title: ".NET Development",
    shortDesc:
      "Enterprise ASP.NET Core applications, high-speed Web APIs, desktop software, and Azure cloud modernization.",
    longDesc:
      "We leverage Microsoft's modern .NET ecosystem to deliver secure, high-performance enterprise web APIs, desktop applications, and legacy system modernizations.",
    accent: "#A855F7",
    capabilities: [
      "ASP.NET Core Applications",
      "Enterprise Software",
      "Web API Development",
      "Backend Development",
      "Desktop Applications",
      "Cloud Integration",
      "Legacy Application Modernization",
    ],
    technologies: ["C#", ".NET", "ASP.NET Core", "Entity Framework", "SQL Server", "Azure"],
    outcomes: [
      "Modernized legacy .NET Framework systems",
      "Enterprise-grade authentication & Azure integration",
      "High-speed cross-platform .NET Core APIs",
    ],
  },
  {
    slug: "microsoft-bi-development",
    code: "09",
    title: "Microsoft BI Development",
    shortDesc:
      "Executive Power BI dashboards, automated reporting, ETL pipelines, and enterprise data warehousing.",
    longDesc:
      "Turn raw operational data into clear executive visibility. We build automated Power BI dashboards, SSIS data pipelines, and Azure data warehouses.",
    accent: "#00C8FF",
    capabilities: [
      "Power BI Dashboard Development",
      "Business Intelligence",
      "Data Visualization",
      "Data Analytics",
      "Report Automation",
      "Data Warehousing",
      "Business Performance Monitoring",
    ],
    technologies: ["Power BI", "Microsoft SQL Server", "SSIS", "SSRS", "Excel", "Azure Data Services"],
    outcomes: [
      "Real-time KPI visibility for leadership",
      "Automated multi-source ETL reporting",
      "Single source of truth across departments",
    ],
  },
  {
    slug: "salesforce-development",
    code: "10",
    title: "Salesforce Development",
    shortDesc:
      "Tailored Salesforce CRM customization, Apex engineering, Lightning Web Components, and API integrations.",
    longDesc:
      "Maximize your CRM investment with custom Salesforce workflows, Apex automation, Lightning Web Components, and seamless third-party system integrations.",
    accent: "#146EFF",
    capabilities: [
      "Salesforce Customization",
      "CRM Development",
      "Workflow Automation",
      "Salesforce Integration",
      "Apex Development",
      "Lightning Components",
      "Customer Management Solutions",
    ],
    technologies: ["Salesforce", "Apex", "Lightning Web Components", "SOQL", "Salesforce APIs"],
    outcomes: [
      "Streamlined sales & service pipelines",
      "Custom Lightning UI tailored to your team",
      "Bi-directional ERP & marketing sync",
    ],
  },
  {
    slug: "quality-automation",
    code: "11",
    title: "Quality Automation & Testing",
    shortDesc:
      "End-to-end automated testing suites, API verification, performance benchmarking, and continuous QA.",
    longDesc:
      "Ship with confidence. Our QA engineers build resilient Playwright, Selenium, and Cypress test suites alongside thorough manual, API, and performance testing.",
    accent: "#7928CA",
    capabilities: [
      "Manual Testing",
      "Automation Testing",
      "API Testing",
      "Functional Testing",
      "Regression Testing",
      "Performance Testing",
      "Software Quality Assurance",
      "Continuous Testing",
    ],
    technologies: ["Selenium", "Playwright", "Cypress", "Postman", "JUnit", "TestNG"],
    outcomes: [
      "Faster release cycles with zero regression",
      "Automated cross-browser & API validation",
      "Verified reliability under peak load",
    ],
  },
  {
    slug: "cloud-devops",
    code: "12",
    title: "Cloud & DevOps Solutions",
    shortDesc:
      "Automated CI/CD pipelines, Docker & Kubernetes orchestration, cloud migrations, and 24/7 observability.",
    longDesc:
      "We architect resilient cloud infrastructure and automated DevOps pipelines across AWS, Azure, and Google Cloud so your teams deploy faster and sleep better.",
    accent: "#A855F7",
    capabilities: [
      "Cloud Application Deployment",
      "Cloud Infrastructure",
      "CI/CD Pipelines",
      "Containerization",
      "Application Monitoring",
      "Cloud Migration",
      "DevOps Automation",
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Jenkins"],
    outcomes: [
      "Zero-downtime automated deployments",
      "Containerized, portable cloud workloads",
      "Proactive uptime & cost optimization",
    ],
  },
];

export const AI_CAPABILITIES: AICapability[] = [
  {
    number: "01",
    title: "AI Chatbot Development",
    items: [
      "Customer support chatbots",
      "Website AI assistants",
      "Business enquiry automation",
      "Conversational AI systems",
    ],
  },
  {
    number: "02",
    title: "Generative AI Development",
    items: [
      "AI content generation",
      "AI-powered business assistants",
      "Document generation",
      "Intelligent knowledge assistants",
    ],
  },
  {
    number: "03",
    title: "Machine Learning",
    items: [
      "Predictive analytics",
      "Classification models",
      "Recommendation systems",
      "Data-driven forecasting",
    ],
  },
  {
    number: "04",
    title: "Large Language Model Integration",
    items: [
      "LLM-powered applications",
      "Custom AI workflows",
      "RAG-based knowledge systems",
      "AI API integration",
    ],
  },
  {
    number: "05",
    title: "Computer Vision",
    items: [
      "Image recognition",
      "Object detection",
      "Visual inspection",
      "Image processing applications",
    ],
  },
  {
    number: "06",
    title: "AI Automation",
    items: [
      "Business workflow automation",
      "Intelligent document processing",
      "Automated data analysis",
      "AI-powered task management",
    ],
  },
  {
    number: "07",
    title: "Voice AI Development",
    items: [
      "Voice assistants",
      "Speech recognition",
      "Text-to-speech applications",
      "Voice-enabled business applications",
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    shortDesc: "Secure patient portals, telehealth scheduling, and AI-assisted clinical triage.",
    challenge:
      "Fragmented patient records, manual appointment intake, and strict privacy compliance slow down care delivery.",
    solution:
      "Encrypted patient portals, role-based clinical dashboards, automated scheduling, and intelligent medical document processing.",
    techHighlights: ["Next.js", "PostgreSQL", "Azure / AWS", "AI Triage"],
    accent: "#00C8FF",
  },
  {
    id: "education",
    name: "Education",
    shortDesc: "Interactive learning platforms, virtual classrooms, and AI study companions.",
    challenge:
      "Legacy LMS tools struggle with mobile engagement, real-time analytics, and personalized student pathways.",
    solution:
      "Modern cross-platform learning apps, live progress dashboards, automated grading workflows, and AI tutoring assistants.",
    techHighlights: ["React", "Flutter", "Python", "Gemini API"],
    accent: "#146EFF",
  },
  {
    id: "banking-finance",
    name: "Banking and Finance",
    shortDesc: "High-integrity fintech portals, Power BI analytics, and automated compliance workflows.",
    challenge:
      "Manual reconciliation, legacy core interfaces, and rising security demands hinder speed and visibility.",
    solution:
      "Hardened Java/.NET core APIs, real-time Power BI executive reporting, multi-factor auth, and predictive risk models.",
    techHighlights: ["Java Spring Boot", ".NET", "Power BI", "PostgreSQL"],
    accent: "#7928CA",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    shortDesc: "Custom ERP modules, computer vision QA inspection, and live inventory telemetry.",
    challenge:
      "Disconnected shop-floor spreadsheets and reactive maintenance create costly production bottlenecks.",
    solution:
      "Unified ERP/CRM systems, automated quality inspection via Computer Vision, and real-time supplier dashboards.",
    techHighlights: ["Custom ERP", "Computer Vision", "SQL Server", "Docker"],
    accent: "#A855F7",
  },
  {
    id: "automotive",
    name: "Automotive",
    shortDesc: "Digital dealership ecosystems, connected fleet apps, and automated service booking.",
    challenge:
      "Outdated dealer portals and manual service scheduling fail to meet modern digital-first buyer expectations.",
    solution:
      "Interactive vehicle showcases, Salesforce CRM lead automation, mobile service apps, and fleet tracking.",
    techHighlights: ["Next.js", "Salesforce", "React Native", "Node.js"],
    accent: "#00C8FF",
  },
  {
    id: "retail-ecommerce",
    name: "Retail and E-commerce",
    shortDesc: "Sub-second headless storefronts, AI product discovery, and omnichannel mobile apps.",
    challenge:
      "Slow checkout flows, generic templates, and unsynced warehouse inventory erode conversion rates.",
    solution:
      "Custom Next.js e-commerce platforms, conversational AI shopping assistants, and unified inventory APIs.",
    techHighlights: ["Next.js", "Tailwind CSS", "OpenAI API", "MongoDB"],
    accent: "#146EFF",
  },
  {
    id: "logistics",
    name: "Logistics and Transportation",
    shortDesc: "Real-time fleet tracking, route optimization, and mobile dispatch applications.",
    challenge:
      "Lack of live shipment visibility and manual dispatch paperwork delay deliveries and increase fuel costs.",
    solution:
      "Cross-platform driver apps with offline sync, live GPS telemetry dashboards, and automated dispatch alerts.",
    techHighlights: ["Flutter", "Firebase", "FastAPI", "Google Cloud"],
    accent: "#7928CA",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    shortDesc: "Immersive property portals, interactive map search, and automated broker CRMs.",
    challenge:
      "Static property listings and disconnected lead follow-ups cause high-intent buyers to disengage.",
    solution:
      "High-speed property discovery platforms, Salesforce/custom CRM pipelines, and AI enquiry assistants.",
    techHighlights: ["React", "Next.js", "Salesforce", "AI Chatbots"],
    accent: "#A855F7",
  },
  {
    id: "media-entertainment",
    name: "Media and Entertainment",
    shortDesc: "High-concurrency streaming portals, content workflows, and personalized recommendations.",
    challenge:
      "Traffic spikes, content moderation bottlenecks, and static discovery limit audience retention.",
    solution:
      "Edge-cached web platforms, ML recommendation engines, and scalable cloud media pipelines.",
    techHighlights: ["Next.js", "AWS", "PyTorch", "Kubernetes"],
    accent: "#00C8FF",
  },
  {
    id: "information-technology",
    name: "Information Technology",
    shortDesc: "SaaS engineering, DevOps automation, QA frameworks, and enterprise API ecosystems.",
    challenge:
      "Engineering teams face technical debt, manual QA bottlenecks, and complex cloud migrations.",
    solution:
      "Dedicated full-stack squads, Playwright/Cypress automation, CI/CD pipelines, and LLM developer tooling.",
    techHighlights: ["TypeScript", "Playwright", "Kubernetes", "LangChain"],
    accent: "#146EFF",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Responsive, high-FPS interfaces engineered for modern web browsers.",
    accent: "#00C8FF",
    items: [
      { name: "React", role: "Component UI Library" },
      { name: "Next.js", role: "Full-Stack SSR & Edge" },
      { name: "Angular", role: "Enterprise SPA Framework" },
      { name: "Vue.js", role: "Progressive Web UI" },
      { name: "HTML", role: "Semantic Markup" },
      { name: "CSS", role: "Modern Layout & Motion" },
      { name: "JavaScript", role: "Core Web Runtime" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Scalable server runtimes, enterprise APIs, and microservices.",
    accent: "#146EFF",
    items: [
      { name: "Node.js", role: "Event-Driven APIs" },
      { name: "Python", role: "FastAPI & AI Services" },
      { name: "Java", role: "Spring Boot Enterprise" },
      { name: "C#", role: "Type-Safe Enterprise" },
      { name: ".NET", role: "ASP.NET Core Platform" },
      { name: "PHP", role: "Web & CMS Backends" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Native and cross-platform iOS & Android engineering.",
    accent: "#A855F7",
    items: [
      { name: "Flutter", role: "Cross-Platform Native" },
      { name: "React Native", role: "Unified Mobile Apps" },
      { name: "Kotlin", role: "Native Android" },
      { name: "Swift", role: "Native iOS" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    description: "LLMs, neural networks, computer vision, and intelligent automation.",
    accent: "#00C8FF",
    items: [
      { name: "Python", role: "ML Core Runtime" },
      { name: "TensorFlow", role: "Deep Learning Models" },
      { name: "PyTorch", role: "Neural Network Research" },
      { name: "Gemini API", role: "Multimodal AI" },
      { name: "OpenAI API", role: "Generative & Agentic AI" },
      { name: "Hugging Face", role: "Open-Weights Models" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Relational, document, and real-time data persistence engines.",
    accent: "#7928CA",
    items: [
      { name: "MySQL", role: "Relational Storage" },
      { name: "PostgreSQL", role: "ACID Enterprise SQL" },
      { name: "MongoDB", role: "Document Database" },
      { name: "Firebase", role: "Realtime Cloud DB" },
      { name: "SQL Server", role: "Microsoft Enterprise DB" },
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    description: "Container orchestration, CI/CD automation, and cloud infrastructure.",
    accent: "#146EFF",
    items: [
      { name: "AWS", role: "Amazon Cloud Services" },
      { name: "Azure", role: "Microsoft Cloud" },
      { name: "Google Cloud", role: "GCP & Vertex AI" },
      { name: "Docker", role: "Containerization" },
      { name: "Kubernetes", role: "Cluster Orchestration" },
      { name: "Jenkins", role: "CI/CD Automation" },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    description: "Automated browser, regression, and API quality assurance.",
    accent: "#A855F7",
    items: [
      { name: "Selenium", role: "Cross-Browser Automation" },
      { name: "Playwright", role: "Modern E2E Testing" },
      { name: "Cypress", role: "Frontend Integration QA" },
      { name: "Postman", role: "API Contract Testing" },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "Step 1",
    title: "Discovery",
    summary: "Understand the business, goals, challenges, and requirements.",
    detail:
      "Stakeholder workshops to align on product vision, user workflows, technical constraints, and measurable KPIs.",
  },
  {
    step: "Step 2",
    title: "Planning",
    summary: "Define the project scope, architecture, technology stack, and roadmap.",
    detail:
      "Detailed system blueprints, database schemas, API contracts, and sprint-by-sprint delivery milestones.",
  },
  {
    step: "Step 3",
    title: "UI/UX Design",
    summary: "Create wireframes, prototypes, and modern user experiences.",
    detail:
      "High-contrast design systems, interactive Figma prototypes, and accessibility-verified user flows.",
  },
  {
    step: "Step 4",
    title: "Development",
    summary: "Build secure, scalable, and maintainable digital solutions.",
    detail:
      "Clean, modular engineering across frontend, backend, mobile, AI integrations, and cloud infrastructure.",
  },
  {
    step: "Step 5",
    title: "Testing",
    summary: "Perform functional, performance, security, and quality testing.",
    detail:
      "Automated Playwright/Cypress suites, API verification, load testing, and security hardening.",
  },
  {
    step: "Step 6",
    title: "Deployment",
    summary: "Launch the application and configure the production environment.",
    detail:
      "CI/CD rollout, DNS & SSL setup, observability dashboards, and zero-downtime production verification.",
  },
  {
    step: "Step 7",
    title: "Support",
    summary: "Provide maintenance, monitoring, improvements, and technical support.",
    detail:
      "Proactive uptime monitoring, security patching, performance tuning, and ongoing feature evolution.",
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Web Development",
  "Mobile Applications",
  "AI Solutions",
  "Enterprise Software",
  "Automation",
  "Business Intelligence",
] as const;

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "aether-ai-copilot",
    label: "DEMONSTRATION PROJECT",
    title: "AetherRAG Enterprise AI Copilot",
    category: "AI Solutions",
    industry: "Information Technology",
    description:
      "A demonstration RAG knowledge assistant and workflow automation platform enabling teams to query internal documentation with grounded citations.",
    stack: ["Next.js", "Python", "FastAPI", "Gemini API", "LangChain", "Vector DB"],
    architectureNotes: [
      "Semantic chunking & vector retrieval pipeline",
      "Role-aware citation and confidence scoring",
      "Real-time streaming response interface",
    ],
    gradient: "from-[#146EFF]/30 via-[#7928CA]/25 to-[#00C8FF]/20",
  },
  {
    id: "nexus-erp-suite",
    label: "CONCEPT ARCHITECTURE",
    title: "NexusCore ERP & Operations Portal",
    category: "Enterprise Software",
    industry: "Manufacturing",
    description:
      "A conceptual multi-department enterprise resource platform uniting inventory telemetry, vendor workflows, and automated approvals.",
    stack: ["React", "Java", "Spring Boot", "PostgreSQL", "Docker", "AWS"],
    architectureNotes: [
      "Microservices event bus for inventory updates",
      "Granular role-based access control & audit logs",
      "Automated purchase-order approval workflows",
    ],
    gradient: "from-[#7928CA]/30 via-[#146EFF]/20 to-[#A855F7]/20",
  },
  {
    id: "pulse-mobile-fleet",
    label: "DEMONSTRATION PROJECT",
    title: "PulseTrack Logistics & Field App",
    category: "Mobile Applications",
    industry: "Logistics and Transportation",
    description:
      "A cross-platform mobile demonstration showcasing offline-first driver checklists, live GPS route tracking, and instant dispatch notifications.",
    stack: ["Flutter", "Firebase", "Node.js", "Google Cloud", "Kotlin"],
    architectureNotes: [
      "Offline-resilient local queue with auto-sync",
      "Real-time geolocation stream & geofence alerts",
      "Push notification dispatch engine",
    ],
    gradient: "from-[#00C8FF]/30 via-[#146EFF]/20 to-[#7928CA]/25",
  },
  {
    id: "veloce-web-platform",
    label: "CONCEPT ARCHITECTURE",
    title: "Veloce Headless Commerce Flagship",
    category: "Web Development",
    industry: "Retail and E-commerce",
    description:
      "A high-speed headless e-commerce web demonstration built for sub-second navigation, AI product search, and seamless mobile checkout.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "OpenAI API", "Vercel"],
    architectureNotes: [
      "Edge-cached catalog & instant search filtering",
      "Conversational AI product recommendation drawer",
      "Accessible, responsive checkout experience",
    ],
    gradient: "from-[#A855F7]/30 via-[#146EFF]/25 to-[#00C8FF]/20",
  },
  {
    id: "sentinel-qa-pipeline",
    label: "DEMONSTRATION PROJECT",
    title: "Sentinel Continuous QA & CI Engine",
    category: "Automation",
    industry: "Information Technology",
    description:
      "An automated regression and API testing demonstration integrating Playwright end-to-end suites with GitHub Actions and Slack reporting.",
    stack: ["Playwright", "Cypress", "Postman", "GitHub Actions", "Docker"],
    architectureNotes: [
      "Parallelized cross-browser test execution",
      "Automated API contract & latency assertions",
      "Visual diff reporting on every pull request",
    ],
    gradient: "from-[#146EFF]/25 via-[#00C8FF]/20 to-[#7928CA]/30",
  },
  {
    id: "vertex-powerbi-hub",
    label: "CONCEPT ARCHITECTURE",
    title: "Vertex Executive BI Command Hub",
    category: "Business Intelligence",
    industry: "Banking and Finance",
    description:
      "A Microsoft BI architecture concept unifying SQL Server data warehouses, automated SSIS pipelines, and interactive Power BI executive scorecards.",
    stack: ["Power BI", "SQL Server", "SSIS", "Azure Data Services", ".NET"],
    architectureNotes: [
      "Automated nightly ETL data warehouse refresh",
      "Row-level security for regional leadership",
      "Drill-through financial variance dashboards",
    ],
    gradient: "from-[#7928CA]/30 via-[#00C8FF]/20 to-[#146EFF]/25",
  },
];

export const WHY_CHOOSE_ITEMS: Differentiator[] = [
  {
    number: "01",
    title: "End-to-End Technology Solutions",
    description:
      "From UI/UX strategy and custom software to AI, BI, QA, and cloud DevOps—one unified engineering partner.",
    accent: "#00C8FF",
  },
  {
    number: "02",
    title: "Modern Technology Stack",
    description:
      "Proven, future-ready frameworks across Next.js, Java, .NET, Flutter, Python AI, and multi-cloud platforms.",
    accent: "#146EFF",
  },
  {
    number: "03",
    title: "Scalable Software Architecture",
    description:
      "Modular codebases and indexed data layers engineered to handle growth without costly re-architectures.",
    accent: "#7928CA",
  },
  {
    number: "04",
    title: "Intelligent AI Integration",
    description:
      "Practical LLMs, RAG assistants, and machine learning pipelines embedded securely into real workflows.",
    accent: "#A855F7",
  },
  {
    number: "05",
    title: "Quality-Focused Development",
    description:
      "Automated Playwright & API testing, strict type safety, and security best practices baked into every sprint.",
    accent: "#00C8FF",
  },
  {
    number: "06",
    title: "Business-Oriented Approach",
    description:
      "Every technical decision is tied to measurable efficiency, customer conversion, and strategic ROI.",
    accent: "#146EFF",
  },
  {
    number: "07",
    title: "Transparent Communication",
    description:
      "Direct engineer access, clear sprint demos, and honest milestone tracking from discovery to launch.",
    accent: "#7928CA",
  },
  {
    number: "08",
    title: "Long-Term Technical Support",
    description:
      "Dedicated post-launch monitoring, security updates, performance tuning, and continuous evolution.",
    accent: "#A855F7",
  },
];
