# Portfolio changes, 28 Nov to 2 Dec 2026

Every change made to yogeshsahu.xyz in this period, grouped by phase. Each change says **what** changed, **why**, and **how** (files and commits).

- Repo: `CryptoPrism-io/yogeshsahu-website`, branch `master`. A push to `master` deploys to GitHub Pages.
- Stack: Next.js 16 static export (`out/`), React 19, Tailwind 4, GSAP for motion.
- Live state at the time of writing: `master` = `9cc482e`.
- Rules that held for every change:
  - No client or internal project names. `scripts/grep-guard.sh` must be clean before every commit.
  - Only rounded, real numbers. No invented metrics, logos or testimonials.
  - Plain language, short sentences, no em or en dashes in visible copy.
  - `/investors`, `/resources` and `/founders` keep working.
  - The contact email stays yogesh.sahu@cryptoprism.io.

## Summary of results

| Measure | Before (live, 2 Dec morning) | After round 1 (`3c21cfb`) | After round 2 (`9cc482e`, live) |
|---|---|---|---|
| Phone load time of the main content, home (LCP, throttled phone) | 6.9 s | 1.95 s | 2.04 s |
| Phone LCP, other pages | not measured per page | 1.3 to 1.9 s | 1.3 to 1.9 s |
| Home JavaScript, gzipped | 789 KB | 240 KB | 239 KB |
| `/resources` JavaScript, gzipped | 774 KB | 755 KB | 234 KB |
| Audit failures / warnings (40 pages) | 4 / 114 | 0 / 30 | 0 / 24 |
| Console errors | present (refused connection) | 0 | 0 |
| Serious or critical accessibility (axe) violations | present | 0 | 0 |
| Pointer targets with no hover change | 1 to 4 per page | 0 | 0 |
| Blind reviewer score (critic) | 5.8 | 7.0 | 7.3 |
| Jury estimate (critic + 1.1) | about 6.9 | about 8.1 | about 8.4 |

The score is an estimate using the public Awwwards criteria. It is not affiliated with Awwwards. Each score came from a new reviewer that saw only screenshots and measurements, never the code or the plan.

---

## Phase 1. Repositioning as a Forward Deployed Engineer (28 Nov)

Spec: `docs/superpowers/specs/2026-11-28-fde-repositioning-design.md` (commit `9ed1d1a`).

### 1.1 One profile source
- **What.** A single profile file now feeds the name, role, opener, headline numbers, availability and metadata. Added a new resume and an `llms.txt`.
- **Why.** The desktop, the phone layout and the metadata each had their own copy of the bio, and they had drifted apart. The new target role is Forward Deployed Engineer, LLM Training and Evaluation Lead.
- **How.** `src/data/profile.ts`, page metadata, `public/llms.txt`, and the resume file. Commit `0fbdfc8` (9 files).

### 1.2 Landing rebuilt around hiring
- **What.**
  - A centred identity panel with a Hire me button.
  - A labelled dock.
  - A new "Work with me" window.
  - Experience became its own window.
- **Why.** A hiring manager has to see who this is, what the role is and how to hire, in the first screen. The old landing hid this behind hover-only controls.
- **How.** Commit `8281568` (11 files, 1,664 lines removed). It removed:
  - GlyphPanel
  - the hover-only top pill
  - a flip card that had a placeholder email
  - the orphaned MenuBar and ProjectsWindow

### 1.3 About and Experience lead with LLM training work
- **What.**
  - About and Experience now start with the LLM training and evaluation work.
  - A new capability, "LLM Training & Evaluation".
  - The LinkedIn link is fixed.
- **Why.** That work is the new positioning. The LinkedIn link was missing a trailing hyphen, so it pointed to someone else's profile.
- **How.** Commit `8806dd1`. `src/data/capabilities.ts`.

### 1.4 Terminal text matches the new profile
- **What.** The `whoami` and `about` commands use the new profile, a `hire` command was added, and the timeline matches the resume.
- **Why.** The terminal still described the old role.
- **How.** Commit `414628b`.

### 1.5 AI training and evaluation case studies on /work
- **What.**
  - A new cluster with 3 anonymised case studies.
  - Typographic card covers instead of empty image boxes.
  - Hire me on /work and on case pages.
  - The investor link moved to the /work footer, and cluster codes are hidden.
- **Why.** The positioning needed proof on the work page. Empty image boxes looked broken.
- **How.** Commit `4b28905` (12 files).

### 1.6 Phone home rebuilt
- **What.** The phone home now has:
  - the role-led hero, one opener and 3 proofs
  - Hire me plus a sticky bar
  - a `#hire` section

  The rotating pitch, the typewriter button and the 5-column nav strip are gone.
- **Why.** Phones showed a different, older story than the desktop, and moving text is hard to read.
- **How.** Commit `39facfe`. Phone and desktop read the same profile source. Screenshot scripts were added. A spacing fix followed in `15e6da8`.

### 1.7 /work/tasks: 10 delivered LLM-training tasks
- **What.** A new page with 10 anonymised tasks. Each one has:
  - the brief
  - why it is hard
  - the deliverables
  - the grading approach
  - a frontier model's scores over 4 attempts
- **Why.** These tasks are the strongest real proof of the work. Without examples, "1 of 40 runs passed" is just a number.
- **How.** Commit `c5e4dca`. Solutions, reference answers and hidden checks are withheld. Client, company, repo and protocol names are removed. The page is linked from /work, the landing panel, the phone home and the sitemap.

### 1.8 Terminal archived, Capabilities rebuilt
- **What.**
  - The terminal window moved to `src/archive/terminal`.
  - Capabilities became one scrolling page: four domains with numbered proof links, and no auto-rotating tabs.
  - A Projects window lists every project.
  - Work history moved to `src/data/experience.ts`.
- **Why.** The terminal was a novelty that hid content. Auto-rotating tabs moved the content away from readers before they had read it.
- **How.** Commit `ad96e18` (13 files).

### 1.9 Clean-up from five design audits
- **What.**
  - **Contrast:** the main button colour moved to a darker terracotta (6.0:1), and small accent text moved to a darker accent.
  - **Focus and access:** a visible focus ring everywhere, windows are labelled dialogs, plus a skip link, landmarks and 44 px tap targets.
  - **Motion:** content is visible without animation, and reduced-motion settings are honoured.
  - **Type:** Newsreader removed, a 12 px minimum size, and no tracked capitals.
  - **Removed decoration:** the clock, pulsing dot, count-ups, dot grid and colour washes.
  - **Metadata:** per-page canonicals, a title template, an `og.png` share card and a theme colour.
- **Why.** Five audits (Hallmark, Impeccable, UI UX Pro Max, Vercel, ui-skills) flagged the site as template-like and found accessibility gaps.
- **How.** Commits `8fc9c58` (98 files) and `4f65a9f`, which replaced the last colour literals with design tokens and added a reduced-motion fallback. The fixes were ranked in `docs/superpowers/specs/2026-11-28-design-audit-kano.md`.

### 1.10 Paid diagnostic removed from the hire flow (1 Dec)
- **What.** The paid "diagnostic" offer is gone from the hire window, the phone layout and `llms.txt`.
- **Why.** It worked against the positioning for contract work. Its price was already archived.
- **How.** Commit `3ed4899`.

---

