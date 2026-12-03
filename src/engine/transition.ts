// Page transition: the ink curtain floods from the left, like the primary button fill, then
// clears to the right over the new page. It names where it is going and runs a check on it:
// pending while the curtain closes, running once it has.
import { gsap } from 'gsap';
import { DUR, EASE, prefersReducedMotion } from './env';

const curtain = () => document.getElementById('curtain');

function setCheck(c: HTMLElement, state: 'pending' | 'running') {
  const check = c.querySelector<HTMLElement>('[data-curtain-check]');
  const word = c.querySelector('[data-curtain-word]');
  if (check) check.dataset.state = state;
  if (word) word.textContent = state;
}

export function playLeave(path: string): Promise<unknown> {
  const c = curtain();
  if (!c) return Promise.resolve();
  c.hidden = false;
  const dest = c.querySelector('[data-curtain-path]');
  if (dest) dest.textContent = path;
  setCheck(c, 'pending');
  if (prefersReducedMotion()) {
    setCheck(c, 'running');
    return Promise.resolve(gsap.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }));
  }
  const panel = c.querySelector('.curtain__panel');
  return Promise.resolve(
    gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panel, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.m, ease: EASE })
      .fromTo(c.querySelector('.curtain__status'), { autoAlpha: 0 }, { autoAlpha: 1, duration: DUR.s }, '-=0.32')
      .call(() => setCheck(c, 'running'), [], '-=0.1'),
  );
}

export function playEnter(): Promise<unknown> {
  const c = curtain();
  if (!c) return Promise.resolve();
  // Between transitions the curtain is out of the layout, so nothing hidden sits on the page.
  const hide = () => { c.hidden = true; };
  if (prefersReducedMotion()) return Promise.resolve(gsap.to(c, { autoAlpha: 0, duration: 0.15, onComplete: hide }));
  const panel = c.querySelector('.curtain__panel');
  return Promise.resolve(
    gsap.timeline()
      // "running" stays up for a beat so it can be read before the curtain clears.
      .to(c.querySelector('.curtain__status'), { autoAlpha: 0, duration: 0.12, delay: 0.14 })
      .to(panel, { clipPath: 'inset(0% 0% 0% 100%)', duration: DUR.l, ease: EASE })
      .set(c, { autoAlpha: 0 })
      .call(hide),
  );
}
