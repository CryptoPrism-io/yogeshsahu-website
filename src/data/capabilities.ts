export type CapabilityId = "evaluation" | "finance" | "leadership" | "technology";
export type SubdomainId =
  | "rl"
  | "graders"
  | "qa"
  | "markets"
  | "pricing"
  | "signals"
  | "discovery"
  | "alignment"
  | "delivery"
  | "ai"
  | "data"
  | "systems";

export interface ProofLink {
  label: string;
  href: string;
  note: string;
  /** Headline number for the proof, e.g. "10,000+". */
  stat?: string;
  openWindow?: string;
}

export interface Subdomain {
  id: SubdomainId;
  label: string;
  detail: string;
}

export interface CapabilityConfig {
  name: string;
  title: string;
  summary: string;
  skills: string[];
  subdomains: Subdomain[];
  color: string;
  proofs: ProofLink[];
}

export const CAPABILITIES: Record<CapabilityId, CapabilityConfig> = {
  evaluation: {
    name: "LLM Training & Evaluation",
    title: "Training data and evaluation that measure real skill",
    summary:
      "Delivery and QA for LLM-training work at frontier-lab scale: RL environments, coding-agent tasks, and the graders that decide whether a model really solved them.",
    skills: [
      "RL Environments",
      "Coding-Agent Evaluation",
      "Rubric / Verifier Design",
      "Grader Audits",
      "Task Hardening",
      "LLM-as-Judge",
      "Delivery QA at Scale",
    ],
    subdomains: [
      { id: "rl", label: "RL tasks", detail: "Environments and tasks hard enough to measure real skill, not lucky guesses." },
      { id: "graders", label: "Graders", detail: "Rubrics, verifiers and hidden checks that reject wrong answers and accept right ones." },
      { id: "qa", label: "Delivery QA", detail: "Packaging standards, QA gates and handoffs across 10,000+ delivered tasks." },
    ],
    color: "#a93d1d",
    proofs: [
      {
        label: "Grading at scale",
        stat: "50,000+",
        href: "/projects/grading-at-scale",
        note: "Audited 1,000+ task packages and 50,000+ grading criteria for weak or leaky graders.",
      },
      {
        label: "10 delivered tasks",
        stat: "1/40",
        href: "/work/tasks",
        note: "Hard tasks from a ~5,000-task delivery; a frontier model fully passed 1 of 40 runs.",
      },
      {
        label: "Hardening RL tasks",
        stat: "2×",
        href: "/projects/rl-task-hardening",
        note: "Made too-easy tasks measure real skill; second reviewer on hidden grading checks.",
      },
    ],
  },
  finance: {
    name: "FinTech & Data",
    title: "Data platforms and ML for markets and money",
    summary:
      "Pipelines, APIs and models for financial data: on-chain analytics over 72 PB at 1B+ datapoints a day, ML trading signals, and fraud ML at a bank.",
    skills: ["Market Data Pipelines", "BigQuery", "Time-Series ML", "Fraud ML", "Trading Signals"],
    subdomains: [
      { id: "markets", label: "Markets", detail: "Market and on-chain data products used for real trading decisions." },
      { id: "pricing", label: "Risk", detail: "Fraud detection ML at Barclays that cut false positives from 0.7 to 0.4." },
      { id: "signals", label: "Signals", detail: "Forecasting and sentiment signals wired into live trading." },
    ],
    color: "var(--ys-accent-strong)",
    proofs: [
      { label: "On-chain Analytics", stat: "1B+/day", href: "/projects/cryptoprism-onchain", note: "Datapoints a day across 100+ coins, over 72 PB of on-chain data, through a BigQuery pipeline." },
      { label: "TimesFM 100-coin bot", stat: "100", href: "/projects/timesfm-trading-bot", note: "Coins with Google TimesFM forecasts turned into live signals." },
      { label: "CryptoPrism API", stat: "<50ms", href: "/projects/cryptoprism-api", note: "p99 latency on FastAPI analytics and trading endpoints." },
    ],
  },
  leadership: {
    name: "Delivery Leadership",
    title: "Turning a client ask into a shipped, verified deliverable",
    summary:
      "Scoping, standards and QA gates that let many people ship to one bar: at Turing, at Times of India, and in my own companies.",
    skills: ["Scoping & Proposals", "Packaging Standards", "QA Gates", "Team Leadership", "Stakeholder Management"],
    subdomains: [
      { id: "discovery", label: "Scope", detail: "From proposal to a plan the client and the team both sign up to." },
      { id: "alignment", label: "Standards", detail: "One packaging bar and clear handoffs across teams." },
      { id: "delivery", label: "Ship", detail: "Delivery at volume without the quality bar slipping." },
    ],
    color: "var(--ys-highlight)",
    proofs: [
      { label: "Delivery engine", stat: "$30M+", href: "/projects/llm-delivery-engine", note: "Engagements delivered at Turing, proposal to final package." },
      { label: "AI Bharatverse", stat: "6 mo", href: "/projects/ai-bharatverse", note: "Concept to launch for Times of India as Chief Technological Architect." },
      { label: "Kari and the Lost Shrines", stat: "50K+", href: "/projects/kari", note: "Downloads for a mobile game shipped at Isha Foundation." },
    ],
  },
  technology: {
    name: "Applied AI Engineering",
    title: "Hands-on AI products, from agent pipeline to production",
    summary:
      "Python and TypeScript, LLM agents, RAG and cloud infrastructure. I still write the code: these are products I built end to end.",
    skills: ["Python", "TypeScript / React", "LangChain & Agents", "RAG", "FastAPI", "GCP & AWS"],
    subdomains: [
      { id: "ai", label: "Agents", detail: "Multi-agent LLM pipelines inside real products." },
      { id: "data", label: "Data", detail: "Pipelines, schemas and storage that the products run on." },
      { id: "systems", label: "Systems", detail: "APIs, deployment and reliability on GCP and AWS." },
    ],
    color: "#4a7da5",
    proofs: [
      { label: "Pratyaksha", stat: "4 agents", href: "/projects/pratyaksha", note: "AI journaling app on a 4-agent LLM pipeline." },
      { label: "GyanMarg", stat: "Live", href: "/projects/gyanmarg", note: "EdTech platform with real-time sync and AI study tools." },
      { label: "AI Bharatverse", stat: "Shipped", href: "/projects/ai-bharatverse", note: "Interactive AI history platform, shipped end to end." },
    ],
  },
};

export const DOMAIN_ORDER: CapabilityId[] = ["evaluation", "technology", "leadership", "finance"];
