import { RUBRIC } from "@/data/rubric";
import { CheckBox, CheckStatus } from "./Check";

/** The rubric rail: left column on desktop, bottom bar on phones. Driven by src/motion/rubric.ts. */
export default function Rail() {
  return (
    <nav className="rail" aria-label="Rubric" data-rail>
      <div className="rail__head">
        <p className="rail__title">Rubric</p>
        <p className="rail__count mono">
          <span data-rail-count>{RUBRIC.length}</span> of {RUBRIC.length} passed
        </p>
      </div>
      <ol className="rail__list">
        {RUBRIC.map((c) => (
          <li key={c.id}>
            <a className="check" href={`#${c.id}`} data-check={c.id} data-live data-state="pass">
              <CheckBox />
              <span className="check__label">{c.label}</span>
              <CheckStatus state="pass" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
