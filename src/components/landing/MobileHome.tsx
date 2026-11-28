"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { featuredProjects, projects } from "@/lib/projects";
import { EXPERIENCE } from "@/data/experience";
import MobileNav from "@/components/layout/MobileNav";
import Reveal from "@/components/ui/Reveal";
import { trackEvent } from "@/lib/analytics";
import { AVAILABILITY_LINE, PROFILE } from "@/data/profile";
import WorkWithMePanel from "@/components/windows/WorkWithMe";
import ProofSentence from "./ProofSentence";

const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";

const mono = (size: number, _spacing: string, color: string): CSSProperties => ({
  // Labels: body face, sentence case, no tracking, 13px floor (the size arg is kept for call sites).
  fontSize: Math.max(size + 3, 13),
  fontFamily: "var(--font-body)",
  fontWeight: 500,
  color,
});

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ── opener: who I am, said once ───────────────────────────────────── */
function Opener() {
  return (
    <div
      className="px-[22px] py-6"
      style={{
        background: "var(--ys-deep-2)",
        borderTop: "1px solid rgba(42,23,15,.2)",
        borderBottom: "1px solid rgba(42,23,15,.2)",
        animation: `ip-fade .8s ease .36s both`,
      }}
    >
      <p style={{ fontFamily: BODY, fontSize: 16.5, lineHeight: 1.55, color: "var(--ys-surface)", margin: 0 }}>{PROFILE.opener}</p>
    </div>
  );
}

/* ── editorial section header ────────────────────────────────────────── */
function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="border-t px-[22px] pb-5 pt-8" style={{ borderColor: "var(--ys-surface-muted)" }}>
      <div style={mono(9.5, "0.2em", "var(--ys-text-soft)")}>{kicker}</div>
      <h2
        className="mt-2 text-[27px] font-bold leading-[1.02]"
        style={{ fontFamily: HEAD, color: "var(--ys-text)", letterSpacing: "-0.02em" }}
      >
        {title}
      </h2>
    </div>
  );
}

