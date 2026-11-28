// Work history, newest first. Wording follows the resume; Experience window, landing and phone read from here.
export interface ExperienceEntry {
  period: string;
  role: string;
  company: string;
  desc: string;
  tags: string[];
  active: boolean;
  brandSlug?: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Nov 2025 - Nov 2026",
    role: "Engineering Manager, LLM Training Delivery",
    company: "Turing",
    desc: "Led org-wide packaging and delivery for frontier AI-lab and AI-research clients, from proposal to final deliverable. Delivered 10,000+ LLM-training tasks across engagements worth $30M+, and set the packaging standards, QA gates and handoffs used across teams. Built evaluation and QA tooling for RL environments and coding-agent tasks; audited 1,000+ task packages and 50,000+ grading criteria to find weak or leaky graders. Stress-tested SOTA models for failure modes and turned the findings into client proposals. Hardened too-easy RL tasks, acted as calibrated second reviewer on hidden grading checks, and fixed a supply-chain risk in grading code.",
    tags: ["LLM Evaluation", "RL Environments", "Coding Agents", "Rubrics & Verifiers", "Delivery QA", "Python"],
    active: false,
  },
  {
    period: "Nov 2025 - Present",
    role: "Founder & Lead Engineer",
    company: "Trinetry Infotech",
    desc: "AI SaaS products with agent pipelines (Pratyaksha, GyanMarg) and an agentic ERP/CRM that automates SME invoicing and outreach.",
    tags: ["Python", "React", "TypeScript", "Firebase", "AI/Agents", "LangChain"],
    active: true,
  },
  {
    period: "Apr 2025 - Sep 2025",
    role: "Chief Technological Architect (Contract)",
    company: "Times of India",
    desc: "Turned an executive vision into AI Bharatverse, an interactive AI history platform (React + LangChain), shipped end to end in 6 months.",
    tags: ["React", "LangChain", "Python", "AI/LLM"],
    active: false,
  },
  {
    period: "Apr 2024 - Present",
    role: "Founder & CTO",
    company: "CryptoPrism",
    desc: "Full-stack crypto intelligence platform — on-chain analytics, ML trading signals via TimesFM, and automated spot trading bots. 1B+ datapoints across 100+ coins.",
    tags: ["Python", "FastAPI", "BigQuery", "Cloud Run", "Binance API", "TimesFM"],
    active: true,
  },
  {
    period: "Sep 2023 - Mar 2024",
    role: "ML Engineer, Credit-Card Fraud Analytics",
    company: "Barclays",
    desc: "ML pipelines for credit card fraud detection. Fine-tuned models for real-time transaction anomaly detection on large-scale financial datasets.",
    tags: ["Python", "ML", "Data Pipelines", "SQL"],
    active: false,
    brandSlug: "barclays",
  },
  {
    period: "2022 - 2023",
    role: "MSc FinTech",
    company: "Strathclyde Business School",
    desc: "Merit with dissertation topper (82/100). Applied TimesFM to crypto forecasting. Reduced AML false positives from 87% to 59%.",
    tags: ["TimesFM", "NLP", "Bloomberg", "AML"],
    active: false,
  },
  {
    period: "2020 - 2021",
    role: "Project Manager",
    company: "Isha Foundation",
    desc: "Led Kari and the Lost Shrines — 50K+ downloads, 4.5+ rating. Built Mandala Support for Sadhguru app — 4.2M engagements from 120 countries in 42 days.",
    tags: ["Unity", "Flutter", "Mobile", "Product"],
    active: false,
  },
  {
    period: "2017 - 2019",
    role: "Co-Founder",
    company: "Gamerz Nation Esports",
    desc: "Scaled to 7 franchises in 18 months. $100K turnover in inaugural year. Break-even within 12 months. First GeForce-certified gaming zone in India.",
    tags: ["Operations", "Esports", "Revenue"],
    active: false,
  },
  {
    period: "2016 - 2017",
    role: "Feature Specialist",
    company: "Ubisoft",
    desc: "Feature management and QA for AAA titles — Just Dance 2017, For Honor, Far Cry 5, Assassin's Creed Odyssey.",
    tags: ["QA", "Gaming", "Unity", "Unreal Engine"],
    active: false,
    brandSlug: "ubisoft",
  },
];