## Phase 2. Blind review of the live site (2 Dec)

- **What.** The live site was scored the way an Awwwards jury would:
  - screenshots of every page type on desktop, a throttled phone and with reduced motion
  - speed and accessibility checks
  - keyboard and hover checks
  - an SEO and metadata audit of 40 pages
  - a reviewer that never saw the code
- **Why.** To find the problems with evidence, not opinion, before deciding between small fixes and a redesign.
- **How.** The `jury` skill. Evidence and the score card are in `~/job-push/website/.jury/yogeshsahu.xyz/`, outside the repo. Main findings:
  - Phone LCP was 6.9 s, and the home page shipped 789 KB of JavaScript.
  - The page scrolled inside a card, so the home page never scrolled.
  - There were 2 h1s on home, 0 h1s on `/resources/analytics`, and 2 old project pages had no meta description.
  - The "YS." link's accessible name didn't match its visible text on 7 of 9 pages.
  - Some links had no hover change, and the 404 was a plain white default page.
  - Score: critic 5.8, jury estimate about 6.9.

Five award-winning portfolios were also pulled as references (`~/job-push/website/inspiration/`, outside the repo).

---

## Phase 3. The "grader" redesign, round 1 (2 Dec)

Spec: `docs/superpowers/specs/2026-12-02-grader-redesign-design.md` (commit `6c9839d`, with build notes added later).

### 3.1 The concept
- **What.** The site is graded as you read it. Each home section makes one claim and shows its evidence. A rubric of 5 checks (Role, Work, Hard tasks, Experience, Projects) moves from pending to running to pass as you scroll, and ends on "5 of 5 passed" beside the hire footer.
- **Why.** The owner's work is grading LLM output. A page that grades its own claims is specific to him and can't be moved to anyone else's portfolio. The old desktop-OS idea was generic and blocked scrolling.
- **How.** One scroll-progress driver, `src/motion/rubric.ts`, runs on the GSAP ticker. Every check reads the same value, so the rail, the claim lines and the footer always agree.
  - A check never un-passes on scroll up.
  - Only the running check moves at rest (a slow breathe), and it stops under reduced motion.

### 3.2 Design system
- **What.**
  - **Palette:**
    - field `#c75f3a`
    - ink `#170e09`
    - paper `#f1ebe2`
    - muted `#5f4d40`
    - pass green `#1c6b4f`, only for passed checks and the availability dot
  - **Fonts:** Switzer for everything. JetBrains Mono only for check output and dates.
  - **Layout:** a 12-column grid. Square corners except pill buttons and the photo.
  - **Motion:** one easing curve, and native scrolling.
- **Why.** The old setup used four font families: Newsreader, Sora, Work Sans and Mono. One sans plus mono for machine output reads like the eval tooling the site is about. The terracotta was kept on purpose.
- **How.**
  - Tokens and all new CSS are in `src/app/globals.css`.
  - Fonts are loaded with `next/font/local` from `src/fonts/switzer-*.woff2` (in `src/app/fonts.ts`).
  - The old `design.md` was left untouched.

### 3.3 Home page rebuilt (commit `aadbd59`, 29 files)
- **What.** Home is one server-rendered page with these sections, in order:
  1. the hero on the field colour, with the name, role, 3 checked facts and Hire me
  2. the selected-work index
  3. the 40-runs band: one box per run, with the fill showing the score and 1 full pass, computed from the task data
  4. experience
  5. projects
  6. the ink hire footer
- **Why.** The old home was a desktop of draggable windows. It could not scroll, it shipped the window manager and framer-motion, and phone LCP was 6.9 s.
- **How.**
  - `src/app/page.tsx` is the home page.
  - `src/components/grader/Rail.tsx` and `Check.tsx` draw the rail.
  - `src/data/rubric.ts` holds the 5 checks.
  - A small engine in `src/engine/` handles scroll, reveal, the page transition and the Next.js router hook.
  - `src/app/template.tsx` was deleted, because it wrapped every page in framer-motion.
  - The old desktop components stay in the repo, unused.

### 3.4 Designed 404
- **What.** "Task not found. 0 of 1 checks passed.", with the check marked fail.
- **Why.** The old 404 was the default white page.
- **How.** `src/app/not-found.tsx`.

### 3.5 Shared chrome on inner pages (commit `071923a`, 30+ files)
- **What.**
  - /work, /work/tasks, /projects/[slug], /log, log posts and /resources use one shell: the nav, a title strip with the page id, and a short ink footer.
  - /log has a server page with its own title.
  - /log, /resources and log posts got canonicals and `og:image`.
  - `/resources/analytics` now has exactly one h1, and heading levels no longer skip.
  - Scrollable code blocks can take keyboard focus.
  - The two old static project pages got a meta description, canonical, OG tags and favicon.
- **Why.** Each inner page had its own floating nav and inner scroll box. That caused the audit failures and broke native scrolling.
- **How.**
  - The shell is `src/components/site/PageShell.tsx`, `SiteNav.tsx`, `TitleStrip.tsx` and `SiteFooter.tsx`.
  - The log list is `src/components/log/LogList.tsx`.
  - `/log` and `/resources` still use framer-motion through a small `LegacyMotion` wrapper.

### 3.6 No long dashes in visible copy (commit `4f03596`, 17 files, about 450 lines)
- **What.** Em and en dashes in case studies, posts, playbooks, toolkit and weekly reviews became:
  - commas, in most places
  - colons, in headings
  - hyphens or "to", in number ranges
  - "n/a", in empty table cells
- **Why.** Long dashes are a common sign of generated text, and the copy rules ban them.
- **How.** A scripted pass over `src/data/`. `src/data/investors.json` is third-party directory data. It was left as is, and the grep guard pins its lines.

### 3.7 Hovers, tap targets, contrast and titles (commit `36709a9`, 17 files)
- **What.**
  - Section claim lines ("Check 2 of 5: shows the work") follow the same driver as the rail.
  - Log entries, task rows and breadcrumbs get the shared slide and underline hover.
  - Chips moved to ink for AA contrast.
  - The investor range input got a label.
  - Project links became pills.
  - `/resources` child pages got their title template back.
  - Two existing bugs were fixed. The /log Review filter showed the Journal count, and review posts were badged "Thinking".
- **Why.** The review found links with no hover feedback, low-contrast chips and wrong page titles.
- **How.** `src/app/globals.css`, `src/motion/rubric.ts`, `LogList.tsx`, `TaskShowcase.tsx` and the resources components.

### 3.8 The rail reaches the footer, plus a tablet hero (commit `3c21cfb`)
- **What.**
  - The home footer moved into the graded column, so the desktop rail ends on "5 of 5 passed".
  - The footer title sizes to its container.
  - Tablets get a larger name, opener and portrait.
  - Log posts label review entries "Review".
- **Why.** Before this, the rail stopped before the end of the page, so the closing frame didn't show the payoff.
- **How.** `src/app/page.tsx`, `globals.css` and `src/app/log/[slug]/page.tsx`.

### 3.9 Other changes made in round 1
- The "Start a diagnostic" block was removed from /log.
- A Resources link was added to the footer, because the new nav has none.
- The name is set in sentence case, not capitals.
- Selected work shows 6 projects and the Projects grid shows the rest, so nothing is listed twice.

