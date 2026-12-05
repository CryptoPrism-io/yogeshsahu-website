# Checkpoint, 4 Dec 2026 (updated 5 Dec): yogeshsahu.xyz "grader" redesign

Written at the end of the session renamed "yogeshsahu.xyz major redesign". The facts here come from `git log`, `gh run list`, the jury folders under `~/job-push/website/.jury/`, and the changelog `docs/portfolio-changes-2026-11-28-to-12-02.md`. Anything not verified by a command is marked **(unverified)**.

## 1. Summary

yogeshsahu.xyz is Yogesh Sahu's personal portfolio. It is aimed at hiring managers for Forward Deployed Engineer and LLM-evaluation roles.

| What | Where |
|---|---|
| Live site | https://yogeshsahu.xyz |
| Repo | `CryptoPrism-io/yogeshsahu-website` |
| Local checkout | `~/predator/cpio_db/yogeshsahu-website` |
| Stack | Next.js 16 static export to `out/`, React 19, Tailwind 4, a GSAP engine in `src/engine/` |

**How it deploys.** A push to `master` runs the GitHub Actions workflow "Deploy to GitHub Pages". There are no PRs; commits go straight to master, with the owner's explicit go-ahead.

**Design concept.** The "grader": the visitor grades the candidate the way an LLM evaluation grades a model. A five-check rubric (Role, Work, Hard tasks, Experience, Projects) ticks from pending to running to pass as you scroll. The checkbox language carries through the nav, the status strip, page transitions, task run boxes and the 404 page.

**State now (5 Dec).**
- Live master is `cd7e5e9`. Its deploy run `47466871719` succeeded on 2026-12-05.
- That is round 8 of independent-critic fix rounds, the news-fetcher split into three projects, and the 5 Dec update: proof-first hero, Email me and Download resume (PDF) asks, full-time availability, one set of claims, and click tracking.
- The checkout is on `master`, equal to `origin/master`. Merged local branches were deleted. The working tree is clean, apart from an untracked `.agents/` folder that must be left alone.
- The owner deferred round 9.

## 2. What shipped

There were 75 first-parent commits on master between 28 Nov and 3 Dec (`git log origin/master --since=2026-11-28 --first-parent`). The deploys below all show `success` in `gh run list`.

| Live commit | Deployed (UTC) | Round | What changed for users |
|---|---|---|---|
| `4f65a9f` | 28 Nov 14:25 | FDE repositioning | The site leads with Forward Deployed Engineer / LLM-eval. Adds a /work/tasks showcase of 10 anonymised tasks, 3 AI case studies and a Hire me flow. |
| `3ed4899` | 1 Dec 11:58 | | Removes the paid diagnostic from the hire flow. |
| `3c21cfb` | 2 Dec 12:23 | Round 1 | The grader redesign replaces the old "desktop OS" site: rubric rail, new home, shared nav, title strip, footer and 404. |
| `9cc482e` | 2 Dec 12:52 | Round 2 | Rubric on inner pages, drawn covers, resources as rows, three clichés dropped. |
| `8d740b5` | 3 Dec 01:00 | | Changelog doc only. |
| `8851e75` | 3 Dec 01:29 | Round 3 | Drawn backend covers, a run card on case pages, a quieter log, a labelled strip. |
| `7e27d23` | 3 Dec 01:32 | | Doc: the 72 PB figure is confirmed by the owner. |
| `26a3135` | 3 Dec 03:17 | Round 4 | Readable covers, case exhibits, flooding rows, a curtain that names its destination. |
| `2ae14e1` | 3 Dec 05:56 | Rounds 5 + 6 | Round 5: sticky rubric card, /log filter rail, filler weekly reviews deleted, sentence case, legacy pages without TTF fonts. Round 6: read-state checks on /work cards, no hover shift, shorter phone strip, tighter spacing, greyscale screenshots, Filter button on /log. The first attempt failed on a Google font fetch; attempt 2 succeeded. |
| `17cd481` | 3 Dec 08:34 | Round 7 | One left frame on every inner page, card grids end on a full row, the rail agrees with the hero, true status on log and resource rows, case JS down from 281 to 242 KB. |
| `1c38c93` | 3 Dec 08:47 | Round 8 + news split | Terracotta heads on inner pages, task runs at full size, real hovers on rubric, resource and email rows, "Show all" on /work for phones, the 404 lists its failed checks. The news fetcher becomes 3 true projects with new-tab cross-links. |
| `4a31967` | 3 Dec 09:12 | | The 3 news project descriptions fit in 160 characters, and the phone tile overlap on return-models is fixed. |
| `cd7e5e9` | 5 Dec | Asks + claims | Hero leads with "1 of 40"; every "Hire me" is "Email me" (mailto); "Download resume (PDF)"; buttons in the first phone screen; an ask on /work/tasks; "Open to full-time roles and contracts, remote"; AUC, uptime and Sharpe figures removed; one datapoint phrase; llms files current; USD 999 window deleted; `email_click` and `resume_download` events. Audit 0 FAIL, 0 WARN. |

