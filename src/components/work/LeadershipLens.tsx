import type { LeadershipLens as LensData } from "@/data/case-studies/types";
import { CheckBox, CheckStatus } from "@/components/grader/Check";

type Slot = { key: keyof LensData; label: string };

/** The four lens items that are claims. Each is a check: the rubric driver passes it once it has been read. */
export const LENS_CHECKS: Slot[] = [
  { key: "call", label: "The call" },
  { key: "bet", label: "The bet" },
  { key: "tradeoff", label: "The trade-off" },
  { key: "outcome", label: "The outcome" },
];

const LENS_NOTES: Slot[] = [
  { key: "coordinated", label: "Coordinated" },
  { key: "nextStep", label: "Where this goes next" },
];

/** Element id of a lens item, which is also its check id. */
export const lensId = (key: keyof LensData) => `lens-${key}`;

export default function LeadershipLens({ lens }: { lens: LensData }) {
  return (
    <section id="lens" aria-labelledby="lens-title" className="lens">
      <h2 id="lens-title" className="h3 lens__title">
        Leadership lens
      </h2>
      <div className="lens__grid">
        {LENS_CHECKS.map(({ key, label }) => (
          <div key={key} id={lensId(key)} className="lens__item">
            <p className="check lens__label" data-check={lensId(key)} data-live data-state="pass">
              <CheckBox />
              <span>{label}</span>
              <CheckStatus state="pass" />
            </p>
            <p className="lens__text">{lens[key]}</p>
          </div>
        ))}
        {LENS_NOTES.map(({ key, label }) => (
          <div key={key} className="lens__item">
            <p className="lens__label">{label}</p>
            <p className="lens__text">{lens[key]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