**Round 1 result.** Critic 7.0 (Design 7, Usability 7, Creativity 7, Content 7), jury estimate about 8.1. Deployed on 2 Dec as `3c21cfb`.

---

## Phase 4. Round 2 fixes (2 Dec)

The round 1 reviewer's top fixes were:
1. Inner pages lost the rubric.
2. Project tiles showed words where numbers should be.
3. Some hovers were weak.
4. Resources still used the old cards and shipped 755 KB of JavaScript.

### 4.1 The rubric on inner pages (commit `9cc482e`)
- **What.**
  - The title strip on each inner page is now a check: running on load, pass at the end of the page.
  - It is sticky under the nav (44 px), so the tick is visible.
  - /work has a claim line per cluster, for example "Check 2 of 5: 5 case studies".
  - The 404 strip is pinned to fail.
- **Why.** The reviewer said the concept stopped at the home page.
- **How.** The driver now reads checks from `[data-check]` attributes instead of from the rail. `src/components/site/TitleStrip.tsx` and `src/components/grader/Claim.tsx`.

### 4.2 Drawn covers instead of placeholder tiles
- **What.** Projects with no screenshot get a drawn cover on paper with an ink border:
  - the stat, when it is a number
  - one box per unit, when the count is 40 or less (28 FX pairs, 10 workflows, 3 partners)
  - the title alone, when the stat is a word

  On /work cards, the bold stat line is hidden when the stat is a word.
- **Why.** Black squares labelled "Signal", "Daily" or "Scheduled" looked like placeholders.
- **How.** `src/components/work/Cover.tsx`. No numbers were invented. Unlinked images in `public/images/projects` were not reused, because they could not be tied to a project.

### 4.3 Stronger hovers
- **What.**
  - Task rows fill with colour, the title slides and the score bars grow.
  - Buttons on resource pages use the home pill, which inverts on hover.
  - Rows on the resources hub move only the title and the rule.
  - Nav links ignore hover after a page change until the pointer moves, so "Work" no longer stays underlined after Back.
- **Why.** The reviewer marked these as text-only or underline-only changes on primary targets.
- **How.** `src/app/globals.css` and the resources components.

### 4.4 Resources in the new system, and 70% less JavaScript
- **What.**
  - The hub is six rule-separated rows.
  - Analytics, playbooks, toolkit, community, decks and both redirect pages use rows and pill buttons.
  - `/resources` JavaScript dropped from 755 KB to 234 KB gzipped, and framer-motion is off `/resources`.
  - The investor directory (8,628 entries) loads after the page opens.
- **Why.** These pages still used the old boxed cards and square buttons. On a phone, `/resources` took 21 s to load.
- **How.**
  - `src/components/resources/ResourcesHub.tsx` now reads counts on the server.
  - `src/components/resources/InvestorsLazy.tsx` loads the directory with a "loading the directory" check while it waits.
  - `ResourcesHubCards.tsx`, `PlaybookCard.tsx`, `CommunityList.tsx` and `AnalyticsOffer.tsx` were simplified, with about 900 lines removed.
  - Trade-off: the directory is no longer in the static HTML.
  - The inside of the investor directory (`InvestorPool.tsx`, `InvestorDashboard.tsx`) is still boxed. Only its List and Dashboard toggle became pills.

### 4.5 Smaller fixes
- The task bars got a legend ("pass = 1.0 exactly"), and passing bars are green.
- Case-study body text is 18 px on one left edge, and "Leadership lens" is no longer boxed.
- The phone footer no longer leaves "Resources" alone on a line.
- The gap at the top of /work on phones is closed.
- The selected-work stat column is fixed, so outcomes line up.

### 4.6 Copy changes (commit `3f5e255` and `9cc482e`)
- Three cliches were removed: "pixel-perfect" on two ERP and CRM case studies, and "not just responding to queries, but" on one ERP case study.
- The meta descriptions on `/` and `/resources/analytics` were cut to 160 characters or fewer. The home description no longer names Turing.
- The decks page said "Being prepared for Q3 2026". It now says "In preparation".
- The "Total Resources" sum card and the banner boxes on playbooks, toolkit and community were removed.
- Code snippets on `/resources/analytics` use JetBrains Mono.

**Round 2 result.** Critic 7.3 (Design 7, Usability 8, Creativity 7, Content 7). All six developer areas scored 8. Jury estimate about 8.4. Deployed on 2 Dec as `9cc482e`, which is live.

---

## Phase 5. Round 3 fixes (3 Dec)

Round 2's reviewer named four gaps: empty backend tiles, thin case-study pages, a log full of bot-written weeks, and an unclear status strip. Commit `51bbed2`.

### 5.1 Backend tiles draw their pipeline
- **What.** The four tiles with no screenshot draw their pipeline stages as ticked checks joined by a line:
  - CryptoPrism DB-H also shows seven squares labelled "Daily".
  - The ForexFactory scraper also shows a tick ruler labelled "Scheduled".

  The cover no longer repeats the title, and names set large use a non-breaking hyphen, so "DB-H" stays on one line.
- **Why.** The covers were beige boxes that only repeated the title.
- **How.** `src/components/work/Cover.tsx`. The stage labels come from each project's own description:
  - DB-H: Migration tooling, QA telemetry, Monitored pipeline.
  - Screener: DB indicators, Screening rules, Token signals.
  - Backtest: Sentiment signals, Historical prices, Scored before any trade.
  - ForexFactory: Red-folder events, Impact ratings, Forecast vs actual.

### 5.2 Case-study run card
- **What.**
  - The empty right half of the case-study hero is now a run card. It holds the headline number and a "Rubric, n of 4 passed" list of the Leadership lens points (call, bet, trade-off, outcome).
  - The lens points below are the same checks, and they flip to pass as you read.
  - A later stats block no longer repeats the number the hero shows.
- **Why.** The right half of the hero was empty, and "10,000+" appeared three times on one page.
- **How.**
  - The checks run on the shared driver, `src/motion/rubric.ts`, through `[data-check]`.
  - Two outcome lines were rewritten from each study's own Result paragraph. They now read "The standards and QA gates were adopted across teams." and "Weak and leaky graders were found and sent back for fixing before they reached clients."
  - The number still appears once inside Result prose. Older long case studies were not hand-edited.

### 5.3 Quieter log
- **What.**
  - Five weeks with no merged work are flagged `maintenanceOnly`: 35, 37, 38, 39 and 43. They are off `/log`, both RSS feeds and the sitemap. Their URLs still work and carry `noindex, follow`.
  - Weeks 34, 36 and 46 stay, because each has one real merged change. Week 01, the intro post, also stays.
  - The list is now 26 posts, 11 of them reviews.
  - In each post, "Shipped" and "In progress" are h2 headings with lists.
  - `week-32-review` was written twice by the bot. Only the first, fuller entry is kept.
  - The log list no longer animates when the filter changes.
- **Why.** About half the log was bot-written maintenance summaries. Removing framer-motion from the log list kept `/log` under the 300 KB budget: it came out at 301 KB, and is now 254 KB.
- **How.**
  - The flags and headings are in `src/data/weekly-reviews.ts` and `src/components/log/LogList.tsx`.
  - The weekly bot script now sets the flag itself.
  - Week 39's title is now "Week 39: Automation keeps the pipeline running".

