"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { AVAILABILITY_LINE, PROFILE } from "@/data/profile";
import ProofSentence from "./ProofSentence";
import { EXPERIENCE } from "@/data/experience";
import { projects } from "@/lib/projects";

// Space the panel leaves for the top strip and the labelled dock.
export const LANDING_TOP = 64;
export const LANDING_BOTTOM = 132;

const LANDING_PROJECT_IDS = ["cryptoprism-onchain", "pratyaksha", "gyanmarg", "ai-bharatverse", "timesfm-trading-bot", "kari"];
const LANDING_PROJECTS = LANDING_PROJECT_IDS.map((id) => projects.find((p) => p.id === id)).filter((p) => p !== undefined);

function SectionHead({ title, action, onAction }: { title: string; action: string; onAction: () => void }) {
  return (
    <div className="mt-9 mb-3 flex items-baseline justify-between border-t pt-5" style={{ borderColor: "var(--ys-border)" }}>
      <h2 className="m-0 text-[19px] font-semibold" style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}>
        {title}
      </h2>
      <button type="button" onClick={onAction} className="text-button link text-[14px]">
        {action}
      </button>
    </div>
  );
}

export default function LaunchDeck({ onOpen }: { onOpen: (id: string) => void }) {
  const [atEnd, setAtEnd] = useState(false);

  return (
    <section
      className="pointer-events-none absolute left-1/2 z-[2] flex -translate-x-1/2 items-center"
      style={{ top: LANDING_TOP, bottom: LANDING_BOTTOM, width: "min(900px, calc(100vw - 48px))" }}
    >
      <article
        aria-label="Identity panel"
        onScroll={(e) => {
          const el = e.currentTarget;
          setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 8);
        }}
        className={`scroll-area scroll-fade pointer-events-auto relative max-h-full w-full overflow-y-auto ${atEnd ? "at-end" : ""}`}
        style={{
          background: "var(--ys-surface)",
          border: "1px solid var(--ys-border)",
          borderRadius: 6,
          padding: "30px 36px 34px",
          boxShadow: "0 28px 64px -30px rgba(42,23,15,0.6)",
          fontFamily: "var(--font-body)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-[15px] font-medium" style={{ color: "var(--ys-text)" }}>
            {PROFILE.tagline}
          </p>
          <p className="m-0 flex items-center gap-2 text-[14px] font-medium" style={{ color: "var(--ys-highlight)" }}>
            <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--ys-highlight)" }} />
            {AVAILABILITY_LINE}
          </p>
        </div>

        <div className="mt-6 grid items-start gap-8" style={{ gridTemplateColumns: "1fr 160px" }}>
          <div>
            <h1
              className="m-0"
              style={{ fontFamily: "var(--font-headline)", fontWeight: 600, fontSize: 52, lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--ys-text)" }}
            >
              <span style={{ display: "block", overflow: "hidden" }}>
                <span style={{ display: "block", animation: "ip-line .8s cubic-bezier(.16,.84,.44,1) both" }}>Yogesh Sahu</span>
              </span>
            </h1>
            <p className="mt-4 mb-0 text-[17px] leading-[1.6]" style={{ color: "var(--ys-text)", maxWidth: "60ch" }}>
              {PROFILE.opener}
            </p>
            <p className="mt-3 mb-0 text-[15.5px] leading-[1.6]" style={{ color: "var(--ys-text-soft)", maxWidth: "62ch" }}>
              <ProofSentence /> Previously at {PROFILE.credibility.slice(1).join(" and ")}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpen("about")}
            aria-label="Open About"
            className="relative h-[160px] w-[160px] overflow-hidden rounded-[4px] p-0"
            style={{ border: "1px solid var(--ys-border)", background: "var(--ys-surface-muted)", cursor: "pointer" }}
          >
            <Image src="/images/profile.jpg" alt="Yogesh Sahu" fill sizes="160px" priority style={{ objectFit: "cover", filter: "grayscale(1) contrast(1.02)" }} />
          </button>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              trackEvent("hire_click", { source: "identity_panel" });
              onOpen("contact");
            }}
          >
            Hire me
          </button>
          <Link href="/work/tasks" className="btn btn-secondary" onClick={() => trackEvent("nav_click", { source: "identity_panel", to: "tasks" })}>
            See ten delivered tasks
          </Link>
          <a href={PROFILE.links.resume} target="_blank" rel="noopener" className="link ml-2 text-[15px]" onClick={() => trackEvent("cv_download", { source: "identity_panel" })}>
            Download resume (PDF)
          </a>
        </div>

        <SectionHead title="Experience" action="Full timeline" onAction={() => onOpen("experience")} />
        <ol className="m-0 list-none p-0">
          {EXPERIENCE.filter((e) => !e.company.includes("Business School")).map((e) => (
            <li key={e.company + e.period} className="grid gap-4 py-2.5" style={{ gridTemplateColumns: "160px 1fr", borderTop: "1px solid var(--ys-surface-muted)" }}>
              <span className="t-meta pt-0.5">{e.period.replace(" - ", " to ")}</span>
              <span className="text-[15px]" style={{ color: "var(--ys-text)" }}>
                <span className="font-semibold">{e.role}</span>
                <span style={{ color: "var(--ys-text-soft)" }}> at {e.company}</span>
              </span>
            </li>
          ))}
        </ol>

        <SectionHead title="Projects" action="All projects" onAction={() => onOpen("projects")} />
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
          {LANDING_PROJECTS.map((p) => (
            <Link key={p.id} href={`/projects/${p.id}`} className="group block no-underline">
              <span className="relative block overflow-hidden rounded-[3px]" style={{ aspectRatio: "16 / 9", background: "var(--ys-surface-muted)", border: "1px solid var(--ys-border)" }}>
                {p.image && <Image src={p.image} alt="" fill sizes="270px" style={{ objectFit: "cover" }} />}
              </span>
              <span className="mt-2 block text-[15px] font-semibold group-hover:underline" style={{ color: "var(--ys-text)" }}>
                {p.name}
              </span>
              <span className="t-label block">
                <span className="t-figure" style={{ color: "var(--ys-accent-strong)", fontSize: 13 }}>{p.stat}</span> {p.statLabel}
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-7 mb-0 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
          <Link href="/work" className="link">All case studies</Link>
          <Link href="/log" className="link">Log</Link>
        </p>
      </article>
    </section>
  );
}
