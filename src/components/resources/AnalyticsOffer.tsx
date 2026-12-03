"use client";

import Link from "next/link";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import CopyBox from "./CopyBox";
import {
  SNIPPET,
  HELPER,
  EVENTS_GUIDE,
  GOALS_SQL,
  VERIFY,
  FULL_PROMPT,
  MAILTO_SUBJECT,
  MAILTO_BODY,
} from "@/data/analytics-offer";

const MAILTO = `mailto:yogesh.sahu@cryptoprism.io?subject=${encodeURIComponent(
  MAILTO_SUBJECT
)}&body=${encodeURIComponent(MAILTO_BODY)}`;

const FOUNDER_QUESTIONS = [
  "Why aren't people signing up?",
  "Did last week's launch actually work?",
  "What's the one thing I should change this week?",
];

const EXAMPLE = [
  ["Biggest opportunity", "Mobile conversion is 38% below desktop."],
  ["Recommended experiment", "Move the primary CTA above the comparison table."],
  ["Success metric", "Mobile signup conversion > 4.5%."],
  ["Confidence", "Medium. Hypotheses are kept apart from facts, and correlation is never read as cause."],
];

const OFFER = [
  "A 3-week concierge pilot on your product",
  "A weekly product memo: what changed, why, and one experiment to run",
  "Ask anything, any time, in plain language. No dashboard required.",
];

const STEPS = [
  {
    n: "01",
    title: "Connect",
    line: "Paste one cookieless tracking snippet. No consent banners, no third-party data.",
  },
  {
    n: "02",
    title: "Ask",
    line: "Ask anything about traffic, conversion, launches and drop-offs, in plain language.",
  },
  {
    n: "03",
    title: "Act",
    line: "Get one evidence-backed recommendation and a metric to test it against.",
  },
];

export default function AnalyticsOffer() {
  useEffect(() => {
    trackEvent("analytics_view");
  }, []);

  const handlePartnerCta = () => {
    trackEvent("contact_click", { source: "design-partner" });
  };

  return (
    <div className="space-y-14 pb-4">
      <section className="grid gap-5">
        <p className="m-0 flex items-center gap-2 text-[14px]" style={{ color: "var(--muted)" }}>
          <Link href="/resources" className="draw draw--rest">
            Resources
          </Link>
          <span aria-hidden="true">/</span> AI Product Analyst
        </p>
        <h1 className="m-0 font-semibold" style={{ fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 1, letterSpacing: "-0.03em", maxWidth: "20ch" }}>
          Your analytics tell you what happened. This tells you what to do next.
        </h1>
        <p className="lede">
          A lightweight AI product analyst that turns product behaviour into an evidence-backed action to take next.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a href="#design-partner" onClick={handlePartnerCta} className="btn">
            Become a design partner
            <span className="btn__arrow" aria-hidden="true">&rarr;</span>
          </a>
          <a href="#builder" className="btn btn--ghost">
            Build it yourself
          </a>
        </div>
      </section>

      <section className="slab">
        <h2 className="slab__label">What founders actually ask</h2>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {FOUNDER_QUESTIONS.map((q) => (
            <li key={q} className="chip">
              “{q}”
            </li>
          ))}
        </ul>

        <h3 className="slab__label" style={{ marginTop: 40 }}>
          What an answer looks like. Illustrative example, not live data.
        </h3>
        <dl className="m-0 grid gap-x-6 md:grid-cols-2" style={{ borderTop: "1px solid var(--line-strong)" }}>
          {EXAMPLE.map(([term, line]) => (
            <div key={term} className="py-4" style={{ borderBottom: "1px solid var(--line-strong)" }}>
              <dt className="text-[14px]" style={{ color: "var(--muted)" }}>{term}</dt>
              <dd className="m-0 mt-1 text-[17px] leading-[1.5]">{line}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="slab">
        <h2 className="slab__label">How it works</h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <b>{s.title}</b>
              <span>{s.line}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="design-partner" className="slab scroll-mt-28">
        <p className="slab__label">The offer</p>
        <h2 className="h2">Looking for 3 design partners</h2>
        <p className="mt-6 max-w-[58ch]" style={{ color: "var(--muted)" }}>
          I&apos;ll set this up on your product and run the AI Product Analyst with you for
          3 weeks. No charge while I&apos;m validating it. In return, I want honest feedback
          and to understand the questions you actually want your analytics to answer.
        </p>
        <ul className="mt-6 max-w-[58ch] list-none p-0" style={{ borderTop: "1px solid var(--line-strong)" }}>
          {OFFER.map((line) => (
            <li key={line} className="py-3 text-[16px]" style={{ borderBottom: "1px solid var(--line-strong)" }}>
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={MAILTO} onClick={handlePartnerCta} className="btn">
            Try it on my product
            <span className="btn__arrow" aria-hidden="true">&rarr;</span>
          </a>
          <span className="text-[14px]" style={{ color: "var(--muted)" }}>
            3 spots, 3 weeks, zero cost while validating
          </span>
        </div>
        <p className="mt-4 text-[16px]" style={{ color: "var(--muted)" }}>
          Your data stays yours: cookieless tracking, self-hosted, no third-party data.
        </p>
      </section>

      <section id="builder" className="slab scroll-mt-28 grid gap-6">
        <p className="slab__label">Build it yourself</p>
        <h2 className="h2">Want to build it yourself?</h2>
        <p className="max-w-[62ch]" style={{ color: "var(--muted)" }}>
          The complete toolkit: prompt, skill file and snippets. Works with any AI
          coding agent (Claude, Cursor, Copilot). Paste the full prompt into your
          agent, or download the skill and drop it into .claude/skills/.
        </p>

        <div className="grid gap-x-6 gap-y-8 lg:grid-cols-2">
          <CopyBox label="01 · Tracking snippet" code={SNIPPET} piece="snippet" />
          <CopyBox label="02 · trackEvent helper (TS)" code={HELPER} piece="helper" />
          <CopyBox label="03 · Event naming guidance" code={EVENTS_GUIDE} piece="events" />
          <CopyBox label="04 · Register conversion Goals" code={GOALS_SQL} piece="goals" />
          <div className="lg:col-span-2">
            <CopyBox label="05 · Verify it works" code={VERIFY} piece="verify" />
          </div>
          <div className="lg:col-span-2">
            <CopyBox
              label="06 · Full prompt, paste into any agent"
              code={FULL_PROMPT}
              piece="full"
              maxHeight={380}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a href="/skills/plausible-analytics.zip" className="btn btn--ghost">
            Download the toolkit (.zip)
          </a>
          <span className="text-[14px]" style={{ color: "var(--muted)" }}>
            README, SKILL.md and snippets. Replace YOUR-DOMAIN with your product&apos;s domain.
          </span>
        </div>
      </section>

      <p className="m-0 max-w-[62ch] text-[16px]" style={{ color: "var(--muted)" }}>
        Built on a self-hosted, cookieless stack. No consent banners, no third-party data, no dark patterns.
      </p>
    </div>
  );
}
