import Link from "next/link";
import { CheckBox, CheckStatus } from "@/components/grader/Check";

/** Check id of the title strip: it grades the whole of <main>. */
export const PAGE_CHECK = "main-content";

/**
 * The window title bar that survives from the old desktop home: page id on the left, Close on the right.
 * The id is a check. The rubric driver runs it while the page is read and passes it at the end of <main>.
 * `state` pins it instead (the 404 fails).
 */
export default function TitleStrip({ id, state }: { id: string; state?: "fail" }) {
  const graded = state ? {} : { "data-check": PAGE_CHECK, "data-live": true };
  return (
    <div className="strip on-field">
      <p className="strip__id check mono" data-state={state ?? "pass"} {...graded}>
        <CheckBox />
        <span className="strip__name">{id}</span>
        <CheckStatus state={state ?? "pass"} />
      </p>
      <Link href="/" className="strip__close draw">
        Close
        <span aria-hidden="true">&#x2715;</span>
      </Link>
    </div>
  );
}
