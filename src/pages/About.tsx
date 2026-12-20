import Layout from '@/components/Layout';
import Process from '@/components/home/Process';
import CtaBand from '@/components/CtaBand';
import { projectByKey } from '@/assets/portfolio';
import { usePageMeta } from '@/hooks/use-page-meta';
import { STUDIO } from '@/lib/site';

const lead = projectByKey('d4');
const detail = projectByKey('a5');

const beliefs = [
  { title: 'A portrait, not a template', text: 'We start with the people who will use the space: how they live or work, what they collect, what they want to feel when they walk in.' },
  { title: 'Materials you can feel', text: 'Italian stone, hand-troweled plaster, solid brass and patinated timber, chosen for how they age as much as how they look.' },
  { title: 'One point of authorship', text: 'Design and build sit under one roof, so the room you approve in 3D is the room you get.' },
];

const AboutPage = () => {
  usePageMeta(
    'About Aarav | Interior Design Studio in Noida',
    'Meet Aarav and the Design by Aarav studio in Noida: our story, design philosophy and how we take homes and workspaces from bare shell to keys across Delhi NCR.',
    '/about',
  );
  return (
    <Layout>
      <section className="pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="shell grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <h1 className="display rise">A studio for considered, tactile interiors</h1>
            <p className="lede rise rise-2 mt-6">
              Design by Aarav is an interior design and build studio in {STUDIO.addressLine.replace(' 201309', '')}. We create homes, workplaces and hospitality spaces across Delhi NCR and beyond.
            </p>
          </div>
          <figure className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl">
              <img src={lead.src} alt={lead.title} className="photo aspect-[4/3]" loading="eager" />
            </div>
            <figcaption className="mt-3 text-sm text-ink-3">{lead.title}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="story-title" className="band border-t border-ink/10">
        <div className="shell grid gap-10 md:grid-cols-12">
          <h2 id="story-title" data-reveal className="title md:col-span-5">Founded by Aarav</h2>
          <div className="space-y-4 text-lg text-ink-2 md:col-span-6 md:col-start-7">
            <p>
              Aarav started the studio to bring architectural discipline and a collector’s eye for materials to the homes and workplaces of the region. Every project is treated as a portrait of the people who live or work within it: considered, tactile and quietly ambitious.
            </p>
            <p>
              Clients come to us for a single room, a complete home or a full build from a bare shell. Whatever the size, you deal with the same small team from the first meeting to the day we hand over the keys.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="beliefs-title" className="band border-t border-ink/10">
        <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <figure className="md:col-span-5">
            <div data-reveal="image" className="overflow-hidden rounded-t-full">
              <img src={detail.src} alt={detail.title} loading="lazy" className="photo aspect-[4/5]" />
            </div>
            <figcaption className="mt-3 text-sm text-ink-3">{detail.title}</figcaption>
          </figure>
          <div className="md:col-span-6 md:col-start-7">
            <h2 id="beliefs-title" data-reveal className="title">What we hold to</h2>
            <ul className="mt-10 grid gap-8">
              {beliefs.map((b) => (
                <li key={b.title} className="border-t border-ink/15 pt-6">
                  <h3 className="font-sans text-lg font-medium">{b.title}</h3>
                  <p className="mt-2 text-ink-2">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Process />
      <CtaBand />
    </Layout>
  );
};

export default AboutPage;
