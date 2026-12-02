// Declarative reveals, all in the "stamp" verb: a short rise that stops firmly.
//   data-reveal            one block stamps in when it enters the viewport
//   data-reveal="rule"     a hairline draws left to right
//   data-stagger           direct children stamp in one after another (40 ms apart)
// Skipped under reduced motion; CSS keeps everything visible without JS.
import { gsap } from 'gsap';
import { DUR, EASE, STAGGER, prefersReducedMotion } from './env';

export function initReveals(root: ParentNode = document) {
  if (prefersReducedMotion()) return;

  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.set(el, { visibility: 'visible' });
    const rule = el.dataset.reveal === 'rule';
    gsap.from(el, {
      ...(rule ? { scaleX: 0, transformOrigin: 'left center' } : { y: 16, autoAlpha: 0 }),
      duration: rule ? DUR.l : DUR.m,
      ease: EASE,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    const items = [...group.children] as HTMLElement[];
    gsap.set(group, { visibility: 'visible' });
    gsap.from(items, {
      y: 14,
      autoAlpha: 0,
      duration: DUR.m,
      ease: EASE,
      stagger: parseFloat(group.dataset.stagger || '') || STAGGER,
      scrollTrigger: { trigger: group, start: 'top 88%', once: true },
    });
  });
}
