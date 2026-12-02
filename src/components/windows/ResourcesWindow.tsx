import Link from "next/link";

/** Dock window from the retired desktop home. The resource index itself lives on /resources. */
export default function ResourcesWindow() {
  return (
    <div className="h-full w-full overflow-y-auto p-4 md:p-6" style={{ background: "var(--ys-surface)", color: "var(--ys-text)" }}>
      <Link href="/resources" className="btn">
        Open resources
      </Link>
    </div>
  );
}
