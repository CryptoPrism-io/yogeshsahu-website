// Global motion, registered once on the client before the first page initialises.
import { onScroll } from '@/engine';
import { startRubric } from './rubric';

/** The nav steps aside while reading down and returns on the way up. */
function startNav() {
  const h = document.documentElement.classList;
  let last = 0;
  onScroll(({ y, direction }) => {
    h.toggle('nav-solid', y > 8);
    if (Math.abs(y - last) < 4) return;
    h.toggle('nav-away', y > 160 && direction === 1);
    last = y;
  });
}

export function setupMotion() {
  startNav();
  startRubric();
}
