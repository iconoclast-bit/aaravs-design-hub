import { Link } from 'react-router-dom';
import { projectByKey } from '@/assets/portfolio';

const hero = projectByKey('living-arch');

const Hero = () => (
  <section aria-labelledby="hero-title" className="pb-16 pt-8 md:pb-24 md:pt-12">
    <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <h1 id="hero-title" className="display rise">
          Interiors designed and built, shell to keys
        </h1>
        <p className="lede rise rise-2 mt-6">
          A Noida studio for homes, workplaces and hospitality across Delhi NCR.
        </p>
        <div className="rise rise-3 mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn btn-primary">Book a free consultation</Link>
          <Link to="/gallery" className="btn btn-secondary">See our work</Link>
        </div>
        {/* TODO(confirm): both figures came from the old site; keep only if true */}
        <dl className="mt-12 grid max-w-sm grid-cols-2 gap-6 border-t border-ink/10 pt-6">
          <div>
            <dt className="text-sm text-ink-3">Practising since</dt>
            <dd className="mt-1 font-serif text-serif-md leading-none lining-nums tabular-nums">2014</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-3">Projects delivered</dt>
            <dd className="mt-1 font-serif text-serif-md leading-none lining-nums tabular-nums">150+</dd>
          </div>
        </dl>
      </div>

      <figure className="lg:col-span-7">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={hero.src}
            alt={hero.title}
            width={1600}
            height={982}
            loading="eager"
            className="photo aspect-[4/3] lg:aspect-[1600/1180]"
          />
        </div>
        <figcaption className="mt-3 flex justify-between gap-4 text-sm text-ink-3">
          <span>{hero.title}</span>
          <Link to="/gallery" className="text-ink-2 transition-colors duration-150 hover:text-ink">All projects</Link>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
