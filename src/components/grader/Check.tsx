import type { CheckState } from "@/data/rubric";

/** The box, fill and tick shared by every check on the site. */
export function CheckBox() {
  return (
    <span className="check__box" aria-hidden="true">
      <span className="check__fill" />
      <svg className="check__tick" viewBox="0 0 14 14">
        <path d="M3 7.4 6 10.2 11 4" />
      </svg>
    </span>
  );
}

/** Status word in mono. The server renders the final state; the driver replays it when motion is on. */
export function CheckStatus({ state }: { state: CheckState }) {
  return (
    <span className="check__status mono" data-check-status>
      {state}
    </span>
  );
}
