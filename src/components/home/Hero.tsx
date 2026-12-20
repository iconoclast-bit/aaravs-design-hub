import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';
import { projectByKey } from '@/assets/portfolio';
import { gsap, ScrollTrigger } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';
import { isIntroActive } from '@/components/motion/Intro';
import SplitWords from '@/components/motion/SplitWords';
import HeroBackdrop from './HeroBackdrop';

const hero = projectByKey('living-arch');
const HEADLINE = 'Interiors designed and built, shell to keys';

/** Bronze seal that turns as the page scrolls. */
const Seal = () => (
  <div data-seal className="absolute -left-4 bottom-16 h-28 w-28 md:-left-14 md:h-36 md:w-36" aria-hidden="true">
    <svg data-seal-ring viewBox="0 0 200 200" className="h-full w-full">
      <defs>
        <path id="seal-path" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0" />
      </defs>
      <circle cx="100" cy="100" r="99" className="fill-paper" />
      <circle cx="100" cy="100" r="98.5" fill="none" className="stroke-ink/15" />
      <text className="fill-bronze-ink font-sans" style={{ fontSize: 14.5, letterSpacing: '0.3em' }}>
        <textPath href="#seal-path">DESIGN BY AARAV · INTERIORS SINCE 2014 ·</textPath>
      </text>
    </svg>
    <img src="/images/monogram.png" alt="" className="absolute left-1/2 top-1/2 h-10 w-auto -translate-x-1/2 -translate-y-1/2 md:h-12" />
  </div>
);

