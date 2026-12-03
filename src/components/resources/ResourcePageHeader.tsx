
/** Shared head for resource sub-pages: breadcrumb, title, one line. */
export default function ResourcePageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const here = eyebrow.split("/").pop()!.trim();
  return (
    <header className="page-head">
      <p className="page-eyebrow">
        Resources <span aria-hidden="true">/</span> {here}
      </p>
      <h1 className="page-title">
        {title}
      </h1>
      <p className="lede">{description}</p>
    </header>
  );
}
