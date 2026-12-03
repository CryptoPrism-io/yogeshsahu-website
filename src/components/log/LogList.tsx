"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { CheckBox } from "@/components/grader/Check";
import { LayoutGrid, BookOpen } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { listedPosts as posts, ALL_TAGS, type PostKind } from "@/data/posts";

type TagFilter = string | "all";
type KindFilter = PostKind | "all";

const KIND_META: Record<PostKind, { label: string; eyebrow: string; color: string }> = {
  thinking: { label: "Thinking", eyebrow: "T", color: "var(--ys-accent-strong)" },
  journal: { label: "Journal", eyebrow: "J", color: "var(--ys-highlight)" },
  review: { label: "Review", eyebrow: "W", color: "var(--ys-text)" },
};

/** A filter pill. Hover floods it with ink from the left; the pressed one stays flooded. */
function Filter({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="filter" aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  );
}

export default function LogList() {
  const [tagFilter, setTagFilter] = useState<TagFilter>("all");
  const [kindFilter, setKindFilter] = useState<KindFilter>("all");

  const filtered = posts.filter((p) => {
    if (kindFilter !== "all" && p.kind !== kindFilter) return false;
    if (tagFilter !== "all" && !p.tags.includes(tagFilter)) return false;
    return true;
  });

  return (
    <>

      <div className="mx-auto max-w-[820px] px-5 pt-14 pb-16">
        <p
          className="mb-2 text-[13px] font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-accent-strong)" }}
        >
          Architecture Notes · Weekly Reflections
        </p>
        <h1
          className="mb-3 font-bold"
          style={{
            fontFamily: "var(--font-headline)",
            color: "var(--ys-text)",
            fontSize: "clamp(36px,5.6vw,72px)",
            lineHeight: 1.03,
            letterSpacing: "-0.03em",
          }}
        >
          Log
        </h1>
        <p
          className="mb-6 max-w-[60ch] text-[17px] leading-[1.6]"
          style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}
        >
          Architecture notes, cost lessons, decision logs, and weekly
          reflections, all in one thread. Filter by type or tag.
        </p>
        <p
          className="mb-10 max-w-[60ch] text-[13px] leading-[1.6]"
          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
        >
          {posts.length} posts · Subscribe via{" "}
          <a href="/log/rss.xml" className="draw draw--rest">
            RSS
          </a>
        </p>

        {/* kind filter */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <LayoutGrid size={13} style={{ color: "var(--ys-text-soft)" }} />
          <Filter active={kindFilter === "all"} onClick={() => setKindFilter("all")}>
            All ({posts.length})
          </Filter>
          {(["thinking", "journal", "review"] as PostKind[]).map((kind) => (
            <Filter
              key={kind}
              active={kindFilter === kind}
              onClick={() => {
                trackEvent("log_filter", { kind });
                setKindFilter(kind);
              }}
            >
              {KIND_META[kind].label} ({posts.filter((p) => p.kind === kind).length})
            </Filter>
          ))}
        </div>

        {/* tag filter */}
        <div className="mb-12 flex flex-wrap items-center gap-2 border-t border-b py-4" style={{ borderColor: "var(--ys-border)" }}>
          <span
            className="mr-1 text-[13px] font-sans"
            style={{ color: "var(--ys-text-soft)" }}
          >
            Tags
          </span>
          <Filter active={tagFilter === "all"} onClick={() => setTagFilter("all")}>
            all
          </Filter>
          {ALL_TAGS.map((tag) => (
            <Filter
              key={tag}
              active={tagFilter === tag}
              onClick={() => {
                trackEvent("log_filter", { tag });
                setTagFilter(tagFilter === tag ? "all" : tag);
              }}
            >
              {tag} ({posts.filter((p) => p.tags.includes(tag)).length})
            </Filter>
          ))}
        </div>

        {/* posts */}
        <div className="flex flex-col gap-4">
            {filtered.map((post) => {
              const kind = KIND_META[post.kind];
              return (
                <div key={post.slug}>
                  <Link
                    href={`/log/${post.slug}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                    className="entry flood block"
                    onClick={() => trackEvent("journal_read", { post: post.slug })}
                  >
                    <article className="border-t pt-6 pb-6" style={{ borderColor: "var(--ys-border)" }}>
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded text-[13px] font-bold"
                          style={{ fontFamily: "var(--font-sans)", background: kind.color, color: "var(--ys-surface)" }}
                          title={kind.label}
                        >
                          {kind.eyebrow}
                        </span>
                        <span
                          className="text-[13px]"
                          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
                        >
                          {post.date}
                        </span>
                        {post.mood && (
                          <span
                            className="text-[13px]"
                            style={{
                              fontFamily: "var(--font-sans)",
                              color: "var(--ys-text-soft)",
                              }}
                          >
                            mood: {post.mood}
                          </span>
                        )}
                        <span
                          className="text-[13px]"
                          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
                        >
                          {post.readTime} min read
                        </span>
                      </div>
                      <h2
                        className="entry__title mb-3 font-bold leading-[1.1]"
                        style={{
                          fontFamily: "var(--font-headline)",
                          color: "var(--ys-text)",
                          fontSize: "clamp(22px,3vw,32px)",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        <span className="check rowcheck" aria-hidden="true">
                          <CheckBox />
                        </span>
                        {post.title}
                      </h2>
                      <p
                        className="mb-3 text-[16px] leading-[1.6]"
                        style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}
                      >
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[13px]"
                            style={{
                              fontFamily: "var(--font-sans)",
                              color: "var(--ys-accent-strong)",
                              border: "1px solid var(--ys-border)",
                              padding: "2px 6px",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                        <BookOpen size={13} style={{ color: "var(--ys-text-soft)" }} />
                      </div>
                    </article>
                  </Link>
                </div>
              );
            })}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed py-12 text-center" style={{ borderColor: "var(--ys-border)" }}>
            <p className="text-[13px] font-sans" style={{ color: "var(--ys-text-soft)" }}>
              No posts match these filters
            </p>
          </div>
        )}
      </div>


    </>
  );
}