### 5.4 Labelled status strip with a run bar
- **What.**
  - The path comes from the URL, for example `projects/llm-delivery-engine`.
  - "Close" became "Back to work", "Back to log", "Back to resources" or "Back to home".
  - A 3 px run bar fills along the bottom edge as you read. It is hidden under reduced motion and without JavaScript.
- **Why.** "Close" didn't say what it closed. The path didn't match the URL, and "running" never visibly ran.
- **How.** `src/components/site/TitleStrip.tsx`. `PageShell` no longer takes an `id` prop. `StaggeredBody.tsx`, `ReadingProgress.tsx` and `LegacyMotion.tsx` had no users left and were deleted.

### 5.5 Smaller fixes
- Empty run bars have a 1 px ink outline.
- Small secondary text on `/work` and `/work/tasks` is darker: `#46372d`.
- The CryptoPrism Socials description is 148 characters.

**Round 3 result.** Audit: 0 FAIL, 22 WARN. Console errors and serious axe violations: 0. Phone LCP: 1.4 to 2.0 s. Largest page JavaScript: 281 KB gzipped.

A new reviewer scored it 7.0: Design 7, Usability 7, Creativity 7, Content 7. Developer areas: Semantics 8, Animations 7, Accessibility 8, Speed 7, Responsive 7, Markup 8. Jury estimate about 8.1.

That is down from round 2's 7.3. Each round uses a different reviewer, and their scores vary by about 0.3. The owner chose to deploy, because the fixes are real.

The round 3 reviewer flagged these for later:
- the /work label "Check 1 of 5: 3 case studies" sits above sections with 5 and 7 case studies
- project thumbnails are unreadable left-cropped screenshots
- case studies have no artefact images
- code is cut off on phones on one Resources page
- the "72 PB" figure in one log post was questioned; the owner confirmed it is correct

## Phase 6. Round 4 fixes (3 Dec)

Branch `redesign/grader-pass4`, commits `6327be4` and `64cb1e4`. The follow-up reworded the grading-at-scale exhibit rubric as findings and gave each task count a screen-reader label naming its task.

### 6.1 /work claim lines say what they count
- **What.**
  - Each claim line now names its group: "Check 2 of 5: Fintech Engineering, 5 case studies". It used to read "Check 2 of 5: 5 case studies".
  - The page intro starts with the total: "23 case studies in 5 groups, from LLM training delivery, applied AI products and fintech data."
- **Why.** The reviewer read "Check 1 of 5: 3 case studies" as a count for the whole page, then saw sections with 5 and 7. The counts were right. The wording was not clear.
- **How.**
  - `src/components/work/ClusterSection.tsx` and `WorkPageHeader.tsx`.
  - `src/lib/projects.ts` gains `plural()` and `clusteredProjects`. Every number comes from the project list. Group counts are 3, 5, 5, 3 and 7, which add up to 23.

### 6.2 Readable project covers
- **What.**
  - Eleven tiles show one readable detail of the product instead of a whole site screenshot. Examples: the Exchange Inflow chart, the High Momentum table, the per-coin bar chart, the invoice table.
  - CryptoPrism News Fetcher has no usable screen, so it draws its stages: News sentiment, Spot trading decisions, Binance API.
  - The empty band under covers on phones is gone.
- **Why.** Covers were 1600 px screenshots cropped at the sides, so text read "native Crypto alytics". On a slow phone the large files were still loading when the page was seen, which left a blank band.
- **How.**
  - `scripts/make-thumbs.mjs` cuts one 3:2 region from each screenshot and writes `public/images/thumbs/<id>.webp` at 960x640, quality 80. Files are 11 to 32 KB. The crop table is in the script.
  - `Project` gains `thumb`. `Cover.tsx` and the home preview card read `thumb`, not `image`. The cover box keeps `aspect-ratio: 3 / 2` and `object-fit: cover`.
  - Case pages still show the full screenshots.

### 6.3 A drawn exhibit on the three AI training case studies
- **What.** Each page has an "Exhibit" under the hero: the method as numbered stages on one line, then a rubric box where the study has one.
  - Delivery engine, "One path for every package": Proposal, Packaging standard, QA gates, Handoffs, Final deliverable.
  - Grading at scale, "Two questions for every grading criterion": Sample, Ask, Group, Sweep. Rubric "What fails a grader": "A wrong or lazy answer still passes" (weak), "The task text reveals the check" (leaky).
  - Hardening RL tasks, "Close the shortcut, keep the goal": Run, Watch, Close, Keep, Check. Rubric "Second review on hidden grading checks" with three passed lines.
- **Why.** These three pages were text only. The other twelve case studies already carry real screenshots, so they were left alone.
- **How.**
  - `Exhibit` type in `src/data/case-studies/types.ts`, data in the three study files, `src/components/work/Exhibit.tsx`, styles under `.exhibit` in `globals.css`.
  - Every word is taken from that study's own Method, Result or lens text. The only number is "10,000+ tasks delivered", which the study already states.
  - Stages run across on desktop and down on phones. A failed check draws a struck box.

### 6.4 Code wraps on phones
- **What.** Code boxes on `/resources/analytics` wrap inside the box below 720 px, at 12 px mono.
- **Why.** Long lines ran off the right edge with no sign that they scrolled.
- **How.** `.page pre` in `globals.css`: `white-space: pre-wrap; overflow-wrap: anywhere`.

### 6.5 Rows and filters answer the pointer
- **What.**
  - Home "Selected work" rows and `/log` rows flood with the paper tint, like task rows. Each has a small check box that half fills ("running") on hover or focus.
  - `/log` filters are pills. Ink floods in from the left on hover. The chosen one stays filled and shows a ring on hover.
- **Why.** The reviewer could barely see these hovers.
- **How.** `.flood`, `.rowcheck` and `.filter` in `globals.css`. `LogList.tsx` has one `Filter` button with `aria-pressed`, replacing four copies with inline styles.

### 6.6 Smaller fixes
- Body copy on inner pages is at least 16 px: /work tile text, the log intro and excerpts, /work/tasks notes and panels, case-study callouts, resource descriptions.
- `/work/tasks` rows show "0/4". The word "passes" is said once, in the legend: "The count is full passes out of 4 runs."
- The page-transition curtain shows where it is going, for example "/work", in large mono. A check under it reads "pending", then "running". `src/engine/transition.ts`, `layout.tsx`.
- The "72 PB" figure is unchanged.

**Round 4 result.** Audit: 0 FAIL, 21 WARN. Console errors and serious axe violations: 0 on all 9 page types. `noHoverChange` is empty and there is no overflow. Phone LCP: 1.34 to 2.14 s. Largest page JavaScript: 281 KB gzipped.

A new reviewer scored it 7.75: Design 7.5, Usability 8, Creativity 8, Content 7.5. Developer areas: Semantics 8, Animations 8, Accessibility 7, Speed 8, Responsive 8, Markup 8. Jury estimate about 8.85, the highest of the four rounds.

The round 4 reviewer flagged these for later:
- the case-study rubric card scrolls away; make it sticky and tick it per section
- the log column leaves the right third empty, and the tag list fills the first phone screen
- remaining bot-written weekly reviews, and mixed title casing
- stat boxes with mostly empty space
- project cards and text links have weak hovers
- one element stays hidden under reduced motion on every page (`reduced.hiddenText: 1`), and small grey text needs more contrast
- log checkboxes grade nothing
- the two legacy `.html` project pages ship 602 KB of TTF fonts
- duplicate back links on log posts and resource pages

