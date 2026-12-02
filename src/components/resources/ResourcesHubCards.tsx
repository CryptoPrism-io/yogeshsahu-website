"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export interface HubRow {
  href: string;
  title: string;
  description: string;
  /** A real count, or a short status. Shown at the end of the row. */
  note: string;
}

/** The resource index: one rule-separated row per resource. Client-side only for nav_click tracking. */
export default function ResourcesHubCards({ rows }: { rows: HubRow[] }) {
  return (
    <ul className="res" data-stagger>
      {rows.map((r) => (
        <li key={r.href}>
          <Link
            href={r.href}
            className="res__row"
            onClick={() => trackEvent("nav_click", { destination: r.href.replace("/resources/", "resources:") })}
          >
            <h2 className="res__title m-0">{r.title}</h2>
            <p className="res__desc">{r.description}</p>
            <span className="res__count tabular-nums">{r.note}</span>
            <span className="res__go" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
