import { Link } from 'react-router-dom';
import { steps } from '@/lib/services';
import SplitWords from '@/components/motion/SplitWords';

/**
 * How a project runs: four steps, set on the one dark band of the page, beside
 * a Hairline line drawing of a room whose furniture sets down where it belongs
 * (design/hairline/fitout.js, built to public/hairline/fitout.html).
 */
const Process = ({ showLink = true }: { showLink?: boolean }) => (
  <section id="process" aria-labelledby="process-title" className="on-night band scroll-mt-20 bg-night text-night-ink">
    <div className="shell">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="process-title" data-reveal="words" className="title"><SplitWords text="How a project runs" /></h2>
          <p className="mt-6 text-lg text-night-ink-2">
            One team from the first conversation to the day we hand you the keys, so nothing is lost between designer and site. Every piece is planned to the spot it will stand on before anything is made.
          </p>
          {showLink && (
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn btn-night">Start with a free consultation</Link>
              <Link to="/services" className="btn btn-night-secondary">Services in detail</Link>
            </div>
          )}
        </div>
        <figure className="lg:col-span-7">
          <iframe
            src="/hairline/fitout.html"
            title="Line drawing of a room: point at a spot on the floor and the furniture that belongs there sets down"
            loading="lazy"
            className="aspect-[5/4] w-full rounded-2xl border border-night-ink/10 bg-night"
          />
          <figcaption className="mt-3 text-sm text-night-ink-2">Point at the floor plan and each piece sets down where it belongs</figcaption>
        </figure>
      </div>

      <ol data-reveal="stagger" className="mt-16 grid gap-10 border-t border-night-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="font-serif text-[40px] leading-none text-bronze lining-nums tabular-nums">{i + 1}</span>
            <h3 className="mt-4 font-sans text-lg font-medium">{s.title}</h3>
            <p className="mt-2 text-night-ink-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
