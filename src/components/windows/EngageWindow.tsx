"use client";

import { useState } from "react";
import { Award, Handshake, Mail } from "lucide-react";
import DiagnosticWindow from "./DiagnosticWindow";
import ContactWindow from "./ContactWindow";
import CredentialsWindow from "./CredentialsWindow";
import WorkWithMe from "./WorkWithMe";

type TabId = "hire" | "credentials" | "contact";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "hire", label: "Work with me", icon: <Handshake size={13} strokeWidth={1.8} /> },
  { id: "credentials", label: "Credentials", icon: <Award size={13} strokeWidth={1.8} /> },
  { id: "contact", label: "Contact", icon: <Mail size={13} strokeWidth={1.8} /> },
];

export default function EngageWindow() {
  const [tab, setTab] = useState<TabId>("hire");

  return (
    <div className="flex h-full flex-col">
      {/* tab bar */}
      <div
        className="flex flex-shrink-0 items-center gap-1 border-b px-3 pt-3"
        style={{ borderColor: "var(--ys-border)", background: "var(--ys-surface)" }}
        role="tablist"
        aria-label="Work with me"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-1.5 rounded-t-lg border-b-2 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors"
              style={{
                fontFamily: "var(--font-mono)",
                borderBottomColor: active ? "var(--ys-accent)" : "transparent",
                color: active ? "var(--ys-accent-strong)" : "var(--ys-text-soft)",
                background: active ? "rgba(207,79,39,0.05)" : "transparent",
              }}
            >
              {t.icon}
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* tab content */}
      <div className="flex-1 overflow-y-auto">
        {tab === "hire" && (
          <>
            <WorkWithMe />
            <div className="border-t" style={{ borderColor: "var(--ys-border)" }}>
              <p
                className="px-[30px] pt-6 text-[10px] uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--ys-text-soft)" }}
              >
                Also available: a fixed-scope architecture diagnostic
              </p>
              <DiagnosticWindow onStart={() => setTab("contact")} />
            </div>
          </>
        )}
        {tab === "credentials" && <CredentialsWindow />}
        {tab === "contact" && <ContactWindow />}
      </div>
    </div>
  );
}