## 3. Before and after evidence

**How it was measured.** Each round ran the same steps on a production build:
- Serve: `node ~/.claude/skills/awwwards/scripts/serve.mjs out --port 4400`.
- Crawl, from `~/.cache/jury`: `node ~/.claude/skills/jury/scripts/shoot.mjs http://127.0.0.1:4400/ --crawl --nav --out <dir>/shots` (9 page types; the phone is throttled to 4x CPU on slow 4G).
- Audit: `node ~/.claude/skills/jury/scripts/audit.mjs http://127.0.0.1:4400/ > <dir>/audit.txt` (40 pages).
- Score: a new blind critic subagent each round. It sees only the shots and the audit.
- Jury estimate = critic + 1.1, the calibration in the jury skill. This is an estimate, not an Awwwards score.

The folders are under `~/job-push/website/.jury/`. In the table below, "rN" in the jury folder column is short for `local-grader-N`.

| Build | Jury folder | Critic | Jury est. | Audit FAIL / WARN | Phone LCP range | Serious axe | Primary targets with no hover |
|---|---|---|---|---|---|---|---|
| Old live site (2 Dec) | `yogeshsahu.xyz/` | 5.8 | ~6.9 | 4 / 114 | 1.26 to 6.94 s | 9 | 21 |
| Round 1 | `local-grader/` | 7.0 | ~8.1 | 0 / 30 | 1.30 to 1.95 s | 0 | 0 |
| Round 2 | r2 | 7.3 | ~8.4 | 0 / 24 | 1.32 to 2.04 s | 0 | 0 |
| Round 3 | r3 | 7.0 | ~8.1 | 0 / 22 | 1.37 to 2.04 s | 0 | 0 |
| Round 4 | r4 | 7.75 | ~8.85 | 0 / 21 | 1.34 to 2.14 s | 0 | 0 |
| Round 5 | r5 | 7.3 | ~8.4 | 0 / 5 | 1.36 to 2.15 s | 0 | 0 |
| Round 6 | r6 | 7.3 | ~8.4 | 0 / 0 | 1.37 to 2.19 s | 0 | 0 |
| Round 7 | r7 | 7.7 | ~8.8 | 0 / 0 | 1.43 to 2.22 s | 0 | 0 |
| Round 8 + news split | `local-grader-8b/` | 7.6 | ~8.7 | 0 / 3, fixed in `04ec0d6` | 1.46 to 2.39 s | 0 | 0 |

Other numbers:
- **Home JavaScript, gzipped.** The old site shipped 789 KB. Round 1 shipped 240 KB, measured in round 1 and recorded in `~/job-push/website/compare/grader.html`. In round 8 the largest page is 255 KB (`/resources/playbooks`), case pages are 242 KB and home is 240 KB. The round 8 agent computed these from `out/`.
- **Text hidden under reduced motion** (`reduced.hiddenText`). It was 1 on every page in round 4, and 0 from round 5 onwards.
- **Home desktop scroll.** 47 fps in round 7 and 54 fps in round 8. The target is 60, so this target is still missed.
- **Critic sub-scores, round 8.** Design 7.5, Usability 7.5, Creativity 8, Content 7.5. Developer areas: SEO 7.5, Animations 7.5, Accessibility 8, Speed 8, Responsive 7.5, Markup 7.5.
- **Spread between critics.** Critics vary by about ±0.5 from one round to the next. Round 3 (7.0) and round 5 (7.3) dropped even though every measured check held or improved.