## Phase 7. Round 5 fixes (3 Dec)

Branch `redesign/grader-pass5`, commits `2e2ae96` to `23deacc`. The round 4 reviewer's nine fixes, in their order.

### 7.1 The case-page run card stays in view and ticks per section (commit `bb1ac6e`)
- **What.**
  - On desktop the run card sits in a 340 px column beside the reading column and stays pinned under the strip.
  - Its rubric now lists the page's own sections: Exhibit, Leadership lens, then each chapter. Each one ticks once it has been read. The four lens points keep their own inline checks.
  - On phones the card stays under the hero and scrolls away. There it reads as a contents list.
- **Why.** The card scrolled away with the hero, so its checks ticked where nobody could see them.
- **How.** `RunCard.tsx` takes a list of `{ id, label }` checks built in `src/app/projects/[slug]/page.tsx`. Sections get ids (`exhibit`, `lens`, `chapter-n` from `src/lib/case-checks.ts`). The shared driver in `src/motion/rubric.ts` grades them; nothing new listens to scroll. A `.pinned` class in `globals.css` does the sticky part on desktop only.

### 7.2 /log uses the right third, and tags fold away on phones (commit `8ec298a`)
- **What.**
  - Desktop: the list keeps the left column. Type and tag filters sit in a sticky rail on the right, under a live "19 of 19 posts" count.
  - Phones: the type pills stay. Tags sit behind a "Tags" button with `aria-expanded`. When a tag is chosen the button reads "Tags: Security".
- **Why.** The column left a third of the desktop screen empty, and the tag pills filled the first phone screen.
- **How.** `src/components/log/LogList.tsx` was rewritten with `.feed` classes in `globals.css`. The old inline styles are gone.

### 7.3 Fewer, real weekly reviews (commit `03fe433`)
- **What.**
  - Seven listed weeks were deleted: 01, 32 (both entries), 33, 34, 36, 45 and 46. They were commit lists or one-fix weeks in generated prose.
  - Weeks 31, 41, 42 and 44 stay. Each was cut to the merged work it names. Automated commits, "next week" closers and lines about missing activity data are gone. No facts were added.
  - The log now lists 19 posts, 4 of them reviews. "Append vs upsert" and the two hidden weeks are in sentence case.
  - The bot prompt in `scripts/weekly-review.mjs` now asks for sentence case titles, no dashes, no automated commits and no closing line.
- **Why.** The reviewer still read the reviews as filler. Deleting was safer than rewriting.
- **How.** `src/data/weekly-reviews.ts`. The deleted URLs now 404. The five unlisted maintenance weeks are unchanged.

### 7.4 Sentence case in case studies (commit `774ea25`)
- **What.** 340 title, label and heading strings across 12 case studies, plus the "Live app", "View source" and "Deep dive" buttons, are in sentence case.
- **Why.** Section titles now show in the run card, and the Title Case stood out against the rest of the site.
- **How.** A one-off script lowercased every word after the first. It kept acronyms, CamelCase words, single letters ("Module A") and a list of product names (Cloud Run, GitHub Actions, Compute Engine, Firebase, Redis and others).

### 7.5 Number covers draw their stages (commit `52b5025`)
- **What.** Five drawn covers showed one big number on mostly empty paper. They now list the work's stages under the number:
  - Delivery engine: Proposal, Packaging standard, QA gates, Handoffs, Final deliverable.
  - Grading at scale: Sample, Ask, Group, Sweep.
  - Hardening RL tasks: Run, Watch, Close, Keep, Check.
  - CryptoPrism DB: Daily OHLCV ingestion, 130+ technical indicators, 3-database Postgres cluster.
  - CryptoPrism Dashboard: Portfolio tracking, Market visualization.
- **Why.** The reviewer flagged stat boxes that were mostly empty.
- **How.** The words come from each exhibit or project description, set as `stages` in `src/lib/projects.ts`. No new numbers. `Drawn` in `Cover.tsx` draws them; the case-page run card passes `figureOnly`, so it stays compact.

### 7.6 Stronger hovers (commit `6275eb1`)
- **What.**
  - Project cards: an ink bar floods across the foot of the cover on hover or focus, reading "Read the case study" with an arrow that steps right.
  - Inline links (`.draw--rest`, such as RSS) keep a full 1 px underline at rest. On hover it drops 2 px and thickens.
- **Why.** Cards and text links changed too little on hover.
- **How.** `Cover.tsx` takes a `cta`, `CaseCard.tsx` passes it. Styles under `.tile__cta` and `.draw--rest` in `globals.css`.

### 7.7 Reduced motion and contrast (commit `2e2ae96`)
- **What.**
  - The page-transition curtain is now out of the layout (`hidden`) between transitions. Under reduced motion its status line had been counted as hidden text on every page.
  - Muted text is `#46372d` (9.6:1 on paper, was 6.8:1). Pass green is `#155a41` (5.6:1 on the darkest panel). Paper-soft on ink is 80%.
- **How.** `src/engine/transition.ts` shows the curtain on leave and hides it after enter. The `.dense` override is gone now that every page uses the darker muted.

### 7.8 Log checkboxes removed (commit `8ec298a`)
- **What.** The box before each log title is gone. Rows keep the flood and the sliding title.
- **Why.** The boxes looked like checks but graded nothing. Grading each post as it scrolls past would not mean it was read.

### 7.9 Legacy project pages (commit `23deacc`)
- **What.** The seven `/projects/*.html` pages no longer load Google Fonts. `project.css` uses system mono and sans stacks, so no font file ships. Long dashes in visible text became commas or hyphens. Inside `<pre>` diagrams they became hyphens, so the box drawing keeps its width.
- **Why.** Two of them shipped 602 KB of TTF fonts and still had long dashes.

### 7.10 One back link per page (commit `53ce577`)
- **What.** Log posts lost their "← Log" link. Resource pages, `/resources/analytics` and `/work/tasks` show their breadcrumb as plain text. The strip's "Back to ..." link is the only one.

### 7.11 Narrow number covers drop their stage list (commit `93e178c`)
- **What.** Below 220 px wide, a number cover shows the number alone. Desktop keeps the stage list.
- **Why.** On a 390 px phone the CryptoPrism DB cover is 169 px wide. The stage list added in 7.5 was clipped inside the fixed 3:2 cover and overlapped the number.
- **How.** One container query in `globals.css`: `@container (max-width: 220px) { .tile__figure + .stages { display: none; } }`.

**Round 5 result.** Audit: 0 FAIL, 5 WARN (four log post titles over 70 characters, one 501 KB image). Console errors and serious axe violations: 0 on all 9 page types. `reduced.hiddenText` is 0, `noHoverChange` and `colorOnly` are empty, no overflow. Phone LCP: 1.36 to 2.15 s. Largest page JavaScript: 280 KB gzipped, on case pages.

## Phase 8. Round 6 fixes (3 Dec)

Branch `redesign/grader-pass6`, commits `c9844dc` to `bb96278`. The round 5 reviewer's eleven fixes, in their order. The reviewer's idea to move or reframe /resources was skipped on purpose.

