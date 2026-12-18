import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, preloadImages } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * (Process) — 03 · From bare shell to keys
 * One room builds itself in four steps. Every image is shot/rendered from the
 * SAME camera angle and exported at the same size, so the layers line up.
 * Replace the placeholder files in /public/process/ with real ones (same names).
 */
const ASSETS = {
  shell: '/process/01-shell.webp',
  render: '/process/02-render.webp',
  // Full-frame transparent PNG/WebP layers, back-to-front. depth: 0 = far, 1 = near.
  layers: [
    { src: '/process/03-layer-rug.webp', depth: 0.6, from: 'below' },
    { src: '/process/03-layer-sofa.webp', depth: 0.8, from: 'below' },
    { src: '/process/03-layer-table.webp', depth: 1, from: 'below' },
    { src: '/process/03-layer-decor.webp', depth: 0.4, from: 'below' },
    { src: '/process/03-layer-pendant.webp', depth: 0.5, from: 'above' },
  ],
  final: '/process/04-final.webp',
} as const;

const STEPS = [
  { word: 'Shell.', caption: 'Site survey of the bare shell — walls, light, services, possibilities.' },
  { word: 'Vision.', caption: 'Photoreal 3D renders, so you walk the room before a single tile is laid.' },
  { word: 'Build.', caption: 'Joinery, lighting and furniture installed by our own crews, to the millimetre.' },
  { word: 'Keys.', caption: 'A finished home, styled and handed over. You just bring the people.' },
];

const ALL_SRCS = [ASSETS.shell, ASSETS.render, ...ASSETS.layers.map((l) => l.src), ASSETS.final];

const Eyebrow = () => (
  <span className="text-[10px] uppercase tracking-[0.4em] text-cream/60">(Process) — 03</span>
);

const Heading = ({ className = '' }: { className?: string }) => (
  <h2
    className={`font-serif font-light leading-[1.05] tracking-tight text-cream ${className}`}
    style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.75rem)' }}
  >
    From bare shell <span className="italic text-bronze">to keys.</span>
  </h2>
);

