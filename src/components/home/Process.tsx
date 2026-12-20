import { Link } from 'react-router-dom';
import { steps } from '@/lib/services';

/** How a project runs: four steps, set on the one dark band of the page. */
const Process = ({ showLink = true }: { showLink?: boolean }) => (
  <section id="process" aria-labelledby="process-title" className="on-night band scroll-mt-20 bg-night text-night-ink">
    <div className="shell">
      <div className="grid gap-6 md:grid-cols-12">
        <h2 id="process-title" className="title md:col-span-6">How a project runs</h2>
        <p className="text-lg text-night-ink-2 md:col-span-5 md:col-start-8">
          One team from the first conversation to the day we hand you the keys, so nothing is lost between designer and site.
        </p>
      </div>

      <ol className="mt-14 grid gap-10 border-t border-night-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="font-serif text-[40px] leading-none text-bronze lining-nums tabular-nums">{i + 1}</span>
            <h3 className="mt-4 font-sans text-lg font-medium">{s.title}</h3>
            <p className="mt-2 text-night-ink-2">{s.text}</p>
          </li>
        ))}
      </ol>

      {showLink && (
        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn btn-night">Start with a free consultation</Link>
          <Link to="/services" className="btn btn-night-secondary">Services in detail</Link>
        </div>
      )}
    </div>
  </section>
);

export default Process;
