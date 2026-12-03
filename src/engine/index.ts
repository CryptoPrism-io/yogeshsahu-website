// Page lifecycle on one clock. The router adapter (next.tsx) calls boot once, then
// leave → cleanup → enter around every navigation. Page code registers with onPage(fn): fn runs
// inside a gsap.context on every page, so its tweens and ScrollTriggers revert on navigation.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, registerEase } from './env';
import { initReveals } from './reveal';
import { initScroll } from './scroll';
import { playEnter, playLeave } from './transition';

export { onScroll } from './scroll';
export { DUR, EASE, STAGGER, prefersReducedMotion } from './env';

export type PageFn = () => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let ready = false;
let booted = false;

export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => { pageFns.delete(fn); };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn();
    if (typeof c === 'function') cleanups.push(c);
  });
}

function initPage() {
  const h = document.documentElement.classList;
  h.add('js', 'is-booted');
  h.toggle('motion', !prefersReducedMotion());
  ctx = gsap.context(() => initReveals(document));
  ready = true;
  pageFns.forEach(runPageFn);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

export function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  gsap.registerPlugin(ScrollTrigger);
  registerEase();
  initScroll();
  setup?.();
  initPage();
}

export const leave = (path: string) => playLeave(path);

export function cleanup() {
  if (!ready) return;
  ready = false;
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
}

export async function enter({ transition = true, scrollTop = true } = {}) {
  if (!booted) return;
  cleanup();
  if (scrollTop) {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else scrollTo(0, 0);
  }
  initPage();
  if (transition) await playEnter();
}
