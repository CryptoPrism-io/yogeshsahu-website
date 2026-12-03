# yogeshsahu.xyz: design (redesign/grader, 2 Dec 2026)

## Brief

- Subject: Yogesh Sahu, Forward Deployed Engineer and LLM Training & Evaluation Lead. Led delivery of 10,000+ LLM-training tasks for frontier AI labs at Turing; built the evaluation and QA tooling behind them. Founder (CryptoPrism, Trinetry), ex Times of India, Barclays. ADHD used on purpose.
- Audience: hiring managers and founders at AI labs and AI-first companies; contract clients.
- Job: get hired (part-time remote contracts), in one visit. Resume, email, LinkedIn within one click on every page.
- Source of truth for facts: `src/data/profile.ts`, `src/data/experience.ts`, `src/data/task-showcase.ts`, case studies, resume. No new numbers.
- Hard rules (owner): no Turing client or internal names (run `sh scripts/grep-guard.sh`); rounded numbers only, only the existing ones; no invented metrics, logos or testimonials; plain language, short sentences; no em or en dashes in visible copy; /investors, /resources, /founders keep working.

## Concepts

| | Idea | Anchor | Signature | O / F / Fe / P |
|---|---|---|---|---|
| **A. The grader (material)** | The site is graded as you read it. Every section is a check with a plain claim and its evidence; a rubric rail ticks each check as you finish it. | He writes the graders that decide whether a model solved a task (50,000+ criteria audited; 1 of 40 frontier runs passed). | Scroll-driven rubric rail: checks stamp to "pass" as each section is read. The 40-run strip on the tasks section. | 4 / 5 / 4 / 2 |
| B. Hyperfocus (process) | Only the band you are reading is sharp; the rest of the page sits out of focus, and sections switch like contexts. | ADHD-as-strength opener. | A focus band that follows scroll. | 4 / 4 / 3 / 3 |
| C. Workspaces (formal) | Keep the desktop OS; each context is a separate workspace you swipe between. | The current site. | Workspace swipe. | 2 / 3 / 4 / 4 |

Pick **A**. It is the only one nobody else could use, it produces layout, motion, type and copy rules, and it carries to the 404 ("Task not found. 0 of 1 checks passed."). Steal from C: inner pages keep a window-like title bar (task id + close), so the original desktop idea survives as chrome. Steal from B for idle state only: the active rail check breathes.

## Concept card

```
Idea:        You are reading a graded run: each section makes one claim and shows its evidence.
Metaphor:    an evaluation run: tasks, checks, pass/fail, a rubric.
Signature:   the rubric rail (desktop: fixed left column; phone: thin bottom bar). One scroll-progress
             driver maps to every check: pending → running → pass. Recipe: patterns.md driver module
             + motion.md stamp. Second beat: 40-cell run strip, 1 cell passes (tasks section).
Emotion:     first 3 seconds feel exact and confident, a little dry-witted.
Motion verb: "stamp": things arrive with a short, firm settle (quick in, tiny overshoot-free stop),
             like a check mark being written. Nothing floats or drifts.
Screenshot:  the hero on the terracotta field: huge name, three facts stamped PASS beside the rail.
```

## Palette (field colour kept; grotesk, not serif, so it avoids the cream+terracotta editorial tell)

