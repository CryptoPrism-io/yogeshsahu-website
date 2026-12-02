import type { ReactNode } from "react";
import { CheckBox, CheckStatus } from "./Check";

/** The claim line that opens a graded section. `id` is the section's element id; the rubric driver keeps it in step. */
export default function Claim({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p className="sec__claim check" data-check={id} data-live data-state="pass">
      <CheckBox />
      <span>{children}</span>
      <CheckStatus state="pass" />
    </p>
  );
}
