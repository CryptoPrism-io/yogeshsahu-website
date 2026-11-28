"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { featuredProjects } from "@/lib/projects";
import MobileNav from "@/components/layout/MobileNav";
import Reveal from "@/components/ui/Reveal";
import { trackEvent } from "@/lib/analytics";
import { AVAILABILITY_LINE, PROFILE, formatProof } from "@/data/profile";
import WorkWithMePanel from "@/components/windows/WorkWithMe";

const MONO = "var(--font-mono)";
const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";
const SERIF = "var(--font-serif-display)";
const EASE = "cubic-bezier(.16,.84,.44,1)";

/* ── count-up for the three proofs; server text is the final value ──── */
const easeOutExpo = (x: number) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));

function ProofNumber({ proof, delay }: { proof: (typeof PROFILE.proofs)[number]; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const id = setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1000);
        el.textContent = formatProof(proof, Math.round(easeOutExpo(p) * proof.value));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf);
    };
  }, [proof, delay]);
  return <span ref={ref}>{formatProof(proof)}</span>;
}

/* ── live IST clock, ported from the desktop deck ────────────────────── */
function useClock() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const fmt = () => {
      try {
        const t = new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        });
        setClock(`${t} IST`);
      } catch {
        /* noop */
      }
    };
    fmt();
    const id = setInterval(fmt, 1000);
    return () => clearInterval(id);
  }, []);
  return clock;
}

const mono = (size: number, spacing: string, color: string): CSSProperties => ({
  fontFamily: MONO,
  fontSize: size,
  letterSpacing: spacing,
  color,
  textTransform: "uppercase",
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
        background: "var(--ys-bg-deep)",
        borderTop: "1px solid rgba(42,23,15,.2)",
        borderBottom: "1px solid rgba(42,23,15,.2)",
        animation: `ip-fade .8s ease .36s both`,
      }}
    >
      <p style={{ fontFamily: BODY, fontSize: 16.5, lineHeight: 1.55, color: "#fff8f1", margin: 0 }}>{PROFILE.opener}</p>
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

/* ── merged ventures + track record (each fact appears once) ──────────── */
const VENTURES: { name: string; role: string; metric: string; metricColor: string; body: string }[] = [
  {
    name: "CryptoPrism",
    role: "Founder & CTO",
    metric: "1B+ / day",
    metricColor: "var(--ys-highlight)",
    body: "On-chain analytics over 1B+ datapoints a day across 100+ assets: FastAPI on Cloud Run, BigQuery pipelines, TimesFM ML signals.",
  },
  {
    name: "Trinetry Infotech",
    role: "Founder & Lead Engineer",
    metric: "Agentic AI",
    metricColor: "var(--ys-accent)",
    body: "AI SaaS products with agent pipelines (Pratyaksha, GyanMarg) and an agentic ERP/CRM that automates SME invoicing and outreach.",
  },
];

const TRACK: { k: string; v: string; d: string }[] = [
  { k: "Kari · Isha Foundation", v: "50K+", d: "Mobile game, 50,000+ downloads, 4.5★." },
  { k: "Gamerz Nation", v: "100K+", d: "First startup at 22 — 7 franchises, 100K+ first-year revenue." },
  { k: "Times of India", v: "Chief Architect", d: "Built AI Bharatverse — interactive AI history platform." },
  { k: "Barclays", v: "ML · Fraud", d: "ML pipelines for credit-card fraud detection at scale." },
  { k: "Strathclyde", v: "MSc FinTech", d: "Merit, dissertation topper (82/100). AML false positives 87% → 59%." },
];

