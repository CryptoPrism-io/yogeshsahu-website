"use client";

import { useEffect, useRef } from "react";
import type { ClusterMeta } from "@/data/clusters";
import { plural, type Project } from "@/lib/projects";
import Claim from "@/components/grader/Claim";
import CaseCard from "./CaseCard";
import { fitItem, fitStyle, type Cols } from "@/lib/fit";

/** Case cards: one column on phones, two on tablets, three on desktop. */
const CARD_COLS: Cols = { sm: 1, md: 2, lg: 3 };
import { trackEvent } from "@/lib/analytics";

export default function ClusterSection({
  cluster,
  projects,
  checks,
  n,
  of,
}: {
  cluster: ClusterMeta;
  projects: Project[];
  checks: Record<string, number>;
  n: number;
  of: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      trackEvent("cluster_view", { cluster: cluster.id, archetype: cluster.archetype });
      io.disconnect();
    }, { rootMargin: "-60px" });
    io.observe(el);
    return () => io.disconnect();
  }, [cluster.id, cluster.archetype]);

  return (
    <section ref={ref} id={cluster.slug} className="cluster-sec scroll-mt-28 border-t pt-6" style={{ borderColor: "var(--ink)" }}>
      <div className="mb-5">
        <Claim id={cluster.slug}>
          Check {n} of {of}: {cluster.name}, {plural(projects.length, "case study", "case studies")}
        </Claim>
      </div>
      <h2 className="mb-3.5 font-semibold" style={{ fontSize: "clamp(30px,4vw,46px)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
        {cluster.name}
      </h2>
      <p className="mb-9 max-w-[760px]" style={{ color: "var(--muted)" }}>
        {cluster.thesis}
      </p>
      <ul className="fit cards" style={fitStyle(CARD_COLS)} data-stagger>
        {projects.map((p, i) => (
          <li key={p.id} {...fitItem(CARD_COLS, projects.length, i)}>
            <CaseCard project={p} checks={checks[p.id] ?? 0} />
          </li>
        ))}
      </ul>
    </section>
  );
}
