import { useCallback, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Layout from '@/components/Layout';
import CtaBand from '@/components/CtaBand';
import SiteFilms from '@/components/home/SiteFilms';
import { projects, projectMeta, type Category } from '@/assets/portfolio';
import { usePageMeta } from '@/hooks/use-page-meta';

const FILTERS: ('All' | Category)[] = ['All', 'Homes', 'Workspaces', 'Hospitality'];

const Gallery = () => {
  usePageMeta(
    'Interior Design Portfolio | Design by Aarav',
    'Living rooms, bedrooms, foyers, offices and cabins designed by Design by Aarav, an interior design studio in Noida serving Delhi NCR.',
    '/gallery',
  );
  const [params, setParams] = useSearchParams();
  const filter = (FILTERS.find((f) => f === params.get('show')) ?? 'All') as (typeof FILTERS)[number];
  const openKey = params.get('project');

  const shown = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );
  const index = shown.findIndex((p) => p.key === openKey);
  const current = index >= 0 ? shown[index] : projects.find((p) => p.key === openKey);

  const update = useCallback(
    (next: { show?: string; project?: string | null }) => {
      const p = new URLSearchParams(params);
      if (next.show !== undefined) (next.show === 'All' ? p.delete('show') : p.set('show', next.show));
      if (next.project !== undefined) (next.project ? p.set('project', next.project) : p.delete('project'));
      setParams(p, { replace: true });
    },
    [params, setParams],
  );

  const step = useCallback(
    (d: number) => {
      if (index < 0) return;
      update({ project: shown[(index + d + shown.length) % shown.length].key });
    },
    [index, shown, update],
  );

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, step]);

  return (
    <Layout>
      <section className="pb-10 pt-12 md:pt-20">
        <div className="shell">
          <h1 className="display max-w-3xl rise">Our work</h1>
          <p className="lede rise rise-2 mt-6">
            3D renders and finished rooms from the studio. Open any project for a closer look.
          </p>
          <div role="group" aria-label="Filter projects" className="rise rise-3 mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className="chip"
                aria-pressed={filter === f}
                onClick={() => update({ show: f, project: null })}
              >
                {f}
                <span className="ml-2 tabular-nums opacity-60">
                  {f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Projects" className="pb-20 md:pb-28">
        <ul className="shell columns-1 gap-6 sm:columns-2 lg:columns-3">
          {shown.map((p) => (
            <li key={p.key} className="mb-10 break-inside-avoid">
              <button
                type="button"
                onClick={() => update({ project: p.key })}
                data-cursor="View"
                className="group block w-full text-left"
                aria-label={`Open ${p.title}`}
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={p.src}
                    alt=""
                    loading="lazy"
                    style={{ aspectRatio: p.ratio }}
                    className="photo transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <span className="mt-3 block text-nav text-ink underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 group-hover:decoration-ink/40">
                  {p.title}
                </span>
                <span className="block text-sm text-ink-3">{projectMeta(p)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <SiteFilms />

      <CtaBand title="Like what you see?" />

      <DialogPrimitive.Root open={!!current} onOpenChange={(o) => !o && update({ project: null })}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-night" />
          <DialogPrimitive.Content
            className="on-night fixed inset-0 z-50 flex flex-col text-night-ink outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0"
            aria-describedby="lightbox-note"
          >
            {current && (
              <>
                <div className="flex items-center justify-between px-4 py-3 md:px-6">
                  <p className="text-sm text-night-ink-2 tabular-nums">
                    {index >= 0 ? `${index + 1} of ${shown.length}` : current.category}
                  </p>
                  <DialogPrimitive.Close className="flex h-11 w-11 items-center justify-center rounded-lg text-night-ink transition-colors duration-150 hover:bg-night-ink/10" aria-label="Close">
                    <X className="h-6 w-6" strokeWidth={1.5} />
                  </DialogPrimitive.Close>
                </div>

                <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
                  <img
                    key={current.key}
                    src={current.src}
                    alt={current.title}
                    className="max-h-full max-w-full rounded-lg object-contain animate-in fade-in-0 duration-300"
                  />
                  {index >= 0 && shown.length > 1 && (
                    <>
                      <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-night/60 transition-colors duration-150 hover:bg-night md:flex">
                        <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
                      </button>
                      <button type="button" onClick={() => step(1)} aria-label="Next project" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-night/60 transition-colors duration-150 hover:bg-night md:flex">
                        <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
                      </button>
                    </>
                  )}
                </div>

                <div className="mx-auto grid w-full max-w-[1280px] gap-4 px-4 py-5 md:grid-cols-[1fr_auto] md:items-end md:px-6">
                  <div>
                    <DialogPrimitive.Title className="font-serif text-serif-md leading-tight">{current.title}</DialogPrimitive.Title>
                    <p className="mt-1 text-sm text-night-ink-2">{projectMeta(current)}</p>
                    <p id="lightbox-note" className="mt-2 max-w-2xl text-night-ink-2">{current.note}</p>
                  </div>
                  <div className="flex gap-3">
                    {index >= 0 && shown.length > 1 && (
                      <div className="flex gap-2 md:hidden">
                        <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="btn btn-night-secondary w-12 px-0"><ChevronLeft className="h-5 w-5" strokeWidth={1.5} /></button>
                        <button type="button" onClick={() => step(1)} aria-label="Next project" className="btn btn-night-secondary w-12 px-0"><ChevronRight className="h-5 w-5" strokeWidth={1.5} /></button>
                      </div>
                    )}
                    <Link
                      to={`/contact?type=${{ Homes: 'residential', Workspaces: 'commercial', Hospitality: 'hospitality' }[current.category]}`}
                      className="btn btn-night flex-1 md:flex-none"
                    >
                      Enquire about a space like this
                    </Link>
                  </div>
                </div>
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </Layout>
  );
};

export default Gallery;
