"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { listedPosts as posts, ALL_TAGS, type PostKind } from "@/data/posts";
import { CheckBox } from "@/components/grader/Check";

type TagFilter = string | "all";
type KindFilter = PostKind | "all";

const KIND_META: Record<PostKind, { label: string }> = {
  thinking: { label: "Thinking" },
  journal: { label: "Journal" },
  review: { label: "Review" },
};

const KINDS: PostKind[] = ["thinking", "journal", "review"];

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
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = posts.filter((p) => {
    if (kindFilter !== "all" && p.kind !== kindFilter) return false;
    if (tagFilter !== "all" && !p.tags.includes(tagFilter)) return false;
    return true;
  });
  const active = Number(kindFilter !== "all") + Number(tagFilter !== "all");

  return (
    <div className="feed frame pb-16">
      <header className="feed__head page-head">
        <p className="page-eyebrow">Architecture notes · Journal · Weekly reviews</p>
        <h1 className="page-title">Log</h1>
        <p className="lede">
          Architecture notes, cost lessons, decision logs and a few weekly reviews, in one thread.
        </p>
      </header>

      <aside className="feed__rail" aria-label="Filter posts">
        <div className="pinned">
          <div className="feed__bar">
            <p className="feed__count mono" aria-live="polite">
              {filtered.length} of {posts.length} posts
            </p>
            <button
              type="button"
              className="feed__toggle"
              aria-expanded={filtersOpen}
              aria-controls="feed-panel"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <span>Filter{active > 0 && ` (${active})`}</span>
              <span className="feed__chev" aria-hidden="true" />
            </button>
          </div>

          <div id="feed-panel" className={`feed__panel${filtersOpen ? " is-open" : ""}`}>
            <p className="feed__label">Type</p>
            <div className="feed__filters">
              <Filter active={kindFilter === "all"} onClick={() => setKindFilter("all")}>
                All
              </Filter>
              {KINDS.map((kind) => (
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

            <p className="feed__label">Tags</p>
            <div className="feed__filters">
              <Filter active={tagFilter === "all"} onClick={() => setTagFilter("all")}>
                All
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

            <p className="feed__rss">
              Subscribe via{" "}
              <a href="/log/rss.xml" className="draw draw--rest">
                RSS
              </a>
            </p>
          </div>
        </div>
      </aside>

      <div className="feed__list">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/log/${post.slug}`}
            className="entry flood feed__entry"
            onClick={() => trackEvent("journal_read", { post: post.slug })}
          >
            <article>
              <p className="feed__meta">
                <span className="check rowcheck feed__kind">
                  <CheckBox />
                  <span className="check__status mono">{post.kind}</span>
                </span>
                <span>{post.date}</span>
                <span>{post.readTime} min read</span>
                {post.mood && <span className="feed__mood">mood: {post.mood}</span>}
              </p>
              <h2 className="entry__title feed__entry-title">{post.title}</h2>
              <p className="feed__excerpt">{post.excerpt}</p>
              <p className="feed__chips">
                {post.tags.filter((tag) => tag.toLowerCase() !== post.kind).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </p>
            </article>
          </Link>
        ))}

        {filtered.length === 0 && <p className="feed__empty">No posts match these filters.</p>}
      </div>
    </div>
  );
}
