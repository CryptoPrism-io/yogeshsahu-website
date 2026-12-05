"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckBox } from "@/components/grader/Check";
import AskLink from "./AskLink";

const LINKS = [
  { href: "/work", label: "Work", owns: (p: string) => p === "/work" || p.startsWith("/projects") },
  { href: "/work/tasks", label: "Tasks", owns: (p: string) => p.startsWith("/work/tasks") },
  { href: "/log", label: "Log", owns: (p: string) => p.startsWith("/log") },
];

/** The one nav for every page. The current page keeps its underline drawn and its check half filled. */
export default function SiteNav() {
  const pathname = usePathname();
  return (
    <header className="nav">
      <Link href="/" className="nav__mark draw" aria-current={pathname === "/" ? "page" : undefined}>
        YS.
      </Link>
      <nav aria-label="Main">
        <ul className="nav__links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="draw" aria-current={l.owns(pathname) ? "page" : undefined}>
                <span className="check navcheck" aria-hidden="true">
                  <CheckBox />
                </span>
                {l.label}
              </Link>
            </li>
          ))}
          <li className="nav__resume">
            <AskLink ask="resume" from="nav" className="draw">
              <span className="check navcheck" aria-hidden="true">
                <CheckBox />
              </span>
              <span className="nav__long">Download resume (PDF)</span>
              <span className="nav__short">Resume (PDF)</span>
            </AskLink>
          </li>
          <li>
            <AskLink ask="email" from="nav" className="btn">
              Email me
            </AskLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
