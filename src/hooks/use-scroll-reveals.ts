import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';

/**
 * Scroll reveals for any page, set with data attributes so sections stay plain markup:
 *  - data-reveal            fades and rises into place
 *  - data-reveal="words"    words (from <SplitWords>) rise out of a mask
 *  - data-reveal="image"    the picture is uncovered from the bottom while it settles from a slight zoom
 *  - data-reveal="stagger"  direct children rise one after another
 * Nothing moves for people who ask for reduced motion.
 */
export const useScrollReveals = (key: string) => {
  useLayoutEffect(() => {
    if (window.matchMedia(MOTION.media.reduce).matches) return;
    const once = { start: 'top 88%', once: true } as const;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.closest('[data-no-reveal]')) return;
        const kind = el.dataset.reveal;
        const st = { trigger: el, ...once };

        if (kind === 'words') {
          gsap.from(el.querySelectorAll('[data-word]'), {
            yPercent: 115,
            duration: 1,
            stagger: 0.045,
            ease: 'power3.out',
            scrollTrigger: st,
          });
        } else if (kind === 'image') {
          const img = el.querySelector('img');
          const tl = gsap.timeline({ scrollTrigger: st });
          tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power3.inOut' });
          if (img) tl.from(img, { scale: 1.18, duration: 1.6, ease: 'power2.out' }, 0);
        } else if (kind === 'stagger') {
          gsap.from(el.children, { opacity: 0, y: 36, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: st });
        } else {
          gsap.from(el, { opacity: 0, y: 32, duration: 1, ease: 'power3.out', scrollTrigger: st });
        }
      });
    });

    // Lazy pictures can shift the page a little; measure again once they are in.
    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 600);
    window.addEventListener('load', refresh);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [key]);
};
