import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getAllPostSlugs, listedPosts } from "@/data/posts";
import { parseBody } from "@/lib/post-body";
import PageShell from "@/components/site/PageShell";

const KIND_LABEL = { thinking: "Thinking", journal: "Journal", review: "Review" } as const;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/log/${post.slug}` },
    robots: post.maintenanceOnly ? { index: false, follow: true } : undefined,
    openGraph: {
    images: ["/og.png"],
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      url: `https://yogeshsahu.xyz/log/${post.slug}`,
    },
  };
}

export default async function LogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Older and newer step through the listed posts only. An unlisted week has neither.
  const currentIdx = listedPosts.findIndex((p) => p.slug === slug);
  const prev = currentIdx >= 0 && currentIdx < listedPosts.length - 1 ? listedPosts[currentIdx + 1] : null;
  const next = currentIdx > 0 ? listedPosts[currentIdx - 1] : null;

  return (
    <PageShell>

      <article className="mx-auto max-w-[760px] px-5 pt-12 pb-16">
        <Link
          href="/log"
          className="draw draw--rest mb-6 text-[14px]"
        >
          ← Log
        </Link>

        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span
            className="text-[13px]"
            style={{ fontFamily: "var(--font-sans)", color: "var(--ys-accent-strong)" }}
          >
            {post.date}
          </span>
          <span
            className="rounded px-2 py-0.5 text-[13px] font-bold"
            style={{
              fontFamily: "var(--font-sans)",
              background: post.kind === "journal" ? "var(--ys-highlight)" : "var(--ys-accent)",
              color: "var(--ys-surface)",
            }}
          >
            {KIND_LABEL[post.kind]}
          </span>
          {post.mood && (
            <span
              className="text-[13px]"
              style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)", }}
            >
              mood: {post.mood}
            </span>
          )}
        </div>

        <h1
          className="mb-6 font-bold"
          style={{
            fontFamily: "var(--font-headline)",
            color: "var(--ys-text)",
            fontSize: "clamp(32px,5vw,56px)",
            lineHeight: 1,
            letterSpacing: "-0.025em",
          }}
        >
          {post.title}
        </h1>

        <div className="mb-10 flex flex-wrap items-center gap-3">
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
          <span
            className="text-[13px]"
            style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
          >
            {post.readTime} min read
          </span>
        </div>

        <div className="border-t pt-8" style={{ borderColor: "var(--ys-border)" }}>
          <div className="prose">
            {parseBody(post.body).map((block, i) =>
              block.type === "h2" ? (
                <h2 key={i}>{block.text}</h2>
              ) : block.type === "p" ? (
                <p key={i}>{block.text}</p>
              ) : (
                <ul key={i}>
                  {block.items.map((item, k) => (
                    <li key={k}>
                      {item.label && <strong>{item.label}</strong>}
                      {item.lines.length === 1 ? (
                        <span>{item.lines[0]}</span>
                      ) : (
                        <ul>
                          {item.lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )
            )}
          </div>
        </div>

        {/* prev / next */}
        <nav
          className="mt-16 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-2"
          style={{ borderColor: "var(--ys-border)" }}
        >
          {prev ? (
            <Link
              href={`/log/${prev.slug}`}
              className="entry"
            >
              <span
                className="block text-[13px]"
                style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
              >
                ← Older
              </span>
              <span
                className="entry__title mt-1 block font-bold"
                style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)", fontSize: 16, lineHeight: 1.2, letterSpacing: "-0.01em" }}
              >
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/log/${next.slug}`}
              className="entry sm:text-right"
            >
              <span
                className="block text-[13px]"
                style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
              >
                Newer
              </span>
              <span
                className="entry__title mt-1 block font-bold"
                style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)", fontSize: 16, lineHeight: 1.2, letterSpacing: "-0.01em" }}
              >
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </article>

    </PageShell>
  );
}
