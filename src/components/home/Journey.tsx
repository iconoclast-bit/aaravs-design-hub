import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectByKey, projectMeta } from '@/assets/portfolio';
import { gsap } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';

/**
 * A walk through a home, driven by the scroll: the screen holds still while
 * you scroll, the camera pushes into each room, and the next room opens
 * through an arched doorway in the middle of the frame. Scrolling back walks
 * you back out. People who ask for reduced motion get the rooms as a list.
 */
const rooms = [
  { word: 'Arrive', key: 'a5' },
  { word: 'Foyer', key: 'a4' },
  { word: 'Living', key: 'a1' },
  { word: 'Dining', key: 'living-dining' },
  { word: 'Rest', key: 'd3' },
].map((r) => ({ ...r, p: projectByKey(r.key) }));

const pad = (n: number) => String(n).padStart(2, '0');

// Clip shapes, all with the same number of values so they tween cleanly.
const isPhone = () => window.matchMedia(MOTION.media.mobile).matches;
const archStart = () =>
  isPhone() ? 'inset(24% 14% 16% 14% round 999px 999px 0px 0px)' : 'inset(20% 35% 12% 35% round 999px 999px 0px 0px)';
const archDoor = () =>
  isPhone() ? 'inset(40% 36% 26% 36% round 999px 999px 0px 0px)' : 'inset(42% 45% 22% 45% round 999px 999px 0px 0px)';
const FULL = 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)';

const Journey = () => {
  const root = useRef<HTMLElement>(null);
  const [still] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOTION.media.reduce).matches,
  );

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || still) return;
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>('[data-room]');
      const labels = gsap.utils.toArray<HTMLElement>('[data-label]');
      const bars = gsap.utils.toArray<HTMLElement>('[data-bar]');

      gsap.set(layers[0], { clipPath: archStart() });
      gsap.set(layers[0].querySelector('img'), { scale: 1.25 });
      layers.slice(1).forEach((l) => {
        gsap.set(l, { clipPath: archDoor(), autoAlpha: 0 });
        gsap.set(l.querySelector('img'), { scale: 1.35 });
      });
      gsap.set(labels, { yPercent: 110, opacity: 0 });
      gsap.set(bars, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('[data-journey-meta]', { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * (rooms.length + 0.6)}`,
          pin: '[data-stage]',
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step inside: the first room opens from an arch to the full frame.
      tl.to(layers[0], { clipPath: FULL, duration: 1, ease: 'power2.inOut' }, 0)
        .to(layers[0].querySelector('img'), { scale: 1, duration: 1 }, 0)
        .to('[data-journey-title]', { opacity: 0, y: -60, duration: 0.6 }, 0)
        .to('[data-journey-meta]', { opacity: 1, duration: 0.3 }, 0.6)
        .to(labels[0], { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.5)
        .to(bars[0], { scaleX: 1, duration: 1 }, 0.5);

      // Then room by room: push in, and the next one opens through a doorway.
      layers.slice(1).forEach((layer, n) => {
        const i = n + 1;
        const at = 1.5 + n * 1.25;
        tl.to(layers[i - 1].querySelector('img'), { scale: 1.3, duration: 1, ease: 'power1.in' }, at)
          .to(layer, { autoAlpha: 1, duration: 0.15 }, at)
          .to(layer, { clipPath: FULL, duration: 0.9, ease: 'power2.inOut' }, at + 0.25)
          .to(layer.querySelector('img'), { scale: 1, duration: 1 }, at + 0.25)
          .to(labels[i - 1], { yPercent: -110, opacity: 0, duration: 0.4, ease: 'power2.in' }, at + 0.25)
          .to(labels[i], { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, at + 0.6)
          .to(bars[i], { scaleX: 1, duration: 1 }, at + 0.25);
      });
      tl.to({}, { duration: 0.4 });
    }, el);
    return () => ctx.revert();
  }, [still]);

  if (still) {
    return (
      <section aria-labelledby="journey-title" className="band bg-night text-night-ink on-night">
        <div className="shell">
          <h2 id="journey-title" className="title">Step inside a home we built</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {rooms.map((r) => (
              <li key={r.key}>
                <img src={r.p.src} alt={r.p.title} loading="lazy" className="photo aspect-[4/3] rounded-xl" />
                <p className="mt-3 font-serif text-serif-md">{r.word}</p>
                <p className="text-sm text-night-ink-2">{r.p.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} aria-labelledby="journey-title" className="on-night relative bg-night text-night-ink">
      <div data-stage className="relative h-[100svh] overflow-hidden">
        {rooms.map((r, i) => (
          <div key={r.key} data-room className="absolute inset-0 will-change-[clip-path]" style={{ zIndex: i + 1 }}>
            <img
              src={r.p.src}
              alt={r.p.title}
              loading={i < 2 ? 'eager' : 'lazy'}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
          </div>
        ))}

        {/* scrim so the words stay readable over any room */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/3 bg-gradient-to-t from-night/85 via-night/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-40 bg-gradient-to-b from-night/50 to-transparent" />

        <div data-journey-title className="absolute inset-x-0 top-24 z-30 px-6 text-center md:top-28">
          <p className="text-sm text-night-ink-2">Scroll to walk through</p>
          <h2 id="journey-title" className="title mt-2">Step inside a home we built</h2>
        </div>

        <div className="shell absolute inset-x-0 bottom-0 z-30 pb-28 md:pb-14">
          <div className="flex items-end justify-between gap-8">
            <div className="relative min-h-[1.2em] flex-1 font-serif text-[clamp(4rem,13vw,12rem)] leading-[0.9]">
              {rooms.map((r, i) => (
                <div key={r.key} className="absolute bottom-0 left-0 overflow-hidden pb-[0.1em]">
                  <div data-label>
                    <p className="mb-4 font-sans text-sm text-night-ink lining-nums tabular-nums">
                      {pad(i + 1)} / {pad(rooms.length)} · {r.p.title}
                      {projectMeta(r.p) ? `, ${projectMeta(r.p)}` : ''}
                    </p>
                    <p aria-hidden="true">{r.word}</p>
                  </div>
                </div>
              ))}
            </div>
            <div data-journey-meta className="hidden shrink-0 flex-col items-end gap-4 pb-4 md:flex">
              <div className="flex gap-2" aria-hidden="true">
                {rooms.map((r) => (
                  <span key={r.key} className="h-px w-10 overflow-hidden bg-night-ink/25">
                    <span data-bar className="block h-full w-full bg-night-ink" />
                  </span>
                ))}
              </div>
              <Link to="/gallery" className="btn btn-night-secondary btn-sm">See every project</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