/* ── selected work — 3 featured projects as editorial rows ────────────── */
function SelectedWork() {
  const reel = featuredProjects.slice(0, 3);
  return (
    <Reveal margin="-40px">
      <section id="mobile-work">
        <SectionHead kicker="AI training & evaluation" title="Selected work" />
      <p
        className="px-[22px] pb-2"
        style={{ fontFamily: BODY, fontSize: 15, lineHeight: 1.6, color: "var(--ys-text-soft)" }}
      >
        Client names stay private. The methods and numbers are below.
      </p>

      {reel.map((p, idx) => (
        <div key={p.id}>
          <Link
            href={`/projects/${p.id}`}
            className="block border-t px-[22px] py-[18px] active:bg-[var(--ys-surface-strong)]"
            style={{ borderColor: "var(--ys-surface-muted)" }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-baseline gap-2.5">
                <span style={mono(10, "0.1em", "var(--ys-text-soft)")}>{String(idx + 1).padStart(2, "0")}</span>
                <h3
                  className="text-[17px] font-bold leading-[1.15]"
                  style={{ fontFamily: HEAD, color: "var(--ys-text)", letterSpacing: "-0.01em" }}
                >
                  {p.name}
                </h3>
              </div>
              <span
                className="shrink-0 whitespace-nowrap px-2 py-1"
                style={{
                  ...mono(9, "0.08em", "var(--ys-accent-strong)"),
                  border: "1px solid rgba(169,61,29,.28)",
                  background: "rgba(207,79,39,.08)",
                }}
              >
                {p.stat} {p.statLabel}
              </span>
            </div>
            <p className="mt-2 text-[13px]" style={{ fontFamily: BODY, lineHeight: 1.55, color: "var(--ys-text-soft)" }}>
              {p.description}
            </p>
          </Link>
        </div>
      ))}

      <Link
        href="/work/tasks"
        className="focus-ring flex items-center justify-between border-t px-[22px] py-[19px]"
        style={{ borderColor: "var(--ys-surface-muted)", background: "var(--ys-accent-strong)", color: "var(--ys-surface)" }}
      >
        <span style={mono(12, "0.14em", "var(--ys-surface)")}>See 10 delivered tasks</span>
        <span style={{ fontFamily: HEAD, fontSize: 18 }}></span>
      </Link>

      {/* writing + resources cross-links */}
      <div className="border-t" style={{ borderColor: "var(--ys-surface-muted)" }}>
        <div className="px-[22px] pb-1 pt-6" style={mono(9.5, "0.2em", "var(--ys-text-soft)")}>
          Log & Resources
        </div>
        <Link
          href="/log"
          className="block border-t px-[22px] py-[14px] active:bg-[var(--ys-surface-strong)]"
          style={{ borderColor: "var(--ys-surface-muted)" }}
        >
          <div className="flex items-baseline justify-between">
            <span className="text-[15px] font-bold" style={{ fontFamily: HEAD, color: "var(--ys-text)", letterSpacing: "-0.01em" }}>
              Log
            </span>
            <span style={mono(9.5, "0.1em", "var(--ys-accent)")}>15 posts</span>
          </div>
          <p className="mt-1 text-[12.5px]" style={{ fontFamily: BODY, lineHeight: 1.5, color: "var(--ys-text-soft)" }}>
            Architecture notes and weekly reflections, tagged and in one thread.
          </p>
        </Link>
        <Link
          href="/resources"
          className="block border-t px-[22px] py-[14px] active:bg-[var(--ys-surface-strong)]"
          style={{ borderColor: "var(--ys-surface-muted)" }}
        >
          <div className="flex items-baseline justify-between">
            <span className="text-[15px] font-bold" style={{ fontFamily: HEAD, color: "var(--ys-text)", letterSpacing: "-0.01em" }}>
              Resources
            </span>
            <span style={mono(9.5, "0.1em", "var(--ys-accent)")}>Hub</span>
          </div>
          <p className="mt-1 text-[12.5px]" style={{ fontFamily: BODY, lineHeight: 1.5, color: "var(--ys-text-soft)" }}>
            Founder + builder playbooks, investors, toolkit.
          </p>
        </Link>
      </div>
    </section>
    </Reveal>
  );
}

/* ── product projects, with images ───────────────────────────────────── */
const PRODUCT_IDS = ["cryptoprism-onchain", "pratyaksha", "gyanmarg", "ai-bharatverse", "timesfm-trading-bot", "kari"];
const PRODUCTS = PRODUCT_IDS.map((id) => projects.find((p) => p.id === id)).filter((p) => p !== undefined);

function ProjectsSection() {
  return (
    <Reveal margin="-40px">
      <section id="mobile-projects">
        <SectionHead kicker="Built end to end" title="Projects" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-[22px] pb-6">
          {PRODUCTS.map((p) => (
            <Link key={p.id} href={`/projects/${p.id}`} className="block">
              <span className="relative block aspect-video overflow-hidden" style={{ background: "var(--ys-surface-muted)", border: "1px solid var(--ys-border)" }}>
                {p.image && <Image src={p.image} alt="" fill sizes="170px" className="object-cover" />}
              </span>
              <span className="mt-2 block text-[14px] font-bold leading-tight" style={{ fontFamily: HEAD, color: "var(--ys-text)" }}>{p.name}</span>
              <span className="mt-0.5 block" style={mono(9, "0.06em", "var(--ys-accent)")}>{p.stat} {p.statLabel}</span>
            </Link>
          ))}
        </div>
        <Link
          href="/work"
          className="focus-ring flex items-center justify-between border-t px-[22px] py-[19px]"
          style={{ borderColor: "var(--ys-surface-muted)", background: "var(--ys-text)", color: "var(--ys-surface)" }}
        >
          <span style={mono(12, "0.14em", "var(--ys-surface)")}>See all case studies</span>
          <span style={{ fontFamily: HEAD, fontSize: 18 }}></span>
        </Link>
      </section>
    </Reveal>
  );
}

/* ── experience, shared with the desktop window ──────────────────────── */
function ExperienceSection() {
  return (
    <Reveal margin="-40px">
      <section id="mobile-experience">
        <SectionHead kicker="Newest first" title="Experience" />
        {EXPERIENCE.map((e) => (
          <div key={e.company + e.period} className="border-t px-[22px] py-[15px]" style={{ borderColor: "var(--ys-surface-muted)" }}>
            <div style={mono(9.5, "0.1em", "var(--ys-text-soft)")}>{e.period}</div>
            <div className="mt-1 text-[15px] font-bold leading-snug" style={{ fontFamily: HEAD, color: "var(--ys-text)" }}>{e.role}</div>
            <div className="text-[13.5px]" style={{ fontFamily: BODY, color: "var(--ys-accent-strong)" }}>{e.company}</div>
          </div>
        ))}
      </section>
    </Reveal>
  );
}

/* ── work with me — condensed diagnostic ─────────────────────────────── */
const MANDATES: { label: string; body: string; color: string }[] = [
  {
    label: "AI Integration",
    body: "Move from level-zero experimentation to product and enterprise rollout without overbuilding the stack.",
    color: "var(--ys-accent-strong)",
  },
  {
    label: "Architecture Clarity",
    body: "Make the technical tradeoffs obvious so product pressure turns into execution instead of confusion.",
    color: "var(--ys-highlight)",
  },
  {
    label: "Stakeholder Alignment",
    body: "Bring product, engineering, and leadership onto one execution path even when authority is fragmented.",
    color: "var(--ys-text)",
  },
];

function DiagnosticSection() {
  return (
    <Reveal margin="-40px">
      <section id="mobile-diagnostic" className="scroll-mt-2">
      <SectionHead kicker="Also available" title="Architecture diagnostic" />
      <div className="px-[22px]">
        <h3
          className="text-[1.7rem] font-black leading-[1.08]"
          style={{ fontFamily: HEAD, color: "var(--ys-text)" }}
        >
          Solutions architecture for teams moving faster than their systems.
        </h3>
        <p className="mt-3 text-[14.5px]" style={{ fontFamily: BODY, lineHeight: 1.6, color: "var(--ys-text-soft)" }}>
          A hands-on chief solutions architect who shapes the work before it&apos;s built. The goal is a next
          90 days that&apos;s executable, scoped, and commercially credible.
        </p>

        {/* entry offer facts */}
        <div
          className="mt-5 flex items-stretch"
          style={{ border: "1px solid var(--ys-border)", background: "var(--ys-surface-strong)" }}
        >
          {[
            { v: "5 days", l: "fixed scope" },
            { v: "USD 999", l: "flat fee" },
            { v: "90-day", l: "execution plan" },
          ].map((f, idx) => (
            <div
              key={f.l}
              className="flex-1 px-3 py-4"
              style={idx > 0 ? { borderLeft: "1px solid var(--ys-border)" } : undefined}
            >
              <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 18, color: "var(--ys-text)" }}>{f.v}</div>
              <div className="mt-1" style={mono(8.5, "0.08em", "var(--ys-text-soft)")}>
                {f.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* mandate types */}
      <div className="mt-6">
        {MANDATES.map((m) => (
          <div
            key={m.label}
            className="border-t px-[22px] py-[15px]"
            style={{ borderColor: "var(--ys-surface-muted)" }}
          >
            <div className="flex items-start gap-3">
              <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full" style={{ background: m.color }} />
              <div>
                <div style={mono(9.5, "0.18em", m.color)}>{m.label}</div>
                <p className="mt-1 text-[13.5px]" style={{ fontFamily: BODY, lineHeight: 1.55, color: "var(--ys-text)" }}>
                  {m.body}
                </p>
              </div>
            </div>
</div>
      ))}
      </div>

      <a
        href={MAILTO}
        onClick={() => trackEvent("diagnostic_click", { source: "mobile_diagnostic" })}
        className="focus-ring flex w-full items-center justify-between border-t px-[22px] py-[19px]"
        style={{ borderColor: "var(--ys-surface-muted)", background: "var(--ys-text)", color: "var(--ys-surface)" }}
      >
        <span style={mono(12, "0.14em", "var(--ys-surface)")}>Ask about a diagnostic</span>
        <span style={{ fontSize: 16 }}></span>
      </a>
    </section>
    </Reveal>
  );
}

/* ── contact ─────────────────────────────────────────────────────────── */
const MAILTO =
  "mailto:" + PROFILE.links.email + "?subject=5-day%20CTO%20Diagnostic&body=Hi%20Yogesh%2C%0A%0AI%20want%20to%20explore%20the%205-day%20CTO%20diagnostic.%20The%20main%20issue%20we%20are%20dealing%20with%20is%3A%20%0A%0ACompany%3A%20%0AStage%3A%20%0ACurrent%20pressure%3A%20";

function HireSection() {
  return (
    <section id="hire" className="scroll-mt-2">
      <SectionHead kicker="Hire me" title="Work with me" />
      <div className="px-[22px] pb-8">
        <WorkWithMePanel compact />
      </div>
    </section>
  );
}

/* ── utility nav — four big targets ──────────────────────────────────── */
function NavStrip() {
  const cell = "flex flex-col items-center justify-center gap-1 py-[15px] active:bg-[var(--ys-surface-strong)] active:scale-[0.95] transition-transform duration-75";
  const label: CSSProperties = mono(10.5, "0.14em", "var(--ys-text)");
  const sub: CSSProperties = mono(8, "0.1em", "var(--ys-text-soft)");
  return (
    <div className="grid grid-cols-4" style={{ background: "var(--ys-surface-muted)", gap: 1 }}>
      <Link href="/work" className={cell} style={{ background: "var(--ys-surface)" }}>
        <span style={label}>Work</span>
        <span style={sub}>Case studies</span>
      </Link>
      <a href={PROFILE.links.resume} target="_blank" rel="noopener" onClick={() => trackEvent("cv_download", { source: "mobile_nav" })} className={cell} style={{ background: "var(--ys-surface)" }}>
        <span style={label}>Resume</span>
        <span style={sub}>PDF</span>
      </a>
      <Link href="/log" className={cell} style={{ background: "var(--ys-surface)" }}>
        <span style={label}>Log</span>
        <span style={sub}>Writing</span>
      </Link>
      <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className={cell} style={{ background: "var(--ys-surface)" }}>
        <span style={label}>LinkedIn</span>
        <span style={sub}>Profile</span>
      </a>
    </div>
  );
}

/* ── sticky Hire me: shows once the main button scrolls away ────────── */
function useShowSticky() {
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const cta = ctaRef.current;
    const hire = document.getElementById("hire");
    if (!cta || !hire) return;
    const seen = { cta: true, hire: false };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) seen.cta = e.isIntersecting || e.boundingClientRect.top > 0;
        if (e.target === hire) seen.hire = e.isIntersecting;
      }
      setShow(!seen.cta && !seen.hire);
    });
    io.observe(cta);
    io.observe(hire);
    return () => io.disconnect();
  }, []);
  return { ctaRef, show };
}

