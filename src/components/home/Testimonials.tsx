/**
 * Client words. Hidden until real quotes are confirmed: the four on the old site
 * could not be verified, and a made-up testimonial costs more trust than none.
 * To show this section, put real quotes (with the client's permission) in
 * `testimonials` and set SHOW_TESTIMONIALS to true.
 */
export const SHOW_TESTIMONIALS = false;

const testimonials: { quote: string; author: string; place: string }[] = [
  // { quote: '…', author: 'Client name', place: 'Area, City' },
];

const Testimonials = () => {
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="words-title" className="band border-t border-ink/10">
      <div className="shell">
        <h2 id="words-title" className="title">In our clients’ words</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.author}>
              <blockquote className="font-serif text-serif-md leading-snug">“{t.quote}”</blockquote>
              <p className="mt-4 text-ink-2">{t.author}</p>
              <p className="text-sm text-ink-3">{t.place}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
