import type { Metadata } from "next";
import HireLink from "@/components/work/HireLink";
import TaskShowcase from "@/components/work/TaskShowcase";
import { QA_GATES, SHOWCASE_INTRO, SHOWCASE_TASKS, fullPasses } from "@/data/task-showcase";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Ten delivered LLM-training tasks",
  alternates: { canonical: "/work/tasks" },
  description:
    "Ten anonymised tasks from a ~5,000-task delivery to a frontier AI lab: what each asks, why it is hard, how it is graded, and how a frontier model scored.",
  openGraph: {
    title: "Ten delivered LLM-training tasks | Yogesh Sahu",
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
    <PageShell>

      <header className="page-head frame pb-8">
        <p className="page-eyebrow">
          Work <span aria-hidden="true">/</span> Delivered tasks
        </p>
        <h1 className="page-title">Ten delivered tasks, built to be hard</h1>
        <p className="max-w-[680px]" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(17px,1.8vw,20px)", lineHeight: 1.55, color: "var(--ys-text-soft)" }}>
          {SHOWCASE_INTRO.source}, which I led from packaging to final QA. Each task below is anonymised. Open one to see what it asks,
          why it is hard and how it is graded.
        </p>

        <div className="mt-2 grid max-w-[1100px] grid-cols-3 gap-x-4" style={{ borderTop: "1px solid var(--ys-border)" }}>
          {stats.map((s, i) => (
            <div key={s.l} className="pt-4" style={{ paddingLeft: i === 0 ? 0 : undefined }}>
              <div style={{ fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: "clamp(26px, 7.2vw, 36px)", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: "var(--ys-accent-strong)" }}>{s.v}</div>
              <div className="mt-1.5 text-[13px]" style={{ fontFamily: "var(--font-sans)", color: "var(--ys-text-soft)" }}>{s.l}</div>
            </div>
          ))}
        </div>
        <p className="max-w-[760px] text-[16px] leading-[1.6]" style={{ fontFamily: "var(--font-body)", color: "var(--ys-text-soft)" }}>
          {SHOWCASE_INTRO.model} {SHOWCASE_INTRO.withheld}
        </p>
      </header>

      <section className="frame pb-14" aria-label="Tasks">
        <TaskShowcase />
      </section>

      <section className="frame pb-16">
        <h2 className="mb-4 text-[22px] font-semibold" style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}>
          The bar every task was packaged against
        </h2>
        <ol className="grid gap-3 md:grid-cols-2" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {QA_GATES.map((g, i) => (
            <li key={g} className="flex gap-3" style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.5, color: "var(--ys-text)" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--ys-text-soft)", paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
              {g}
            </li>
          ))}
        </ol>
      </section>

    </PageShell>
  );
}