function hireNow(source: string) {
  trackEvent("hire_click", { source });
  scrollToId("hire");
}

export default function MobileHome() {
  const { ctaRef, show } = useShowSticky();

  // Deep link from the resume / profiles: /#hire lands on the hire section.
  useEffect(() => {
    if (window.location.hash === "#hire") setTimeout(() => scrollToId("hire"), 300);
  }, []);

  return (
    <main className="fixed inset-0 overflow-y-auto" style={{ background: "var(--ys-surface)" }}>
      {/* ============ HERO ============ */}
      <header className="relative overflow-hidden" style={{ background: "var(--ys-bg-deep)" }}>
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] mix-blend-multiply"
          aria-hidden
        >
          <filter id="m-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#m-grain)" />
        </svg>

        <div className="on-dark relative z-[2] mx-auto max-w-[480px]">
          <div className="flex h-14 items-center px-2" style={{ borderBottom: "1px solid rgba(42,23,15,.2)" }}>
            <MobileNav light />
            <span className="flex-1 text-center text-[17px] font-semibold" style={{ fontFamily: HEAD, color: "var(--ys-surface)" }}>
              YS.
            </span>
            <span className="w-11" aria-hidden />
          </div>

          <div className="px-[22px] pb-7 pt-7">
            <div className="flex items-center gap-4">
              <div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-full" style={{ border: "1px solid rgba(255,248,241,.6)" }}>
                <Image src="/images/profile.jpg" alt="Yogesh Sahu" width={84} height={84} className="h-full w-full object-cover" priority />
              </div>
              <h1
                className="m-0"
                style={{
                  fontFamily: HEAD,
                  fontWeight: 600,
                  fontSize: "clamp(38px, 11vw, 52px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                  color: "var(--ys-surface)",
                }}
              >
                Yogesh Sahu
              </h1>
            </div>
            <p className="mt-5 mb-0 text-[16px] font-medium leading-snug" style={{ color: "var(--ys-surface)" }}>
              {PROFILE.tagline}
            </p>
            <p className="mt-2 mb-0 flex items-center gap-2 text-[14px]" style={{ color: "var(--ys-surface)" }}>
              <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--ys-on-dark-signal)" }} />
              {AVAILABILITY_LINE}
            </p>
          </div>

          <Opener />
        </div>
      </header>

      {/* ============ METRICS + CTA + NAV ============ */}
      <div className="mx-auto max-w-[480px]" style={{ background: "var(--ys-surface)" }}>
        <p className="m-0 px-[22px] py-5 text-[16px] leading-[1.6]" style={{ color: "var(--ys-text-soft)", background: "var(--ys-surface)" }}>
          <ProofSentence figureSize={18} />
        </p>

        <button
          ref={ctaRef}
          onClick={() => hireNow("mobile_home")}
          className="focus-ring flex w-full items-center justify-between px-[22px] py-[19px]"
          style={{ background: "var(--ys-accent-strong)", color: "var(--ys-surface)", border: "none" }}
        >
          <span style={mono(13, "0.16em", "var(--ys-surface)")}>Hire me</span>
          <span style={{ fontSize: 16 }}></span>
        </button>

        <NavStrip />

        {/* ============ CONTENT ============ */}
        <SelectedWork />
        <ProjectsSection />
        <ExperienceSection />
        <HireSection />
        <DiagnosticSection />
      </div>

      {/* ============ FOOTER ============ */}
      <footer className="px-[22px] pb-10 pt-8" style={{ background: "var(--ys-surface)" }}>
        <div
          style={{
            borderTop: "1px solid var(--ys-border)",
            paddingTop: 20,
            ...mono(10, "0.14em", "var(--ys-text-soft)"),
            lineHeight: 1.9,
          }}
        >
          © 2026 YOGESH SAHU
          <br />
          {AVAILABILITY_LINE}
        </div>
      </footer>

      {show && (
        <button
          onClick={() => hireNow("mobile_sticky")}
          className="focus-ring fixed inset-x-3 z-50 flex items-center justify-between rounded-[4px] px-5 py-4"
          style={{
            bottom: "max(12px, env(safe-area-inset-bottom))",
            background: "var(--ys-accent-strong)",
            color: "var(--ys-surface)",
            border: "none",
            boxShadow: "0 12px 30px -10px rgba(42,23,15,.55)",
          }}
        >
          <span style={mono(13, "0.16em", "var(--ys-surface)")}>Hire me</span>
          <span style={{ fontSize: 16 }}></span>
        </button>
      )}
    </main>
  );
}
