import type { CaseStudyContent, ProseLink } from "@/data/case-studies/types";

/**
 * Checks every `related` entry and prose link against the project list. A slug that names no project,
 * a project that lists itself, or link text missing from its prose body fails the build.
 * A one-way relation only warns, so a half-written pair still builds.
 */
export function checkRelations(studies: Record<string, CaseStudyContent>, projectIds: ReadonlySet<string>): void {
  const errors: string[] = [];
  for (const [slug, study] of Object.entries(studies)) {
    for (const { slug: target } of study.related ?? []) {
      if (!projectIds.has(target)) errors.push(`${slug}: related slug "${target}" is not a project id in src/lib/projects.ts`);
      if (target === slug) errors.push(`${slug}: lists itself as related`);
      const back = studies[target];
      if (back && !back.related?.some((r) => r.slug === slug)) {
        console.warn(`[related] ${slug} lists ${target}, but ${target} does not list ${slug} back`);
      }
    }
    for (const section of study.sections) {
      for (const block of section.blocks) {
        if (block.type !== "prose") continue;
        for (const link of block.links ?? []) {
          if (!projectIds.has(link.slug)) errors.push(`${slug}: prose link "${link.text}" points to unknown project "${link.slug}"`);
          if (!block.body.includes(link.text)) errors.push(`${slug}: prose link text "${link.text}" is not in its block body`);
        }
      }
    }
  }
  if (errors.length) throw new Error(`Related project check failed:\n  ${errors.join("\n  ")}`);
}

export type ProseSegment = string | ProseLink;

/** Splits a paragraph so the first occurrence of each link's text becomes a link segment. */
export function linkSegments(text: string, links: ProseLink[] = []): ProseSegment[] {
  const out: ProseSegment[] = [];
  let rest = text;
  for (;;) {
    const hits = links
      .map((link) => ({ link, at: rest.indexOf(link.text) }))
      .filter((h) => h.at >= 0 && !out.includes(h.link))
      .sort((a, b) => a.at - b.at);
    const hit = hits[0];
    if (!hit) break;
    if (hit.at > 0) out.push(rest.slice(0, hit.at));
    out.push(hit.link);
    rest = rest.slice(hit.at + hit.link.text.length);
  }
  if (rest) out.push(rest);
  return out;
}
