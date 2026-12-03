"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckBox } from "@/components/grader/Check";
import { PROFILE } from "@/data/profile";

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
            <a href={PROFILE.links.resume} className="draw">
              <span className="check navcheck" aria-hidden="true">
                <CheckBox />
              </span>
              Resume
            </a>
          </li>
          <li>
            <Link href="/#hire" className="btn">
              Hire me
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
