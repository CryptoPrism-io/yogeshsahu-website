"use client";

import Link from "next/link";

// The dock is the desktop's only navigation; the top strip just carries the mark.
export default function TopNav() {
  return (
    <header className="on-dark fixed left-0 top-0 hidden h-14 items-center px-6 md:flex" style={{ zIndex: "var(--z-header)" }}>
      <Link
        href="/"
        aria-label="Yogesh Sahu, home"
        className="inline-flex min-h-11 items-center text-[19px] font-semibold no-underline"
        style={{ fontFamily: "var(--font-headline)", color: "var(--ys-surface)" }}
      >
        YS.
      </Link>
    </header>
  );
}
