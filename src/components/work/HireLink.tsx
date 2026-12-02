import Link from "next/link";

/** "Hire me" for /work and case-study pages; lands on the hire footer of the home page. */
export default function HireLink({ label = "Hire me" }: { label?: string }) {
  return (
    <Link href="/#hire" className="btn">
      {label}
      <span className="btn__arrow" aria-hidden="true">&rarr;</span>
    </Link>
  );
}
