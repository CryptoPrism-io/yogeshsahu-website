import Link from "next/link";

/** Small "Hire me" call to action for /work and case-study pages; lands on the hire window/section. */
export default function HireLink({ label = "Hire me" }: { label?: string }) {
  return (
    <Link
      href="/#hire"
      className="inline-flex items-center gap-2 rounded-[3px] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-90"
      style={{ fontFamily: "var(--font-mono)", background: "var(--ys-highlight)", color: "var(--ys-surface)" }}
    >
      {label} <span aria-hidden>→</span>
    </Link>
  );
}
