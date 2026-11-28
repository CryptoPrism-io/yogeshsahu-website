# yogeshsahu.xyz v-next: FDE / LLM-eval repositioning + landing rebuild

Date: 2026-11-28 · Branch: `profile/now-2026-11` · Source brief: `~/job-push/website/SUPERPROMPT.md`

## Intent

Yogesh is running a 75-day push (28 Nov 2026 → ~11 Feb 2027) for remote, part-time, async contracts
($25–75/hr) at AI-data / LLM-training companies, as a Forward Deployed Engineer or LLM training /
evaluation lead. Recruiters and platform reviewers click through from his resume. In 10 seconds they
must see **who he is now, the proof, and how to hire him**. Today the site says "Fractional CTO",
says nothing about Turing, and hides the way to hire him.

## Goals

1. Landing passes the 10-second recruiter test at 1280px and 375px.
2. Turing (Nov 2025 – Nov 2026) is the lead story, told with resume wording.
3. One clear primary action everywhere: **Hire me** → Work-with-me window (resume, email, LinkedIn, GitHub).
4. Fix the design flaws found in the 28 Nov critique (below).

## Non-goals

- No new colour palette, fonts or visual language. Terracotta + desktop-OS metaphor stay.
- No changes to `/investors`, `/resources`, `/founders` beyond removing them from landing focus.
- No rate shown anywhere. No deploy, no push to main, no merge.

## Anti-goals (failure even if it "works")

- Any Turing client or internal name on the site (grep in hard rules must stay clean).
- Any number not in the resume / superprompt fact list, or any made-up logo or testimonial.
- ADHD written as a disclaimer instead of a strength.
- A landing where the "hire" path still needs a hover or a dock guess.

## Design flaws to fix (critique, 28 Nov)

| # | Flaw | Fix in this version |
|---|------|---------------------|
| 1 | Positioning is "Fractional CTO"; no Turing | New identity copy (below) |
| 2 | CTA is a typewriter `WORK▋` button; no hire path | Static "Hire me" primary + "See the work" secondary |
| 3 | GlyphPanel takes ~55% of the screen for 3 words | Replace with a slim nav strip; identity panel becomes the centre |
| 4 | Dock overlaps the bottom of the identity panel | Panel height reserves dock space |
| 5 | Dock icons unlabeled | Always-visible short labels under dock icons |
| 6 | Conflicting/noisy numbers (1B+/day vs 72 PB+, 2M+ LOC vs 2M+ reach) | Landing shows only 3 proof numbers; drop 72 PB+, 2M+ LOC, 2M+ reach, 6+ apps from landing |
| 7 | Proof is crypto-heavy | Lead proof is Turing; crypto moves under "Before Turing" |
| 8 | Phone: name/photo/stats overflow right edge; empty space below | Rebuild MobileHome hero to the same content; verify with real 375px emulation |
| 9 | `/work` has no AI-eval work; empty card image; investor CTA first | New cluster first; fix/hide empty card; investor link moves to footer |
| 10 | Experience is buried as tab 4 of the "Contact" window; "Work With Me" tab is the paid diagnostic | Experience gets its own window; Work-with-me tab is the new hire content, diagnostic moves below |
| 11 | Orphaned files: `MenuBar.tsx`, `ProjectsWindow.tsx` | Delete both (verified nothing imports them) |

## Approaches considered

- **A. Content only:** superprompt as written + small fixes. Fast, but flaws 3, 5, 8 remain and the landing still fails the 10-second test.
- **B. Content + rebuilt landing (chosen by Yogesh):** keep the desktop look; the identity panel becomes the full-width centre with 3 proofs and "Hire me"; nav shrinks to a strip; windows still open from the dock.
- **C. Two front doors:** plain recruiter page + desktop behind "Explore". Most legible, but loses the site's identity and doubles the surfaces to maintain.

## Design

### Desktop landing (≥1024px)

```
┌ YS. ───────── Work · Experience · Capabilities · Terminal ───── ● Open to contracts ┐
│                                                                                   │
│   ┌──────────────────────────────────────────────────────────────┐                │
│   │ FORWARD DEPLOYED ENGINEER · LLM TRAINING & EVALUATION LEAD    │  [photo]       │
│   │ YOGESH SAHU                                                   │                │
│   │ ADHD brain: hyperfocus, fast pattern-finding. I led delivery  │                │
│   │ of 10,000+ LLM-training tasks for frontier AI labs at Turing. │                │
│   │ Turing · Times of India · Barclays                            │                │
│   │ ───────────────────────────────────────────────────────────── │                │
│   │ 10,000+ tasks │ $30M+ engagements │ 50,000+ criteria audited  │                │
│   │ [ Hire me → ]   [ See the work ]   resume.pdf ↓               │                │
│   │ ── Before Turing (compact): CryptoPrism 1B+/day · ToI · Isha  │                │
│   └──────────────────────────────────────────────────────────────┘                │
│                                                                                   │
│        [Hire] [Experience] [About] [Capabilities] [Terminal] | in  gh  ✉           │
└───────────────────────────────────────────────────────────────────────────────────┘
```

