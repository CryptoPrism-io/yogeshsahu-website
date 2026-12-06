import { CURRENT_MONTH_YEAR } from "@/lib/availability";

// Single source for who Yogesh is now. Wording follows the resume
// ~/job-push/resume/Yogesh-Sahu-FDE-2026-11.html; if they disagree, the resume wins.

export const PROFILE = {
  name: "Yogesh Sahu",
  tagline: "Forward Deployed Engineer, LLM Training & Evaluation Lead",
  pageTitle: "Yogesh Sahu: Forward Deployed Engineer & LLM Evaluation Lead",
  metaDescription:
    "Forward deployed engineer and LLM evaluation lead. Led delivery of 10,000+ LLM-training tasks for frontier AI labs. Open to full-time roles and contracts.",
  opener: "At Turing I led LLM-training delivery for frontier AI labs, and built the evaluation and QA tooling behind it.",
  howIThink: "Neurodivergent. I run 8 terminals at once, iterate fast and let the data decide.",
  credibility: ["Turing", "Times of India", "Barclays"],
  proofs: [
    { value: 10000, suffix: "+", label: "LLM-training tasks delivered" },
    { value: 30, prefix: "$", suffix: "M+", label: "In client engagements" },
    { value: 50000, suffix: "+", label: "Grading criteria audited" },
  ],
  beforeTuring:
    "Before Turing: Chief Technological Architect at Times of India, ML engineer at Barclays, founder of CryptoPrism.",
  links: {
    resume: "/yogesh-sahu-cv.pdf",
    email: "yogesh.sahu@cryptoprism.io",
    linkedin: "https://www.linkedin.com/in/yogeshsahu-/",
    github: "https://github.com/CryptoPrism-io",
  },
  hire: {
    whatIDo: [
      "Forward deployed engineering: turn a client ask into a shipped, verified deliverable.",
      "LLM training delivery: scoping, packaging standards, QA gates and handoffs at scale.",
      "Evaluation and QA leadership: rubrics, verifiers, LLM-as-judge, reviewer calibration.",
      "RL environment and grader audits: find weak or leaky graders, harden too-easy tasks.",
    ],
    howIWork: [
      "Remote. Open to full-time roles and contracts.",
      "Time zone flexible: UTC+7 now, then IST (UTC+5:30).",
      "Written updates by default, calls when they save time.",
    ],
    openTo: ["Forward Deployed Engineer", "Delivery lead", "Evaluation lead", "Expert reviewer"],
  },
} as const;

export const AVAILABILITY_LINE = `Open to full-time roles and contracts, remote, ${CURRENT_MONTH_YEAR}`;

export function formatProof(p: (typeof PROFILE.proofs)[number], n: number = p.value): string {
  return `${"prefix" in p ? p.prefix : ""}${n.toLocaleString("en-US")}${p.suffix}`;
}

export interface Win {
  value: string;
  label: string;
  org: string;
}

/** The home hero's check rows: the Turing proofs, then one headline win per earlier role. */
export const WINS: Win[] = [
  ...PROFILE.proofs.map((p) => ({ value: formatProof(p), label: p.label, org: "Turing" })),
  { value: "72 PB", label: "On-chain data, 1B+ datapoints a day across 100+ coins", org: "CryptoPrism" },
  { value: "0.7 to 0.4", label: "Fraud-model false positives", org: "Barclays" },
  { value: "4.2M", label: "Engagements across 120 countries", org: "Isha Foundation" },
  { value: "$1M", label: "Lifetime revenue, 7 franchises, exited", org: "Gamerz Nation" },
  { value: "AAA", label: "Multiplayer QA on For Honor, Assassin's Creed, Watch Dogs, Just Dance", org: "Ubisoft" },
];
