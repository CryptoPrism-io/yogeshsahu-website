// The rubric driver. One variable, `reach` (the furthest point the reader has scrolled to),
// grades every check on the page: the rail, the title strip and its run bar, section claims,
// the lens claims on a case page, the count and the footer verdict always agree.
// Idle input: ticker time makes the running check breathe.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion } from '@/engine';
import type { CheckState } from '@/data/rubric';
import { passedKey } from '@/lib/case-checks';

type Bound = { top: number; bottom: number };
type Mark = { state: CheckState; progress: number };

/** How far down the viewport the "reading line" sits. A section passes once it scrolls above it. */
const READ_LINE = 0.72;
const MIN_RUN_MS = 700;
const PASS: Mark = { state: 'pass', progress: 1 };

export const grade = (reach: number, bounds: Bound[]): Mark[] =>
  bounds.map(({ top, bottom }) =>
    reach >= bottom ? PASS
    : reach > top ? { state: 'running', progress: (reach - top) / (bottom - top) }
    : { state: 'pending', progress: 0 });

/** Keeps the most checks this page has passed in this browser, so /work can show how far a case study was read. */
function remember(passed: number) {
  const key = passedKey(location.pathname.replace(/\/$|\.html$/, ''));
  try {
    if (passed > Number(localStorage.getItem(key) ?? 0)) localStorage.setItem(key, String(passed));
  } catch {
    // Storage blocked: the card simply stays pending.
  }
}

function setState(check: HTMLElement, state: CheckState) {
  if (check.dataset.state === state) return;
  check.dataset.state = state;
  const word = check.querySelector('[data-check-status]');
  if (word) word.textContent = state;
}

export function startRubric() {
  onPage(() => {
    if (prefersReducedMotion()) return; // the server-rendered final state stands

    // Every check on the page, in reading order. A check's id is the id of the element it grades:
    // a home section, a /work cluster, or <main> itself for the title strip on inner pages.
    const ids = [...new Set([...document.querySelectorAll<HTMLElement>('[data-check]')].map((c) => c.dataset.check!))];
    if (!ids.length) return;
    const views = ids.map((id) => [...document.querySelectorAll<HTMLElement>(`[data-check="${id}"]`)]);
    const fills = views.map((v) => v.map((c) => c.querySelector<HTMLElement>('.check__fill')));
    const sections = ids.map((id) => document.getElementById(id));
    // The count covers the checks the rail lists: the home rail, or the run card on a case page.
    // A case page shows it twice: in the card, and in the title strip on phones.
    const counts = document.querySelectorAll('[data-rail-count]');
    const rail = document.querySelector('[data-rail]');
    const counted = ids.map((id) => !rail || rail.querySelector(`[data-check="${id}"]`) !== null);
    const total = counted.filter(Boolean).length;
    const verdict = document.querySelector<HTMLElement>('[data-verdict]');
    const verdictCount = verdict?.querySelector('[data-verdict-count]');
    const booted = performance.now();

    let bounds: Bound[] = [];
    let reach = 0;
    let passed = -1;
    const done = new Set<number>();

    // Timed checks (the hero facts): pending at boot, stamped to pass in reading order. The section that
    // holds them passes with its last fact, so the rail never says "running" beside rows that say "pass".
    const timed = [...document.querySelectorAll<HTMLElement>('[data-check-timed]')];
    timed.forEach((check, i) => {
      setState(check, 'pending');
      gsap.delayedCall(0.35 + i * 0.18, () => {
        setState(check, 'pass');
        if (i < timed.length - 1) return;
        const owner = sections.findIndex((s) => s?.contains(check));
        if (owner >= 0) done.add(owner);
      });
    });
    const measure = () => {
      bounds = sections.map((s) => {
        const r = s?.getBoundingClientRect();
        return r ? { top: r.top + scrollY, bottom: r.bottom + scrollY } : { top: Infinity, bottom: Infinity };
      });
    };
    const read = () => { reach = Math.max(reach, scrollY + innerHeight * READ_LINE); };

    const apply = (time: number) => {
      // A page that fits on one screen still shows "running" for a beat before it passes.
      const settled = performance.now() - booted > MIN_RUN_MS;
      const marks = grade(reach, bounds).map((m, i): Mark => {
        if (done.has(i)) return PASS; // a check never un-passes, even if the page grows under it
        if (m.state !== 'pass') return m;
        if (!settled) return { state: 'running', progress: 1 };
        done.add(i);
        return m;
      });
      const breath = 0.5 + 0.5 * Math.sin(time * 2.4);
      let n = 0;
      marks.forEach((m, i) => {
        if (m.state === 'pass' && counted[i]) n++;
        views[i].forEach((check, k) => {
          setState(check, m.state);
          check.classList.toggle('is-current', m.state === 'running');
          const fill = fills[i][k];
          if (!fill) return;
          if (m.state === 'running') {
            fill.style.transform = `scaleX(${(0.12 + 0.8 * m.progress).toFixed(3)})`;
            fill.style.opacity = (0.45 + 0.55 * breath).toFixed(3);
          } else if (fill.style.transform) {
            fill.style.transform = '';
            fill.style.opacity = '';
          }
        });
      });
      if (n === passed) return;
      passed = n;
      if (counts.length) {
        counts.forEach((c) => { c.textContent = String(n); });
        remember(n);
      }
      if (verdictCount) verdictCount.textContent = String(n);
      if (verdict) setState(verdict, n === total ? 'pass' : 'running');
    };

    measure();
    read();
    apply(0);
    const off = onScroll(read);
    gsap.ticker.add(apply);
    ScrollTrigger.addEventListener('refresh', measure);
    // Accordions and filters change the page height without a resize.
    const grown = new ResizeObserver(measure);
    grown.observe(document.body);
    return () => {
      off();
      grown.disconnect();
      gsap.ticker.remove(apply);
      ScrollTrigger.removeEventListener('refresh', measure);
    };
  });
}
