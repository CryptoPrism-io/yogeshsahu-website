"use client";

import { useEffect, useRef } from "react";
import type { ClusterMeta } from "@/data/clusters";
import type { Project } from "@/lib/projects";
import CaseCard from "./CaseCard";
import { trackEvent } from "@/lib/analytics";

export default function ClusterSection({ cluster, projects }: { cluster: ClusterMeta; projects: Project[] }) {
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
    <section ref={ref} id={cluster.slug} className="mt-20 scroll-mt-20 border-t pt-6" style={{ borderColor: "var(--ink)" }}>
      <h2 className="mb-3.5 font-semibold" style={{ fontSize: "clamp(30px,4vw,46px)", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
        {cluster.name}
      </h2>
      <p className="mb-9 max-w-[760px]" style={{ color: "var(--muted)" }}>
        {cluster.thesis}
      </p>
      <ul className="m-0 grid list-none gap-x-6 gap-y-12 p-0" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" }} data-stagger>
        {projects.map((p) => (
          <li key={p.id}>
            <CaseCard project={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
