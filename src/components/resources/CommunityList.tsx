"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Filter } from "lucide-react";
import {
  community,
  COMMUNITY_TYPE_LABELS,
  COMMUNITY_TYPE_ORDER,
  type CommunityItem,
} from "@/data/community";

export default function CommunityList({
  audience = "all",
}: {
  audience?: "founders" | "builders" | "all";
}) {
  const [activeType, setActiveType] = useState<CommunityItem["type"] | "all">(
    "all"
  );

  const filtered = community.filter((c) => {
    if (audience !== "all" && c.audience && c.audience !== audience) return false;
    if (activeType !== "all" && c.type !== activeType) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Type filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="flex items-center gap-1.5 text-[13px] font-sans"
          style={{ color: "var(--color-ink-2)" }}
        >
          <Filter size={10} />
          Type
        </span>
        <button
          onClick={() => setActiveType("all")}
          className="rounded-full border px-3 py-1 text-[13px] font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          style={
            activeType === "all"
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
          All ({filtered.length})
        </button>
        {COMMUNITY_TYPE_ORDER.map((type) => {
          const count = community.filter(
            (c) =>
              c.type === type &&
              (audience === "all" || !c.audience || c.audience === audience)
          ).length;
          if (count === 0) return null;
          return (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className="rounded-full border px-3 py-1 text-[13px] font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              style={
                activeType === type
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
              {COMMUNITY_TYPE_LABELS[type]} ({count})
            </button>
          );
        })}
      </div>

      {/* Group by type when showing all */}
      {activeType === "all" ? (
        <div className="space-y-8">
          {COMMUNITY_TYPE_ORDER.map((type) => {
            const items = filtered.filter((c) => c.type === type);
            if (items.length === 0) return null;
            return (
              <div key={type}>
                <h2
                  className="h3"
                  style={{ marginBottom: 16 }}
                >
                  {COMMUNITY_TYPE_LABELS[type]}
                  <span
                    className="ml-2 text-[13px] font-normal"
                    style={{ color: "var(--color-ink-2)" }}
                  >
                    {items.length}
                  </span>
                </h2>
                <div style={{ borderTop: "1px solid var(--ink)" }}>
                  {items.map((item) => (
                    <CommunityRow key={`${type}-${item.name}`} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ borderTop: "1px solid var(--ink)" }}>
          {filtered.map((item) => (
            <CommunityRow key={`${activeType}-${item.name}`} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

function CommunityRow({ item }: { item: CommunityItem }) {
  const isExternal = item.url !== "#";
  return (
      <Link
        href={item.url}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="entry flood group flex items-start justify-between gap-4 py-4"
        style={{ borderBottom: "1px solid var(--line-strong)" }}
      >
      <div className="flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <h3
            className="entry__title text-[19px] font-semibold"
            style={{ letterSpacing: "-0.01em" }}
          >
            {item.name}
          </h3>
          <span
            className="text-[13px]"
            style={{ color: "var(--muted)" }}
          >
            {item.type}
          </span>
        </div>
        <p
          className="text-[17px] leading-[1.55]"
          style={{ color: "var(--color-ink-2)" }}
        >
          {item.oneLiner}
        </p>
        {(item.location || item.price) && (
          <p
            className="mt-1 text-[13px] font-sans"
            style={{ color: "var(--color-ink-2)" }}
          >
            {[item.location, item.price].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
      <ExternalLink
        size={14}
        className="mt-1 shrink-0 opacity-40 transition-opacity group-hover:opacity-80"
        style={{ color: "var(--color-ink-2)" }}
      />
    </Link>
  );
}
