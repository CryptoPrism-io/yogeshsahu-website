import { CURRENT_MONTH_YEAR } from "@/lib/availability";

// Single source for who Yogesh is now. Wording follows the resume
// ~/job-push/resume/Yogesh-Sahu-FDE-2026-11.html; if they disagree, the resume wins.

export const PROFILE = {
  name: "Yogesh Sahu",
  tagline: "Forward Deployed Engineer, LLM Training & Evaluation Lead",
  pageTitle: "Yogesh Sahu: Forward Deployed Engineer & LLM Evaluation Lead",
  metaDescription:
    "Forward deployed engineer and LLM training and evaluation lead. Led delivery of 10,000+ LLM-training tasks for frontier AI labs. Open to full-time roles and contracts, remote.",
  opener:
    "ADHD brain, used on purpose: hyperfocus, fast pattern-finding and quick context-switching. At Turing I led delivery of 10,000+ LLM-training tasks for frontier AI labs, and built the evaluation and QA tooling behind them.",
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
