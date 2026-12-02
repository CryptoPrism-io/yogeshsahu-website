// Native scroll, published on the GSAP clock through one ScrollTrigger (no scroll listeners, no Lenis).
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type ScrollState = { y: number; direction: 1 | -1 };
const state: ScrollState = { y: 0, direction: 1 };
const listeners = new Set<(s: ScrollState) => void>();

export function initScroll() {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate(self) {
      state.y = self.scroll();
      state.direction = self.direction === -1 ? -1 : 1;
      listeners.forEach((fn) => fn(state));
    },
  });
}

export const onScroll = (fn: (s: ScrollState) => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
