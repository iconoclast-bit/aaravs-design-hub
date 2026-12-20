import SplitWords from '@/components/motion/SplitWords';

/** Client words, confirmed as real by the studio (December 2026). Quotes are kept word for word. */
export const SHOW_TESTIMONIALS = true;

const testimonials = [
  {
    quote:
      'Aarav’s studio delivered a home that feels inevitable — as though every joinery detail had always been there. The process was unhurried, intelligent, and completely without ego.',
    author: 'Kavya & Rohan Mehra',
    place: 'Golf Course Road, Gurugram',
  },
  {
    quote:
      'From the first mood board to the final styling, the team held an incredibly clear vision. Our penthouse now photographs like a magazine and lives like a sanctuary.',
    author: 'Ishaan Kapoor',
    place: 'Worli Sea Face, Mumbai',
  },
  {
    quote:
      'They treated our office as a brand, not a floor plate. Clients now linger in the lounge and our team genuinely enjoys coming in — the ROI was immediate.',
    author: 'Priya Nair',
    place: 'CEO, Lumen Labs, Bengaluru',
  },
  {
    quote:
      'Detail after detail — brass inlays, hand-tufted rugs, custom joinery — arrived exactly as promised, on time and on budget. A rare experience in this industry.',
    author: 'Anjali & Vikram Sethi',
    place: 'DLF Camellias, Gurugram',
  },
];

const Testimonials = () => (
  <section aria-labelledby="words-title" className="band border-t border-ink/10">
    <div className="shell">
      <h2 id="words-title" data-reveal="words" className="title"><SplitWords text="In our clients’ words" /></h2>
      <ul className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.author} data-reveal>
            <figure>
              <blockquote className="font-serif text-serif-md leading-snug text-ink">“{t.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-ink/15 pt-4">
                <p className="text-ink">{t.author}</p>
                <p className="text-sm text-ink-3">{t.place}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Testimonials;
