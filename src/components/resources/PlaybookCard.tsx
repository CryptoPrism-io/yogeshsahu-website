"use client";

import { Clock } from "lucide-react";
import type { FounderPlaybook } from "@/data/founder-playbooks";
import { getPlaybook } from "@/data/founder-playbooks";
import { trackEvent } from "@/lib/analytics";

interface PlaybookCardProps {
  playbook: FounderPlaybook;
  onOpen: (slug: string) => void;
  isExpanded: boolean;
}

const categoryLabel: Record<string, string> = {
  operating: "Operating",
  hiring: "Hiring",
  fundraising: "Fundraising",
  sales: "Sales",
  "mental-health": "Mental Health",
};

export default function PlaybookCard({
  playbook,
  onOpen,
  isExpanded,
}: PlaybookCardProps) {
  return (
    <article id={playbook.slug} className="scroll-mt-28" style={{ borderTop: "1px solid var(--ink)" }}>
      <button
        onClick={() => {
          trackEvent("playbook_open", { playbook: playbook.slug });
          onOpen(playbook.slug);
        }}
        aria-expanded={isExpanded}
        className="entry task-row w-full py-5 text-left"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-3 flex items-center gap-2">
              <span
                className="text-[13px] font-semibold"
              >
                {categoryLabel[playbook.category]}
              </span>
              <span
                className="flex items-center gap-1 text-[13px] font-sans"
                style={{ color: "var(--color-ink-2)" }}
              >
                <Clock size={10} />
                {playbook.readingTime} min
              </span>
            </div>
            <h2
              className="entry__title mb-2 font-semibold leading-[1.2]"
              style={{
                fontFamily: "var(--font-headline)",
                color: "var(--color-ink)",
                fontSize: 22,
                letterSpacing: "-0.01em",
              }}
            >
              {playbook.title}
            </h2>
            <p
              className="text-[17px] leading-[1.55]"
              style={{ color: "var(--color-ink-2)" }}
            >
              {playbook.summary}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="shrink-0 text-lg transition-transform"
            style={{
              color: isExpanded ? "var(--color-accent)" : "var(--color-ink-2)",
              transform: isExpanded ? "rotate(45deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          >
            +
          </span>
        </div>
      </button>

      {isExpanded && (
        <div className="max-w-[68ch] pb-6">
          <div
            className="prose prose-sm max-w-none"
            style={{ color: "var(--color-ink)" }}
          >
            {playbook.body.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="mb-3 text-[17px] leading-[1.6]"
                style={{ color: "var(--color-ink-2)" }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