### 8.1 Case cards show how much of their case page was read (commit `c9844dc`)
- **What.**
  - Every /work card that opens a case page shows that page's rubric beside its tags. Unread, it reads "3 checks, pending" with an empty box. Part read, "2 of 3, running" with the box filled to that share. Fully read, "3 of 3, pass" with a tick.
  - Hovering or focusing an unread card half fills its box, like the home rows.
  - Cards that open an internal deep dive or a resource page have no rubric, so they show none.
- **Why.** The rubric stopped at the hub pages. The reviewer asked for a check on each card, but only for states that are true.
- **How.**
  - The rubric driver in `src/motion/rubric.ts` already grades each case-page section. It now also keeps the highest passed count per page in `localStorage` (`rubric:/projects/<id>`). The card reads it after load. Nothing new listens to scroll.
  - The case-page rubric builder moved to `caseChecks()` in `src/lib/case-checks.ts`, so the run card and the /work count come from one place. `src/app/work/page.tsx` passes each card its count.
  - With storage blocked, under reduced motion, or before the page runs, every card stays "pending". The /log rows still carry no check.

### 8.2 Hovers keep rows aligned (commit `2a4df77`)
- **What.** Titles no longer slide 8 px right on hover on home rows, case cards, log rows, task rows and resource rows. The band, the half-filled row check, the thicker rule and the ink call-to-action bar stay. Log prev/next links and the toolkit and community lists gain the band.
- **Why.** Only the title moved, so it fell out of line with its eyebrow, caption and stat.
- **How.** The `translate: 8px 0` rules are gone from `globals.css`. `flood` added in `src/app/log/[slug]/page.tsx`, `CommunityList.tsx` and `ToolkitList.tsx`.

### 8.3 Shorter phone chrome (commit `1728946`)
- **What.** Below 600 px the strip names the page by its last path segment ("llm-delivery-engine", was "projects/llm-deli...") and the back link reads "Work". Screen readers still hear the full path and "Back to work".
- **Why.** The path was cut off on phones.
- **How.** `src/components/site/TitleStrip.tsx` renders both forms; CSS picks one. The nav already steps away while scrolling down and returns on scroll up (`src/motion/setup.ts`), so the strip is the only bar while reading. The round 5 phone shot that showed both bars was taken right after a jump back up the page, which counts as scrolling up.

### 8.4 Less empty space between home sections (commit `9fa8111`)
- **What.** Sections pad 72 px on phones and 96 px on desktop (were 96 and 136). Two plain sections in a row share one gap of about 120 px. Experience to Projects drops from about 270 px to about 120 px. The orange band keeps 96 px inside, down from 136.
- **How.** `.sec` in `globals.css`, with `.sec:not(.on-field) + .sec:not(.on-field) { padding-top: 24px }`.

### 8.5 One look for every project cover (commit `029d259`)
- **What.** Screenshots render in greyscale, multiplied onto the same paper as the drawn covers, inside the same 1.5 px ink frame. Dark product screens read as ink, light ones as paper. Colour comes back on hover or focus.
- **Why.** Navy and black screenshots sat beside beige drawn cards and looked like two sites.
- **How.** `filter: grayscale(1) contrast(1.06)` and `mix-blend-mode: multiply` on `.tile__cover img`, `isolation: isolate` on the cover. The images are the same real screenshots. Case pages still show them in full colour.

### 8.6 Two one-liners say what was decided (commit `8742aba`)
- **What.**
  - TimesFM: "Fine-tuned Google TimesFM on a CPU-only VM, with no GPUs, and ran its signals live on Binance across 100 coins in 4 tiers."
  - Barclays: "Fine-tuned fraud models to flag card transactions in real time on large-scale financial datasets. Built the ML pipelines that fed them."
- **Why.** The old lines named a technology but no decision or result.
- **How.** `src/lib/projects.ts` and `src/data/experience.ts`. Every fact was already in that project's case study or entry. No new numbers.

### 8.7 Log posts first on phones (commits `e7b25f2`, `bb96278`)
- **What.** On phones the post count and one Filter button sit above the first post. Type and Tags open under it. The button shows how many filters are on, for example "Filter (1)". The first post starts about 395 px down, was about 665 px. Desktop keeps the sticky rail.
- **How.** `src/components/log/LogList.tsx`: one button with `aria-expanded` and `aria-controls`, one panel. `.feed__bar` and `.feed__panel` in `globals.css`.

### 8.8 Task stats in one row on phones (commit `498b599`)
- **What.** The three stats on /work/tasks are a 3-column row at 390 px, numbers at about 28 px. They took about 250 px stacked.
- **How.** `src/app/work/tasks/page.tsx`.

### 8.9 Titles and one heavy image (commit `8833b25`)
- **What.**
  - Four log titles were trimmed so the page title with " | Yogesh Sahu" is 70 characters or fewer: "What happens with no CI: the pratyaksha deploy", "Firebase Auth vs custom JWT: what CryptoPrism chose", "Why CryptoScore weights are a product decision", "Building a 72 PB pipeline instead of buying Glassnode". URLs are unchanged.
  - The TimesFM live PnL screenshot is 1280 px wide and 208 KB, was 1600 px and 501 KB.
- **Why.** The audit warned on both.
- **How.** `src/data/posts.ts`. The image is a long report (1600 x 11344), so even quality 25 at 1600 px stayed at 259 KB. It shows at most about 860 px wide, so 1280 px keeps it sharp.

### 8.10 Code wraps at every width (commit `eeab4f0`)
- **What.** Code boxes on /resources/analytics wrap inside the box on desktop too. `===` and `!==` show as typed, not as ligatures.
- **How.** `.page pre` in `globals.css`: `white-space: pre-wrap`, `overflow-wrap: anywhere`, `font-variant-ligatures: none`.

### 8.11 Nav links carry the row check (commits `5f1edcf`, `4182eee`)
- **What.** On wide pointer screens each nav link has the row check before its label. It half fills on hover, on focus and for the current page. The underline still draws.
- **Why.** The nav hover only drew an underline.
- **How.** `src/components/site/SiteNav.tsx` and `.navcheck` in `globals.css`, shown only with `(hover: hover) and (min-width: 1024px)` so the phone nav keeps its width. The rule is scoped to `.nav`, because the shared `.check` rule comes later and had shown the boxes on phones.

**Round 6 result.** Audit: 0 FAIL, 0 WARN on 40 pages. Console errors and serious axe violations: 0 on all 9 page types. `reduced.hiddenText` is 0, `noHoverChange` and `colorOnly` are empty, no overflow. Phone LCP: 1.37 to 2.19 s (home is the slowest). Largest page JavaScript: 281 KB gzipped, on case pages. The crawl's request "errors" are aborted link prefetches only, the same counts as round 5.

## Phase 9. Round 7 fixes (3 Dec)

Branch `redesign/grader-pass7`, commits `76b9beb` to `bfff4dc`. The round 6 reviewer's ten fixes, in their order. Design had stayed at 7 for three rounds, so the first three got the most work.

