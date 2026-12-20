import { Link } from 'react-router-dom';
import { WhatsAppIcon } from './icons';
import { whatsappHref, DEFAULT_WHATSAPP_TEXT } from '@/lib/site';

/** Closing band for inner pages: the two quickest ways to start. */
const CtaBand = ({ title = 'Have a space in mind?', text = 'The first consultation is free. Tell us a little about it and Aarav will reply within one working day.' }: { title?: string; text?: string }) => (
  <section className="on-night bg-night text-night-ink">
    <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
      <div>
        <h2 data-reveal className="title">{title}</h2>
        <p className="mt-4 max-w-xl text-lg text-night-ink-2">{text}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        <Link to="/contact" className="btn btn-night">Book a consultation</Link>
        <a href={whatsappHref(DEFAULT_WHATSAPP_TEXT)} target="_blank" rel="noopener noreferrer" className="btn btn-night-secondary">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default CtaBand;
