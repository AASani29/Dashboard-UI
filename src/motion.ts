/** Shared animation timings: calm, 200–600 ms, no bounce. */
import type { Transition } from 'framer-motion';

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const DUR = {
  fast: 0.2,
  base: 0.35,
  slow: 0.5,
  page: 0.55,
} as const;

/** Tile → page expansion (and back). Tween, never a spring, so nothing overshoots. */
export const PAGE_MS = DUR.page * 1000;
export const PAGE_LAYOUT: Transition = { duration: DUR.page, ease: EASE_IN_OUT };

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};
