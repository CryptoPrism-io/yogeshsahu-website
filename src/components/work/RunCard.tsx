import type { LeadershipLens as LensData } from "@/data/case-studies/types";
import { CheckBox, CheckStatus } from "@/components/grader/Check";
import { hasNumber, type Project } from "@/lib/projects";
import { Drawn } from "./Cover";
import { LENS_CHECKS, lensId } from "./LeadershipLens";

/**
 * The drawn half of a case-page hero: the project's stat, then the page's own rubric.
 * The rubric lists the lens claims further down the page; the driver ticks both views together.
 */
export default function RunCard({ p, lens }: { p: Project; lens?: LensData }) {
  const drawn = hasNumber(p.stat) || p.stages;
  return (
    <aside className="runcard" aria-label="Run summary" data-rail>
      <div className="runcard__figure">
        {drawn ? (
          <Drawn p={p} />
        ) : (
          <p className="runcard__word">
            <b>{p.stat}</b> {p.statLabel}
          </p>
        )}
      </div>
      {lens && (
        <>
          <p className="runcard__head">
            <span>Rubric</span>
            <span className="mono">
              <span data-rail-count>{LENS_CHECKS.length}</span> of {LENS_CHECKS.length} passed
            </span>
          </p>
          <ol className="runcard__list">
            {LENS_CHECKS.map(({ key, label }) => (
              <li key={key}>
                <a className="check" href={`#${lensId(key)}`} data-check={lensId(key)} data-live data-state="pass">
                  <CheckBox />
                  <span className="check__label">{label}</span>
                  <CheckStatus state="pass" />
                </a>
              </li>
            ))}
          </ol>
        </>
      )}
    </aside>
  );
}
