import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Layout from '@/components/Layout';
import Process from '@/components/home/Process';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import { services, extraServices } from '@/lib/services';
import { usePageMeta } from '@/hooks/use-page-meta';

const Services = () => {
  usePageMeta(
    'Interior Design Services in Noida | Residential & Commercial',
    'Residential, commercial and hospitality interior design in Noida and Delhi NCR: full home makeovers, office fit-outs, turnkey builds, furniture, lighting and colour consultation.',
    '/services',
  );
  return (
    <Layout>
      <section className="pb-12 pt-12 md:pb-16 md:pt-20">
        <div className="shell">
          <h1 className="display max-w-3xl rise">Services for homes, workplaces and hospitality</h1>
          <p className="lede rise rise-2 mt-6">
            Design only, or designed and built by our own team.
          </p>
          <nav aria-label="Services on this page" className="rise rise-3 mt-10 flex flex-wrap gap-2">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="chip">{s.title}</a>
            ))}
          </nav>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24 border-t border-ink/10 py-16 md:py-24">
          <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className={`md:col-span-6 ${i % 2 ? 'md:order-2 md:col-start-7' : ''}`}>
              <div data-reveal="image" className="overflow-hidden rounded-2xl">
                <img src={s.image} alt={s.imageAlt} loading="lazy" className="photo aspect-[4/3]" />
              </div>
            </div>
            <div className={`md:col-span-5 ${i % 2 ? 'md:order-1' : 'md:col-start-8'}`}>
              <h2 id={`${s.id}-title`} data-reveal className="title">{s.title}</h2>
              <p className="mt-4 text-lg text-ink-2">{s.long}</p>
              <h3 className="mt-8 font-sans text-sm font-medium text-ink">What is included</h3>
              <ul className="mt-3 grid gap-2">
                {s.includes.map((f) => (
                  <li key={f} className="grid grid-cols-[18px_1fr] gap-3 text-ink-2">
                    <Check className="mt-[3px] h-[18px] w-[18px] text-bronze-ink" strokeWidth={1.5} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to={`/contact?type=${s.id}`} className="btn btn-primary mt-10">
                Enquire about {s.title.toLowerCase()}
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="extra-title" className="band border-t border-ink/10">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="extra-title" className="title">Smaller pieces of help</h2>
            <p className="mt-4 text-ink-2">For when you need a second eye rather than a whole project.</p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-3 md:col-span-8">
            {extraServices.map((e) => (
              <li key={e.title} className="border-t border-ink/15 pt-6">
                <h3 className="font-sans text-lg font-medium">{e.title}</h3>
                <p className="mt-2 text-ink-2">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process showLink={false} />
      <Faq />
      <CtaBand />
    </Layout>
  );
};

export default Services;
