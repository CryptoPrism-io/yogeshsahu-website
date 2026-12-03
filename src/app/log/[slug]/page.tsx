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

      <article className="post frame pb-16">
        <header className="page-head mb-10">
          <p className="page-eyebrow">
            <span className="mono">{post.date}</span>
            <span className="post__kind">{KIND_LABEL[post.kind]}</span>
            {post.mood && <span>mood: {post.mood}</span>}
          </p>
          <h1 className={post.title.length > 40 ? "page-title page-title--long" : "page-title"}>{post.title}</h1>
          <p className="page-eyebrow">
            {post.tags
              .filter((tag) => tag.toLowerCase() !== post.kind)
              .map((tag) => (
                <span key={tag} className="post__tag">
                  {tag}
                </span>
              ))}
            <span>{post.readTime} min read</span>
          </p>
        </header>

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
              className="entry flood"
            >
              <span
                className="block text-[13px]"
                style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}
              >
                <span className="arrow-back" aria-hidden="true">&larr;</span> Older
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
              className="entry flood sm:text-right"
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
