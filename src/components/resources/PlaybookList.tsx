"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import PlaybookCard from "./PlaybookCard";
import {
  founderPlaybooks,
  PLAYBOOK_CATEGORIES,
  type PlaybookCategory,
} from "@/data/founder-playbooks";

export default function PlaybookList() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<PlaybookCategory | "all">(
    "all"
  );

  const filtered =
    activeCategory === "all"
      ? founderPlaybooks
      : founderPlaybooks.filter((p) => p.category === activeCategory);

  const handleToggle = (slug: string) => {
    setOpenSlug((current) => (current === slug ? null : slug));
  };

  return (
    <div className="space-y-6">
      {/* Category filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="flex items-center gap-1.5 text-[13px] font-sans"
          style={{ color: "var(--color-ink-2)" }}
        >
          <Filter size={10} />
          Filter
        </span>
        <button
          onClick={() => setActiveCategory("all")}
          className="rounded-full border px-3 py-1 text-[13px] font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          style={
            activeCategory === "all"
              ? {
                  background: "var(--color-accent-strong)",
                  color: "var(--color-paper)",
                  borderColor: "var(--color-accent-strong)",
                }
              : {
                  background: "transparent",
                  color: "var(--color-ink-2)",
                  borderColor: "var(--color-rule)",
                }
          }
        >
          All ({founderPlaybooks.length})
        </button>
        {PLAYBOOK_CATEGORIES.map((cat) => {
          const count = founderPlaybooks.filter(
            (p) => p.category === cat.id
          ).length;
          if (count === 0) return null;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-full border px-3 py-1 text-[13px] font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              style={
                activeCategory === cat.id
                  ? {
                      background: "var(--color-accent)",
                      color: "var(--color-paper)",
                      borderColor: "var(--color-accent)",
                    }
                  : {
                      background: "transparent",
                      color: "var(--color-ink-2)",
                      borderColor: "var(--color-rule)",
                    }
              }
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Playbook list */}
      <div style={{ borderBottom: "1px solid var(--ink)" }}>
        {filtered.map((playbook) => (
          <PlaybookCard
            key={playbook.slug}
            playbook={playbook}
            onOpen={handleToggle}
            isExpanded={openSlug === playbook.slug}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          className="py-12"
        >
          <p
            className="text-[13px] font-sans"
            style={{ color: "var(--color-ink-2)" }}
          >
            No playbooks in this category yet
          </p>
        </div>
      )}
    </div>
  );
}
