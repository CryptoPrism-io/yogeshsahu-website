"use client";

import Image from "next/image";
import Link from "next/link";
import { projectHref, type Project } from "@/lib/projects";
import { BRAND_SVG_MAP, BrandSvg } from "@/lib/brand-svgs";
import { trackEvent } from "@/lib/analytics";

export default function CaseCard({ project }: { project: Project }) {
  const track = () => trackEvent("project_open", { project: project.id });
  const body = (
    <>
      <span className="tile__cover">
        {project.image ? (
          <Image src={project.image} alt="" width={720} height={480} sizes="(min-width: 1024px) 360px, 100vw" loading="lazy" />
        ) : (
          <span className="tile__type" aria-hidden="true">
            <b>{project.stat}</b>
            <span>{project.statLabel}</span>
          </span>
        )}
      </span>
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
      <span className="mt-2 block text-[15px] leading-[1.5]" style={{ color: "var(--muted)" }}>
        {project.description}
      </span>
      <span className="mt-3 block text-[15px] font-semibold tabular-nums">
        {project.stat} <span className="font-normal" style={{ color: "var(--muted)" }}>{project.statLabel}</span>
      </span>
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
