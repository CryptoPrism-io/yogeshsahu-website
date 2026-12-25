import type { Post } from "./posts";

// AUTO-GENERATED weekly reviews.
// The `weekly-review` GitHub Actions workflow appends a new entry here every
// Friday. Weeks that read as filler are deleted by hand rather than rewritten.
// `maintenanceOnly: true` marks a week with nothing but automated or keep-alive commits:
// the page still builds, but /log, the feed and the sitemap leave it out.
export const WEEKLY_REVIEWS: Omit<Post, "kind">[] = [
  {
    slug: "week-31-review",
    title: "Week 31: Plausible analytics rollout and UI polish",
    date: "2026-08-07",
    tags: ["Review"],
    excerpt: "Self-hosted Plausible analytics went live on six sites, and this site got an investor directory.",
    readTime: 2,
    body: `Self-hosted Plausible analytics went live on six of my sites.

Shipped:
yogeshsahu-website: merged 10 PRs, including a design overhaul, landing page fixes and the investor directory.

trinetryinfotech-website: Plausible tracker added.

puneglobalgroup-website: Plausible added, plus a workflow that cleans up old Firebase storage.

pratyaksha: Plausible added.

gyanmarg: Plausible added, and a set of science content errors fixed.

cpio-website: Plausible added.

cryptoprism-tech-website: Plausible added.

In progress:
Open PRs in puneglobalgroup-website, pratyaksha, gyanmarg and cryptoprism-tech-website.`,
  },
  {
    slug: "week-35-review",
    title: "Week 35: Maintenance and upkeep",
    date: "2026-09-04",
    tags: ["Review"],
    excerpt: "A look at the past week's GitHub activity, focused on maintenance and automated tasks.",
    readTime: 1,
    maintenanceOnly: true,
    body: `This past week was largely about maintenance and ensuring core services are running. No major feature development, mostly keeping the lights on. Automated tasks continue to execute as expected, and I've updated some expiry dates on a few internal tools.

**Shipped**

*   **CryptoPrism-DB-Monitor**: 8 commits, updating banner expiry dates across the next few years.
*   **CryptoPrism-News-Fetcher**: 3 commits, continuing automated hourly news fetches.
*   **CryptoPrism-QA-System**: 1 commit, a minor keep-alive.
*   **CryptoPrism-DB-H**: 1 commit, a minor keep-alive.
*   **CryptoPrism-DB-Backtest**: 1 commit, a minor keep-alive.
*   **ForexFactory-Calendar-Scraper**: 1 commit, a minor keep-alive.
*   **yogeshsahu-website**: 1 commit, adding this weekly review.

**In progress**

*   **puneglobalgroup-website**: 1 open pull request. Still waiting on final review for that.

Next week, I'll be looking at some performance tuning for the database monitor.`,
  },
  {
    slug: "week-37-review",
    title: "Week 37: Keeping the data pipeline current",
    date: "2026-09-18",
    tags: ["Review"],
    excerpt: "This week was mostly routine maintenance: daily banner updates and scheduled news ingestion across the CryptoPrism repositories.",
    readTime: 1,
    maintenanceOnly: true,
    body: `This week was mostly routine maintenance across CryptoPrism. The repositories stayed current through scheduled automation: daily updates to the database monitor banner and several automated news-fetch runs.

Shipped

CryptoPrism-DB-Monitor
Seven automated commits updated the banner date for Sep 12 through Sep 18, 2026.

CryptoPrism-News-Fetcher
Five automated hourly news-fetch runs completed between Sep 11 and Sep 17.

There were no merged pull requests this week.

In progress

There are no open pull requests or other active work represented in this week's activity. The focus remains on keeping the existing scheduled jobs running reliably.

Next week, I’ll continue monitoring the automated pipeline and address anything that needs attention.`,
  },
  {
    slug: "week-38-review",
    title: "Week 38: Pipeline maintenance",
    date: "2026-09-25",
    tags: ["Review"],
    excerpt: "This week's CryptoPrism review covers automated pipeline maintenance and data fetching.",
    readTime: 1,
    maintenanceOnly: true,
    body: `This past week focused on maintaining and automating core data pipelines for CryptoPrism. The bulk of the activity involved ensuring our monitoring and news fetching systems ran smoothly and were up-to-date.

Shipped:

CryptoPrism-DB-Monitor:
Automated banner date updates across seven commits. This ensures our internal monitoring tools reflect current operational statuses.

CryptoPrism-News-Fetcher:
Five commits for automated hourly news fetches. These updates confirm the continuous ingestion of relevant market information.

In progress:
No open pull requests this week.

Next week, we'll be looking at performance optimizations.`,
  },
  {
    slug: "week-39-review",
    title: "Week 39: Automation keeps the pipeline running",
    date: "2026-10-02",
    tags: ["Review"],
    excerpt: "Routine automation updates and keep‑alive commits kept the CryptoPrism services running smoothly this week.",
    readTime: 1,
    maintenanceOnly: true,
    body: `This week I focused on tightening up automation, updating banner dates, scheduling hourly news fetches, and keeping services alive with simple keep‑alive commits.

Shipped: CryptoPrism-DB-Monitor updated the banner date each day from Sep 26 to Oct 2, 2026; CryptoPrism-News-Fetcher executed hourly news fetches between Sep 25 and Oct 1, 2026; the other repos received keep‑alive commits.

No open PRs or pending work this week.

Next week I’ll keep the automation pipeline stable and begin integrating additional data sources.`,
  },
  {
    slug: "week-41-review",
    title: "Week 41: Moving two apps off Firebase and onto AWS",
    date: "2026-10-16",
    tags: ["Review"],
    excerpt: "Two merged PRs moved pratyaksha and Polymind fully onto AWS.",
    readTime: 2,
    body: `Week 41 was an infrastructure week. Two merged PRs moved two products off Firebase and onto AWS.

Shipped

pratyaksha, Merged PR #25: frontend hosting moved from Firebase to S3 + CloudFront. Same content, faster edge delivery, and one less vendor to manage.

gyanmarg, Merged PR #28: Polymind user data moved to DynamoDB and hosting to CloudFront. This closes out the storage side of the AWS migration for that app.

In progress

The follow-up work: check CloudFront cache behavior on the migrated frontends, tighten IAM policies for the new DynamoDB access, and compare the first AWS bill with what Firebase charged. I want real numbers before I call the migration done.`,
  },
  {
    slug: "week-42-review",
    title: "Week 42: Reliability and QA fixes",
    date: "2026-10-23",
    tags: ["Review"],
    excerpt: "Backfills cover every coin, QA checks fail loudly, and the backtester no longer breaks on a Plotly upgrade.",
    readTime: 2,
    body: `This week was about reliability across the CryptoPrism repos: data backfills, QA checks, scheduled workflows and one dependency clash in backtesting.

Shipped

CryptoPrism-DB-D: Merged fixes to backfill all coins and add Supertrend, Aroon, and Bollinger Bands, with atomic writes and safer defaults. I also added a monthly workflow keep-alive and enabled Claude workflows to post reviews and replies.

CryptoPrism-QA-System: Updated checks for the current RDS schema and made errors fail the run. Fixed stale imports and the SSL connection to RDS, and corrected the DMV score range to -100..100.

CryptoPrism-DB-Backtest: Pinned Plotly below version 6 to keep it compatible with vectorbt 0.28.1.

In progress

Four open PRs in CryptoPrism-DB-D and one in CryptoPrism-QA-System.`,
  },
  {
    slug: "week-43-review",
    title: "Week 43: Keeping the data fresh",
    date: "2026-10-30",
    tags: ["Review"],
    excerpt: "This week’s CryptoPrism activity was mostly automated upkeep: daily monitor banner updates and recurring news fetches.",
    readTime: 1,
    maintenanceOnly: true,
    body: `This week across CryptoPrism was mostly about keeping existing data and status information current. The activity was automated maintenance rather than new feature work.

Shipped

CryptoPrism-DB-Monitor: Seven automated commits updated the banner date daily from Oct 24 through Oct 30.

CryptoPrism-News-Fetcher: Five automated commits ran hourly news fetches across the week.

In progress

No open pull requests across these repositories.

Next week, I’ll keep the data pipelines running and look for opportunities to improve them.`,
  },
  {
    slug: "week-44-review",
    title: "Week 44: Faster pages, leaner backfills",
    date: "2026-11-06",
    tags: ["Review"],
    excerpt: "Product-page images went from 112MB to 0.9MB, and database backfills now run in bounded memory.",
    readTime: 1,
    body: `Two efficiency fixes this week. Product images on the Pune Global Group site got lighter, and database backfills now run in bounded memory.

Shipped

puneglobalgroup-website, Merged responsive WebP images, lazy-loaded carousel slides, and a click-to-enlarge viewer. Product-page image weight went from 112MB to 0.9MB.

CryptoPrism-DB-D, Merged bounded-memory execution for ratios, metrics, and core backfills.

In progress

Three open pull requests on puneglobalgroup-website.`,
  },
  {
    slug: "week-47-review",
    title: "Week 47: Fixed CI pipelines for Python 3.9 jobs",
    date: "2026-11-27",
    tags: ["Review"],
    excerpt: "Pinned Ubuntu 24.04 in two repos to restore Python 3.9 CI jobs while automated fetchers ran on schedule.",
    readTime: 1,
    body: `This week was about fixing CI pipelines across the data repos. Two repos had Python 3.9 jobs failing due to Ubuntu version changes so I pinned ubuntu-24.04 to get them running again. The rest of the activity was automated fetching and banner updates.

Shipped:
CryptoPrism-DB-D: Pinned ubuntu-24.04 for Python 3.9 jobs.
CryptoPrism-DB-H: Pinned ubuntu-24.04 for Python 3.9 jobs.

In progress:
CryptoPrism-DB-D: One open pull request.
CryptoPrism-QA-System: One open pull request.
CryptoPrism-DB-H: One open pull request.

Reflection: The week felt hopeful with focus on relaxation self-care gratitude mindfulness and nature.`,
  },
  {
    slug: "week-48-review",
    title: "Week 48: UI and data processing updates",
    date: "2026-12-04",
    tags: ["Review"],
    excerpt: "Merged UI and data processing changes across CryptoPrism and gyanmarg repositories.",
    readTime: 1,
    body: `I focused on merging UI and data processing changes this week.

Shipped:
gyanmarg: Square corners everywhere, Installed app keep the top bars clear of the iPhone status bar, Reading palettes reading aids Settings v2 navigation Library views source books better voice, Folio design light mode reading shortcuts Read twice You dashboard, Polymind revamp 10x faster lossless lessons 8 reading modes offline

In progress: none

Reflection: hopeful, relaxed, grateful, mindful, and inspired by nature.`,
  },
  {
    slug: "week-49-review",
    title: "Week 49: Signal infrastructure ships and gyanmarg launches",
    date: "2026-12-11",
    tags: ["Review"],
    excerpt: "Merged signal scheduling fixes, OHLCV backfill logic, daily Prism scoring, and a batch of gyanmarg launch features.",
    readTime: 2,
    body: `This week the signal pipeline went live with hourly regime writes, two-hour scoring cadence, and honest market health reads. The OHLCV backfill now repairs recent days instead of skipping them. gyanmarg shipped share cards, settings, badges, and week-one launch readiness alongside a content sweep that fixed 48 misplaced takeaways.

Shipped
CryptoPrism-News-Fetcher
- Put the ML_REGIME writer on a schedule

CryptoPrism-DB-D
- Fixed OHLCV to replace the last three days instead of skipping existing keys

CryptoPrism-DB-Backtest
- Added weekly backup crons that skip duplicates
- Shipped weekly signals report for week 49
- Added Prism why line, market health, and honest DMV reads to daily job
- Switched signals daily job to run every two hours
- Shipped weekly signals report for week 48
- Finalized Prism steady-slide penalty research (keep 30/50/10/10)
- Concluded signals v2 research: coin ranking does not beat random
- Built weekly analysis loop
- Launched live daily Prism score, entry window, watchlist, and model book

gyanmarg
- Improved smoke tests: quick core, parallel sections, CI on pull requests
- Fixed 48 wrong takeaways, completed own-words third pass on Mind Mastery
- Added share cards to pull new readers, plus own-words lesson rewrites
- Built iPhone-style Settings with a page per topic
- Added sign-in from top bar
- Completed week-1 launch readiness
- Added badges, share cards, and weekly leagues
- Fixed feed to record lessons a fast scroll carries past the screen

In progress
- Two open pull requests in gyanmarg

Reflection: Hopeful after a week of nature, travel, and community connection.`,
  },
  {
    slug: "week-50-review",
    title: "Week 50: upkeep week, one open PR",
    date: "2026-12-18",
    tags: ["Review"],
    excerpt: "A week of automated upkeep across the CryptoPrism repos, one commit adding this review, and one open pull request on CryptoPrism-DB-Backtest.",
    readTime: 1,
    body: `This week was mostly upkeep. CryptoPrism-News-Fetcher ran its hourly news fetches and CryptoPrism-DB-Monitor refreshed its banner date every day. No pull requests merged. The one other change was a commit to yogeshsahu-website that adds this review.

Shipped

No merged pull requests in any repo. CryptoPrism-News-Fetcher: five scheduled news fetches. CryptoPrism-DB-Monitor: eight daily banner date updates. yogeshsahu-website: one commit, chore(reviews), adding the weekly review.

In progress

One pull request is open on CryptoPrism-DB-Backtest. It has not merged yet.

Reflection: nine journal entries this week. Mood was hopeful. Themes were nature, connection, travel, community and gratitude.`,
  },
  {
    slug: "week-51-review",
    title: "Week 51: Maintenance only, no merged pull requests",
    date: "2026-12-25",
    tags: ["Review"],
    excerpt: "A maintenance only week with no merged pull requests and two open PRs.",
    readTime: 1,
    maintenanceOnly: true,
    body: `This week was maintenance only. Every commit was an automated scheduled job, and no pull requests were merged. Two pull requests remain open.

Shipped

Nothing. No pull requests were merged this week.`,
  },
];
