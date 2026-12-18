/**
 * Single source of truth for every scroll-driven timing on the site.
 * Tweak numbers here; components read from this file only.
 *
 * Units:
 *  - pinVh: how long a section stays pinned, in % of viewport height.
 *  - scrub: seconds the animation lags behind the scrollbar (smoothing). true = locked.
 *  - Timeline "units": each story step occupies 1 unit of its section's timeline.
 */
export const MOTION = {
  media: {
    mobile: '(max-width: 767px)',
    desktop: '(min-width: 768px)',
    reduce: '(prefers-reduced-motion: reduce)',
  },

  /** Lenis smooth scrolling (desktop wheel only; touch scrolling stays native). */
  lenis: {
    lerp: 0.1,
    wheelMultiplier: 1,
    syncTouch: false,
  },

  /** "(Process) — 03" From bare shell to keys */
  process: {
    pinVh: { desktop: 300, mobile: 200 },
    scrub: { desktop: 0.6, mobile: 0.3 },
    /** Fraction of each step spent transitioning; the rest is a hold. */
    transition: 0.6,
    /** Shell slowly settles from this scale to 1 during step 1. */
    introScale: 1.08,
    /** Final photo fades in from this scale to 1. */
    finalScale: 1.04,
    /** Furniture layers rise this many px into place (scaled by each layer's depth). */
    layerTravel: { desktop: 90, mobile: 45 },
    layerStagger: 0.08,
    /** Step label slides this many px when swapping. */
    labelShift: 40,
  },
} as const;

export type MotionConfig = typeof MOTION;