const Hero = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia(MOTION.media.reduce).matches) return;

    let removePointer = () => {};
    let removeStart = () => {};
    const ctx = gsap.context(() => {
      const draws = gsap.utils.toArray<SVGGeometryElement>('[data-draw]', el);
      draws.forEach((p) => {
        const len = Math.ceil(p.getTotalLength());
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set('[data-word]', { yPercent: 115 });
      gsap.set('[data-fadeup]', { opacity: 0, y: 18 });
      gsap.set('[data-arch]', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0px 0px)' });
      gsap.set('[data-arch] img', { scale: 1.22 });
      gsap.set('[data-outline]', { opacity: 0 });
      gsap.set('[data-giant]', { opacity: 0, scale: 0.92 });
      gsap.set('[data-seal]', { opacity: 0, scale: 0.8, rotate: -40 });
      gsap.set('[data-fade], [data-door], [data-depth-label]', { opacity: 0 });

      const enter = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      enter
        .to('[data-arch]', { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0px 0px)', duration: 1.4, ease: 'power3.inOut' }, 0)
        .to('[data-arch] img', { scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
        .to('[data-word]', { yPercent: 0, duration: 1.05, stagger: 0.06 }, 0.15)
        .to('[data-fadeup]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.55)
        .fromTo('[data-outline]', { x: 0, y: 0 }, { opacity: 1, x: 14, y: -14, duration: 1.1 }, 0.9)
        .to('[data-seal]', { opacity: 1, scale: 1, rotate: 0, duration: 1.2 }, 1.0)
        .to('[data-giant]', { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' }, 0.2)
        .to(draws, { strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: 'power2.inOut' }, 0.3)
        .to('[data-fade], [data-door], [data-depth-label]', { opacity: 1, duration: 0.8 }, 1.4)
        .fromTo(
          '[data-count]',
          { textContent: 0 },
          { textContent: 150, duration: 1.6, ease: 'power2.out', snap: { textContent: 1 } },
          0.8,
        );

      // Slow, quiet life in the drawing: pendants sway, the door opens and closes.
      const loops = [
        gsap.fromTo('[data-sway]:not([data-sway-alt])', { rotation: -2.2, svgOrigin: '676 0' }, { rotation: 2.2, svgOrigin: '676 0', duration: 4.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        gsap.fromTo('[data-sway-alt]', { rotation: 2.6, svgOrigin: '736 0' }, { rotation: -2.6, svgOrigin: '736 0', duration: 6.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        gsap.to('[data-door]', { rotation: -90, svgOrigin: '1260 150', duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 2.4, delay: 2 }),
      ];
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => loops.forEach((t) => (self.isActive ? t.resume() : t.pause())),
      });

      // Scroll: the room drifts inside its arch, the seal turns, the drawing sinks back.
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 } })
        .to('[data-arch] img', { yPercent: 9, ease: 'none' }, 0)
        .to('[data-seal-ring]', { rotate: 160, svgOrigin: '100 100', ease: 'none' }, 0)
        .to('[data-backdrop]', { y: 90, ease: 'none' }, 0)
        .to('[data-copy]', { y: -40, ease: 'none' }, 0)
        .to('[data-giant]', { xPercent: -30, ease: 'none' }, 0);

      // The drawing follows the pointer, each layer at its own depth.
      if (window.matchMedia('(pointer: fine)').matches) {
        const layers = gsap.utils.toArray<SVGGElement>('[data-depth]', el).map((g) => ({
          d: parseFloat(g.dataset.depth || '0.5'),
          x: gsap.quickTo(g, 'x', { duration: 1.2, ease: 'power3.out' }),
          y: gsap.quickTo(g, 'y', { duration: 1.2, ease: 'power3.out' }),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(-nx * 40 * l.d);
            l.y(-ny * 26 * l.d);
          });
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        removePointer = () => window.removeEventListener('pointermove', onMove);
      }

      const start = () => enter.play();
      if (isIntroActive()) {
        window.addEventListener('dba:intro-done', start, { once: true });
        removeStart = () => window.removeEventListener('dba:intro-done', start);
      }
      else gsap.delayedCall(0.1, start);
    }, el);

    return () => {
      removePointer();
      removeStart();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pb-16 pt-8 md:min-h-[calc(100svh-5rem)] md:pb-20"
    >
      <div data-backdrop className="absolute inset-0">
        <HeroBackdrop />
      </div>

      <p
        data-giant
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none whitespace-nowrap pl-[3vw] font-serif text-[21vw] leading-[0.74] text-ink/[0.05]"
      >
        Design by Aarav
      </p>

      <div className="shell relative grid items-center gap-12 lg:grid-cols-12">
        <div data-copy className="lg:col-span-6">
          <h1 id="hero-title" className="display max-w-[13ch]">
            <SplitWords text={HEADLINE} />
          </h1>
          <p data-fadeup className="lede mt-6">
            A Noida studio for homes, workplaces and hospitality across Delhi NCR.
          </p>
          <div data-fadeup className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn btn-primary">Book a free consultation</Link>
            <Link to="/gallery" className="btn btn-secondary">See our work</Link>
          </div>
          <dl data-fadeup className="mt-12 grid max-w-sm grid-cols-2 gap-6 border-t border-ink/10 pt-6">
            <div>
              <dt className="text-sm text-ink-3">Practising since</dt>
              <dd className="mt-1 font-serif text-serif-md leading-none lining-nums tabular-nums">2014</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-3">Projects delivered</dt>
              <dd className="mt-1 font-serif text-serif-md leading-none lining-nums tabular-nums">
                <span data-count>150</span>+
              </dd>
            </div>
          </dl>
          <Link
            data-fadeup
            to="/#live-updates"
            className="mt-6 inline-flex items-center gap-2 text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            <Camera className="h-4 w-4 text-bronze-ink" strokeWidth={1.5} aria-hidden="true" />
            Daily photo updates from your site, approved by Aarav
          </Link>
        </div>

        <figure className="relative lg:col-span-6">
          <div className="relative mx-auto lg:mr-0" style={{ width: 'min(100%, calc((100svh - 11rem) * 0.8))' }}>
            <div data-outline className="absolute inset-0 rounded-t-full border border-ink/20" aria-hidden="true" />
            <div data-arch className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-paper-raised">
              <img
                src={hero.src}
                alt={hero.title}
                width={1600}
                height={982}
                loading="eager"
                className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover"
              />
            </div>
            <Seal />
            <figcaption data-fadeup className="mt-4 flex justify-between gap-4 text-sm text-ink-3">
              <span>{hero.title}</span>
              <Link to="/gallery" className="text-ink-2 transition-colors duration-150 hover:text-ink">All projects</Link>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
