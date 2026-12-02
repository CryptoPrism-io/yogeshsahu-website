// Page transition: the ink curtain floods from the left, like the primary button fill, then
// clears to the right over the new page.
import { gsap } from 'gsap';
import { DUR, EASE, prefersReducedMotion } from './env';

const curtain = () => document.getElementById('curtain');

export function playLeave(): Promise<unknown> {
  const c = curtain();
  if (!c) return Promise.resolve();
  if (prefersReducedMotion()) {
    return Promise.resolve(gsap.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }));
  }
  const panel = c.querySelector('.curtain__panel');
  return Promise.resolve(
    gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panel, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.m, ease: EASE })
      .fromTo(c.querySelector('.curtain__status'), { autoAlpha: 0 }, { autoAlpha: 1, duration: DUR.s }, '-=0.2'),
  );
}

export function playEnter(): Promise<unknown> {
  const c = curtain();
  if (!c) return Promise.resolve();
  if (prefersReducedMotion()) return Promise.resolve(gsap.to(c, { autoAlpha: 0, duration: 0.15 }));
  const panel = c.querySelector('.curtain__panel');
  return Promise.resolve(
    gsap.timeline()
      .to(c.querySelector('.curtain__status'), { autoAlpha: 0, duration: 0.12 })
      .to(panel, { clipPath: 'inset(0% 0% 0% 100%)', duration: DUR.l, ease: EASE })
      .set(c, { autoAlpha: 0 }),
  );
}
