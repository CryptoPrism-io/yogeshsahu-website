# FDE / LLM-eval repositioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-point yogeshsahu.xyz to "Forward Deployed Engineer · LLM Training & Evaluation Lead" and rebuild the landing so a recruiter sees who, proof and "Hire me" in 10 seconds.

**Architecture:** One content source (`src/data/profile.ts`) feeds the desktop identity panel, the phone home, the Work-with-me window and metadata. The desktop landing drops `GlyphPanel` for a slim top strip; the identity panel centres above a labelled dock. New case studies plug into the existing `case-studies` registry as cluster D.

**Tech Stack:** Next.js 16 (static export), React 19, Tailwind 4, Framer Motion, Playwright (devDependency) for screenshots.

**Spec:** `docs/superpowers/specs/2026-11-28-fde-repositioning-design.md`

## Global Constraints

- Branch `profile/now-2026-11`; small commits; no deploy, no push to main, no merge.
- Before every commit both greps return nothing:
  `grep -rinwE 'EKW|SVC|Harbor|obi-rl-gym|CEOBench|Shannon|Data OS|Andrew|Ajay|Khiem|Shyam|GLM|rewardkit' src public`
  `grep -rnwE 'Perplexity|Anthropic|Meta AI|DeepMind|OpenAI' src public`
- Numbers allowed: 10,000+ tasks, $30M+ engagements, 1,000+ task packages, 50,000+ grading criteria, plus existing pre-Turing facts from the resume. Landing shows exactly 3: 10,000+ / $30M+ / 50,000+.
- Tagline exactly: `Forward Deployed Engineer · LLM Training & Evaluation Lead`. Title exactly: `Yogesh Sahu: Forward Deployed Engineer & LLM Evaluation Lead`.
- Email `yogesh.sahu@cryptoprism.io`; LinkedIn `https://www.linkedin.com/in/yogeshsahu-/`; GitHub `https://github.com/CryptoPrism-io`; resume `/yogesh-sahu-cv.pdf`.
- No rate shown. Terracotta tokens and existing fonts only.
- Install with `npm ci` from the existing lockfile only.

## Review Focus

1. 375px phone width: no element wider than the viewport (`document.documentElement.scrollWidth <= 375`). Pinned in Task 7.
2. 1280×720 laptop: identity panel bottom does not overlap the dock's top. Pinned in Task 7.
3. Direct visit to `/#hire` on desktop opens the Work-with-me window; on phone scrolls to `#hire`. Pinned in Task 7.
4. Terminal `hire` with any casing/whitespace (`  HIRE `) opens Work-with-me. Pinned in Task 5 manual check.
5. Old deep links still work: `/work`, `/investors`, `/resources`, `/founders`, `/projects/<old-slug>` build and return 200. Pinned in Task 7.

---

### Task 0: Baseline

- [ ] `npm ci`, `npx playwright install chromium` (if no browser cached).
- [ ] `scripts/shots.mjs <baseUrl> <outDir>`: Playwright script; for each of 1280×800 and 375×812 capture `/`, `/#hire`, `/work`, one case study; on desktop also open windows by clicking dock items "Work with me", "Experience", "About". Writes PNGs + `checks.json` with `scrollWidth`, panel/dock rects.
- [ ] Run against `https://yogeshsahu.xyz` → `screenshots/before/`.

### Task 1: Content source + metadata + resume

**Files:** Create `src/data/profile.ts`; modify `src/app/layout.tsx`, `src/lib/availability.ts`, `src/app/sitemap.ts` (only if it carries titles); replace `public/yogesh-sahu-cv.pdf`.

**Produces:** `PROFILE: { name, tagline, opener: string; credibility: string[]; proofs: {value: string; label: string}[] (len 3); beforeTuring: string; links: {resume, email, linkedin, github}; hire: { whatIDo: string[]; howIWork: string[]; openTo: string[] } }`, `AVAILABILITY_LINE: string` = `Open to part-time remote contracts, ${CURRENT_MONTH_YEAR}`.

- [ ] Write `profile.ts` with resume wording. Opener leads with ADHD as strength, then Turing proof.
- [ ] Title/description/OG/Twitter in `layout.tsx` from the spec.
- [ ] `cp ~/job-push/resume/Yogesh-Sahu-FDE-2026-11.pdf public/yogesh-sahu-cv.pdf`.
- [ ] Build passes; greps clean; commit.

