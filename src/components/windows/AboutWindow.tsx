"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";

const EASE = "cubic-bezier(.16,.84,.44,1)";
const MONO = "var(--font-mono)";
const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";
const SERIF = "var(--font-serif-display)";

const BIO = [
  "I'm a forward deployed engineer and engineering manager. I take what a client asks for and turn it into a shipped, verified deliverable.",
  "For the last year I led org-wide packaging and delivery of LLM-training work at Turing, for frontier AI-lab and AI-research clients: 10,000+ tasks across engagements worth $30M+, from proposal to final deliverable. I built the evaluation and QA tooling behind it, audited 1,000+ delivered task packages and 50,000+ grading criteria, and hardened RL tasks that were too easy to measure real skill.",
  "Before that I was Chief Technological Architect at Times of India (AI Bharatverse, concept to launch in 6 months), an ML engineer on credit-card fraud at Barclays, and the founder of CryptoPrism, an on-chain analytics platform over 1B+ datapoints a day.",
];

const BRAIN = [
  {
    trait: "Hyperfocus",
    shows: "I can sit with a pile of grading criteria for hours and still catch the one that lets a wrong answer pass.",
  },
  {
    trait: "Pattern-finding",
    shows: "Weak graders and leaky tasks repeat the same few shapes. I spot the shape once, then find every other place it shows up.",
  },
  {
    trait: "Context-switching",
    shows: "Delivery means several clients, reviewers and deadlines at once. Moving between them fast is where I'm comfortable.",
  },
];

const QUICK_FACTS = [
  { label: "Based in", value: "Pune, India · travelling" },
  { label: "Time zone", value: "UTC+7 now, then IST" },
  { label: "Focus", value: "FDE · LLM training & evaluation" },
  { label: "Stack", value: "Python · TypeScript · LLMs · GCP" },
  { label: "Education", value: "MSc FinTech, Strathclyde (Merit)" },
  { label: "Languages", value: "English · Hindi · Marathi" },
  { label: "Outside work", value: "Mountaineer (5+ summits over 14,000 ft) · bansuri artist" },
  { label: "Availability", value: "Part-time remote contracts" },
];

const PHILOSOPHY = [
  "I believe in shipping production-grade code, not MVPs.",
  "Every product should have a clear path to revenue from day one.",
  "AI is a multiplier, not a replacement for good architecture.",
  "Performance is a feature—latency kills user trust.",
];

const TABS = ["story", "facts", "beliefs"] as const;

const label = {
  fontFamily: MONO,
  fontSize: 10,
  letterSpacing: "0.14em",
  color: "var(--ys-text-soft)",
  textTransform: "uppercase" as const,
};

export default function AboutWindow({ hideHeader }: { hideHeader?: boolean } = {}) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("story");

  return (
    <div className="h-full overflow-y-auto p-6" style={{ fontFamily: BODY, background: "var(--ys-surface)" }}>
      {!hideHeader && (
        <div className="mb-6">
          <h2 style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 32, color: "var(--ys-text)", marginBottom: 6 }}>About</h2>
          <p style={{ ...label, fontSize: 12 }}>{PROFILE.tagline}</p>
        </div>
      )}

      <div className="mb-6 flex gap-2" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className="focus-ring"
            style={{
              padding: "8px 16px",
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border: "1px solid var(--ys-border)",
              background: activeTab === tab ? "var(--ys-highlight)" : "transparent",
              color: activeTab === tab ? "var(--ys-surface)" : "var(--ys-text)",
              borderRadius: 3,
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ animation: `fadeIn 0.4s ${EASE}` }}>
        {activeTab === "story" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3" style={{ maxWidth: "66ch" }}>
              {BIO.map((p) => (
                <p key={p.slice(0, 24)} style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "var(--ys-text)" }}>
                  {p}
                </p>
              ))}
            </div>

            <section style={{ borderTop: "1px solid var(--ys-border)", paddingTop: 18 }}>
              <h3 style={{ ...label, margin: "0 0 6px" }}>How my brain works</h3>
              <p style={{ margin: "0 0 14px", fontSize: 15, lineHeight: 1.6, color: "var(--ys-text)", maxWidth: "66ch" }}>
                I have ADHD, and I use it on purpose. Three things it gives me show up directly in delivery and evaluation work:
              </p>
              <div className="grid gap-3 md:grid-cols-3">
                {BRAIN.map((b) => (
                  <div key={b.trait} style={{ borderLeft: "3px solid var(--ys-highlight)", padding: "4px 0 4px 14px" }}>
                    <p style={{ margin: "0 0 4px", fontFamily: HEAD, fontWeight: 600, fontSize: 16, color: "var(--ys-text)" }}>{b.trait}</p>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "var(--ys-text-soft)" }}>{b.shows}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === "facts" && (
          <div className="grid grid-cols-2 gap-4">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label} style={{ padding: 16, border: "1px solid var(--ys-border)", borderRadius: 4, background: "rgba(255,245,235,0.5)" }}>
                <div style={{ ...label, fontSize: 9, marginBottom: 4 }}>{fact.label}</div>
                <div style={{ fontSize: 14, color: "var(--ys-text)", fontWeight: 500 }}>{fact.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "beliefs" && (
          <div className="space-y-4">
            {PHILOSOPHY.map((quote) => (
              <div key={quote} style={{ padding: 20, borderLeft: "3px solid var(--ys-highlight)", background: "rgba(255,245,235,0.5)" }}>
                <p style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 16, lineHeight: 1.6, color: "var(--ys-text)", margin: 0 }}>
                  &ldquo;{quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
