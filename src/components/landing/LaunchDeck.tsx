"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { rhythmDelays } from "@/lib/motion";
import { trackEvent } from "@/lib/analytics";
import { AVAILABILITY_LINE, PROFILE, formatProof } from "@/data/profile";
import { EXPERIENCE } from "@/data/experience";
import { projects } from "@/lib/projects";

const LANDING_PROJECT_IDS = ["cryptoprism-onchain", "pratyaksha", "gyanmarg", "ai-bharatverse", "timesfm-trading-bot", "kari"];
const LANDING_PROJECTS = LANDING_PROJECT_IDS.map((id) => projects.find((p) => p.id === id)).filter((p) => p !== undefined);

const EASE = "cubic-bezier(.16,.84,.44,1)";
const MONO = "var(--font-mono)";
const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";

// Space the panel leaves for the top strip and the labelled dock.
export const LANDING_TOP = 72;
export const LANDING_BOTTOM = 128;

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const v = pos[0] === "t" ? { top: -5 } : { bottom: -5 };
  const h = pos[1] === "l" ? { left: -5 } : { right: -5 };
  const line = "1.5px solid var(--ys-accent)";
  const borders = {
    ...(pos[0] === "t" ? { borderTop: line } : { borderBottom: line }),
    ...(pos[1] === "l" ? { borderLeft: line } : { borderRight: line }),
  };
  return <span style={{ position: "absolute", width: 7, height: 7, ...v, ...h, ...borders }} />;
}

const RULE = (delay: number): CSSProperties => ({
  height: 1,
  background: "var(--ys-border)",
  transformOrigin: "left",
  animation: `ip-draw .8s ${EASE} ${delay}s both`,
});

const easeOutExpo = (x: number) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));

function CountUp({ proof, delay }: { proof: (typeof PROFILE.proofs)[number]; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const id = setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1000);
        el.textContent = formatProof(proof, Math.round(easeOutExpo(p) * proof.value));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay * 1000);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf);
    };
  }, [proof, delay]);
  // Final value is the server-rendered text, so no-JS and screenshots read correctly.
  return <span ref={ref}>{formatProof(proof)}</span>;
}

function SectionRule({ delay, title, action, onAction }: { delay: number; title: string; action: string; onAction: () => void }) {
  return (
    <>
      <div style={{ ...RULE(delay), marginTop: 22 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "14px 0 10px" }}>
        <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ys-text)" }}>{title}</span>
        <button
          type="button"
          onClick={onAction}
          className="focus-ring"
          style={{ all: "unset", cursor: "pointer", fontFamily: MONO, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ys-accent-strong)" }}
        >
          {action}
        </button>
      </div>
    </>
  );
}

