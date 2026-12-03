import Image from "next/image";
import type { CSSProperties } from "react";
import { CheckBox } from "@/components/grader/Check";
import { hasNumber, noBreak, unitCount, type Project } from "@/lib/projects";

const WEEK = 7;
const SCHEDULE_TICKS = 12;

/** Pipeline stages as passed checks joined by a line, then a tick row when the project runs on a schedule. */
function Stages({ p, stages }: { p: Project; stages: string[] }) {
  return (
    <>
      <span className="stages">
        {stages.map((s) => (
          <span key={s} className="check stage" data-state="pass">
            <CheckBox />
            <span>{s}</span>
          </span>
        ))}
      </span>
      {p.cadence && (
        <span className={`cadence cadence--${p.cadence}`}>
          <span className="ticks">
            {Array.from({ length: p.cadence === "daily" ? WEEK : SCHEDULE_TICKS }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <span>{p.stat}</span>
        </span>
      )}
    </>
  );
}

/** Squares per row so every row is full: up to 14 across, half that on a narrow cover when the count allows. */
function unitGrid(units: number) {
  const cols = Math.ceil(units / Math.ceil(units / 14));
  const narrow = cols > 7 && cols % 2 === 0 ? cols / 2 : cols;
  return { "--units-cols": cols, "--units-cols-narrow": narrow } as CSSProperties;
}

/**
 * What a project draws when it has no screenshot, in the run-grid style: a number stat with one box per unit
 * or, failing that, its stages; a word stat draws only the stages; the title alone otherwise.
 * No word is shown as a figure.
 */
export function Drawn({ p, figureOnly = false }: { p: Project; figureOnly?: boolean }) {
  if (hasNumber(p.stat)) {
    const units = unitCount(p.stat);
    return (
      <>
        <span className="tile__figure">
          <b>{p.stat}</b>
          <span>{p.statLabel}</span>
        </span>
        {units > 0 ? (
          <span className="units" style={unitGrid(units)}>
            {Array.from({ length: units }, (_, i) => (
              <i key={i} />
            ))}
          </span>
        ) : (
          p.stages && !figureOnly && <Stages p={p} stages={p.stages} />
        )}
      </>
    );
  }
  if (p.stages) return <Stages p={p} stages={p.stages} />;
  return <span className="tile__title">{noBreak(p.name)}</span>;
}

/** The bar that floods across the foot of a cover when its card is hovered or focused. */
function Cta({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <span className="tile__cta mono" aria-hidden="true">
      {text} <span className="tile__arrow">&rarr;</span>
    </span>
  );
}

/** A project's cover: one readable detail of a real screenshot when one was cut, otherwise the drawn cover. */
export default function Cover({ p, width, height, sizes, cta }: { p: Project; width: number; height: number; sizes: string; cta?: string }) {
  if (p.thumb) {
    return (
      <span className="tile__cover">
        <Image src={p.thumb} alt="" width={width} height={height} sizes={sizes} loading="lazy" />
        <Cta text={cta} />
      </span>
    );
  }
  return (
    <span className="tile__cover tile__cover--drawn" aria-hidden="true">
      <Drawn p={p} />
      <Cta text={cta} />
    </span>
  );
}
