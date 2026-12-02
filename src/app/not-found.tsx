import type { Metadata } from "next";
import Link from "next/link";
import { CheckBox, CheckStatus } from "@/components/grader/Check";
import TitleStrip from "@/components/site/TitleStrip";

export const metadata: Metadata = {
  title: "Task not found",
  description: "This page does not exist. Go back to the home page, the work index or the log.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <TitleStrip id="404" state="fail" />
      <main id="main-content" tabIndex={-1} className="page lost">
        <h1 className="lost__title">Task not found.</h1>
        <p className="check lost__result mono" data-state="fail">
          <CheckBox />
          <span>0 of 1 checks passed.</span>
          <CheckStatus state="fail" />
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