function VenturesSection() {
  return (
    <Reveal margin="-40px">
      <section id="mobile-ventures">
        <SectionHead kicker="Before Turing" title="Ventures & track record" />

      {VENTURES.map((v) => (
        <div
          key={v.name}
          className="border-t px-[22px] pb-6 pt-5"
          style={{ borderColor: "var(--ys-surface-muted)" }}
        >
          <div className="flex items-baseline justify-between">
            <span style={mono(11, "0.14em", "var(--ys-text)")}>{v.name}</span>
            <span style={mono(9.5, "0.12em", "var(--ys-text-soft)")}>{v.role}</span>
          </div>
          <div
            style={{
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: "clamp(34px,10.5vw,46px)",
              color: v.metricColor,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              margin: "10px 0 12px",
            }}
          >
            {v.metric}
          </div>
          <p style={{ fontFamily: BODY, fontSize: 14, lineHeight: 1.55, color: "var(--ys-text)" }}>{v.body}</p>
        </div>
      ))}

      {/* track record — one line each, no cards */}
      <div className="border-t px-[22px] pb-2 pt-6" style={{ borderColor: "var(--ys-surface-muted)" }}>
        <div style={mono(9.5, "0.2em", "var(--ys-text-soft)")}>Track Record</div>
      </div>
      {TRACK.map((t) => (
        <div
          key={t.k}
          className="px-[22px] py-[15px]"
          style={{ borderTop: "1px solid var(--ys-surface-muted)" }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span
              className="text-[14px] font-bold"
              style={{ fontFamily: HEAD, color: "var(--ys-text)", letterSpacing: "-0.01em" }}
            >
              {t.k}
            </span>
            <span className="shrink-0" style={mono(10, "0.1em", "var(--ys-accent)")}>
              {t.v}
            </span>
          </div>
          <p className="mt-1 text-[12.5px]" style={{ fontFamily: BODY, lineHeight: 1.5, color: "var(--ys-text-soft)" }}>
            {t.d}
          </p>
        </div>
      ))}
    </section>
    </Reveal>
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
                <span style={mono(10, "0.1em", "#c9ad97")}>{String(idx + 1).padStart(2, "0")}</span>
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
        <span style={{ fontFamily: HEAD, fontSize: 18 }}>→</span>
      </Link>
      <Link
        href="/work"
        className="focus-ring flex items-center justify-between border-t px-[22px] py-[19px]"
        style={{ borderColor: "var(--ys-surface-muted)", background: "var(--ys-text)", color: "var(--ys-surface)" }}
      >
        <span style={mono(12, "0.14em", "var(--ys-surface)")}>See all case studies</span>
        <span style={{ fontFamily: HEAD, fontSize: 18 }}>→</span>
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
            <span style={mono(9.5, "0.1em", "var(--ys-accent)")}>15 posts →</span>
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
            <span style={mono(9.5, "0.1em", "var(--ys-accent)")}>Hub →</span>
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

/* ── work with me — condensed diagnostic ─────────────────────────────── */
const MANDATES: { label: string; body: string; color: string }[] = [
  {
    label: "AI Integration",
    body: "Move from level-zero experimentation to product and enterprise rollout without overbuilding the stack.",
    color: "var(--ys-accent)",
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
          style={{ fontFamily: SERIF, color: "var(--ys-text)" }}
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
        <span style={{ fontSize: 16 }}>→</span>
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
  const clock = useClock();
  const { ctaRef, show } = useShowSticky();

  // Deep link from the resume / profiles: /#hire lands on the hire section.
  useEffect(() => {
    if (window.location.hash === "#hire") setTimeout(() => scrollToId("hire"), 300);
  }, []);

  return (
    <div className="fixed inset-0 overflow-y-auto" style={{ background: "var(--ys-surface)" }}>
      {/* ============ HERO ============ */}
      <header className="relative overflow-hidden" style={{ background: "var(--ys-bg)" }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(120% 50% at 92% 0%,rgba(255,242,228,.12),transparent 55%),radial-gradient(120% 45% at 0% 100%,rgba(168,79,45,.5),transparent 55%)",
          }}
        />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] mix-blend-multiply"
          aria-hidden
        >
          <filter id="m-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#m-grain)" />
        </svg>

        <div className="relative z-[2] mx-auto max-w-[480px]">
          {/* slim top bar */}
          <div
            className="flex h-[52px] items-center px-[8px]"
            style={{ borderBottom: "1px solid rgba(42,23,15,.16)", animation: `ip-fade .6s ease both` }}
          >
            <MobileNav light />
            <span
              style={{
                flex: 1,
                textAlign: "center",
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: "-0.02em",
                color: "#fff8f1",
              }}
            >
              YS.
            </span>
            <span
              className="flex items-center gap-[7px] pr-[14px]"
              style={mono(10, "0.14em", "rgba(255,248,241,.74)")}
            >
              <span
                className="inline-block h-[6px] w-[6px] rounded-full"
                style={{ background: "var(--ys-highlight)", animation: "ip-pulse 2.4s ease-in-out infinite" }}
              />
              <span suppressHydrationWarning>{clock || "—"}</span>
            </span>
          </div>

          {/* hero block */}
          <div className="px-[22px] pb-[30px] pt-[26px]">
            <div className="flex items-start justify-between gap-4">
              <div style={{ animation: `ip-rise .8s ${EASE} .05s both` }}>
                <p style={{ ...mono(10.5, "0.18em", "#fff8f1"), lineHeight: 1.75, fontWeight: 600 }}>
                  Forward Deployed
                  <br />
                  Engineer
                  <br />
                  <span style={{ color: "rgba(255,248,241,.78)", fontWeight: 400 }}>LLM Training &amp;
                  <br />
                  Evaluation Lead</span>
                </p>
                <div className="mt-3 h-px w-[52px]" style={{ background: "rgba(255,248,241,.42)" }} />
              </div>

              {/* headshot + teal registration arc */}
              <div className="relative h-[116px] w-[116px] shrink-0" style={{ animation: `ip-rise .9s ${EASE} .1s both` }}>
                <span
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    inset: -7,
                    border: "2px solid transparent",
                    borderTopColor: "var(--ys-highlight)",
                    borderRightColor: "var(--ys-highlight)",
                  }}
                />
                <div
                  className="relative h-[116px] w-[116px] overflow-hidden rounded-full"
                  style={{ border: "1px solid rgba(255,248,241,.5)" }}
                >
                  <Image
                    src="/images/profile.jpg"
                    alt="Yogesh Sahu"
                    width={116}
                    height={116}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* name lockup */}
            <h1 className="mt-6">
              <span
                className="block font-bold"
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: "clamp(62px,19vw,104px)",
                  lineHeight: 0.82,
                  letterSpacing: "-0.01em",
                  color: "#fff8f1",
                  textShadow: "3px 4px 0 rgba(42,23,15,.22)",
                  animation: `ip-line .9s ${EASE} .12s both`,
                }}
              >
                Yogesh
              </span>
              <span className="-mt-px flex justify-end">
                <span
                  className="uppercase"
                  style={{
                    fontFamily: HEAD,
                    fontWeight: 700,
                    fontSize: "clamp(42px,12.5vw,72px)",
                    lineHeight: 0.9,
                    letterSpacing: "-0.02em",
                    color: "#fff8f1",
                    textShadow: "2px 3px 0 rgba(42,23,15,.18)",
                    animation: `ip-line .9s ${EASE} .2s both`,
                  }}
                >
                  Sahu
                </span>
              </span>
            </h1>
            <p
              className="mt-5"
              style={{ ...mono(10.5, "0.14em", "rgba(255,248,241,.84)"), animation: `ip-fade .8s ease .3s both` }}
            >
              {PROFILE.credibility.map((c, i) => (
                <span key={c}>
                  {i > 0 && " · "}
                  <span style={{ color: "#ffd9c2" }}>{c}</span>
                </span>
              ))}
            </p>
          </div>

          <Opener />
        </div>
      </header>

      {/* ============ METRICS + CTA + NAV ============ */}
      <div className="mx-auto max-w-[480px]" style={{ background: "var(--ys-surface)" }}>
        <div className="grid grid-cols-3" style={{ gap: 1, background: "var(--ys-surface-muted)" }}>
          {PROFILE.proofs.map((p, i) => (
            <div key={p.label} className="px-3 py-5" style={{ background: "var(--ys-surface)" }}>
              <div
                style={{
                  fontFamily: HEAD,
                  fontWeight: 700,
                  fontSize: "clamp(20px,6.2vw,28px)",
                  color: "var(--ys-accent)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                <ProofNumber proof={p} delay={350 + i * 80} />
              </div>
              <div className="mt-2" style={mono(8.5, "0.06em", "var(--ys-text-soft)")}>
                {p.label}
              </div>
            </div>
          ))}
        </div>

        <button
          ref={ctaRef}
          onClick={() => hireNow("mobile_home")}
          className="focus-ring flex w-full items-center justify-between px-[22px] py-[19px]"
          style={{ background: "var(--ys-highlight)", color: "#fff8f1", border: "none" }}
        >
          <span style={mono(13, "0.16em", "#fff8f1")}>Hire me</span>
          <span style={{ fontSize: 16 }}>→</span>
        </button>

        <NavStrip />

        {/* ============ CONTENT ============ */}
        <SelectedWork />
        <HireSection />
        <VenturesSection />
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
          {AVAILABILITY_LINE.toUpperCase()}
        </div>
      </footer>

      {show && (
        <button
          onClick={() => hireNow("mobile_sticky")}
          className="focus-ring fixed inset-x-3 z-50 flex items-center justify-between rounded-[4px] px-5 py-4"
          style={{
            bottom: "max(12px, env(safe-area-inset-bottom))",
            background: "var(--ys-highlight)",
            color: "#fff8f1",
            border: "none",
            boxShadow: "0 12px 30px -10px rgba(42,23,15,.55)",
          }}
        >
          <span style={mono(13, "0.16em", "#fff8f1")}>Hire me</span>
          <span style={{ fontSize: 16 }}>→</span>
        </button>
      )}
    </div>
  );
}
