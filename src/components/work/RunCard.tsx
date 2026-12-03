import { CheckBox, CheckStatus } from "@/components/grader/Check";
import { hasNumber, type Project } from "@/lib/projects";
import { Drawn } from "./Cover";

/** One graded part of a case page. `id` is the element the check grades, so the card links to it. */
export type CaseCheck = { id: string; label: string };

/**
 * The case page's run card: the project's stat, then the page's own rubric, one check per section.
 * On desktop it stays pinned beside the reading column, and the shared driver ticks each section once it is read.
 */
export default function RunCard({ p, checks }: { p: Project; checks: CaseCheck[] }) {
  const drawn = hasNumber(p.stat) || p.stages;
  return (
    <aside className="case__side" aria-label="Run summary">
      <div className="runcard pinned" data-rail>
        <div className="runcard__figure">
          {drawn ? (
            <Drawn p={p} figureOnly />
          ) : (
            <p className="runcard__word">
              <b>{p.stat}</b> {p.statLabel}
            </p>
          )}
        </div>
        {checks.length > 0 && (
          <>
            <p className="runcard__head">
              <span>Rubric</span>
              <span className="mono">
                <span data-rail-count>{checks.length}</span> of {checks.length} passed
              </span>
            </p>
            <ol className="runcard__list">
              {checks.map(({ id, label }) => (
                <li key={id}>
                  <a className="check" href={`#${id}`} data-check={id} data-live data-state="pass">
                    <CheckBox />
                    <span className="check__label">{label}</span>
                    <CheckStatus state="pass" />
                  </a>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </aside>
  );
}
