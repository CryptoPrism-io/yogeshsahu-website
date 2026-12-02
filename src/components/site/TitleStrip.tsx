import Link from "next/link";

/** The window title bar that survives from the old desktop home: page id on the left, Close on the right. */
export default function TitleStrip({ id }: { id: string }) {
  return (
    <div className="strip on-field">
      <span className="strip__id mono">
        <span className="check__box" aria-hidden="true" />
        {id}
      </span>
      <Link href="/" className="strip__close draw">
        Close
        <span aria-hidden="true">&#x2715;</span>
      </Link>
    </div>
  );
}
