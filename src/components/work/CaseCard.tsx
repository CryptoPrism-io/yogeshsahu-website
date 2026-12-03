"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { CheckBox, CheckStatus } from "@/components/grader/Check";
import { passedKey } from "@/lib/case-checks";
import { hasNumber, projectHref, type Project } from "@/lib/projects";
import Cover from "./Cover";
import { BRAND_SVG_MAP, BrandSvg } from "@/lib/brand-svgs";
import { trackEvent } from "@/lib/analytics";

/**
 * How much of the case page's rubric this browser has passed, as the rubric driver recorded it on that page.
 * Pending until the reader opens the page; the server render and blocked storage stay pending.
 */
function Grade({ href, total }: { href: string; total: number }) {
  const [passed, setPassed] = useState(0);
  useEffect(() => {
    try {
      setPassed(Math.min(total, Number(localStorage.getItem(passedKey(href)) ?? 0)));
    } catch {
      // Storage blocked: the card stays pending.
    }
  }, [href, total]);
  const state = passed === total ? "pass" : passed > 0 ? "running" : "pending";
  const said = state === "pass" ? `All ${total} checks read` : state === "running" ? `${passed} of ${total} checks read` : `${total} checks, not read yet`;
  return (
    <span className="grade check mono" data-state={state} style={state === "running" ? { "--grade": passed / total } as CSSProperties : undefined}>
      <CheckBox />
      <span aria-hidden="true">{state === "pending" ? `${total} checks` : `${passed} of ${total}`}</span>
      <span aria-hidden="true">
        <CheckStatus state={state} />
      </span>
      <span className="sr-only">{said}</span>
    </span>
  );
}

export default function CaseCard({ project, checks = 0 }: { project: Project; checks?: number }) {
  const track = () => trackEvent("project_open", { project: project.id });
  const body = (
    <>
      <Cover p={project} width={720} height={480} sizes="(min-width: 1024px) 360px, 100vw" cta={project.htmlHref ? "Open the deep dive" : "Read the case study"} />
      <div className="tile__text">
      <span className="tile__meta">
        <span className="tile__tags">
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
        {checks > 0 && <Grade href={projectHref(project)} total={checks} />}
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
      </div>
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
