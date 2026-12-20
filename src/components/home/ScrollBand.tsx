import { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';

const ROW_A = ['Residences', 'Penthouses', 'Villas', 'Workplaces', 'Boutique hotels', 'Turnkey builds'];
const ROW_B = ['Italian stone', 'Fluted timber', 'Solid brass', 'Hand-troweled plaster', 'Custom joinery', 'Cove light'];

const Row = ({ words, className }: { words: string[]; className: string }) => (
  <div className={`flex shrink-0 items-center gap-10 whitespace-nowrap pr-10 ${className}`}>
    {[...words, ...words].map((w, i) => (
      <span key={i} className="flex items-center gap-10">
        {w}
        <span className="inline-block h-2 w-2 rotate-45 bg-bronze" aria-hidden="true" />
      </span>
    ))}
  </div>
);

/**
 * Two lines of what the studio makes and what it makes them from, sliding in
 * opposite directions as the page scrolls. They only move when you do.
 */
const ScrollBand = () => {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia(MOTION.media.reduce).matches) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 };
      gsap.fromTo('[data-row-a]', { xPercent: 0 }, { xPercent: -40, ease: 'none', scrollTrigger: st });
      gsap.fromTo('[data-row-b]', { xPercent: -40 }, { xPercent: 0, ease: 'none', scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="overflow-hidden border-t border-ink/10 py-14 md:py-20" aria-hidden="true">
      <div data-row-a className="flex">
        <Row words={ROW_A} className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-none text-ink" />
      </div>
      <div data-row-b className="mt-4 flex md:mt-6">
        <Row words={ROW_B} className="font-serif text-[clamp(1.75rem,3.6vw,3.25rem)] leading-none text-ink-3" />
      </div>
    </div>
  );
};

export default ScrollBand;
