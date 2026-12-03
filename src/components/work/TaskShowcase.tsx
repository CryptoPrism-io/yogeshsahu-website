"use client";

import { useState } from "react";
import { SHOWCASE_TASKS, bestScore, fullPasses, type ShowcaseTask } from "@/data/task-showcase";

const HEAD = "var(--font-headline)";
const BODY = "var(--font-body)";

const SETTING_LABEL: Record<ShowcaseTask["setting"], string> = {
  "agent-with-tools": "Agent with live tools",
  "files-in-files-out": "Files in, files out",
};

function ScoreBar({ scores }: { scores: readonly number[] }) {
  return (
    <span className="bars" role="img" aria-label={`Model scores on 4 attempts: ${scores.join(", ")}`}>
      {scores.map((s, i) => (
        <span key={i} title={`Attempt ${i + 1}: ${s.toFixed(2)}`} className={s === 1 ? "bar bar--pass" : "bar"}>
          <span className="bar__fill" style={{ height: `${s * 100}%` }} />
        </span>
      ))}
    </span>
  );
}

function TaskRow({ t, n }: { t: ShowcaseTask; n: number }) {
  const [open, setOpen] = useState(false);
  const passes = fullPasses(t);
  return (
    <article id={t.id} className="scroll-mt-20" style={{ borderTop: "1px solid var(--ys-border)" }}>
      <h2 className="m-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${t.id}-panel`}
        className="entry task-row grid w-full items-center gap-x-5 gap-y-2 py-5 text-left md:grid-cols-[40px_1fr_170px_120px]"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <span aria-hidden className="hidden md:block" style={{ fontFamily: BODY, fontSize: 12, color: "var(--ys-text-soft)" }}>
          {String(n).padStart(2, "0")}
        </span>
        <span>
          <span className="block" style={{ fontFamily: BODY, fontSize: 13.5, color: "var(--ys-accent-strong)" }}>
            {t.domain}, {t.role.toLowerCase()}
          </span>
          <span className="entry__title mt-1 block" style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 21, lineHeight: 1.15, color: "var(--ys-text)" }}>
            {t.title}
          </span>
        </span>
        <span style={{ fontFamily: BODY, fontSize: 13, color: "var(--ys-text-soft)" }}>
          {SETTING_LABEL[t.setting]}
        </span>
        <span className="flex items-center gap-3">
          <ScoreBar scores={t.modelScores} />
          <span style={{ fontFamily: BODY, fontSize: 13, color: "var(--ys-text)" }}>
            <span className="sr-only">Task {String(n).padStart(2, "0")} full passes: </span>
            {passes}/4
          </span>
        </span>
      </button>
      </h2>

      {open && (
        <div id={`${t.id}-panel`} className="grid gap-6 pb-8 md:grid-cols-[40px_1fr_1fr]">
          <span className="hidden md:block" />
          <div>
            <p style={{ fontFamily: BODY, fontSize: 16, lineHeight: 1.6, color: "var(--ys-text)", margin: 0 }}>{t.brief}</p>
            <h3 style={{ ...label, marginTop: 20 }}>Delivers</h3>
            <p style={{ fontFamily: BODY, fontSize: 16, lineHeight: 1.5, color: "var(--ys-text-soft)", margin: 0 }}>{t.deliverables.join("; ")}</p>
            <h3 style={{ ...label, marginTop: 16 }}>How it is graded</h3>
            <p style={{ fontFamily: BODY, fontSize: 16, lineHeight: 1.5, color: "var(--ys-text-soft)", margin: 0 }}>{t.grading}</p>
          </div>
          <div>
            <h3 style={label}>Why it is hard</h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
              {t.whyHard.map((w) => (
                <li key={w} className="flex gap-2.5" style={{ fontFamily: BODY, fontSize: 16, lineHeight: 1.5, color: "var(--ys-text)" }}>
                  <span aria-hidden className="mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--ys-accent-strong)" }} />
                  {w}
                </li>
              ))}
            </ul>
            <p className="mt-4" style={{ fontFamily: BODY, fontSize: 13, color: "var(--ys-text-soft)" }}>
              Model scores: {t.modelScores.map((s) => s.toFixed(2)).join(", ")} (best {bestScore(t).toFixed(2)})
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

const label = {
  fontFamily: BODY,
  fontSize: 13,
  color: "var(--ys-text-soft)",
  margin: "0 0 8px",
};

export default function TaskShowcase() {
  return (
    <div style={{ borderBottom: "1px solid var(--ys-border)" }}>
      <p className="legend">
        <span>One bar per run. The height is the run score. The count is full passes out of 4 runs.</span>
        <span className="mono">pass = 1.0 exactly</span>
      </p>
      {SHOWCASE_TASKS.map((t, i) => (
        <TaskRow key={t.id} t={t} n={i + 1} />
      ))}
    </div>
  );
}
