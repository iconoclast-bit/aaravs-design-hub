import { useEffect, useState } from 'react';
import { MOTION } from '@/lib/motion/config';

export const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOTION.media.reduce).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(MOTION.media.reduce);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduce;
};
