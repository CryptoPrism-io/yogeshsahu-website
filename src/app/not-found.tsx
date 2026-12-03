import type { Metadata } from "next";
import Link from "next/link";
import { CheckBox, CheckStatus } from "@/components/grader/Check";
import TitleStrip from "@/components/site/TitleStrip";

export const metadata: Metadata = {
  title: "Task not found",
  description: "This page does not exist. Go back to the home page, the work index or the log.",
  robots: { index: false },
};

/** What the site checked before showing this page. Both are true of any address that lands here. */
const CHECKS = ["A page exists at this address", "A redirect exists for this address"];

export default function NotFound() {
  return (
    <>
      <TitleStrip id="404" state="fail" />
      <main id="main-content" tabIndex={-1} className="page lost">
        <h1 className="lost__title">Task not found.</h1>
        <ol className="lost__checks" aria-label="Checks run on this address">
          {CHECKS.map((label) => (
            <li key={label} className="check lost__check" data-state="fail">
              <CheckBox />
              <span className="lost__label">{label}</span>
              <CheckStatus state="fail" />
            </li>
          ))}
        </ol>
        <p className="lost__result mono">
          0 of {CHECKS.length} checks passed.
        </p>
        <nav className="lost__links" aria-label="Ways back">
          <Link href="/" className="btn">
            Home
            <span className="btn__arrow" aria-hidden="true">&rarr;</span>
          </Link>
          <Link href="/work" className="btn btn--ghost">
            Work
          </Link>
          <Link href="/log" className="btn btn--ghost">
            Log
          </Link>
        </nav>
      </main>
    </>
  );
}
