import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, projectByKey, projectMeta } from '@/assets/portfolio';
import SplitWords from '@/components/motion/SplitWords';

const picks = ['d4', 'd7', 'office-2', 'd5', 'office-1'].map(projectByKey);

const Tile = ({ p, className = '', aspect }: { p: (typeof picks)[number]; className?: string; aspect: string }) => (
  <Link to={`/gallery?project=${p.key}`} data-cursor="View" className={`group block ${className}`}>
    <div data-reveal="image" className="overflow-hidden rounded-xl">
      <img
        src={p.src}
        alt={p.title}
        loading="lazy"
        className={`photo ${aspect} transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
      />
    </div>
    <p className="mt-3 text-nav text-ink">{p.title}</p>
    <p className="text-sm text-ink-3">{projectMeta(p)}</p>
  </Link>
);

/** Selected work: five rooms, sized so the strongest ones lead. */
const Gallery = () => (
  <section aria-labelledby="work-title" className="band border-t border-ink/10">
    <div className="shell">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 id="work-title" data-reveal="words" className="title"><SplitWords text="Recent rooms" /></h2>
          <p data-reveal className="lede mt-4">Homes and workplaces from our studio, from first render to finished room.</p>
        </div>
        <Link to="/gallery" className="btn btn-secondary self-start md:self-auto">
          All {projects.length} projects <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-12">
        <Tile p={picks[0]} className="md:col-span-7" aspect="aspect-[4/3]" />
        <Tile p={picks[1]} className="md:col-span-5" aspect="aspect-[4/3] md:aspect-[4/5]" />
        <Tile p={picks[2]} className="md:col-span-4" aspect="aspect-[4/5]" />
        <Tile p={picks[3]} className="md:col-span-4" aspect="aspect-[4/5]" />
        <Tile p={picks[4]} className="md:col-span-4" aspect="aspect-[4/5]" />
      </div>
    </div>
  </section>
);

export default Gallery;
