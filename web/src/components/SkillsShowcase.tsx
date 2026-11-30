"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion, Variants } from "framer-motion";
import { soundSynth } from "@/lib/sound-synth";

/** Auto-advance interval in milliseconds */
export const INTERVAL_MS = 2800;

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export type SkillKind = "production";

export type Skill = {
  name: string;
  kind: SkillKind;
};

export type SkillCategory = {
  id: string;
  label: string;
  title: string;
  description: string;
  accentColor: string;
  dotColor: string;
  skills: Skill[];
};

type StatItem = {
  value: string;
  label: string;
  colorClass?: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// Data — Comprehensive Production Stack Across All 17 Delivered Projects
// ─────────────────────────────────────────────────────────────────────────────

const RAW_CATEGORIES: Omit<SkillCategory, "id">[] = [
  {
    label: "Agentic AI & MCP",
    title: "Agentic AI, Multi-Agent Systems & MCP",
    description:
      "Production frameworks and protocols for autonomous multi-agent orchestration, tool calling, stateful workflows, memory management, and Model Context Protocol (MCP) servers.",
    accentColor: "indigo",
    dotColor: "bg-indigo-500",
    skills: [
      { name: "LangGraph", kind: "production" },
      { name: "LangChain", kind: "production" },
      { name: "Semantic Kernel", kind: "production" },
      { name: "CrewAI", kind: "production" },
      { name: "AutoGen", kind: "production" },
      { name: "OpenAI Agents SDK", kind: "production" },
      { name: "Model Context Protocol (MCP)", kind: "production" },
      { name: "MCP Server Development", kind: "production" },
      { name: "Microsoft Copilot Plugins", kind: "production" },
      { name: "Multi-Agent Orchestration", kind: "production" },
      { name: "ReAct & Plan-and-Execute Agents", kind: "production" },
      { name: "Tool Calling & Function Calling", kind: "production" },
      { name: "Dynamic Routing & Agent Handoffs", kind: "production" },
      { name: "Short-Term & Long-Term Agent Memory", kind: "production" },
      { name: "Human-in-the-Loop (HITL) Workflows", kind: "production" },
      { name: "Stateful DAG & Graph Workflows", kind: "production" },
      { name: "Agentic RAG", kind: "production" },
      { name: "Text-to-SQL (NL2SQL) Agents", kind: "production" },
      { name: "Autonomous Web Browsing Agents", kind: "production" },
      { name: "AI Guardrails & Output Validation", kind: "production" },
      { name: "LangSmith & Agent Observability", kind: "production" },
      { name: "Agent-to-Agent (A2A) Protocol", kind: "production" },
    ],
  },
  {
    label: "Generative AI & RAG",
    title: "Generative AI, LLMs & Enterprise RAG",
    description:
      "Foundation model integration, hybrid retrieval architectures, vector databases, semantic chunking, reranking, structured outputs, and LLM evaluation frameworks.",
    accentColor: "violet",
    dotColor: "bg-violet-500",
    skills: [
      { name: "Azure OpenAI (GPT-4o / GPT-4)", kind: "production" },
      { name: "Anthropic Claude API", kind: "production" },
      { name: "Google Gemini API", kind: "production" },
      { name: "Retrieval-Augmented Generation (RAG)", kind: "production" },
      { name: "Hybrid Search (BM25 + Dense Vectors)", kind: "production" },
      { name: "Multimodal RAG (Text, Tables & Vision)", kind: "production" },
      { name: "GraphRAG & Knowledge Graphs", kind: "production" },
      { name: "Semantic & Hierarchical Chunking", kind: "production" },
      { name: "Cross-Encoder Reranking", kind: "production" },
      { name: "Query Rewriting & HyDE", kind: "production" },
      { name: "Vector Embeddings", kind: "production" },
      { name: "Azure AI Search", kind: "production" },
      { name: "pgvector", kind: "production" },
      { name: "Pinecone", kind: "production" },
      { name: "Qdrant", kind: "production" },
      { name: "ChromaDB", kind: "production" },
      { name: "FAISS", kind: "production" },
      { name: "Prompt Engineering & Few-Shot Design", kind: "production" },
      { name: "Structured Outputs (Pydantic / JSON Mode)", kind: "production" },
      { name: "LLM Evaluation (RAGAS & DeepEval)", kind: "production" },
      { name: "Hallucination Mitigation & Grounding", kind: "production" },
      { name: "Prompt Caching & Token Optimization", kind: "production" },
    ],
  },
  {
    label: "Databricks & Data Eng",
    title: "Azure Databricks, Data Engineering & Lakehouse",
    description:
      "Distributed data processing, Medallion lakehouse architecture, PySpark ETL/ELT pipelines, data warehousing, orchestration, and business intelligence feeds.",
    accentColor: "cyan",
    dotColor: "bg-cyan-500",
    skills: [
      { name: "Azure Databricks", kind: "production" },
      { name: "Apache Spark & PySpark", kind: "production" },
      { name: "Delta Lake", kind: "production" },
      { name: "Medallion Architecture (Bronze / Silver / Gold)", kind: "production" },
      { name: "Unity Catalog & Data Governance", kind: "production" },
      { name: "Databricks Workflows & Jobs", kind: "production" },
      { name: "Delta Live Tables (DLT)", kind: "production" },
      { name: "ETL / ELT Pipeline Development", kind: "production" },
      { name: "Batch & Streaming Data Processing", kind: "production" },
      { name: "Advanced SQL & Query Optimization", kind: "production" },
      { name: "Data Modeling & Star Schema Design", kind: "production" },
      { name: "Azure Data Lake Storage (ADLS Gen2)", kind: "production" },
      { name: "Azure Blob Storage", kind: "production" },
      { name: "Azure Data Factory (ADF)", kind: "production" },
      { name: "Apache Airflow", kind: "production" },
      { name: "Apache Kafka & Azure Event Hubs", kind: "production" },
      { name: "dbt (Data Build Tool)", kind: "production" },
      { name: "Snowflake", kind: "production" },
      { name: "Polars", kind: "production" },
      { name: "pandas & NumPy", kind: "production" },
      { name: "Data Quality & Schema Validation", kind: "production" },
      { name: "Power BI & Tableau Integration", kind: "production" },
    ],
  },
  {
    label: "Full-Stack Backend",
    title: "Backend Engineering, APIs, Databases & System Design",
    description:
      "Python backend frameworks, relational and NoSQL database management, asynchronous concurrency, distributed task queues, authentication, and backend system design.",
    accentColor: "blue",
    dotColor: "bg-blue-600",
    skills: [
      { name: "Python 3.12", kind: "production" },
      { name: "FastAPI", kind: "production" },
      { name: "Django & Django REST Framework (DRF)", kind: "production" },
      { name: "Flask", kind: "production" },
      { name: "RESTful API Design", kind: "production" },
      { name: "GraphQL", kind: "production" },
      { name: "gRPC", kind: "production" },
      { name: "Microservices Architecture", kind: "production" },
      { name: "Backend System Design", kind: "production" },
      { name: "Asyncio & Concurrent Programming", kind: "production" },
      { name: "PostgreSQL", kind: "production" },
      { name: "MySQL", kind: "production" },
      { name: "MongoDB (NoSQL)", kind: "production" },
      { name: "Redis (Caching & Pub/Sub)", kind: "production" },
      { name: "SQLite", kind: "production" },
      { name: "Database Design, Indexing & Optimization", kind: "production" },
      { name: "SQLAlchemy & Alembic Migrations", kind: "production" },
      { name: "Pydantic v2 Data Validation", kind: "production" },
      { name: "Celery & Distributed Task Queues", kind: "production" },
      { name: "WebSockets & Server-Sent Events (SSE)", kind: "production" },
      { name: "OAuth2, JWT & Session Authentication", kind: "production" },
      { name: "Role-Based Access Control (RBAC)", kind: "production" },
      { name: "Rate Limiting, Caching & API Gateways", kind: "production" },
      { name: "Webhooks & Event-Driven APIs", kind: "production" },
    ],
  },
  {
    label: "Full-Stack Frontend",
    title: "Frontend Development, State Management & UI Engineering",
    description:
      "Modern React and Next.js web development, TypeScript, state management, real-time streaming UI, data visualization, and responsive component systems.",
    accentColor: "amber",
    dotColor: "bg-amber-500",
    skills: [
      { name: "React.js (React 18+)", kind: "production" },
      { name: "Next.js 14+ (App Router & SSR)", kind: "production" },
      { name: "TypeScript", kind: "production" },
      { name: "JavaScript (ES6+)", kind: "production" },
      { name: "HTML5 & Semantic Markup", kind: "production" },
      { name: "CSS3 (Flexbox & CSS Grid)", kind: "production" },
      { name: "Tailwind CSS", kind: "production" },
      { name: "State Management (Zustand, Redux, Context API)", kind: "production" },
      { name: "React Hooks & Custom Hooks", kind: "production" },
      { name: "TanStack Query (React Query) & SWR", kind: "production" },
      { name: "REST & Real-Time Streaming UI Integration", kind: "production" },
      { name: "Data Visualization (Recharts, D3.js, Chart.js)", kind: "production" },
      { name: "Framer Motion & GSAP Animations", kind: "production" },
      { name: "Shadcn UI & Radix Primitives", kind: "production" },
      { name: "Responsive & Mobile-First Design", kind: "production" },
      { name: "Core Web Vitals & Performance Optimization", kind: "production" },
      { name: "Web Accessibility (WCAG / ARIA)", kind: "production" },
      { name: "Vite, Webpack & NPM Ecosystem", kind: "production" },
    ],
  },
  {
    label: "Web Scraping & AEO",
    title: "Web Scraping, Browser Automation & AEO Engineering",
    description:
      "Large-scale web crawling, headless browser automation, DOM parsing, anti-bot handling, structured data validation, and Answer Engine Optimization (AEO).",
    accentColor: "teal",
    dotColor: "bg-teal-500",
    skills: [
      { name: "Playwright", kind: "production" },
      { name: "Scrapy", kind: "production" },
      { name: "BeautifulSoup4 (bs4)", kind: "production" },
      { name: "Selenium WebDriver", kind: "production" },
      { name: "Puppeteer", kind: "production" },
      { name: "Headless Browser Automation", kind: "production" },
      { name: "Distributed Web Crawling", kind: "production" },
      { name: "Async HTTP Clients (httpx & aiohttp)", kind: "production" },
      { name: "DOM Parsing, XPath & CSS Selectors", kind: "production" },
      { name: "Dynamic SPA & JavaScript Rendering", kind: "production" },
      { name: "Proxy Rotation & Rate-Limit Handling", kind: "production" },
      { name: "Answer Engine Optimization (AEO)", kind: "production" },
      { name: "JSON-LD & Schema.org Structured Data", kind: "production" },
      { name: "Technical SEO & XML Sitemap Auditing", kind: "production" },
      { name: "AI Crawler Governance (robots.txt & llms.txt)", kind: "production" },
      { name: "Document & Office Parsing (PyMuPDF, python-pptx, openpyxl)", kind: "production" },
      { name: "REST & Social API Data Extraction", kind: "production" },
    ],
  },
  {
    label: "App & Cloud Architecture",
    title: "System Architecture, Microsoft Azure, DevOps & Security",
    description:
      "End-to-end application architecture from scratch to production, cloud-native deployments on Microsoft Azure, CI/CD automation, containerization, and enterprise security.",
    accentColor: "purple",
    dotColor: "bg-purple-600",
    skills: [
      { name: "End-to-End Application Architecture", kind: "production" },
      { name: "Distributed Systems & Scalability", kind: "production" },
      { name: "Event-Driven Architecture", kind: "production" },
      { name: "Multi-Tenant SaaS Architecture", kind: "production" },
      { name: "API Gateway & Reverse Proxy (Nginx)", kind: "production" },
      { name: "Microsoft Azure Cloud", kind: "production" },
      { name: "Azure App Service", kind: "production" },
      { name: "Azure Container Apps (ACA)", kind: "production" },
      { name: "Azure Kubernetes Service (AKS)", kind: "production" },
      { name: "Azure Functions (Serverless)", kind: "production" },
      { name: "Azure AI Foundry", kind: "production" },
      { name: "Microsoft Entra ID (Azure AD) & SSO", kind: "production" },
      { name: "Azure Key Vault & Managed Identity", kind: "production" },
      { name: "Docker & Containerization", kind: "production" },
      { name: "Kubernetes", kind: "production" },
      { name: "CI/CD Pipelines (Azure DevOps & GitHub Actions)", kind: "production" },
      { name: "Infrastructure as Code (Terraform & Bicep)", kind: "production" },
      { name: "PII Redaction & Data Privacy (Microsoft Presidio)", kind: "production" },
      { name: "Observability, Logging & OpenTelemetry", kind: "production" },
      { name: "Automated Testing (Pytest & Integration Testing)", kind: "production" },
    ],
  },
];

export const CATEGORIES: SkillCategory[] = RAW_CATEGORIES.map((c) => ({
  ...c,
  id: c.label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));

const TOTAL_SKILLS_COUNT = CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0);

const STATS: StatItem[] = [
  { value: "7+ Years", label: "Hands-On Engineering" },
  { value: "17 Products", label: "Enterprise AI Delivered" },
  { value: `${TOTAL_SKILLS_COUNT}+ Skills`, label: "Production AI & Cloud Stack" },
  {
    value: "10+ Clients",
    label: "Global Enterprise Impact",
    colorClass: "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SkillTabs
// ─────────────────────────────────────────────────────────────────────────────

interface SkillTabsProps {
  categories: SkillCategory[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function SkillTabs({ categories, activeIndex, onSelect }: SkillTabsProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const btn = buttonRefs.current[activeIndex];
    if (btn) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeIndex]);

  return (
    <div
      aria-label="Skill Categories"
      className="flex w-full min-w-0 flex-nowrap justify-start gap-1.5 overflow-x-auto pb-1 pt-0.5 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
    >
      {categories.map((cat, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            key={cat.id}
            id={`tab-${cat.id}`}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            aria-controls={`panel-${cat.id}`}
            aria-pressed={isActive}
            tabIndex={0}
            onClick={() => onSelect(idx)}
            className={`relative shrink-0 px-3 py-1.5 rounded-full text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 select-none cursor-pointer flex items-center gap-1.5 ${
              isActive
                ? "text-white font-bold"
                : "text-slate-600 hover:text-slate-900 bg-white/75 hover:bg-white border border-slate-200/80"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeCategoryPill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 shadow-sm shadow-indigo-500/25"
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
            <span
              className={`relative z-10 text-[10px] px-1.5 py-0 rounded-full ${
                isActive ? "bg-white/20 text-white" : "bg-slate-200/80 text-slate-600"
              }`}
            >
              {cat.skills.length}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SkillChip
// ─────────────────────────────────────────────────────────────────────────────

interface SkillChipProps {
  skill: Skill;
  dotColor: string;
  reducedMotion?: boolean | null;
}

export function SkillChip({ skill, dotColor, reducedMotion }: SkillChipProps) {
  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 12,
      scale: reducedMotion ? 1 : 0.92,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
      className="inline-flex items-center gap-2 rounded-xl shadow-2xs hover:shadow-xs transition-colors cursor-default select-none px-3 py-1.5 text-xs bg-white/95 border border-slate-200/90 hover:border-indigo-300"
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />
      <span className="font-mono text-slate-800 font-medium tracking-tight">
        {skill.name}
      </span>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CategoryPanel
// ─────────────────────────────────────────────────────────────────────────────

interface CategoryPanelProps {
  category: SkillCategory;
  reducedMotion?: boolean | null;
}

export function CategoryPanel({ category, reducedMotion }: CategoryPanelProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04 },
    },
  };

  return (
    <div
      role="region"
      id={`panel-${category.id}`}
      aria-labelledby={`tab-${category.id}`}
      className="flex min-h-[540px] flex-col sm:min-h-[380px] md:min-h-[390px]"
    >
      {/* Category Header */}
      <div className="space-y-1 mb-2.5">
        <h3 className="font-display font-bold text-base sm:text-lg text-slate-900">
          {category.title}
        </h3>
        <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
          {category.description}
        </p>
      </div>

      {/* Category Stack Count Badge */}
      <div className="flex items-center gap-4 mb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-600 font-semibold">
          <span className={`w-1.5 h-1.5 rounded-full ${category.dotColor} shrink-0`} />
          Delivered in Enterprise Production ({category.skills.length} Skills)
        </span>
      </div>

      {/* Skill Chips */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap gap-2 items-start content-start min-h-[420px] sm:min-h-[320px] md:min-h-[290px]"
      >
        {category.skills.map((skill, sIdx) => (
          <SkillChip
            key={`${category.id}-${skill.name}-${sIdx}`}
            skill={skill}
            dotColor={category.dotColor}
            reducedMotion={reducedMotion}
          />
        ))}
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ProgressBar
// ─────────────────────────────────────────────────────────────────────────────

interface ProgressBarProps {
  activeId: string;
  isPaused: boolean;
  reducedMotion?: boolean | null;
}

export function ProgressBar({ activeId, isPaused, reducedMotion }: ProgressBarProps) {
  return (
    <div className="w-full h-1 bg-slate-200/70 rounded-full overflow-hidden my-3">
      <motion.div
        key={`${activeId}-${isPaused}`}
        className="h-full bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 rounded-full"
        initial={{ width: "0%" }}
        animate={{ width: isPaused || reducedMotion ? "0%" : "100%" }}
        transition={{
          duration: isPaused || reducedMotion ? 0 : INTERVAL_MS / 1000,
          ease: "linear",
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// StatBlock
// ─────────────────────────────────────────────────────────────────────────────

function StatBlock({ value, label, colorClass = "text-slate-900" }: StatItem) {
  return (
    <div>
      <div className={`font-display font-bold text-xl sm:text-2xl tracking-tight ${colorClass}`}>
        {value}
      </div>
      <div className="font-mono text-[10px] sm:text-[11px] text-slate-500 mt-0.5">{label}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main: SkillsShowcase
// ─────────────────────────────────────────────────────────────────────────────

export default function SkillsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationEpoch, setRotationEpoch] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const isPaused = isHovered || isFocused || !isInView || Boolean(reducedMotion);
  const activeCategory = CATEGORIES[activeIndex];

  // Auto-advance rotation every INTERVAL_MS when not paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % CATEGORIES.length);
    }, INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, rotationEpoch]);

  // Pause when scrolled out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSelectTab = useCallback((index: number) => {
    setActiveIndex(index);
    setRotationEpoch((epoch) => epoch + 1);
    soundSynth.playClick();
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="relative bg-white/75 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/70 shadow-[0_12px_40px_rgba(0,0,0,0.05)] space-y-4"
    >
      {/* 1. Header */}
      <div>
        <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            <span className="font-mono text-xs text-slate-600 uppercase tracking-wider font-semibold">
              TECHNICAL ARCHITECTURE &amp; SKILLS
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-emerald-50/90 border border-emerald-200/80 font-mono text-xs text-emerald-800 font-bold shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>
              {TOTAL_SKILLS_COUNT} Production Skills · {CATEGORIES.length} Core Pillars
            </span>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-slate-900 leading-tight">
          Architectural Skills &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600">
            Enterprise AI Stack.
          </span>
        </h2>
        <p className="font-body text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-3xl">
          Hands-on production stack across Agentic AI &amp; MCP, Generative AI &amp; RAG, Azure Databricks Data Engineering, Full-Stack Development (Python, FastAPI, React, Next.js), Web Scraping &amp; AEO, and End-to-End Application Architecture.
        </p>
      </div>

      {/* 2. Category Tabs */}
      <SkillTabs
        categories={CATEGORIES}
        activeIndex={activeIndex}
        onSelect={handleSelectTab}
      />

      {/* 3. Animated Category Panel */}
      <div aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, filter: "blur(6px)" }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -16, filter: "blur(6px)" }
            }
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <CategoryPanel
              category={activeCategory}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4. Progress Bar */}
      <ProgressBar
        activeId={activeCategory.id}
        isPaused={isPaused}
        reducedMotion={reducedMotion}
      />

      {/* 5. Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-200/80">
        {STATS.map((stat) => (
          <StatBlock key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  );
}
