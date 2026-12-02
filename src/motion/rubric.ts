// The rubric driver. One variable, `reach` (the furthest point the reader has scrolled to),
// grades every check on the page: the rail, its count and the footer verdict always agree.
// Idle input: ticker time makes the running check breathe.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion } from '@/engine';
import type { CheckState } from '@/data/rubric';

type Bound = { top: number; bottom: number };
type Mark = { state: CheckState; progress: number };

/** How far down the viewport the "reading line" sits. A section passes once it scrolls above it. */
const READ_LINE = 0.72;

export const grade = (reach: number, bounds: Bound[]): Mark[] =>
  bounds.map(({ top, bottom }) =>
    reach >= bottom ? { state: 'pass', progress: 1 }
    : reach > top ? { state: 'running', progress: (reach - top) / (bottom - top) }
    : { state: 'pending', progress: 0 });

function setState(check: HTMLElement, state: CheckState) {
  if (check.dataset.state === state) return;
  check.dataset.state = state;
  const word = check.querySelector('[data-check-status]');
  if (word) word.textContent = state;
}

export function startRubric() {
  onPage(() => {
    if (prefersReducedMotion()) return; // the server-rendered final state stands

    // Timed checks (the hero facts): pending at boot, stamped to pass in reading order.
    document.querySelectorAll<HTMLElement>('[data-check-timed]').forEach((check, i) => {
      setState(check, 'pending');
      gsap.delayedCall(0.35 + i * 0.18, () => setState(check, 'pass'));
    });

    const rail = document.querySelector<HTMLElement>('[data-rail]');
    if (!rail) return;
    const ids = [...rail.querySelectorAll<HTMLElement>('[data-check]')].map((c) => c.dataset.check!);
    // Every element that shows a check: the rail entry plus the claim line at the top of its section.
    const views = ids.map((id) => [...document.querySelectorAll<HTMLElement>(`[data-check="${id}"]`)]);
    const fills = views.map((v) => v.map((c) => c.querySelector<HTMLElement>('.check__fill')));
    const sections = ids.map((id) => document.getElementById(id));
    const count = rail.querySelector('[data-rail-count]');
    const verdict = document.querySelector<HTMLElement>('[data-verdict]');
    const verdictCount = verdict?.querySelector('[data-verdict-count]');

    let bounds: Bound[] = [];
    let reach = 0;
    let passed = -1;
    const measure = () => {
      bounds = sections.map((s) => {
        const r = s?.getBoundingClientRect();
        return r ? { top: r.top + scrollY, bottom: r.bottom + scrollY } : { top: Infinity, bottom: Infinity };
      });
    };
    const read = () => { reach = Math.max(reach, scrollY + innerHeight * READ_LINE); };

    const apply = (time: number) => {
      const marks = grade(reach, bounds);
      const breath = 0.5 + 0.5 * Math.sin(time * 2.4);
      let n = 0;
      marks.forEach((m, i) => {
        if (m.state === 'pass') n++;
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
      if (count) count.textContent = String(n);
      if (verdictCount) verdictCount.textContent = String(n);
      if (verdict) setState(verdict, n === marks.length ? 'pass' : 'running');
    };

    measure();
    read();
    apply(0);
    const off = onScroll(read);
    gsap.ticker.add(apply);
    ScrollTrigger.addEventListener('refresh', measure);
    return () => {
      off();
      gsap.ticker.remove(apply);
      ScrollTrigger.removeEventListener('refresh', measure);
    };
  });
}
