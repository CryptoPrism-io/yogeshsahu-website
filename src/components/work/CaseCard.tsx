"use client";

import Link from "next/link";
import { hasNumber, projectHref, type Project } from "@/lib/projects";
import Cover from "./Cover";
import { BRAND_SVG_MAP, BrandSvg } from "@/lib/brand-svgs";
import { trackEvent } from "@/lib/analytics";

export default function CaseCard({ project }: { project: Project }) {
  const track = () => trackEvent("project_open", { project: project.id });
  const body = (
    <>
      <Cover p={project} width={720} height={480} sizes="(min-width: 1024px) 360px, 100vw" cta={project.htmlHref ? "Open the deep dive" : "Read the case study"} />
      <span className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[13px]" style={{ color: "var(--muted)" }}>
        {project.tags.slice(0, 4).map((tag) => {
          const svgSlug = BRAND_SVG_MAP[tag];
          return (
            <span key={tag} className="inline-flex items-center gap-1">
              {svgSlug && <BrandSvg slug={svgSlug} alt="" />}
              {tag}
            </span>
          );
        })}
      </span>
      <h3 className="tile__name h3">{project.name}</h3>
      <span className="mt-2 block text-[16px] leading-[1.5]" style={{ color: "var(--muted)" }}>
        {project.description}
      </span>
      {hasNumber(project.stat) && (
        <span className="mt-3 block text-[15px] font-semibold tabular-nums">
          {project.stat} <span className="font-normal" style={{ color: "var(--muted)" }}>{project.statLabel}</span>
        </span>
      )}
      {project.htmlHref && (
        <span className="mt-1 block text-[13px]" style={{ color: "var(--muted)" }}>
          Internal tool, deep dive
        </span>
      )}
    </>
  );
  return project.htmlHref ? (
    <a className="tile" href={project.htmlHref} target="_blank" rel="noopener noreferrer" onClick={track}>
      {body}
    </a>
  ) : (
    <Link className="tile" href={projectHref(project)} onClick={track}>
      {body}
    </Link>
  );
}