### Task 2: Desktop landing rebuild

**Files:** Modify `src/components/landing/LaunchDeck.tsx` (rewrite to centred panel), `src/app/page.tsx` (drop `GlyphPanel`, add `#hire` hash → `openWindow("contact")`), `src/components/layout/TopNav.tsx` (slim strip: Work, Experience, Capabilities, Terminal + availability dot). Delete `GlyphPanel.tsx` if unused afterwards.

**Consumes:** `PROFILE`, `AVAILABILITY_LINE`.

- [ ] Panel: tagline, name, photo, opener, credibility, 3 proofs (count-up OK), buttons "Hire me" (opens `contact`) / "See the work" (`/work#ai-training-evaluation`) / resume link, compact "Before Turing" text line. No typewriter.
- [ ] Panel `max-height: calc(100vh - topStrip - dockHeight - gaps)`; centred, max-width ~880px.
- [ ] Build; commit.

### Task 3: Dock + windows wiring

**Files:** `src/data/window-configs.tsx`, `src/components/desktop/Dock.tsx`, `src/components/windows/EngageWindow.tsx`. Delete `MenuBar.tsx`, `ProjectsWindow.tsx`.

- [ ] Window configs: `contact` titled "Work with me"; new `experience` window (renders `ExperienceWindow`); order Hire(contact), Experience, About, Capabilities, Terminal, Resources.
- [ ] Dock shows a short visible label under every icon. Social links reduced to LinkedIn, GitHub, email.
- [ ] `EngageWindow` tabs: Work with me · Credentials · Contact; default tab Work with me.
- [ ] Build; commit.

### Task 4: Window content

**Files:** Create `src/components/windows/WorkWithMe.tsx`; modify `ExperienceWindow.tsx`, `AboutWindow.tsx`, `DiagnosticWindow.tsx` (rendered under Work with me as secondary), `src/data/capabilities.ts`, `src/data/domain-graph.ts`, `CapabilityGraphWindow.tsx` (if it hardcodes 3 domains).

- [ ] `WorkWithMe`: what I do / how I work / open to / four buttons, from `PROFILE`. Diagnostic below a divider.
- [ ] Experience: Turing entry first, brand-neutral icon; others kept.
- [ ] About: Turing-first bio; "How my brain works" block; four beliefs kept.
- [ ] Capabilities: 4th domain "LLM Training & Evaluation" with the 7 skills from the spec and proofs linking to Task 6 slugs.
- [ ] Build; greps; commit.

### Task 5: Terminal

**Files:** `src/components/windows/TerminalWindow.tsx`.

- [ ] `whoami`, `about` text from `PROFILE`; new `hire` command → `onOpen("contact")`; listed in `help`. Input trimmed + lowercased.
- [ ] Build; commit.

### Task 6: Case studies + /work

**Files:** Create `src/data/case-studies/{grading-at-scale,rl-task-hardening,llm-delivery-engine}.ts`; modify `case-studies/index.ts`, `clusters.ts` (D = "AI training & evaluation", order 0), `src/lib/projects.ts`, `src/components/work/CaseCard.tsx` (typographic cover when no image), `WorkPageHeader.tsx` (Hire me link, investors button → footer), `ClusterSection.tsx` (hide "Cluster X" codes, add `id` anchor), `src/app/projects/[slug]/page.tsx` (Hire me link at end).

- [ ] Each case study ~150 words: problem → method → result → what it shows; resume facts only, generic method words.
- [ ] Build (generates all `/projects/*`); greps; commit.

### Task 7: Phone home + verification

**Files:** `src/components/landing/MobileHome.tsx`.

- [ ] Hero from `PROFILE`; photo inside viewport; 3 proofs fit 375px; full-width sticky "Hire me" → `#hire` section rendering `WorkWithMe` content.
- [ ] `npm run build` clean; serve `out/` locally; `node scripts/shots.mjs http://localhost:PORT screenshots/after`; assert `scrollWidth <= 375`, panel bottom ≤ dock top, `/#hire` opens window.
- [ ] `curl -sI -L` 200 on resume, GitHub, email-free links; old routes 200 locally.
- [ ] Before/after HTML page at `screenshots/compare.html`, opened in Chrome. Greps clean; commit.