## 4. Product and design changes, by area

The full What / Why / How for each round is in `docs/portfolio-changes-2026-11-28-to-12-02.md`, phases 1 to 10. Phases 11 and 12 cover the news split and the 5 Dec update.

- **Identity and copy.**
  - FDE / LLM-eval positioning, with one profile source and `llms.txt`.
  - Plain language, sentence case, no em or en dashes in visible copy.
  - The TimesFM and Barclays lines were rewritten as a decision plus what it did.
  - The resume in `~/job-push/resume/` now links /work/tasks and the 3 AI case studies.
- **Home.**
  - Rubric rail on desktop, a bottom dock on phones.
  - The "1 of 40 runs" grid is the signature moment.
  - Section spacing was tightened, and Role passes together with its hero facts.
- **Work.**
  - Case cards show a real read state, saved in localStorage.
  - Grids end on a full row.
  - Covers are greyscale until hover.
  - Phones show 3 cards per group plus a "Show all N" button.
- **/work/tasks.** 10 tasks, each with 4 runs drawn in the shared RunCell (44 px on desktop).
- **Case pages.**
  - A terracotta head.
  - A sticky run card that ticks per section.
  - An exhibit.
  - A "Part of the same system" section with new-tab links, from `src/components/work/RelatedProjects.tsx` and `src/lib/related.ts`.
- **News fetcher split, from source.** `CryptoPrism-io/CryptoPrism-News-Fetcher` became three projects:
  - `cryptoprism-news-fetcher`: the live news pipeline. Same slug, so the old URL still works.
  - `cryptoprism-return-models`: research models.
  - `trishula-paper-trading`: a paper bot on the Binance futures testnet. It links the older `cryptoprism-news-backtest` as a prototype.
  - Claims the code did not support were removed: live spot trading, the 6-model ensemble, 1,000 coins, 44 sources.
  - Three April reports got a dated correction note: `public/reports/q4-backtest.html`, `ml-signal-architecture.html` and `trading-playbook.html`.
- **Log.**
  - 7 bot-written weekly reviews were deleted (week 01, 32 x2, 33, 34, 36, 45, 46), leaving 19 posts.
  - Desktop has a filter rail; phones have a Filter button.
  - The fake checkboxes are gone; rows show the true type.
  - `scripts/weekly-review.mjs` now asks for sentence case and no filler.
- **Resources.** Rows show a true "live" / "pending" status. Decks is "pending" plain text, because its page says "In preparation".
- **Legacy pages.** The 7 `public/projects/*.html` pages use system fonts, which removed 602 KB of TTF.
- **404.** "Task not found", with two failed check rows.

## 5. Data safety

- **No database and no migrations.** The site is a static export.
- **Storage key that must not change.** `rubric:/projects/<id>` in localStorage, written by `src/motion/rubric.ts` and read by /work cards. Renaming it resets every visitor's read state. All reads are wrapped in try/catch, and the default is "pending".
- **URLs that must keep working:**
  - `/projects/cryptoprism-news-fetcher`: the slug was kept on purpose.
  - `/investors`, `/resources` and `/founders`, which are hard rules from the owner.
- **URLs that now 404 on purpose.** The 7 deleted log post URLs listed in §4.
- **No upgrade testing applies.** There is no persisted schema.

## 6. Quality gates before a release

Run these from the repo root:

```bash
sh scripts/grep-guard.sh                 # must print "clean"; blocks client and internal names
npx tsc --noEmit -p .
npm run build                            # Turbopack; in a worktree with symlinked node_modules use: npx next build --webpack
node ~/.claude/skills/awwwards/scripts/serve.mjs out --port 4400 &
cd ~/.cache/jury && node ~/.claude/skills/jury/scripts/shoot.mjs http://127.0.0.1:4400/ --crawl --nav --out <dir>/shots
node ~/.claude/skills/jury/scripts/audit.mjs http://127.0.0.1:4400/ > <dir>/audit.txt
```

