/**
 * One model run, drawn as a box: the fill is the run's score, a full pass (exactly 1.0) is solid ink with a tick.
 * Home draws all 40 runs as a grid of these; /work/tasks draws each task's four.
 */
export default function RunCell({ score, as: Tag = "li", label }: { score: number; as?: "li" | "span"; label?: string }) {
  const pass = score === 1;
  return (
    <Tag className={pass ? "cell cell--pass" : "cell"} title={label}>
      <span className="cell__fill" style={{ transform: `scaleY(${score})` }} />
      {pass && (
        <svg className="cell__tick" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3 7.4 6 10.2 11 4" />
        </svg>
      )}
    </Tag>
  );
}
