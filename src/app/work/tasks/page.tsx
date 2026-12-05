import type { Metadata } from "next";
import AskLink from "@/components/site/AskLink";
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

      <header className="page-head frame">
        <p className="page-eyebrow">
          Work <span aria-hidden="true">/</span> Delivered tasks
        </p>
        <h1 className="page-title">Ten delivered tasks, built to be hard</h1>
        <p className="page-lede">
          {SHOWCASE_INTRO.source}, which I led from packaging to final QA. Each task below is anonymised. Open one to see what it asks,
          why it is hard and how it is graded.
        </p>
      </header>

      <section className="frame tasks-intro" aria-label="The delivery in numbers">
        <dl className="tasks-stats">
          {stats.map((s) => (
            <div key={s.l}>
              <dt>{s.l}</dt>
              <dd>{s.v}</dd>
            </div>
          ))}
        </dl>
        <p className="tasks-note">
          {SHOWCASE_INTRO.model} {SHOWCASE_INTRO.withheld}
        </p>
      </section>

      <section className="frame pb-14" aria-label="Tasks">
        <TaskShowcase />
      </section>

      <section className="frame" aria-labelledby="ask-title">
        <div className="ask">
          <h2 id="ask-title" className="h2 ask__title">
            Need tasks like these built and graded?
          </h2>
          <p className="ask__lede">
            I led delivery of 10,000+ of them for frontier AI labs, from task design and rubrics to verifiers and final QA.
          </p>
          <div className="ask__cta">
            <AskLink ask="email" from="tasks_ask" className="btn">
              Email me
              <span className="btn__arrow" aria-hidden="true">
                &rarr;
              </span>
            </AskLink>
            <AskLink ask="resume" from="tasks_ask" className="btn btn--ghost">
              Download resume (PDF)
            </AskLink>
          </div>
        </div>
      </section>

      <section className="frame pb-16">
        <h2 className="mb-4 text-[22px] font-semibold" style={{ fontFamily: "var(--font-headline)", color: "var(--ys-text)" }}>
          The bar every task was packaged against
        </h2>
        <ol className="grid gap-3 md:grid-cols-2" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {QA_GATES.map((g, i) => (
            <li key={g} className="flex gap-3" style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.5, color: "var(--ys-text)" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--ys-text-soft)", paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
              {g}
            </li>
          ))}
        </ol>
      </section>

    </PageShell>
  );
}
