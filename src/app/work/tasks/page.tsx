import Link from "next/link";
import type { Metadata } from "next";
import MobileNav from "@/components/layout/MobileNav";
import HireLink from "@/components/work/HireLink";
import TaskShowcase from "@/components/work/TaskShowcase";
import { QA_GATES, SHOWCASE_INTRO, SHOWCASE_TASKS, fullPasses } from "@/data/task-showcase";

export const metadata: Metadata = {
  title: "Ten delivered LLM-training tasks",
  alternates: { canonical: "/work/tasks" },
  description:
    "Ten anonymised tasks from a ~5,000-task delivery to a frontier AI lab: what each asks, why it is hard, how it is graded, and how a frontier model scored.",
  openGraph: {
    title: "Ten delivered LLM-training tasks — Yogesh Sahu",
    description: "Anonymised tasks from a ~5,000-task delivery to a frontier AI lab, with frontier-model scores.",
    url: "https://yogeshsahu.xyz/work/tasks",
      images: ["/og.png"],
  },
};

const totalPasses = SHOWCASE_TASKS.reduce((n, t) => n + fullPasses(t), 0);
const totalRuns = SHOWCASE_TASKS.length * 4;
const domains = new Set(SHOWCASE_TASKS.map((t) => t.domain)).size;

const stats = [
  { v: "~5,000", l: "tasks in the delivery" },
  { v: String(SHOWCASE_TASKS.length), l: `tasks shown, ${domains} domains` },
  { v: `${totalPasses}/${totalRuns}`, l: "full passes by a frontier model" },
];

export default function TasksPage() {
  return (
    <main id="main-content" tabIndex={-1} className="h-dvh overflow-y-auto" style={{ background: "var(--ys-surface)" }}>
      <div className="fixed top-4 left-4 z-50 hidden max-[767px]:block">
        <MobileNav />
      </div>

      <header className="mx-auto max-w-[1100px] px-5 pt-[72px] pb-8 md:px-10">
        <p className="mb-4 text-[13px]" style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}>
          <Link href="/work" style={{ color: "inherit" }}>Work</Link>&nbsp;&nbsp;/&nbsp;&nbsp;Delivered tasks
        </p>
        <h1
          className="font-bold"
          style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)", fontSize: "clamp(40px,6.5vw,84px)", lineHeight: 1.02, letterSpacing: "-0.03em" }}
        >
          Ten delivered tasks, built to be hard
        </h1>
        <p className="mt-6 max-w-[680px]" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(17px,1.8vw,20px)", lineHeight: 1.55, color: "var(--ys-text-soft)" }}>
          {SHOWCASE_INTRO.source}, which I led from packaging to final QA. Each task below is anonymised. Open one to see what it asks,
          why it is hard and how it is graded.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-y-4 sm:grid-cols-3" style={{ borderTop: "1px solid var(--ys-border)" }}>
          {stats.map((s, i) => (
            <div key={s.l} className="pt-4" style={{ paddingLeft: i === 0 ? 0 : undefined }}>
              <div style={{ fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: 36, lineHeight: 1, color: "var(--ys-accent-strong)" }}>{s.v}</div>
              <div className="mt-1.5 text-[13px]" style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}>{s.l}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[760px] text-[13.5px] leading-[1.6]" style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}>
          {SHOWCASE_INTRO.model} {SHOWCASE_INTRO.withheld}
        </p>
      </header>

      <section className="mx-auto max-w-[1100px] px-5 pb-14 md:px-10" aria-label="Tasks">
        <TaskShowcase />
      </section>

      <section className="mx-auto max-w-[1100px] px-5 pb-16 md:px-10">
        <h2 className="mb-4 text-[22px] font-semibold" style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}>
          The bar every task was packaged against
        </h2>
        <ol className="grid gap-3 md:grid-cols-2" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {QA_GATES.map((g, i) => (
            <li key={g} className="flex gap-3" style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.5, color: "var(--ys-text)" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--ys-text-soft)", paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
              {g}
            </li>
          ))}
        </ol>
      </section>

      <footer className="px-5 py-14 md:px-10" style={{ borderTop: "1px solid var(--ys-border)" }}>
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-6">
          <p className="m-0" style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(1.5rem,4vw,2.5rem)", lineHeight: 1.05, color: "var(--ys-text)", maxWidth: "26ch" }}>
            Need tasks like these built, audited or delivered?
          </p>
          <HireLink />
        </div>
      </footer>
    </main>
  );
}
