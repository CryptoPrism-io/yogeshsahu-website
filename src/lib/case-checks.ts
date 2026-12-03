import type { CaseStudyContent } from "@/data/case-studies/types";

/** Element id of a case-study section, which is also its check id in the run card. */
export const chapterId = (index: number) => `chapter-${index + 1}`;

/** One graded part of a case page. `id` is the element the check grades, so the card links to it. */
export type CaseCheck = { id: string; label: string };

/** A case page's rubric: one check per section a reader can finish. */
export const caseChecks = (study?: CaseStudyContent): CaseCheck[] => [
  ...(study?.exhibit ? [{ id: "exhibit", label: "Exhibit" }] : []),
  ...(study ? [{ id: "lens", label: "Leadership lens" }] : []),
  ...(study?.sections ?? []).map((s, i) => ({ id: chapterId(i), label: s.title })),
];

/** localStorage key under which the rubric driver keeps the most checks a page has passed in this browser. */
export const passedKey = (path: string) => `rubric:${path}`;
