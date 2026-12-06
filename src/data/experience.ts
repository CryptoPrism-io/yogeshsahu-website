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
    desc: "Led delivery of 10,000+ LLM-training tasks for frontier AI labs across $30M+ of engagements, from proposal to final deliverable. Ran org-wide packaging for frontier AI-lab and AI-research clients, and set the packaging standards, QA gates and handoffs used across teams. Built evaluation and QA tooling for RL environments and coding-agent tasks; audited 1,000+ task packages and 50,000+ grading criteria to find weak or leaky graders. Stress-tested SOTA models for failure modes and turned the findings into client proposals. Hardened too-easy RL tasks, acted as calibrated second reviewer on hidden grading checks, and fixed a supply-chain risk in grading code.",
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
    desc: "Founded on 72 PB of on-chain data, 1B+ datapoints a day across 100+ coins. Full-stack crypto intelligence platform with on-chain analytics, ML trading signals via TimesFM, and automated spot trading bots.",
    tags: ["Python", "FastAPI", "BigQuery", "Cloud Run", "Binance API", "TimesFM"],
    active: true,
  },
  {
    period: "Sep 2023 - Mar 2024",
    role: "ML Engineer, Credit-Card Fraud Analytics",
    company: "Barclays",
    desc: "Cut fraud-model false positives from 0.7 to 0.4. Fine-tuned fraud models to flag card transactions in real time on large-scale financial datasets, and built the ML pipelines that fed them.",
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
    desc: "Shipped a mobile game and an app feature with 4.2M engagements across 120 countries. Led Kari and the Lost Shrines (50K+ downloads, 4.5+ rating) and built Mandala Support for the Sadhguru app.",
    tags: ["Unity", "Flutter", "Mobile", "Product"],
    active: false,
  },
  {
    period: "2017 - 2019",
    role: "Co-Founder",
    company: "Gamerz Nation Esports",
    desc: "Scaled to 7 franchises, $100K revenue in year one and $1M lifetime revenue, then exited. Break-even within 12 months. First GeForce-certified gaming zone in India.",
    tags: ["Operations", "Esports", "Revenue"],
    active: false,
  },
  {
    period: "2016 - 2017",
    role: "Feature Specialist",
    company: "Ubisoft",
    desc: "Online peer-to-peer multiplayer QA on AAA titles For Honor, Assassin's Creed, Watch Dogs and Just Dance. Feature management across those releases.",
    tags: ["QA", "Gaming", "Unity", "Unreal Engine"],
    active: false,
    brandSlug: "ubisoft",
  },
];
