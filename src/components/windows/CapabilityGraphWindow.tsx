"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES, DOMAIN_ORDER, type CapabilityId, type ProofLink } from "@/data/capabilities";
import { trackEvent } from "@/lib/analytics";

const MONO = "var(--font-mono)";
const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";

const label = {
  fontFamily: MONO,
  fontSize: 10,
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
  color: "var(--ys-text-soft)",
};

function Proof({ proof, color, onOpen }: { proof: ProofLink; color: string; onOpen: (id: string) => void }) {
  const inner = (
    <>
      <span className="flex items-start justify-between gap-2">
        <span style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 24, lineHeight: 1, letterSpacing: "-0.02em", color }}>{proof.stat ?? "→"}</span>
        <ArrowUpRight size={14} style={{ color: "var(--ys-text-soft)", flexShrink: 0 }} />
      </span>
      <span className="mt-2 block" style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 14.5, color: "var(--ys-text)" }}>{proof.label}</span>
      <span className="mt-1 block" style={{ fontFamily: BODY, fontSize: 12.5, lineHeight: 1.45, color: "var(--ys-text-soft)" }}>{proof.note}</span>
    </>
  );
  const cls = "focus-ring block h-full py-3 pr-3 transition-colors hover:bg-[rgba(207,79,39,0.04)]";
  const style = { borderTop: `2px solid ${color}`, textDecoration: "none" };
  if (proof.openWindow) {
    return (
      <button type="button" onClick={() => onOpen(proof.openWindow!)} className={`${cls} w-full text-left`} style={{ ...style, background: "none", borderLeft: 0, borderRight: 0, borderBottom: 0, cursor: "pointer" }}>
        {inner}
      </button>
    );
  }
  return (
    <a href={proof.href} target="_blank" rel="noopener" onClick={() => trackEvent("project_open", { project: proof.label, source: "capabilities" })} className={cls} style={style}>
      {inner}
    </a>
  );
}

function Domain({ id, n, onOpen }: { id: CapabilityId; n: number; onOpen: (id: string) => void }) {
  const d = CAPABILITIES[id];
  return (
    <section id={`cap-${id}`} className="grid gap-x-8 gap-y-4 py-8 md:grid-cols-[200px_1fr]" style={{ borderTop: "1px solid var(--ys-border)" }}>
      <div>
        <span style={{ fontFamily: MONO, fontSize: 12, color: "#c9ad97" }}>{String(n).padStart(2, "0")}</span>
        <h3 className="mt-1" style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 22, lineHeight: 1.1, color: d.color, margin: 0 }}>{d.name}</h3>
      </div>
      <div>
        <p style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 18, lineHeight: 1.3, color: "var(--ys-text)", margin: 0 }}>{d.title}</p>
        <p className="mt-2" style={{ fontFamily: BODY, fontSize: 14.5, lineHeight: 1.6, color: "var(--ys-text-soft)", margin: "8px 0 0", maxWidth: "68ch" }}>{d.summary}</p>
        <p className="mt-4" style={{ ...label, letterSpacing: "0.1em", lineHeight: 1.9, color: "var(--ys-text)" }}>
          {d.skills.map((s, i) => (
            <span key={s}>
              {i > 0 && <span style={{ color: "#c9ad97" }}> · </span>}
              {s}
            </span>
          ))}
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {d.proofs.map((p) => (
            <Proof key={p.label} proof={p} color={d.color} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CapabilityGraphWindow({ onOpen }: { onOpen: (id: string) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const jump = (id: CapabilityId) => root.current?.querySelector(`#cap-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div ref={root} className="px-7 pt-6 pb-2" style={{ background: "var(--ys-surface)", fontFamily: BODY }}>
      <h2 style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: "var(--ys-text)", margin: 0 }}>Capabilities</h2>
      <p className="mt-1" style={{ fontFamily: BODY, fontSize: 14.5, color: "var(--ys-text-soft)", margin: "4px 0 0" }}>
        Four things I do, each with proof you can open.
      </p>
      <nav aria-label="Capabilities" className="mt-5 mb-1 flex flex-wrap gap-2">
        {DOMAIN_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => jump(id)}
            className="focus-ring"
            style={{ ...label, letterSpacing: "0.1em", color: CAPABILITIES[id].color, border: "1px solid var(--ys-border)", background: "transparent", padding: "6px 10px", cursor: "pointer" }}
          >
            {CAPABILITIES[id].name}
          </button>
        ))}
      </nav>
      {DOMAIN_ORDER.map((id, i) => (
        <Domain key={id} id={id} n={i + 1} onOpen={onOpen} />
      ))}
    </div>
  );
}
