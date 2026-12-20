import { Link } from 'react-router-dom';
import { projectByKey } from '@/assets/portfolio';
import SplitWords from '@/components/motion/SplitWords';

const photo = projectByKey('d6');

/** The studio in a few lines, for the home page. The About page has the longer version. */
const About = () => (
  <section aria-labelledby="about-title" className="band">
    <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-12">
      <figure className="md:col-span-5">
        <div data-reveal="image" className="overflow-hidden rounded-t-full">
          <img src={photo.src} alt={photo.title} loading="lazy" className="photo aspect-[4/5]" />
        </div>
        <figcaption className="mt-3 text-sm text-ink-3">{photo.title}</figcaption>
      </figure>
      <div className="md:col-span-6 md:col-start-7">
        <h2 id="about-title" data-reveal="words" className="title">
          <SplitWords text="Every project is a portrait of the people who live in it" />
        </h2>
        <p data-reveal className="mt-6 text-lg text-ink-2">
          Founded by Aarav, the studio blends architectural discipline with a collector’s eye for materials: Italian stone, hand-troweled plaster, solid brass, patinated timber.
        </p>
        <p className="mt-4 text-lg text-ink-2">
          From the concept sketch to the final door handle, we deliver complete builds under one roof, so you have one point of contact and one person accountable.
        </p>
        <Link to="/about" className="btn btn-secondary mt-10">About the studio</Link>
      </div>
    </div>
  </section>
);

export default About;