The targets are:
- 0 audit FAIL and 0 WARN.
- 0 console errors and 0 serious axe violations.
- No overflow, and `reduced.hiddenText` at 0.
- `noHoverChange` empty.
- Phone LCP under 2.5 s.
- JS per page under 300 KB gzipped.
- Every changed component checked at 390 px for clipping. Round 5 shipped a clipped tile, so page-level overflow checks alone are not enough.

**Push and deploy commands:**

```bash
git -c credential.helper= -c credential.helper='!gh auth git-credential' push origin HEAD:master
gh run list --branch master --limit 1   # then: gh run watch <id> --exit-status
```

**Known flaky checks:**
1. CI build can fail on a `next/font/google` download ("next/font/google queries have exactly one entry"). Rerun the job with `gh run rerun <id> --failed`. This happened on run `47046236744`.
2. Local Playwright in `~/.cache/jury` expects chromium 1255, but only 1228 is installed. Pass `executablePath` `~/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`.
3. The crawl's per-page "errors" counts (19 to 79) are aborted link prefetches (`net::ERR_ABORTED`), not real failures.
4. Home desktop `scrollFps` varies between crawl runs (47 to 60). It could not be reproduced outside the full crawl.

## 7. Decisions

**Made by the owner:**
- Approved the grader concept, with Switzer type plus JetBrains Mono only for pass/fail and dates.
- Deployed round 3 despite its score dip.
- Confirmed the 72 PB figure as correct.
- Picked the order of every round and deploy: "A then B", "B then A", "C", "push round 7", "push and publish".
- Asked for the news fetcher split, with new-tab cross-links.
- Deferred round 9.
- Hard rules:
  - No client or internal names.
  - Only real, rounded numbers.
  - Email stays `yogesh.sahu@cryptoprism.io`.
  - Never edit `design.md` or create `DESIGN.md`.
  - Deploy only on the owner's word.

**Delegated to Claude, with the reason:**
- Took each round's fix list from the blind critic, so fixes came from evidence and not from the builder's intent.
- Deleted 7 filler log posts instead of rewriting them, because the rule is no invented content.
- Removed the log checkboxes, because they claimed a read state that wasn't tracked.
- Wrote the news split honestly. It names the in-sample Q4 result and the losing clean backtests, because the code showed the old claims were false.
- Added correction notes to the reports rather than deleting them.
- Removed the "Live app" buttons that pointed to GitHub.
- Skipped every suggestion that needed new facts: charts, exhibits, evidence.
- Left /resources content unchanged.
- Switched delegates from the Fable model to Opus when Fable hit its rate limit.

## 8. Open items, ranked

1. **Rotate credentials (owner).** A `.env` file with real credentials sits in the git history of the public repo `CryptoPrism-News-Fetcher`. It was committed in `188d3d3` and `3e7e170` and removed in `b99eef3`. Next step: rotate every credential it held. That repo also tracks `.claude/settings.local.json`; consider untracking it.
2. **Re-upload the resume (owner).** Upload `~/job-push/resume/Yogesh-Sahu-FDE-2026-11.pdf` to Mercor, micro1, Handshake, AfterQuery and LinkedIn. It is listed in `~/job-push/TASKS.md`.
3. **Analytics is down.** `plausible.yogeshsahu.xyz` (52.202.90.162) refused connections on 5 Dec, so no visits or the new `email_click` / `resume_download` events are counted. Probably lost in the 2 Nov AWS cuts (unverified). Next step: owner decides; the repo has a `plausible-selfhost` skill. After restoring, add the two events as Goals.
4. **Round 9 (parked by the owner: "will happen at some point later").** The fix list is the round 8 critic's report, saved in `~/job-push/website/.jury/local-grader-8b/` (scorecard). Its top items:
   - Text-only tiles stretch to image height.
   - The FxSaarthi caption sits awkwardly as the last card.
   - Text links only thicken their underline on hover.
   - Resources is missing from the nav.
   - Log posts and resource items leave about 600 px empty on the right.
   - The Decks "pending" row reads as unfinished.
   - Contrast review counts are 44 on /work and 35 on /resources.
   - Home phone LCP is 2.39 s, close to the 2.5 s limit.

   Next step: a new branch from master, a poteto-agent on Opus, a blind critic, then deploy on the owner's word.
