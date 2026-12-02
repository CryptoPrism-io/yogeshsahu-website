import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReadingProgress from "@/components/ui/ReadingProgress";
import StaggeredBody from "@/components/ui/StaggeredBody";
import { getPost, getAllPostSlugs, posts } from "@/data/posts";
import PageShell from "@/components/site/PageShell";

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

  const currentIdx = posts.findIndex((p) => p.slug === slug);
  const prev = currentIdx < posts.length - 1 ? posts[currentIdx + 1] : null;
  const next = currentIdx > 0 ? posts[currentIdx - 1] : null;

  return (
    <PageShell id={`log/${post.slug}`}>

      <article className="mx-auto max-w-[760px] px-5 pt-24 pb-16">
        <Link
          href="/log"
          className="mb-8 inline-block text-[13px] transition-opacity hover:opacity-60"
          style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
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
            {post.kind === "journal" ? "Journal" : "Thinking"}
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
          <StaggeredBody paragraphs={post.body.split("\n\n")} />
        </div>

        {/* prev / next */}
        <nav
          className="mt-16 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-2"
          style={{ borderColor: "var(--ys-border)" }}
        >
          {prev ? (
            <Link
              href={`/log/${prev.slug}`}
              className="transition-opacity hover:opacity-70"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <span
                className="block text-[13px]"
                style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
              >
                ← Older
              </span>
              <span
                className="mt-1 block font-bold"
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
              className="transition-opacity hover:opacity-70 sm:text-right"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <span
                className="block text-[13px]"
                style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
              >
                Newer
              </span>
              <span
                className="mt-1 block font-bold"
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