- Identity panel: centred, max ~880px wide, height = viewport minus top strip minus dock (no overlap).
- Nav strip replaces `GlyphPanel` (top bar, mono uppercase, existing `TopNav` reused/extended).
- Primary button "Hire me" opens the Work-with-me window. Secondary "See the work" → `/work#ai-training-evaluation`.
- Count-up animation on the 3 numbers may stay; typewriter CTA goes.
- Desktop icons on the surface: none new beyond what fits; dock is the launcher.

### Copy (source of truth: resume `~/job-push/resume/Yogesh-Sahu-FDE-2026-11.html`)

- Tagline: "Forward Deployed Engineer · LLM Training & Evaluation Lead".
- Title: "Yogesh Sahu: Forward Deployed Engineer & LLM Evaluation Lead". Meta/OG description rewritten to match.
- Opening line leads with ADHD as strength, then Turing proof.
- Credibility line: Turing · Times of India · Barclays.
- Availability: "Open to part-time remote contracts, {CURRENT_MONTH_YEAR}".

### Single content source

`LaunchDeck.tsx` (850 lines) and `MobileHome.tsx` (898 lines) duplicate identity copy. Add
`src/data/profile.ts` (tagline, opening line, credibility list, 3 proofs, links, availability) and have
both read from it, so desktop and phone can't drift. (Builder's call how far to refactor beyond the hero.)

### Windows

- **Work with me** (new tab content replacing "offer" in `EngageWindow`, and `hire` is the dock/terminal entry
  that opens `contact` on that tab): what I do / how I work (remote, async, part-time; UTC+7 now, then IST) /
  open to (FDE, delivery lead, eval lead, expert reviewer) / buttons: resume PDF, email
  `yogesh.sahu@cryptoprism.io`, LinkedIn, GitHub. The paid diagnostic sits below as a secondary section.
- **Experience:** its own window and dock item (still reachable as a tab). Turing entry on top, brand-neutral.
- **About:** Turing-first bio, "How my brain works" block, four beliefs kept.
- **Capabilities:** fourth domain "LLM Training & Evaluation" with 2–3 proofs linking to the new case studies.
- **Terminal:** `whoami`, `about` updated; new `hire` command opens Work-with-me.
- Dock order: Hire, Experience, About, Capabilities, Terminal, Resources | LinkedIn, GitHub, email.
  Instagram/CryptoPrism/Trinetry social links leave the dock (they're off-message for recruiters).

### Phone (<768px)

Same order as desktop panel: tagline → name + photo (photo fits inside 375px) → opening line →
3 proofs (stack or 3 columns that fit 375px) → "Hire me" (full width, sticky at the bottom once scrolled) →
Experience summary → links. No horizontal overflow at 375px.

### `/work`

- New cluster "AI training & evaluation" shown first, with 3 anonymised case studies in
  `src/data/case-studies/`: grading at scale, hardening RL tasks, delivery engine. Each: problem → method →
  result → what it shows. Only the approved numbers.
- Case studies have no screenshots: use a typographic cover (no empty image boxes). Fix the existing empty card the same way.
- "Explore Resources (8.6K+ investors)" button moves from the header to the page footer.
- Cluster labels drop the "Cluster A/C" codes in visible text.

### Resume

Replace `public/yogesh-sahu-cv.pdf` with `~/job-push/resume/Yogesh-Sahu-FDE-2026-11.pdf`.

## Constraints / hard rules

- Branch `profile/now-2026-11`; small commits; no deploy, no push to main, no merge.
- Grep checks from the superprompt (internal names, client names) clean before every commit.
- Rounded numbers only, only the listed ones.
- No PyPI-style unpinned installs; `npm ci` from the existing lockfile only.
- Verify: `npm run build` clean; Playwright screenshots at 375 and 1280 (landing, Work-with-me, Experience,
  About, one case study); `curl -sI -L` 200 on every new link (LinkedIn by hand); 10-second recruiter read on the phone shot.

## Left to the builder

- Exact spacing, type sizes and motion within the existing type scale.
- Whether the nav strip extends `TopNav` or is new.
- How much of `LaunchDeck`/`MobileHome` to delete vs refactor, as long as both read from `profile.ts`.
- Case-study block mix (stats/flow/callout/prose) within `types.ts`.

## Calls made after builder check (Claude's calls, Yogesh to confirm)

- **Phone "Hire me" target:** an in-page `#hire` section on `MobileHome` (no new route). It renders the same
  Work-with-me content as the desktop window from `src/data/profile.ts`.
- **Hire action beyond landing:** `/work` header and the end of each `/projects/[slug]` page get a small
  "Hire me" link to `/#hire` (desktop: opens the Work-with-me window on load when hash is `#hire`).
- **Contact window:** becomes a focused "Work with me" window with tabs Work with me · Credentials · Contact.
  About and Experience leave its tabs because they are now their own windows.
- **"Before Turing" line:** text only, no number. The landing shows exactly 3 numbers.
- **Case-study depth (Yogesh chose A):** about 150 words each, resume-level. Problem → method → result → what it shows,
  using only resume facts and generic method language. No internal process, tool or client detail.