/** Static version for prefers-reduced-motion: the four stages side by side. */
const ProcessStatic = () => (
  <section id="process" className="section-padding bg-charcoal text-cream">
    <div className="container mx-auto">
      <Eyebrow />
      <Heading className="mt-4 mb-12" />
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {STEPS.map((s, i) => (
          <li key={s.word}>
            <div className="relative aspect-[16/10] overflow-hidden bg-cream/5">
              {i === 0 && <img src={ASSETS.shell} alt="Bare shell site" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
              {i === 1 && <img src={ASSETS.render} alt="3D render" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
              {i === 2 && (
                <>
                  <img src={ASSETS.render} alt="Furniture and lighting installed" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  {ASSETS.layers.map((l) => (
                    <img key={l.src} src={l.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  ))}
                </>
              )}
              {i === 3 && <img src={ASSETS.final} alt="Finished room" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
            </div>
            <p className="mt-4 text-xs text-cream/40 tabular-nums">0{i + 1}</p>
            <h3 className="font-serif font-light text-3xl md:text-4xl">
              The <span className="italic text-bronze">{s.word}</span>
            </h3>
            <p className="mt-2 max-w-sm text-sm font-light text-cream/60">{s.caption}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const ProcessPinned = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const cfg = MOTION.process;
    const T = cfg.transition;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    mm.add({ mobile: MOTION.media.mobile, desktop: MOTION.media.desktop }, (ctx) => {
      const { mobile } = ctx.conditions as { mobile: boolean };
      const pinVh = mobile ? cfg.pinVh.mobile : cfg.pinVh.desktop;
      const travel = mobile ? cfg.layerTravel.mobile : cfg.layerTravel.desktop;

      const labels = q('[data-step-label]');
      const captions = q('[data-step-caption]');
      const nums = q(mobile ? '[data-step-num-m]' : '[data-step-num]');
      const progress = q(mobile ? '[data-progress-m]' : '[data-progress]');
      const layers = q('[data-layer]');

      // Initial state
      gsap.set(q('[data-shell]'), { scale: cfg.introScale, transformOrigin: '50% 60%' });
      gsap.set(q('[data-wipe-outer]'), { xPercent: -100 });
      gsap.set(q('[data-wipe-inner]'), { xPercent: 100 });
      layers.forEach((l) => {
        const depth = Number(l.dataset.depth);
        const dir = l.dataset.from === 'above' ? -1 : 1;
        gsap.set(l, { y: dir * travel * (0.5 + depth), opacity: 0 });
      });
      gsap.set(q('[data-final]'), { opacity: 0, scale: cfg.finalScale });
      gsap.set([...labels.slice(1), ...captions.slice(1)], { opacity: 0, y: cfg.labelShift });
      gsap.set(nums.slice(1), { opacity: 0.35 });
      gsap.set(progress, mobile ? { scaleX: 0, transformOrigin: '0% 50%' } : { scaleY: 0, transformOrigin: '50% 0%' });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${(window.innerHeight * pinVh) / 100}`,
          pin: q('[data-pin]')[0],
          scrub: mobile ? cfg.scrub.mobile : cfg.scrub.desktop,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Step labels + progress numbers swap at the start of each step
      const swap = (i: number) => {
        tl.to([labels[i - 1], captions[i - 1]], { opacity: 0, y: -cfg.labelShift, duration: T / 2, ease: 'power2.in' }, i)
          .to([labels[i], captions[i]], { opacity: 1, y: 0, duration: T / 2 }, i + T / 2)
          .to(nums[i - 1], { opacity: 0.35, duration: T / 2 }, i)
          .to(nums[i], { opacity: 1, duration: T / 2 }, i);
      };

      // 01 The Shell — slow settle
      tl.to(q('[data-shell]'), { scale: 1, duration: 1, ease: 'none' }, 0);

      // 02 The Vision — render wipes in left → right (transform mask, no repaint)
      swap(1);
      tl.to(q('[data-wipe-outer]'), { xPercent: 0, duration: T, ease: 'power1.inOut' }, 1)
        .to(q('[data-wipe-inner]'), { xPercent: 0, duration: T, ease: 'power1.inOut' }, 1)
        .fromTo(q('[data-wipe-edge]'), { opacity: 1 }, { opacity: 0, duration: 0.1 }, 1 + T - 0.05);

      // 03 The Build — furniture & lighting settle with depth parallax
      swap(2);
      tl.to(layers, { y: 0, opacity: 1, duration: T, stagger: cfg.layerStagger, ease: 'power3.out' }, 2);

      // 04 The Keys — final photograph
      swap(3);
      tl.to(q('[data-final]'), { opacity: 1, scale: 1, duration: T, ease: 'power1.out' }, 3);

      // Hold the end, run the gold progress line across the whole thing
      tl.to({}, { duration: 1 - T }, 3 + T);
      tl.to(progress, { ...(mobile ? { scaleX: 1 } : { scaleY: 1 }), duration: 4, ease: 'none' }, 0);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    preloadImages(ALL_SRCS).then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, []);

  const img = 'absolute inset-0 h-full w-full object-cover';

  return (
    <section id="process" ref={root} className="relative bg-charcoal text-cream">
      <div data-pin className="relative h-svh w-full overflow-hidden">
        {/* Stage: stacked layers, same camera angle */}
        {/* Mobile: framed at the photos' own 16:10 ratio so nothing is cropped off-screen.
            Desktop: full-bleed. */}
        <div
          className="absolute inset-x-0 top-[max(24svh,10.5rem)] aspect-[16/10] overflow-hidden md:inset-0 md:top-0 md:aspect-auto"
          aria-hidden="true"
        >
          <img data-shell src={ASSETS.shell} alt="" className={`${img} will-change-transform`} decoding="async" />
          <div data-wipe-outer className="absolute inset-0 overflow-hidden will-change-transform">
            <div data-wipe-inner className="absolute inset-0 will-change-transform">
              <img src={ASSETS.render} alt="" className={img} decoding="async" />
            </div>
            <span data-wipe-edge className="absolute right-0 top-0 h-full w-px bg-bronze shadow-[0_0_24px_2px_hsl(var(--bronze)/0.6)]" />
          </div>
          {ASSETS.layers.map((l) => (
            <img
              key={l.src}
              data-layer
              data-depth={l.depth}
              data-from={l.from}
              src={l.src}
              alt=""
              className={`${img} will-change-transform`}
              decoding="async"
            />
          ))}
          <img data-final src={ASSETS.final} alt="" className={`${img} will-change-transform`} decoding="async" />
        </div>

        {/* Readability overlays */}
        <div className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/60" />
        <div className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-charcoal/70 via-transparent to-transparent" />

        {/* Header row */}
        <div className="absolute inset-x-0 top-24 md:top-28 z-10 px-6 md:px-12">
          <Eyebrow />
          <Heading className="mt-3" />
        </div>

        {/* Step label */}
        <div className="absolute inset-x-0 top-[calc(max(24svh,10.5rem)+62.5vw+3.25rem)] md:top-auto md:bottom-16 z-10 px-6 md:px-12 md:pr-40">
          <div className="relative h-[1.1em]" style={{ fontSize: 'clamp(2.5rem, 11vw, 9rem)' }}>
            {STEPS.map((s, i) => (
              <h3
                key={s.word}
                data-step-label
                className="absolute left-0 bottom-0 font-serif font-light leading-none tracking-tight whitespace-nowrap will-change-transform"
              >
                The <span className="italic text-bronze">{s.word}</span>
              </h3>
            ))}
          </div>
          <div className="relative mt-4 md:mt-6 h-16 max-w-md">
            {STEPS.map((s) => (
              <p
                key={s.word}
                data-step-caption
                className="absolute inset-x-0 top-0 text-sm md:text-base font-light leading-relaxed text-cream/70"
              >
                {s.caption}
              </p>
            ))}
          </div>
        </div>

        {/* Progress rail */}
        {/* Mobile: horizontal, right under the photo */}
        <div className="md:hidden absolute inset-x-6 top-[calc(max(24svh,10.5rem)+62.5vw+1rem)] z-10">
          <div className="relative h-px w-full bg-cream/15">
            <div data-progress-m className="absolute inset-0 bg-bronze will-change-transform" />
          </div>
          <ol className="mt-2 flex justify-between text-[10px] tabular-nums tracking-[0.2em] text-cream">
            {STEPS.map((s, i) => (
              <li key={s.word} data-step-num-m>
                0{i + 1}
              </li>
            ))}
          </ol>
        </div>

        {/* Desktop: vertical rail on the right */}
        <div className="hidden md:flex absolute right-12 top-1/2 z-10 -translate-y-1/2 items-stretch gap-5">
          <ol className="flex flex-col justify-between py-0 text-xs tabular-nums tracking-[0.2em] text-cream">
            {STEPS.map((s, i) => (
              <li key={s.word} data-step-num>
                0{i + 1}
              </li>
            ))}
          </ol>
          <div className="relative w-px h-[46svh] bg-cream/15">
            <div data-progress className="absolute inset-0 bg-bronze will-change-transform" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const reduce = usePrefersReducedMotion();
  return reduce ? <ProcessStatic /> : <ProcessPinned />;
};

export default Process;
