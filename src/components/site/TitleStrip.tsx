"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckBox, CheckStatus } from "@/components/grader/Check";

/** Check id of the title strip: it grades the whole of <main>. */
export const PAGE_CHECK = "main-content";

/** Case pages live under /projects but belong to the Work section. */
const SECTION_OF: Record<string, string> = { projects: "work" };

/** Where "back" goes: the parent section for a nested page, home for a section page. */
function parentOf(path: string) {
  const [head, ...rest] = path.split("/");
  if (!rest.length) return { href: "/", section: "home" };
  const section = SECTION_OF[head] ?? head;
  return { href: `/${section}`, section };
}

/** The full path, or on phones only its last segment; screen readers always hear the full path. */
function PathName({ path }: { path: string }) {
  const leaf = path.split("/").pop() ?? path;
  if (leaf === path) return path;
  return (
    <>
      <span className="strip__full">{path}</span>
      <span className="strip__leaf" aria-hidden="true">
        {leaf}
      </span>
    </>
  );
}

/**
 * The window title bar that survives from the old desktop home: the page's own URL path on the left,
 * the way back on the right. The path is a check. The rubric driver runs it while the page is read,
 * fills the bar along the bottom edge, and passes it at the end of <main>. `state` pins it instead (the 404 fails).
 */
export default function TitleStrip({ id, state, rubric }: { id?: string; state?: "fail"; rubric?: number }) {
  // A static host may serve a page as /path.html; the server render has no suffix, so drop it.
  const path = usePathname().replace(/^\/|\/$|\.html$/g, "");
  const graded = state ? {} : { "data-check": PAGE_CHECK, "data-live": true };
  const back = state ? parentOf("") : parentOf(path);
  return (
    <div className="strip on-field">
      <p className="strip__id check mono" data-state={state ?? "pass"} {...graded}>
        <CheckBox />
        <span className="strip__name">{id ?? <PathName path={path} />}</span>
        <CheckStatus state={state ?? "pass"} />
        {rubric ? (
          <span className="strip__count mono">
            <span data-rail-count>{rubric}</span> of {rubric} passed
          </span>
        ) : null}
      </p>
      <Link href={back.href} className="strip__back draw">
        <span className="arrow-back" aria-hidden="true">&larr;</span>
        <span className="strip__long">Back to {back.section}</span>
        <span className="strip__short" aria-hidden="true">
          {back.section[0].toUpperCase() + back.section.slice(1)}
        </span>
      </Link>
      {!state && (
        <span className="strip__run check" data-check={PAGE_CHECK} data-live data-state="pass" aria-hidden="true">
          <span className="check__fill" />
        </span>
      )}
    </div>
  );
}