### 9.1 One frame for every page (commits `76b9beb`, `3e29220`, `bfff4dc`)
- **What.**
  - Every inner page starts its text on the nav's margin: 64 px on desktop, 16 px on phones. Before, the first heading started at 120, 170, 210 or 360 px at 1440.
  - Page heads share one top space, one eyebrow line (breadcrumb, tags or date) and one title scale.
  - On home, content starts on grid column 3, beside the rail in columns 1 and 2.
  - Case pages put the run card on the last three grid columns, so it ends on the same right edge as the nav and the strip.
  - Measured left edge of the first heading at 1440: 64 px on /work, /work/tasks, case pages, /log, log posts, /resources and resource pages. Home content is at 287 px (column 3). At 1280: 64 and 260. At 390: 16 everywhere.
- **Why.** The reviewer read five centred max-widths as five templates.
- **How.** `.frame`, `.page-head`, `.page-eyebrow` and `.page-title` in `globals.css` replace the `mx-auto max-w-[...] px-5` wrappers. Reading columns keep their max-width, but start on the margin. `--content-l` on desktop is two gutters, which lands home content on column 3.

### 9.2 Card grids end on a full row (commit `8e88619`)
- **What.** On home and /work, the last card spans the columns its row would leave empty. It lays out across them: cover in the first column, text beside it. Examples: FxSaarthi and PGG CRM on home, AI Product Analyst and the last backend card on /work, FxSaarthi on a phone.
- **Why.** Rows of 3 cards in a 4-column grid, and a lone card in a 2-column phone grid, left blank cells.
- **How.** One `.fit` grid. `src/lib/fit.ts` holds the column counts per width (home 2/3/4, /work 1/2/3) and gives the last card its span for each width. Cards span two row tracks as a subgrid, cover then text, so covers in a row share one height.

### 9.3 The rail agrees with the hero (commit `6aa012e`)
- **What.** "Role" passes when the last of its three facts stamps "pass". The rail reads "1 of 5 passed" beside three passed rows.
- **Why.** The rail said "Role running, 0 of 5" while the rows beside it said "pass".
- **How.** `src/motion/rubric.ts`: the section that holds the timed facts is marked done with its last fact. Reduced motion keeps the server render, all passed.

### 9.4 Case pages on phones (commit `3e29220`)
- **What.** Below 1024 px the run card is gone. The strip shows "0 of 3 passed" in place of the status word, and the headline stat sits under the lede. Desktop keeps the card.
- **Why.** The card took the whole second phone screen before any content.
- **How.** `PageShell` takes `rubric`, and `TitleStrip` draws the count. The driver writes the count to every `[data-rail-count]`.

### 9.5 Covers (commit `e141a22`)
- **What.**
  - Every word on a cover is 14 px at every width. Stage lists had scaled to about 20 px on wide covers.
  - Unit squares are a grid with full rows: 10 is one row of 10, or two of 5 on a narrow cover. 28 is two rows of 14, or four of 7.
  - A drawn cover may grow past 3:2 when its stages need the room. The CryptoPrism DB stage list shows on phones again, and its row grows with it, so the grid stays even.
- **How.** `Cover.tsx` sets the square columns. The 220 px rule from 7.11 is gone.

### 9.6 "Review" once on a log post (commit `03c2664`)
- **What.** The tag that repeats the post type is dropped. The black badge by the date stays. No outcome lines were added.

### 9.7 Contrast (commit `07541fa`)
- **What.**
  - Every check status was tested in every state on every page type. None is under 4.5:1. Ink on the orange field is 4.65:1, pass green on paper 6.89:1 and on the card panel 6.19:1.
  - Flood layers behind buttons, rows and cards are transparent until shown. axe could not judge text above them.
- **Result.** Contrast left for review: home 57 to 18, /work 190 to 40, /log 163 to 30. What is left is mostly the ink rule under rows and the filter pill gradient.

### 9.8 Back links step back (commit `3e29220`)
- **What.** The arrow on "Back to ..." and on "Older" moves 4 px left on hover and focus, with the same timing as the CTA arrow moving right.

### 9.9 A true status on log and resource rows (commit `5813593`)
- **What.**
  - /log rows show the row check with the post type in mono, for example "review". The box half fills on hover and claims nothing.
  - /resources rows show a passed check with "live" for the five resources that work today. Decks show an empty box and "pending".
- **Why.** The reviewer wanted the check language on these rows, but only for a status that is true.

### 9.10 Less JavaScript on case pages (commit `e79653e`)
- **What.** Case pages ship 242 KB gzipped, down from 281 KB.
- **How.** `Reveal` wrapped case chapters and galleries in a framer-motion div with `initial={false}`, so it never hid or moved anything. The two case components no longer use it.

**Round 7 result.** Audit: 0 FAIL, 0 WARN on 40 pages. Console errors and serious axe violations: 0 on all 9 page types. `reduced.hiddenText` is 0, `noHoverChange` and `colorOnly` are empty, no overflow. Phone LCP: 1.43 to 2.22 s (home is the slowest). Largest page JavaScript: 255 KB gzipped (/resources/playbooks). Case pages 242 KB. The crawl's request "errors" are aborted link prefetches only.

## Phase 10. Round 8 fixes (3 Dec)

Branch `redesign/grader-pass8`, commits `ad1f381` to `527d6b8`. The round 7 reviewer's nine fixes, in their order. Round 7's frame (one left edge, `.fit` grids) is kept.

### 10.1 Inner page heads open on the field (commit `ad1f381`)
- **What.**
  - Every inner page head is a terracotta block, edge to edge under the title strip, like the home hero: /work, /work/tasks, case pages, /log, log posts, /resources and every resource page.
  - Titles are poster size: 8vw on desktop (115 px at 1440), 11.5vw on phones (45 px at 390). Titles over 40 characters, and the two long resource titles, are one step down.
  - The lede under the title is 22 px on desktop and 19 px on phones, in ink. Eyebrows are 15 px.
  - Case pages: the head spans both columns. Below it, the reading column and the run card, pinned beside it, start on one line.
  - Body copy on inner pages is 17 to 18 px: case prose, callouts and lens text, log excerpts and posts, resource rows, playbook, toolkit and community lists, /work card text. /work card names are 22 px.
- **Why.** The reviewer said inner pages lost the home's poster: titles near 48 px, body near 14 px, content stopping halfway across.
- **How.** `.page-head`, `.page-title`, `.page-title--long` and `.page-lede` in `globals.css`. Inside the head the muted colour tokens are set to ink, so older inline styles stay AA on the field. The head steps out of `.frame` with a negative margin, so the text keeps the frame's left edge.

### 10.2 Task runs at the home grid's size (commit `0073550`)
- **What.** Each task on /work/tasks draws its four runs as boxes, 44 px on desktop and 40 px on phones, filled to the run score. A full pass is solid ink with a tick, as on home. Task titles are 24 to 30 px. The stats and the model note sit below the field head.
- **Why.** The page's strongest proof was drawn as 20 px bars.
- **How.** `components/grader/RunCell.tsx` is the one run box. Home's 40-run grid and the task rows both use it. On paper a score fills in the field colour.

### 10.3 Hovers on text rows (commit `2dfa7bf`)
- **What.**
  - The footer email floods paper from the left and turns ink, like the primary button.
  - Case-page rubric rows tint, a pending box half fills, and the label steps in. They no longer pick up the generic underline.
  - Resource rows tint, as log rows do. A passed check stays full.
- **Why.** These links only thickened an underline or darkened a rule.

