import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';
import { projectByKey } from '@/assets/portfolio';

/**
 * The entry: a room is drawn in fine lines, one stroke at a time, the way a
 * scheme starts on the studio's drawing board. The finished room appears inside
 * its arched doorway, then the visitor walks through the arch into the site.
 *
 * Plays once per visit on the home page. Any key, click, wheel or touch skips it.
 * Never plays for people who ask for reduced motion.
 */

const KEY = 'dba-intro-seen';
let introActive = false;

/** True while the entry is on screen; the hero waits for `dba:intro-done`. */
export const isIntroActive = () => introActive;

export const shouldPlayIntro = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia(MOTION.media.reduce).matches) return false;
  // Arriving on a #section link: take them straight there, no entry.
  if (window.location.hash) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return false;
  }
};

const room = projectByKey('living-arch');

// One-point perspective, vanishing point at the arch. viewBox 1440 x 900.
const ARCH = 'M640 650 V470 A80 80 0 0 1 800 470 V650';
const boards = [520, 570, 620, 670, 720, 770, 820, 870, 920].map((x) => {
  const bx = 720 + (x - 720) * 2.25;
  return `M${x} 650 L${bx} 900`;
});

const Intro = () => {
  const [show, setShow] = useState(shouldPlayIntro);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>();
  introActive = show;

  useLayoutEffect(() => {
    if (!show || !root.current) return;
    const el = root.current;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    window.__lenis?.stop();

    const finish = () => {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* private mode */
      }
      html.style.overflow = '';
      window.__lenis?.start();
      introActive = false;
      setShow(false);
    };

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<SVGGeometryElement>('[data-line]', el);
      lines.forEach((l) => {
        const len = Math.ceil(l.getTotalLength());
        gsap.set(l, { strokeDasharray: len, strokeDashoffset: len });
      });

      const t = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: finish });
      t.to(lines, { strokeDashoffset: 0, duration: 1.1, stagger: 0.035 })
        .from('[data-brand] > *', { opacity: 0, y: 12, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.35)
        .from('[data-room]', { opacity: 0, duration: 0.6, ease: 'power1.out' }, 1.15)
        .addLabel('walk', 1.85)
        .to('[data-brand]', { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, 'walk')
        .to('[data-skip]', { opacity: 0, duration: 0.3 }, 'walk')
        .to('[data-scene]', { scale: 7, duration: 1.15, ease: 'power3.in' }, 'walk')
        .call(() => window.dispatchEvent(new Event('dba:intro-done')), undefined, 'walk+=0.7')
        .to(el, { opacity: 0, duration: 0.35, ease: 'power1.in' }, 'walk+=0.85');
      tl.current = t;
    }, el);

    // Skipping fast-forwards to the walk through the arch rather than cutting.
    const skip = () => {
      const t = tl.current;
      if (!t) return;
      if (t.time() < t.labels.walk) t.seek('walk');
      t.timeScale(2.2);
    };
    window.addEventListener('wheel', skip, { passive: true });
    window.addEventListener('touchstart', skip, { passive: true });
    window.addEventListener('keydown', skip);

    return () => {
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchstart', skip);
      window.removeEventListener('keydown', skip);
      ctx.revert();
      html.style.overflow = '';
      window.__lenis?.start();
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[300] overflow-hidden bg-paper"
      role="presentation"
      onClick={() => {
        const t = tl.current;
        if (t && t.time() < t.labels.walk) t.seek('walk');
        t?.timeScale(2.2);
      }}
    >
      <svg
        data-scene
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-ink"
        style={{ transformOrigin: '50% 62%' }}
        aria-hidden="true"
      >
        <defs>
          <clipPath id="intro-arch">
            <path d={`${ARCH} Z`} />
          </clipPath>
        </defs>

        <image
          data-room
          href={room.src}
          x="560"
          y="390"
          width="320"
          height="260"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#intro-arch)"
        />

        <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
          {/* back wall and the room's edges running out to the corners */}
          <path data-line d="M480 250 H960 V650 H480 Z" opacity="0.55" />
          <path data-line d="M480 250 L0 0" opacity="0.45" />
          <path data-line d="M960 250 L1440 0" opacity="0.45" />
          <path data-line d="M480 650 L0 900" opacity="0.45" />
          <path data-line d="M960 650 L1440 900" opacity="0.45" />

          {/* the arched doorway and its reveal */}
          <path data-line d={ARCH} strokeWidth="1.4" />
          <path data-line d="M626 650 V470 A94 94 0 0 1 814 470 V650" opacity="0.5" />

          {/* floorboards toward the arch */}
          {boards.map((d) => (
            <path key={d} data-line d={d} opacity="0.22" />
          ))}

          {/* wall panels, left and right */}
          <path data-line d="M240 165 L390 236 V662 L240 735 Z" opacity="0.4" />
          <path data-line d="M268 196 L364 242 V648 L268 702 Z" opacity="0.3" />
          <path data-line d="M1200 165 L1050 236 V662 L1200 735 Z" opacity="0.4" />
          <path data-line d="M1172 196 L1076 242 V648 L1172 702 Z" opacity="0.3" />

          {/* cove line along the ceiling */}
          <path data-line d="M500 270 H940" opacity="0.3" />

          {/* pendant */}
          <path data-line d="M720 250 V330" opacity="0.6" />
          <path data-line d="M686 362 C690 330 750 330 754 362 Z" />

          {/* two lounge chairs either side of the arch */}
          <path data-line d="M520 650 V606 C520 590 532 584 546 584 H590 C604 584 612 592 612 606 V650" opacity="0.7" />
          <path data-line d="M512 622 H620" opacity="0.7" />
          <path data-line d="M828 650 V606 C828 592 836 584 850 584 H894 C908 584 920 590 920 606 V650" opacity="0.7" />
          <path data-line d="M820 622 H928" opacity="0.7" />

          {/* a tall plant in a pot by the right wall */}
          <path data-line d="M992 700 L1000 760 H1040 L1048 700 Z" opacity="0.7" />
          <path data-line d="M1020 700 C1016 650 990 620 962 604" opacity="0.6" />
          <path data-line d="M1020 700 C1026 640 1052 610 1080 596" opacity="0.6" />
          <path data-line d="M1020 700 C1020 640 1018 590 1024 548" opacity="0.6" />
        </g>
      </svg>

      <div data-brand className="absolute inset-x-0 bottom-[9vh] flex flex-col items-center text-center">
        <img src="/images/monogram.png" alt="" width={56} height={60} className="h-[60px] w-14" />
        <p className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-none text-ink">Design by Aarav</p>
        <p className="mt-3 text-sm tracking-[0.02em] text-ink-3">Interior designer and consultant, Noida</p>
      </div>

      <button
        data-skip
        type="button"
        className="absolute right-6 top-6 rounded-lg px-3 py-2 text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
      >
        Skip intro
      </button>
    </div>
  );
};

export default Intro;
