import Link from "next/link";

/** Shared head for resource sub-pages: breadcrumb, title, one line. */
export default function ResourcePageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const here = eyebrow.split("/").pop()!.trim();
  return (
    <header className="grid gap-4">
      <p className="m-0 flex items-center gap-2 text-[14px]" style={{ color: "var(--muted)" }}>
        <Link href="/resources" className="draw draw--rest">
          Resources
        </Link>
        <span aria-hidden="true">/</span> {here}
      </p>
      <h1 className="m-0 font-semibold" style={{ fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 1, letterSpacing: "-0.03em" }}>
        {title}
      </h1>
      <p className="lede">{description}</p>
    </header>
  );
}
