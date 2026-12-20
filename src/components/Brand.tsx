import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

/** The studio's A/G monogram from the logo file, with the name set in the heading face. */
const Brand = ({ onNight = false, className }: { onNight?: boolean; className?: string }) => (
  <Link to="/" className={cn('flex items-center gap-3', className)} aria-label="Design by Aarav, home">
    <img
      src="/images/monogram.png"
      alt=""
      width={28}
      height={30}
      className={cn('h-8 w-auto', onNight && 'invert')}
    />
    <span className={cn('font-serif text-[22px] leading-none', onNight ? 'text-night-ink' : 'text-ink')}>
      Design by Aarav
    </span>
  </Link>
);

export default Brand;
