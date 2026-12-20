import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/services';
import SplitWords from '@/components/motion/SplitWords';

const Services = () => (
  <section aria-labelledby="services-title" className="band border-t border-ink/10">
    <div className="shell">
      <div className="grid gap-6 md:grid-cols-12">
        <h2 id="services-title" data-reveal="words" className="title md:col-span-5"><SplitWords text="What we design" /></h2>
        <p data-reveal className="lede md:col-span-6 md:col-start-7">
          Pick the kind of space you have in mind. Each one can be design only, or designed and built by us end to end.
        </p>
      </div>

      <ul data-reveal="stagger" className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <li key={s.id}>
            <Link to={`/services#${s.id}`} className="group block">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={s.image}
                  alt={s.imageAlt}
                  loading="lazy"
                  className="photo aspect-[4/5] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-5 flex items-center justify-between gap-2 font-serif text-serif-md leading-tight">
                {s.title}
                <ArrowRight className="h-[18px] w-[18px] text-ink-3 transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-ink" strokeWidth={1.5} aria-hidden="true" />
              </h3>
              <p className="mt-2 text-ink-2">{s.short}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
