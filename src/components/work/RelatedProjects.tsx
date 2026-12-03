import type { RelatedProject } from "@/data/case-studies/types";
import { projectHref, projects } from "@/lib/projects";
import { CheckBox } from "@/components/grader/Check";

/** The other case studies in this project's system, as rows that open in a new tab. */
export default function RelatedProjects({ related }: { related: RelatedProject[] }) {
  return (
    <section aria-labelledby="related-title" className="related">
      <h2 id="related-title" className="h3 related__title">
        Part of the same system
      </h2>
      <ul className="related__list">
        {related.map(({ slug, why }) => {
          const p = projects.find((x) => x.id === slug)!;
          return (
            <li key={slug}>
              <a className="entry flood related__row" href={projectHref(p)} target="_blank" rel="noopener noreferrer">
                <span className="related__name">
                  <span className="check rowcheck" aria-hidden="true">
                    <CheckBox />
                  </span>
                  {p.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="related__arrow" aria-hidden="true">↗</span>
                <span className="related__why">{why}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Same project lookup and new-tab rule for a phrase inside case-study prose. */
export function ProjectLink({ slug, children }: { slug: string; children: React.ReactNode }) {
  const p = projects.find((x) => x.id === slug)!;
  return (
    <a className="link" href={projectHref(p)} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
