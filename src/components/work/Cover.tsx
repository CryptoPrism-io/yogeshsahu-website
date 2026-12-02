import Image from "next/image";
import { hasNumber, unitCount, type Project } from "@/lib/projects";

/**
 * A project's cover. A real screenshot when one exists. Otherwise a drawn cover in the run-grid style:
 * the stat and one box per unit when the stat is a number, the title alone when it is not.
 */
export default function Cover({ p, width, height, sizes }: { p: Project; width: number; height: number; sizes: string }) {
  if (p.image) {
    return (
      <span className="tile__cover">
        <Image src={p.image} alt="" width={width} height={height} sizes={sizes} loading="lazy" />
      </span>
    );
  }
  const units = unitCount(p.stat);
  return (
    <span className="tile__cover tile__cover--drawn" aria-hidden="true">
      {hasNumber(p.stat) ? (
        <>
          <span className="tile__figure">
            <b>{p.stat}</b>
            <span>{p.statLabel}</span>
          </span>
          {units > 0 && (
            <span className="units">
              {Array.from({ length: units }, (_, i) => (
                <i key={i} />
              ))}
            </span>
          )}
        </>
      ) : (
        <span className="tile__title">{p.name}</span>
      )}
    </span>
  );
}