5. **Home desktop scroll at 54 fps, short of 60.** The cause was not found. It sits in the paint phase and shows up only in the full crawl.
6. **Weekly review bot.** `scripts/weekly-review.mjs` still posts weekly. Each new post needs a read before it stays.
7. **Leftovers from earlier rounds:**
   - Inside the investor directory, cards and square buttons remain.
   - `public/reports/*.html` still load Google Fonts.
   - Case-study section eyebrows repeat the number ("02 Chapter 2").
   - About 20 eslint errors predate this work.
8. **Investor emails are public (owner chose to leave it, 5 Dec).** One JS chunk ships about 2,150 investor emails from `src/data/investors.json`.
9. **Article draft.** `~/job-push/writing/auditing-50000-grading-criteria.md` with sources and pitch files; not published.
10. **Stale branches.** `redesign/grader` and `redesign/grader-pass2` to `pass8`, plus `content/news-split`, were merged; the local ones were deleted on 5 Dec. Remote `origin/profile/now-2026-11` remains.

## 9. Risks and rollback

**Rollback.** Push an earlier commit to master, then watch the deploy:

```bash
git push origin <sha>:master --force-with-lease
```

This needs the owner's OK. Good earlier commits:
- `17cd481`: round 7, before the news split.
- `2ae14e1`: round 6.
- `26a3135`: round 4.

Without a force push, `git revert <sha>` followed by a normal push works too.

**Risks:**
- Home phone LCP (2.39 s) and the largest page JS (255 KB) are both close to their limits. Any addition should be measured.
- The news pages state negative results (testnet -0.8% against BTC +7%; Q1 2026 rolling -12.7%). This was a deliberate honesty call. The owner should confirm the framing.
- The Q4 report still shows its original +14.45%. The correction note on top says it is in-sample.
- A rename of the localStorage rubric key or of the `cryptoprism-news-fetcher` slug would break visitor state or old links.

## 10. Where things live

**In the repo:**
- Changelog: `docs/portfolio-changes-2026-11-28-to-12-02.md`.
- Design spec: `docs/superpowers/specs/2026-12-02-grader-redesign-design.md`.
- This checkpoint: `docs/CHECKPOINT-2026-12-04.md` (not committed).
- Name guard: `scripts/grep-guard.sh`.
- Thumbnails: `scripts/make-thumbs.mjs`.
- Weekly bot: `scripts/weekly-review.mjs`.

**Outside the repo, permanent:**
- Jury evidence and scorecards: `~/job-push/website/.jury/` (`yogeshsahu.xyz/`, `local-grader/` to `local-grader-8b/`).
- Round 1 before/after page: `~/job-push/website/compare/grader.html`.
- User-story walkthrough (laptop and phone with notes): `~/job-push/website/story/index.html`.
- Resume and task list: `~/job-push/resume/`, `~/job-push/TASKS.md`.

**In a temporary folder. Move these if you want to keep them:**
- The news split fact sheet and writer brief: `/private/tmp/claude-501/-Users-yogeshsahu/e25998c7-1989-49ba-9c8b-c5990a1b166c/scratchpad/newssplit/facts.md` and `plan.md`. These hold the file:line sources for every number on the three news pages. Suggested home: `docs/news-split-sources-2026-12-03.md`.
- The exported news-fetcher source: `.../scratchpad/nf/`. It can be regenerated from `origin/main` `98129c7`, so it doesn't need to be kept.
- Screenshots and contact sheets: `.../scratchpad/shots/`, `.../scratchpad/sheets/`, `.../scratchpad/newssplit/*.png`.

**Memory:**
- `~/.claude/projects/-Users-yogeshsahu/memory/project-portfolio-grader-rounds.md`, which now points here.
- Also related: `reference-github-push-cryptoprism.md` and `project-job-push.md`.

**Still running.** Nothing started by this session. All servers on ports 4400, 4410 and 4411, the crawls and the deploy watchers have stopped. Processes running on the Mac at checkpoint time belong to a separate pratyaksha session: Playwright test runs and their Chrome instances.
