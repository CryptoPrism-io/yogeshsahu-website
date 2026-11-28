# Design audit → Kano priorities (2026-11-28)

Sources: Hallmark (sloplint static + render, 345 FAIL / 103 REFLEX / 20 WARN), Impeccable (critique + audit),
UI UX Pro Max (local search + checklist), Vercel web-design-guidelines + ui-skills (baseline-ui, fixing-accessibility,
fixing-metadata, fixing-motion-performance). Run read-only against the local build of branch `profile/now-2026-11`.

Kept by the owner's choice, against an audit: terracotta ground; desktop-OS windows with title bars (Hallmark 47a);
ADHD-first opening line (owner's brief; Impeccable #9 suggested moving it).

## Must-be (absence makes the site feel broken; fix all)

| # | Finding | Sources |
|---|---|---|
| M1 | Contrast: teal CTA 3.88:1, accent small text 4.16:1, nav on terracotta 2.82:1, mobile hero meta 2.4–2.9:1 | all four |
| M2 | Focus ring invisible on terracotta (1.1:1); `all: unset` buttons have none | all four |
| M3 | Windows are not dialogs; focus never moves in | Impeccable, UUPM, Vercel |
| M4 | Identity panel hides half its content with no scrollbar or cue | all four |
| M5 | `/work` content hidden at rest until scrolled (64% of text) | Hallmark |
| M6 | Every page's canonical points to the homepage | Vercel |
| M7 | Text under 12px everywhere (8–10.5px labels) | Hallmark, UUPM, Impeccable |
| M8 | JS motion ignores reduced-motion (count-ups, window springs) | Vercel, Hallmark |
| M9 | Phones receive the desktop first, then swap (layout shift) | UUPM |
| M10 | No skip link; mobile home has no `<main>`; section titles are spans | Vercel, UUPM |
| M11 | `h-screen` on scrolling pages (iOS toolbar cuts content) | Vercel |
| M12 | No share image; subpage Twitter cards reuse homepage text | Vercel |
| M13 | Tap targets under 24px (text buttons, breadcrumbs) | UUPM, Vercel |

## Performance (better is linearly better; fix all)

| # | Finding | Sources |
|---|---|---|
| P1 | Four font families, 17 weights, 16–30 size/weight pairs per page → Sora / Work Sans / mono-for-figures, one scale | all four |
| P2 | One primary CTA colour: accent-strong; teal only for availability | Impeccable, UUPM |
| P3 | Too many words above the fold; hero stacks 6 blocks | Hallmark, Impeccable |
| P4 | Duplicate chrome: top nav repeats the dock; Hire shown 3× | Hallmark, Impeccable |
| P5 | Same numbers repeated across hero, windows, cards, case page | Hallmark |
| P6 | Two name lockups (desktop caps vs mobile serif+caps with hard shadows) | Impeccable, UUPM, Hallmark |
| P7 | Case page: dead space, "YS. \| PYTHON" pill, numbered lens, mixed widths | Impeccable, Hallmark |
| P8 | Wrapped uppercase h1 at line-height 0.92 | Hallmark |
| P9 | Brand icons from an unpinned CDN branch, no size/lazy | Vercel |
| P10 | Title format inconsistent; no theme-color or touch icon | Vercel |

## Reverse (present and actively hurting; remove)

| # | Finding | Sources |
|---|---|---|
| R1 | Tracked-caps mono labels and eyebrows (~300 hits) | Hallmark, Impeccable |
| R2 | Arrows glued to labels; middle-dot strings; em dashes in copy | Hallmark |
| R3 | Live clock and pulsing status dot | Hallmark, Impeccable |
| R4 | Dot grid and radial washes over the terracotta | Hallmark, Impeccable |
| R5 | Staggered entrance animations and count-ups on the hero | UUPM, Impeccable |
| R6 | Corner flags and "N chapters" badge colliding with numbers on cards | Impeccable, Hallmark |
| R7 | Empty flask tiles in the Projects window | Hallmark |

## Attractive (delighters; do where cheap)

| # | Finding |
|---|---|
| A1 | Themed thin scrollbar + bottom fade + "Experience and projects" cue on the panel |
| A2 | A designed 1200×630 share card in the site palette |
| A3 | `text-wrap: balance` on heads, `pretty` on body |

## Indifferent (internal; fix only when touching the file)

Two token systems; raw hex in components; `transition: all` (fixed anyway).
