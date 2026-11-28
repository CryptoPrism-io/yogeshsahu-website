"use client";

const BODY = "var(--font-body)";

import { type CSSProperties } from "react";
import { trackEvent } from "@/lib/analytics";
import { AVAILABILITY_LINE, PROFILE } from "@/data/profile";


const label: CSSProperties = {
  fontFamily: BODY,
  fontSize: 13,
  color: "var(--ys-text-soft)",
  margin: "0 0 10px",
};

function List({ items }: { items: readonly string[] }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
      {items.map((t) => (
        <li key={t} style={{ display: "flex", gap: 10, fontSize: 14.5, lineHeight: 1.5, color: "var(--ys-text)" }}>
          <span aria-hidden className="mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--ys-accent-strong)" }} />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Hire content shared by the desktop window and the phone #hire section. */
export default function WorkWithMe({ compact = false }: { compact?: boolean }) {
  const { links, hire } = PROFILE;
  const actions = [
    { label: "Download resume", href: links.resume, primary: true, external: true },
    { label: "Email me", href: `mailto:${links.email}`, primary: false, external: false },
    { label: "LinkedIn", href: links.linkedin, primary: false, external: true },
    { label: "GitHub", href: links.github, primary: false, external: true },
  ];

  return (
    <div style={{ padding: compact ? 0 : "26px 30px 30px", fontFamily: "var(--font-body)" }}>
      <p style={{ ...label, color: "var(--ys-highlight)", display: "flex", alignItems: "center", gap: 8, fontSize: 14, marginBottom: 22 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ys-highlight)" }} />
        {AVAILABILITY_LINE}
      </p>

      <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "1.3fr 1fr", gap: 26 }}>
        <section>
          <h3 style={label}>What I do</h3>
          <List items={hire.whatIDo} />
        </section>
        <div style={{ display: "grid", gap: 22, alignContent: "start" }}>
          <section>
            <h3 style={label}>How I work</h3>
            <List items={hire.howIWork} />
          </section>
          <section>
            <h3 style={label}>Open to right now</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {hire.openTo.map((r) => (
                <span
                  key={r}
                  style={{
                    fontFamily: BODY,
                    fontSize: 13,
                    color: "var(--ys-accent-strong)",
                    border: "1px solid var(--ys-border)",
                    padding: "5px 9px",
                  }}
                >
                  {r}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: compact ? "repeat(3, 1fr)" : "repeat(4, auto)", gap: 8, marginTop: 26, justifyContent: "start" }}>
        {actions.map((a) => (
          <a
            key={a.label}
            href={a.href}
            target={a.external ? "_blank" : undefined}
            rel={a.external ? "noopener noreferrer" : undefined}
            onClick={() => trackEvent(a.primary ? "cv_download" : "contact_click", { action: a.label, source: "work_with_me" })}
            className={`btn ${a.primary ? "btn-primary" : "btn-secondary"}`}
            style={{ gridColumn: compact && a.primary ? "1 / -1" : undefined, padding: compact ? "0 10px" : undefined }}
          >
            {a.label}
          </a>
        ))}
      </div>
      <p style={{ margin: "12px 0 0", fontFamily: BODY, fontSize: 13, color: "var(--ys-text-soft)" }}>
        {links.email}
      </p>
    </div>
  );
}
