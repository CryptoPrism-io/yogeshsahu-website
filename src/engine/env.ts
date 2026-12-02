import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// One easing family for the whole site: the "stamp" settle from the design doc.
export const EASE = 'stamp';
export const DUR = { s: 0.22, m: 0.42, l: 0.7 } as const;
export const STAGGER = 0.04;

let registered = false;
export function registerEase() {
  if (registered) return;
  registered = true;
  gsap.registerPlugin(CustomEase);
  CustomEase.create(EASE, 'M0,0 C0.2,0.7 0.1,1 1,1');
}
