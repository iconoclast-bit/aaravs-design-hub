import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

/** Lenis smooth scroll wired into GSAP's ticker. Off for reduced-motion users. */
const SmoothScroll = () => {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      lerp: MOTION.lenis.lerp,
      wheelMultiplier: MOTION.lenis.wheelMultiplier,
      syncTouch: MOTION.lenis.syncTouch,
      anchors: true,
    });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Dialogs and menus lock the page by styling <body>; pause smooth scroll with them.
    const body = document.body;
    const sync = () => {
      const locked = body.style.overflow === 'hidden' || body.hasAttribute('data-scroll-locked');
      if (locked) lenis.stop();
      else if (document.documentElement.style.overflow !== 'hidden') lenis.start();
    };
    const observer = new MutationObserver(sync);
    observer.observe(body, { attributes: true, attributeFilter: ['style', 'data-scroll-locked'] });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [reduce]);

  return null;
};

export default SmoothScroll;
