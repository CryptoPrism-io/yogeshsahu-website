"use client";

import Image from "next/image";
import { FlaskConical } from "lucide-react";
import { CLUSTERS, CLUSTER_ORDER } from "@/data/clusters";
import { getProjectsByCluster, type Project } from "@/lib/projects";
import { trackEvent } from "@/lib/analytics";

const MONO = "var(--font-mono)";
const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";

function href(p: Project) {
  return p.internalHref ?? p.htmlHref ?? `/projects/${p.id}`;
}

function Row({ p }: { p: Project }) {
  return (
    <a
      href={href(p)}
      target="_blank"
      rel="noopener"
      onClick={() => trackEvent("project_open", { project: p.id, source: "projects_window" })}
      className="focus-ring grid items-center gap-4 py-3.5 transition-colors hover:bg-[rgba(207,79,39,0.04)] sm:grid-cols-[88px_1fr_130px]"
      style={{ borderTop: "1px solid var(--ys-border)", textDecoration: "none" }}
    >
      <span
        className="relative hidden h-[56px] w-[88px] overflow-hidden sm:block"
        style={{ background: "var(--ys-surface-muted)", border: "1px solid var(--ys-border)" }}
      >
        {p.image ? (
          <Image src={p.image} alt="" fill sizes="88px" className="object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center" style={{ color: "var(--ys-accent)" }}>
            <FlaskConical size={20} strokeWidth={1.5} />
          </span>
        )}
      </span>
      <span>
        <span className="block" style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 16, color: "var(--ys-text)" }}>{p.name}</span>
        <span className="mt-0.5 block line-clamp-2" style={{ fontFamily: BODY, fontSize: 13, lineHeight: 1.45, color: "var(--ys-text-soft)" }}>
          {p.description}
        </span>
      </span>
      <span className="sm:text-right">
        <span className="block" style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 18, color: "var(--ys-accent)" }}>{p.stat}</span>
        <span className="block" style={{ fontFamily: MONO, fontSize: 9.5, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ys-text-soft)" }}>
          {p.statLabel}
        </span>
      </span>
    </a>
  );
}

export default function ProjectsWindow() {
  return (
    <div className="h-full overflow-y-auto px-7 py-6" style={{ background: "var(--ys-surface)" }}>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <h2 style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: "var(--ys-text)", margin: 0 }}>Projects</h2>
        <a href="/work" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ys-accent-strong)" }}>
          Full case studies →
        </a>
      </div>
      {CLUSTER_ORDER.map((id) => {
        const items = getProjectsByCluster(id);
        if (!items.length) return null;
        return (
          <section key={id} className="mt-7">
            <p className="mb-2" style={{ fontFamily: MONO, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ys-accent)" }}>
              {CLUSTERS[id].name} · {items.length}
            </p>
            {items.map((p) => (
              <Row key={p.id} p={p} />
            ))}
          </section>
        );
      })}
    </div>
  );
}