| Role | Hex | Use |
|---|---|---|
| field | `#c75f3a` | hero and chapter bands (terracotta, the owner's colour) |
| ink | `#170e09` | all text on field and paper; the rail; buttons |
| paper | `#f1ebe2` | reading sections |
| muted | `#5f4d40` | secondary text (AA on paper; on field use ink at full) |
| line | `rgba(23,14,9,.14)` | hairlines, rail track |
| pass | `#1c6b4f` | ONLY for passed checks and the availability dot |
| curtain | `#170e09` | page transition, focus ring on field is paper |

## Type

- **Switzer** (Fontshare, variable 300–800) for everything. Display 600, tracking -0.04em at ≥96px, -0.02em at 40–64px, leading 0.92–1.0. Body 17px / 1.55. UI 14px 500.
- **JetBrains Mono** 400/500 only for check output: status words (pass, pending), run counts, dates. Never for labels or eyebrows.
- Scale (fluid): display clamp(64px, 13vw, 208px); h2 clamp(36px, 5vw, 72px); h3 24px; body 17px; ui 14px; check 13px mono.
- No tracked capitals anywhere. Sentence case.

## Grid, shape, motion

- Desktop: 12 columns, 24px gutter, 64px margins; the rail takes columns 1–2 on reading sections. Phone: 4 columns, 16px margins.
- Section rhythm varies: field hero (100svh) → paper index → field strip → paper timeline → paper grid → ink footer.
- Radius: 0 everywhere except buttons and the photo (999px pill buttons, 4px photo).
- Ease: one family, `cubic-bezier(.2,.7,.1,1)`; small 220ms, medium 420ms, large 700ms; stagger 40ms.
- Motion: transform/opacity/clip-path only. One clock (GSAP ticker). Reduced motion: no scrub, everything visible, checks shown in final state.
- Native scroll (no Lenis): recruiters skim; scroll must feel like the OS.

## Sections (home)

```
1 HERO (field, 100svh)
 YS.                                Work  Tasks  Log  Resume   [Hire me]
 Forward Deployed Engineer, LLM Training & Evaluation Lead
 YOGESH                                                       [photo]
 SAHU
 ADHD brain, used on purpose: ... (opener, 2 lines)
 ✓ 10,000+ LLM-training tasks delivered            pass
 ✓ $30M+ in client engagements                     pass
 ✓ 50,000+ grading criteria audited                pass
 ● Open to part-time remote contracts, Dec 2026

2 SELECTED WORK (paper)  rail | index list: name, one-line outcome, stat; hover = preview card slides in
3 THE 40 RUNS (field band) "Ten tasks built to be hard. A frontier model fully passed 1 of 40 runs."
  [40 cells, one passes]   → See ten delivered tasks
4 EXPERIENCE (paper)  rail | log-style rows: dates (mono) · role at org · one line
5 PROJECTS (paper)    rail | grid by cluster, image when real, otherwise typographic cover
6 HIRE (ink)  "Work with me" huge; what I do / how I work / open to; email big; resume, LinkedIn, GitHub
```

Inner pages (work, projects/[slug], work/tasks, log, resources): paper ground, a title bar strip (task id + "Close" back to home) as the surviving window chrome, same rail on long pages. 404: "Task not found. 0 of 1 checks passed." with links home, work, log.

## Interaction (one treatment per role)

- Primary buttons (Hire me, CTAs): ink pill; hover floods paper from left (clip-path) with ink text; arrow travels.
- Text links / nav: underline draws left to right (scaleX).
- Index rows: row rule thickens, title slides 8px, preview card stamps in.
- Rail checks: pending (hollow) → running (half, breathing at idle) → pass (filled, "pass" types in).

## Genericness test

A generic model given "AI evaluation engineer portfolio" lands on dark terminal + green checks. Changed: terracotta field and paper instead of black, ink stamps instead of green glow (green only for pass words), grotesk display instead of mono everywhere, and the windows survive as inner-page chrome.

## Decisions

- Desktop-OS home (dock, draggable windows) retires from the home page; the window title bar survives on inner pages. Old components stay in `src/components/{desktop,windows}` unused until the owner approves deletion.
- Idle motion: only the running rail check breathes. Everything else is still by choice.

## Build notes (2 Dec 2026)

- The rail is a paper column on every home section, field bands included. The pass green fails contrast on terracotta, so the rail never sits on the field. On the field itself (hero facts, the runs band) a passed check is ink, not green.
- One driver, `src/motion/rubric.ts`: `reach` is the furthest point the reader has scrolled to. It grades the rail, the claim line at the top of each section, the count and the footer verdict. A check never un-passes on scroll up.
- The server renders every check as passed. That is the reduced-motion and no-JS state. With motion on, the driver resets them at boot and replays.
- On desktop the rail stays beside the hire footer, so the page ends on the rail showing 5 of 5 passed. The footer also carries the verdict line, which is what phones see above the bottom bar.
- The nav is fixed. It steps aside while reading down and returns on scroll up or keyboard focus.
- Name is set in sentence case at line-height 1.0, because the "g" of Yogesh sits over the "h" of Sahu.
- Selected work shows six projects; the Projects grid shows the rest, so no project is listed twice.
- Inner pages are restyled by remapping the old `--ys-*` and `--color-*` token names in `globals.css`. Their components still carry inline styles.
- Idle motion is the running check only. `shoot.mjs` reports `idleMotion: false` because the box is under its pixel threshold; that is the decision above, not a miss.
- `src/data/investors.json` keeps its dashes: it is third-party directory data and the grep-guard baseline pins its lines.

## Build notes, pass 2 (2 Dec 2026)

- The title strip on inner pages is a check. Its id is `main-content`, so the same driver grades it against `<main>`: running on load, pass when the reader reaches the end. It is sticky under the nav so the tick is seen. The 404 strip is pinned to fail.
- The driver takes its checks from every `[data-check]` on the page, not from the rail. `/work` has one claim line per cluster. A check holds "running" for 700 ms before it may pass, and never un-passes.
- Projects with no screenshot get a drawn cover (`components/work/Cover.tsx`): the stat when it is a number, one box per unit when the count is 40 or less, the title alone when the stat is a word. No word is shown as a figure.
- `/resources` is rule-separated rows and pill buttons. The hub reads its counts on the server, and the investor directory loads through `InvestorsLazy`, so the 8,600-row JSON is off every initial route. framer-motion is gone from `/resources`.
- After a navigation, nav links ignore hover until the pointer moves (`html.hover-hold`).

## Build notes, pass 3 (3 Dec 2026)

- The title strip reads its path from the URL, so the two cannot disagree. Its link names where it goes: "Back to work" on a case page, "Back to home" on a section page. The page check also draws a run bar along the strip's bottom edge. The bar is motion only: it is hidden without JS and under reduced motion.
- A backend project with no screenshot and a word for a stat lists its `stages` in `src/lib/projects.ts`, in words from its own description. The cover draws them as passed checks joined by a line. `cadence` adds a tick row: seven squares for daily, a ruler for scheduled. No numbers are added.
- Case pages open with a run card on the right (`components/work/RunCard.tsx`). It carries the headline stat, so a stats block further down drops that same value. The card lists the four lens claims (call, bet, trade-off, outcome) as checks. The lens items below are the same checks, and the driver ticks both views.
- The driver's count covers the checks listed in the rail that holds it (`[data-rail]`): the home rail, or a case page's run card. The page check on the strip is not counted there.
- A weekly review with nothing but automated or keep-alive commits carries `maintenanceOnly: true`. Its page still builds, with noindex. `/log`, both feeds and the sitemap read `listedPosts` and leave it out. The weekly bot now sets the flag itself.
- Log posts render through `src/lib/post-body.ts`: "Shipped" and "In progress" are h2 headings and what sits under them is a list.
- Small secondary text in dense lists (`.dense`: /work tiles, /work/tasks) uses `#46372d`, a step darker than muted.

## Build notes, pass 4 (3 Dec 2026)

- A tile cover is one readable detail of a screenshot, not the whole screen. `scripts/make-thumbs.mjs` holds the crop table and writes `public/images/thumbs/<id>.webp` (960x640). A project sets `thumb` to use one. With no `thumb` it gets the drawn cover, even if it has an `image` for its case page.
- Counts in claim lines and intros are computed from `src/lib/projects.ts`. A /work claim names its group, then its count.
- A case study with no screenshot carries an `exhibit` in its data: stages, an optional rubric and a caption. `components/work/Exhibit.tsx` draws it. It may only use words and numbers already in that study.
- List rows share one hover: the paper flood from the left (`.task-row`, `.flood`, `.row`) and a row check that half fills while the row is hovered or focused (`.rowcheck`). The row check is not graded by the driver.
- Filters are `.filter` pills with `aria-pressed`. Hover floods ink from the left.
- The curtain names the destination path and runs a check on it: pending while it closes, running once it has. The path is set by `playLeave(path)`.
- Body copy on inner pages is 16 px or more. Labels, meta lines and tables may stay at 13 to 14 px.
- Code on phones wraps (`.page pre`, below 720 px).
