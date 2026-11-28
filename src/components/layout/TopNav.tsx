"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

interface TopNavProps {
  onOpenWindow?: (id: string) => void;
  activeWindow?: string | null;
}

type NavItem =
  | { id: string; label: string; type: "link"; href: string }
  | { id: string; label: string; type: "window"; windowId: string };

const NAV_ITEMS: NavItem[] = [
  { id: "work", label: "Work", type: "link", href: "/work" },
  { id: "experience", label: "Experience", type: "window", windowId: "experience" },
  { id: "projects", label: "Projects", type: "window", windowId: "projects" },
  { id: "capabilities", label: "Capabilities", type: "window", windowId: "capability-graph" },
  { id: "log", label: "Log", type: "link", href: "/log" },
];

const itemStyle = (active: boolean): React.CSSProperties => ({
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: active ? "var(--ys-surface)" : "rgba(255, 244, 233, 0.82)",
  padding: "8px 12px",
  borderRadius: 999,
  background: active ? "rgba(34, 18, 11, 0.35)" : "transparent",
  textDecoration: "none",
  cursor: "pointer",
  border: "none",
});

export default function TopNav({ onOpenWindow, activeWindow }: TopNavProps) {
  return (
    <header
      className="fixed left-0 right-0 top-0 hidden items-center justify-between px-6 lg:flex"
      style={{ height: 56, zIndex: "var(--z-header)" }}
    >
      <Link
        href="/"
        onClick={() => trackEvent("topnav_click", { destination: "home" })}
        className="focus-ring"
        style={{ fontFamily: "var(--font-serif-display)", fontWeight: 700, fontSize: 18, color: "var(--ys-surface)", textDecoration: "none" }}
      >
        YS.
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-1">
        {NAV_ITEMS.map((item) =>
          item.type === "link" ? (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => trackEvent("topnav_click", { destination: item.id })}
              className="focus-ring hover:bg-black/10"
              style={itemStyle(false)}
            >
              {item.label}
            </Link>
          ) : (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                trackEvent("topnav_click", { destination: item.id });
                onOpenWindow?.(item.windowId);
              }}
              className="focus-ring hover:bg-black/10"
              style={itemStyle(activeWindow === item.windowId)}
            >
              {item.label}
            </button>
          ),
        )}
      </nav>

      <button
        type="button"
        onClick={() => {
          trackEvent("hire_click", { source: "topnav" });
          onOpenWindow?.("contact");
        }}
        className="focus-ring"
        style={{
          ...itemStyle(false),
          color: "var(--ys-text)",
          background: "var(--ys-surface)",
          fontWeight: 600,
          padding: "8px 16px",
        }}
      >
        Hire me →
      </button>
    </header>
  );
}
