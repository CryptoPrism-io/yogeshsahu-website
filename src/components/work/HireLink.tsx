import Link from "next/link";

/** "Hire me" for /work and case-study pages; lands on the hire window (desktop) or section (phone). */
export default function HireLink({ label = "Hire me" }: { label?: string }) {
  return (
    <Link href="/#hire" className="btn btn-primary">
      {label}
    </Link>
  );
}