### 10.4 Home scroll frame rate (commit `527d6b8`)
- **What.** Tile images on home animate scale only. The colour swap on hover no longer transitions the filter.
- **Measured.** In the full crawl, home on desktop scrolls at 54 fps with a worst frame of 300 ms (round 7: 47 fps, 567 ms). Every other page is 60. Alone, outside the crawl, home measured 60 fps with an 18 ms worst frame in most runs, before and after this change. The long frame comes rarely, has no script behind it (it is in the paint phase), and could not be tied to one effect. The 60 fps target is not met yet.
- **How.** Every home image already had `decoding="async"`, a width and a height. The filter transition was the one non-transform animation a moving pointer triggers on blended images.

### 10.5 Decks are not a link yet (commit `2dfa7bf`)
- **What.** On /resources, "Decks & Templates" stays in the list with "pending", but it is plain text with no arrow. `/resources/decks` still builds.

### 10.6 Check output on the field (commit `e093d68`)
- **What.** Mono status words and paths on terracotta go from 13 to 14 px: title strips, hero facts, the runs band. Ink on the field is 4.65:1.

### 10.7 /work on phones (commit `51352c1`)
- **What.** Below 640 px each group shows three case cards and a "Show all 5" button. The button has `aria-expanded` and `aria-controls`. Without JS every card shows.
- **Result.** /work on a phone is 10,341 px tall, down from 13,814.

### 10.8 Mood on its own line (commit `b559d22`)
- **What.** On phones a /log row puts "mood: ..." on its own line, so the read time stays on the meta line.

### 10.9 The 404 lists its checks (commit `b559d22`)
- **What.** Under "Task not found." the page lists two failed checks as rows: "A page exists at this address" and "A redirect exists for this address". Then "0 of 2 checks passed." Both are true of any address that lands there.

### Skipped
- New exhibits, charts or screenshots on case studies, and evidence in log posts. They need facts the site does not have yet.

**Round 8 result.** Audit: 0 FAIL, 0 WARN on 40 pages. Console errors and serious axe violations: 0 on all 9 page types. `reduced.hiddenText` is 0, `noHoverChange` and `colorOnly` are empty, no overflow. Phone LCP: 1.44 to 2.33 s (home is the slowest). Desktop scroll: 60 fps on 8 page types, 54 on home. Largest page JavaScript: 255 KB gzipped (/resources/playbooks). Changed components at 390 px: no clipping, no overlap, nothing past the edge. The crawl's request "errors" are aborted link prefetches only.

## Phase 11. The news fetcher becomes three projects (3 Dec)

Commits `4365df9`, `f234c0a` and `699ee9c` on `content/news-split`, merged as `1c38c93`. Fixes `04ec0d6` and `4a31967` followed.

### 11.1 Related projects (commits `4365df9`, `f234c0a`)
- **What.** Case pages can end with "Part of the same system": a ruled list of related projects, each with one line on how it connects. Each link opens in a new tab. Prose can link a project name too.
- **Why.** The owner asked for projects that belong to one system to send readers to each other.
- **How.** `related` and prose `links` on the case-study type (`src/data/case-studies/types.ts`). `src/lib/related.ts` stops the build on an unknown slug and warns when a link is one way. `src/components/work/RelatedProjects.tsx` renders the list with the row hover.

### 11.2 Three true projects from one repo (commit `699ee9c`)
- **What.** `CryptoPrism-io/CryptoPrism-News-Fetcher` was one card, described as live spot trading. Reading the source showed three systems:
  - `cryptoprism-news-fetcher`, now "CryptoPrism news pipeline". Live. Same slug, so the old URL works.
  - `cryptoprism-return-models`, "CryptoPrism return-ranking models". Research. Inference runs daily; nothing reads it.
  - `trishula-paper-trading`, "Trishula paper-trading bot". Paper only, Binance futures testnet, April 2026. Links the older Sentiment Backtest Engine as a prototype.
- **Why.** The old page claimed things the code does not do: live spot trading, a six-model ensemble, 1,000 coins, 44 sources.
- **How.** Each page was written from a fact sheet of the repo at `98129c7`, with every number tied to a file and line. Three April reports (`q4-backtest.html`, `ml-signal-architecture.html`, `trading-playbook.html`) got a dated note where the code contradicts them. The "Live app" buttons that pointed at GitHub are gone.

### 11.3 Follow-up fixes (commits `04ec0d6`, `4a31967`)
- The three new descriptions fit 160 characters.
- The return-models tile on phones printed one stage over the next. The label is now "Cross-coin features".

## Phase 12. Asks, availability and one set of claims (5 Dec)

Branches `fix/claims` and `fix/asks`, merged and pushed as `cd7e5e9`.

### 12.1 Availability
- **What.** "Part-time remote contracts" became "Open to full-time roles and contracts, remote" in `src/data/profile.ts`, `public/llms.txt` and `public/llms-full.txt`.
- **Why.** The owner applies for full-time roles too.

### 12.2 The hero opens with proof
- **What.** The first line is "10,000+ LLM-training tasks delivered. 1 of 40 frontier-model runs passed my hardest tasks." The ADHD line moved to the start of the Experience section.
- **How.** `PROFILE.opener` and a new `PROFILE.howIThink` in `src/data/profile.ts`; `src/app/page.tsx`.

### 12.3 Asks
- **What.**
  - Every "Hire me" is "Email me": a mailto to yogesh.sahu@cryptoprism.io with the subject "Role for Yogesh".
  - Every resume link says "Download resume (PDF)" and downloads the current resume. The nav shortens it to "Resume (PDF)" from 440 to 599 px and hides it below 440 px.
  - The hero buttons sit in the first screen at 360x640, 375x667 and 390x844.
  - /work/tasks ends with "Need tasks like these built and graded?" and both buttons.
- **How.** `src/components/site/AskLink.tsx`; `HireLink.tsx` deleted.

### 12.4 Tracking
- **What.** Plausible events `email_click` and `resume_download`, each with a `from` prop (`home_hero`, `nav`, `home_footer`, `footer`, `work_head`, `tasks_ask`, `analytics_offer`).
- **Caveat.** The Plausible host `plausible.yogeshsahu.xyz` refused connections on 5 Dec, so no events are counted until it is back.

### 12.5 One set of claims
- **What.**
  - Removed: backtest AUC 0.896 with its precision and F1, 99.9% uptime, and the Sharpe ~7.7 line.
  - One datapoint phrase everywhere, on the site and the resume: "1B+ datapoints a day across 100+ coins".
  - llms files list Turing under "Previously" and no longer say "fractional CTO".
  - The old USD 999 diagnostic window is deleted.
- **Why.** Each figure was either unsupported by later results or stated several ways.

## Known open items

- The inside of the investor directory still uses boxed cards and square buttons.
- The `public/reports/*.html` pages still load Google Fonts.
- The weekly bot still runs. New weeks need a read before they stay listed.
- Eslint errors that existed before this work (about 20) are untouched.
- Home desktop scroll still shows one rare long frame in the full crawl (54 fps, 300 ms). It did not reproduce alone.
- Analytics host is down (5 Dec); tracking counts nothing until it is restored.
- The investor directory ships contact emails in public JavaScript. The owner chose to leave it as is (5 Dec).
- Colleague quotes are not on the site yet. They will be added only from real recommendations.
