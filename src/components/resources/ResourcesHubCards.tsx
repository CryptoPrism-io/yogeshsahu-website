"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { CheckBox } from "@/components/grader/Check";

export interface HubRow {
  href: string;
  title: string;
  description: string;
  /** A real count, or a short status. Shown at the end of the row. */
  note: string;
  /** Whether the resource is up and usable today. Shown as the row's check. */
  live: boolean;
}

/** The resource index: one rule-separated row per resource. Client-side only for nav_click tracking. */
export default function ResourcesHubCards({ rows }: { rows: HubRow[] }) {
  return (
    <ul className="res" data-stagger>
      {rows.map((r) => {
        const body = (
          <>
            <div className="res__head">
              <h2 className="res__title m-0">{r.title}</h2>
              <span className="check rowcheck res__check" data-state={r.live ? "pass" : "pending"}>
                <CheckBox />
                <span className="check__status mono">{r.live ? "live" : "pending"}</span>
              </span>
            </div>
            <p className="res__desc">{r.description}</p>
            <span className="res__count tabular-nums">{r.note}</span>
          </>
        );
        return (
          <li key={r.href}>
            {r.live ? (
              <Link
                href={r.href}
                className="res__row flood"
                onClick={() => trackEvent("nav_click", { destination: r.href.replace("/resources/", "resources:") })}
              >
                {body}
                <span className="res__go" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            ) : (
              <div className="res__row res__row--off">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