export default function LaunchDeck({ onOpen }: { onOpen: (id: string) => void }) {
  const R = rhythmDelays(10, 0, 0.9);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const fmt = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }) + " IST",
      );
    fmt();
    const id = setInterval(fmt, 30_000);
    return () => clearInterval(id);
  }, []);

  const mono = (size: number, spacing: string, color: string): CSSProperties => ({
    fontFamily: MONO,
    fontSize: size,
    letterSpacing: spacing,
    color,
    textTransform: "uppercase",
  });

  const hire = (source: string) => {
    trackEvent("hire_click", { source });
    onOpen("contact");
  };

  return (
    <section
      className="pointer-events-none absolute left-1/2 z-[2] flex -translate-x-1/2 items-center"
      style={{ top: LANDING_TOP, bottom: LANDING_BOTTOM, width: "min(880px, calc(100vw - 48px))" }}
    >
      <article
        aria-label="Identity panel"
        className="no-scrollbar pointer-events-auto"
        style={{
          position: "relative",
          width: "100%",
          maxHeight: "100%",
          overflowY: "auto",
          background: "var(--ys-surface)",
          border: "1px solid var(--ys-border)",
          borderRadius: 5,
          padding: "26px 34px 24px",
          boxShadow: "0 28px 64px -30px rgba(42,23,15,0.6)",
          fontFamily: BODY,
        }}
      >
        {/* tagline strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
            animation: `ip-fade .6s ease ${R[0]}s both`,
          }}
        >
          <span style={{ ...mono(11, "0.15em", "var(--ys-text)"), fontWeight: 600 }}>{PROFILE.tagline}</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 9, ...mono(10, "0.12em", "var(--ys-text-soft)") }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ys-highlight)" }}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--ys-highlight)",
                  animation: "ip-pulse 2.4s ease-in-out infinite",
                }}
              />
              {AVAILABILITY_LINE}
            </span>
            <span suppressHydrationWarning>{clock}</span>
          </span>
        </div>
        <div style={{ ...RULE(R[1]), marginTop: 12 }} />

        {/* hero */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 168px", gap: 28, padding: "18px 0 16px" }}>
          <div>
            <h1
              style={{
                margin: 0,
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 54,
                lineHeight: 0.92,
                letterSpacing: "-0.025em",
                color: "var(--ys-text)",
              }}
            >
              <span style={{ display: "block", overflow: "hidden" }}>
                <span style={{ display: "block", animation: `ip-line .9s ${EASE} ${R[2]}s both` }}>YOGESH SAHU</span>
              </span>
            </h1>
            <p
              style={{
                margin: "14px 0 0",
                fontSize: 16,
                lineHeight: 1.55,
                color: "var(--ys-text)",
                maxWidth: "58ch",
                animation: `ip-rise .8s ${EASE} ${R[3]}s both`,
              }}
            >
              {PROFILE.opener}
            </p>
            <p style={{ margin: "12px 0 0", animation: `ip-rise .8s ${EASE} ${R[3]}s both`, ...mono(10.5, "0.14em", "var(--ys-text-soft)") }}>
              {PROFILE.credibility.map((c, i) => (
                <span key={c}>
                  {i > 0 && <span style={{ color: "#c9ad97" }}> · </span>}
                  <span style={{ color: "var(--ys-accent-strong)" }}>{c}</span>
                </span>
              ))}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpen("about")}
            className="focus-ring"
            aria-label="Open About"
            style={{
              position: "relative",
              width: 168,
              height: 168,
              padding: 0,
              border: "1px solid #c5c0b8",
              background: "#e9e7e3",
              cursor: "pointer",
              animation: `ip-rise .9s ${EASE} ${R[2]}s both`,
            }}
          >
            <Image
              src="/images/profile.jpg"
              alt="Yogesh Sahu"
              fill
              sizes="168px"
              style={{ objectFit: "cover", filter: "grayscale(1) contrast(1.02)" }}
              priority
            />
            <Corner pos="tl" />
            <Corner pos="tr" />
            <Corner pos="bl" />
            <Corner pos="br" />
          </button>
        </div>

        {/* proofs */}
        <div style={RULE(R[4])} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
          {PROFILE.proofs.map((p, i) => (
            <div
              key={p.label}
              style={{
                padding: i === 0 ? "16px 0" : "16px 0 16px 22px",
                borderLeft: i === 0 ? undefined : "1px solid var(--ys-border)",
                animation: `ip-rise .6s ${EASE} ${R[5 + i]}s both`,
              }}
            >
              <div style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, lineHeight: 1, color: "var(--ys-accent)", letterSpacing: "-0.02em" }}>
                <CountUp proof={p} delay={R[5 + i]} />
              </div>
              <div style={{ marginTop: 6, ...mono(10, "0.12em", "var(--ys-text-soft)") }}>{p.label}</div>
            </div>
          ))}
        </div>

        {/* actions */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: 10,
            flexWrap: "wrap",
            marginTop: 6,
            animation: `ip-rise .7s ${EASE} ${R[8]}s both`,
          }}
        >
          <button
            type="button"
            onClick={() => hire("identity_panel")}
            className="focus-ring"
            style={{
              flex: "1 1 220px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "var(--ys-highlight)",
              color: "var(--ys-surface)",
              border: "none",
              borderRadius: 3,
              padding: "15px 22px",
              cursor: "pointer",
              ...mono(13, "0.14em", "var(--ys-surface)"),
              fontWeight: 600,
            }}
          >
            Hire me <span aria-hidden style={{ fontSize: 18 }}>→</span>
          </button>
          <Link
            href="/work#ai-training-evaluation"
            onClick={() => trackEvent("nav_click", { source: "identity_panel" })}
            className="focus-ring"
            style={{
              flex: "1 1 180px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--ys-text)",
              borderRadius: 3,
              padding: "15px 18px",
              textDecoration: "none",
              ...mono(12, "0.14em", "var(--ys-text)"),
              fontWeight: 600,
            }}
          >
            See the work
          </Link>
          <a
            href={PROFILE.links.resume}
            target="_blank"
            rel="noopener"
            onClick={() => trackEvent("cv_download", { source: "identity_panel" })}
            className="focus-ring"
            style={{
              display: "flex",
              alignItems: "center",
              padding: "15px 8px",
              textDecoration: "underline",
              textUnderlineOffset: 4,
              ...mono(11, "0.12em", "var(--ys-accent-strong)"),
            }}
          >
            Resume (PDF) ↓
          </a>
        </div>

        {/* experience — compact, newest first */}
        <SectionRule delay={R[9]} title="Experience" action="Full timeline →" onAction={() => onOpen("experience")} />
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {EXPERIENCE.filter((e) => !e.company.includes("Business School")).map((e) => (
            <li
              key={e.company + e.period}
              style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 16, padding: "9px 0", borderTop: "1px solid var(--ys-surface-muted)" }}
            >
              <span style={mono(10, "0.08em", "var(--ys-text-soft)")}>{e.period}</span>
              <span style={{ fontSize: 14, color: "var(--ys-text)" }}>
                <b style={{ fontFamily: HEAD, fontWeight: 600 }}>{e.role}</b>
                <span style={{ color: "var(--ys-text-soft)" }}> · {e.company}</span>
              </span>
            </li>
          ))}
        </ol>

        {/* projects — product work, with links */}
        <SectionRule delay={R[9]} title="Projects" action="All projects →" onAction={() => onOpen("projects")} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14 }}>
          {LANDING_PROJECTS.map((p) => (
            <Link key={p.id} href={`/projects/${p.id}`} className="ip-lift focus-ring" style={{ textDecoration: "none", display: "block" }}>
              <span style={{ position: "relative", display: "block", aspectRatio: "16 / 9", background: "var(--ys-surface-muted)", border: "1px solid var(--ys-border)", overflow: "hidden" }}>
                {p.image && <Image src={p.image} alt="" fill sizes="260px" style={{ objectFit: "cover" }} />}
              </span>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginTop: 8 }}>
                <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 14, color: "var(--ys-text)" }}>{p.name}</span>
                <span style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 13, color: "var(--ys-accent)", whiteSpace: "nowrap" }}>{p.stat}</span>
              </span>
              <span style={{ display: "block", ...mono(9, "0.08em", "var(--ys-text-soft)"), marginTop: 2 }}>{p.statLabel}</span>
            </Link>
          ))}
        </div>
        <p style={{ margin: "18px 0 0", ...mono(10, "0.12em", "var(--ys-text-soft)") }}>
          <Link href="/work/tasks" style={{ color: "var(--ys-accent-strong)", textDecoration: "none" }}>10 delivered LLM-training tasks →</Link>
          <span style={{ color: "#c9ad97" }}> · </span>
          <Link href="/log" style={{ color: "var(--ys-accent-strong)", textDecoration: "none" }}>Log →</Link>
        </p>
      </article>
    </section>
  );
}
