import type { Exhibit as ExhibitData } from "@/data/case-studies/types";
import { CheckBox } from "@/components/grader/Check";

/**
 * The drawn figure on a case page with no screenshot: the method as numbered stages on one line,
 * then the rubric it applies. It draws only what the study's data says.
 */
export default function Exhibit({ exhibit }: { exhibit: ExhibitData }) {
  return (
    <figure id="exhibit" className="exhibit" aria-labelledby="exhibit-title">
      <figcaption className="exhibit__head">
        <span className="mono">Exhibit</span>
        <h2 id="exhibit-title" className="h3">
          {exhibit.title}
        </h2>
      </figcaption>
      <ol className="exhibit__stages" data-stagger style={{ "--n": exhibit.stages.length } as React.CSSProperties}>
        {exhibit.stages.map((s, i) => (
          <li key={s.label} className="exstage">
            <span className="check exstage__mark" data-state="pass">
              <CheckBox />
            </span>
            <span className="exstage__n mono">{String(i + 1).padStart(2, "0")}</span>
            <b>{s.label}</b>
            <span className="exstage__note">{s.note}</span>
          </li>
        ))}
      </ol>
      {exhibit.checks && (
        <div className="exhibit__rubric">
          <p className="exhibit__label">{exhibit.checksTitle}</p>
          <ul data-stagger>
            {exhibit.checks.map((c) => (
              <li key={c.label} className="check" data-state={c.state}>
                <CheckBox />
                <span>{c.label}</span>
                <span className="check__status mono">{c.verdict}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="exhibit__caption">{exhibit.caption}</p>
    </figure>
  );
}
