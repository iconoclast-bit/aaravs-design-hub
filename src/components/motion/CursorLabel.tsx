import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/config';

/**
 * Over a project picture, a small ink disc follows the pointer and says what a
 * click does ("View"). Mouse and trackpad only; touch screens never see it.
 * Set it with data-cursor="View" on any link.
 */
const CursorLabel = () => {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const el = dot.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia(MOTION.media.reduce).matches) return;

    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    let current = '';

    const onMove = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]');
      const next = target?.dataset.cursor ?? '';
      if (next !== current) {
        current = next;
        if (next) setLabel(next);
        gsap.to(el, { scale: next ? 1 : 0, opacity: next ? 1 : 0, duration: 0.35, ease: 'power3.out' });
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] -ml-11 -mt-11 flex h-[88px] w-[88px] scale-0 items-center justify-center rounded-full bg-ink text-sm text-paper opacity-0"
    >
      {label}
    </div>
  );
};

export default CursorLabel;
