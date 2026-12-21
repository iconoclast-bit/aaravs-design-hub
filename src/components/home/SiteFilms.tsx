import { useEffect, useRef, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Play, X } from 'lucide-react';
import SplitWords from '@/components/motion/SplitWords';
import { siteFilms, filmSrc, filmPoster, type SiteFilm } from '@/lib/site-films';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One vertical clip. Plays silently while it is on screen, unless motion is reduced. */
const FilmCard = ({ film, onOpen }: { film: SiteFilm; onOpen: () => void }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduceMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <li className="w-[68vw] max-w-[280px] shrink-0 snap-start sm:w-[240px] lg:w-auto lg:max-w-none">
      <button
        type="button"
        onClick={onOpen}
        data-cursor="Play"
        className="group block w-full text-left"
        aria-label={`Play: ${film.title}`}
      >
        <div className="relative overflow-hidden rounded-xl bg-paper-raised">
          <video
            ref={ref}
            src={filmSrc(film)}
            poster={filmPoster(film)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="block aspect-[9/16] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-night/70 px-2.5 py-1 text-xs text-night-ink">{film.stage}</span>
          <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-night/70 text-night-ink transition-colors duration-150 group-hover:bg-night">
            <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.5} aria-hidden="true" />
          </span>
        </div>
        <span className="mt-3 block text-nav text-ink">{film.title}</span>
      </button>
    </li>
  );
};

/**
 * From the site: real phone footage of the studio's projects, from bare shell
 * to handover. A row of silent loops that scrolls sideways on small screens and
 * wraps into a grid on wide ones; any clip opens larger with controls.
 */
const SiteFilms = ({ className = '' }: { className?: string }) => {
  const [open, setOpen] = useState<SiteFilm | null>(null);

  return (
    <section aria-labelledby="films-title" className={`band border-t border-ink/10 ${className}`}>
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="films-title" data-reveal="words" className="title md:col-span-6"><SplitWords text="From the site" /></h2>
          <p data-reveal className="lede md:col-span-6">
            Unedited phone clips from our own projects, from a bare concrete shell to the day the client moves in.
          </p>
        </div>
      </div>

      <ul
        aria-label="Site clips"
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:scroll-px-10 md:px-10 lg:mx-auto lg:grid lg:max-w-[1280px] lg:grid-cols-5 lg:gap-6 lg:gap-y-10 lg:overflow-visible"
      >
        {siteFilms.map((f) => (
          <FilmCard key={f.key} film={f} onOpen={() => setOpen(f)} />
        ))}
      </ul>

      <DialogPrimitive.Root open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-night" />
          <DialogPrimitive.Content
            className="on-night fixed inset-0 z-50 flex flex-col text-night-ink outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0"
            aria-describedby="film-note"
          >
            {open && (
              <>
                <div className="flex items-center justify-between px-4 py-3 md:px-6">
                  <p className="text-sm text-night-ink-2">{open.stage}</p>
                  <DialogPrimitive.Close className="flex h-11 w-11 items-center justify-center rounded-lg text-night-ink transition-colors duration-150 hover:bg-night-ink/10" aria-label="Close">
                    <X className="h-6 w-6" strokeWidth={1.5} />
                  </DialogPrimitive.Close>
                </div>
                <div className="flex min-h-0 flex-1 items-center justify-center px-4">
                  <video
                    key={open.key}
                    src={filmSrc(open)}
                    poster={filmPoster(open)}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="max-h-full max-w-full rounded-lg"
                  />
                </div>
                <div className="mx-auto w-full max-w-[1280px] px-4 py-5 md:px-6">
                  <DialogPrimitive.Title className="font-serif text-serif-md leading-tight">{open.title}</DialogPrimitive.Title>
                  <p id="film-note" className="mt-2 max-w-2xl text-night-ink-2">{open.note}</p>
                </div>
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
};

export default SiteFilms;
