"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import type { WindowState } from "@/hooks/useWindowManager";
import { MOTION_DURATION, MOTION_EASE_QUICK, fadeUp } from "@/lib/motion";
import { trackEvent } from "@/lib/analytics";
import { PROFILE } from "@/data/profile";

interface DockProps {
  windows: WindowState[];
  iconMap: Record<string, ReactNode>;
  onOpen: (id: string) => void;
  onFocus: (id: string) => void;
}

function LinkedinMark({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4v1.5A6 6 0 0 1 16 8z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubMark({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

const EXTERNAL_LINKS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "LinkedIn", href: PROFILE.links.linkedin, icon: <LinkedinMark /> },
  { label: "GitHub", href: PROFILE.links.github, icon: <GithubMark /> },
  { label: "Email", href: `mailto:${PROFILE.links.email}`, icon: <Mail size={17} strokeWidth={1.6} /> },
];

const LABEL: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: "0.01em",
  whiteSpace: "nowrap",
  marginTop: 5,
};

function Tile({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <motion.span
      className="flex h-11 w-11 items-center justify-center rounded-2xl"
      style={{
        color: active ? "var(--ys-surface)" : "var(--ys-dock-ink)",
        background: active ? "var(--ys-accent-strong)" : "rgba(43, 23, 14, 0.88)",
        border: active ? "1px solid rgba(215, 189, 168, 0.15)" : "1px solid rgba(215, 189, 168, 0.35)",
        boxShadow: active ? "0 6px 20px rgba(169, 61, 29, 0.4)" : "0 2px 8px rgba(0,0,0,0.25)",
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: MOTION_DURATION.quick, ease: MOTION_EASE_QUICK }}
    >
      {children}
    </motion.span>
  );
}

function DockItem({ w, icon, onOpen, onFocus }: { w: WindowState; icon: ReactNode; onOpen: (id: string) => void; onFocus: (id: string) => void }) {
  const isActive = w.isOpen && !w.isMinimized;
  return (
    <button
      type="button"
      onClick={() => {
        if (isActive) return onFocus(w.id);
        trackEvent("dock_open", { app: w.id });
        onOpen(w.id);
      }}
      className="flex w-[86px] flex-col items-center rounded-lg"
      aria-label={`Open ${w.title}`}
      aria-pressed={isActive}
    >
      <Tile active={w.isOpen}>{icon}</Tile>
      <span style={{ ...LABEL, color: w.isOpen ? "var(--ys-surface)" : "rgba(255, 244, 233, 0.8)" }}>{w.title}</span>
    </button>
  );
}

function DockLink({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => trackEvent("contact_click", { label })}
      className="flex w-[64px] flex-col items-center rounded-lg"
      aria-label={`Open ${label}`}
    >
      <Tile active={false}>{icon}</Tile>
      <span style={{ ...LABEL, color: "rgba(255, 244, 233, 0.82)" }}>{label}</span>
    </a>
  );
}

export default function Dock({ windows, iconMap, onOpen, onFocus }: DockProps) {
  return (
    <motion.nav
      data-dock
      aria-label="Dock"
      className="on-dark fixed bottom-3 left-1/2 -translate-x-1/2"
      style={{ zIndex: "var(--z-dock)" }}
      variants={fadeUp(0.08, 12)}
      initial="initial"
      animate="animate"
    >
      <div
        className="flex items-end gap-1 rounded-2xl border px-2 pb-2 pt-2.5"
        style={{
          borderColor: "rgba(215, 189, 168, 0.4)",
          background: "var(--ys-shell-glass)",
          backdropFilter: "blur(20px) saturate(1.35)",
          WebkitBackdropFilter: "blur(20px) saturate(1.35)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {windows.map((w) => (
          <DockItem key={w.id} w={w} icon={iconMap[w.id]} onOpen={onOpen} onFocus={onFocus} />
        ))}
        <span aria-hidden className="mx-1.5 self-stretch" style={{ width: 1, background: "rgba(215, 189, 168, 0.25)" }} />
        {EXTERNAL_LINKS.map((link) => (
          <DockLink key={link.label} {...link} />
        ))}
      </div>
    </motion.nav>
  );
}
