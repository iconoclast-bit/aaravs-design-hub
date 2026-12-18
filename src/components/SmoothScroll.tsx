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
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduce]);

  return null;
};

export default SmoothScroll;
