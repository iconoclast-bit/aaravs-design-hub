import { Link } from 'react-router-dom';
import Brand from './Brand';
import { NAV, STUDIO, mailHref, telHref, whatsappHref, DEFAULT_WHATSAPP_TEXT } from '@/lib/site';

const Footer = () => (
  <footer className="on-night bg-night text-night-ink">
    <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
      <div className="md:col-span-4">
        <Brand onNight />
        <p className="mt-6 max-w-sm text-night-ink-2">
          Interior design and turnkey builds for homes, workplaces and hospitality, from our studio in Noida.
        </p>
      </div>

      <div className="md:col-span-3">
        <h2 className="font-sans text-sm font-medium text-night-ink">Visit</h2>
        <address className="mt-4 not-italic text-night-ink-2">
          {STUDIO.addressLine}
          <br />
          {STUDIO.region}
        </address>
        <a href={STUDIO.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-night-ink underline decoration-night-ink/30 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-night-ink">
          Open in Google Maps
        </a>
      </div>

      <div className="md:col-span-3">
        <h2 className="font-sans text-sm font-medium text-night-ink">Talk to us</h2>
        <ul className="mt-4 space-y-2 text-night-ink-2">
          <li><a href={whatsappHref(DEFAULT_WHATSAPP_TEXT)} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-night-ink">WhatsApp</a></li>
          <li><a href={telHref} className="tabular-nums transition-colors duration-150 hover:text-night-ink">{STUDIO.phoneDisplay}</a></li>
          <li><a href={mailHref} className="break-words transition-colors duration-150 hover:text-night-ink">{STUDIO.email}</a></li>
        </ul>
        <h2 className="mt-8 font-sans text-sm font-medium text-night-ink">Follow</h2>
        <ul className="mt-4 space-y-2 text-night-ink-2">
          <li><a href={STUDIO.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-night-ink">Instagram</a></li>
          <li><a href={STUDIO.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-night-ink">Facebook</a></li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <h2 className="font-sans text-sm font-medium text-night-ink">Pages</h2>
        <ul className="mt-4 space-y-2 text-night-ink-2">
          {NAV.map((n) => (
            <li key={n.path}>
              <Link to={n.path} className="transition-colors duration-150 hover:text-night-ink">{n.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="border-t border-night-ink/10">
      <div className="shell flex flex-col gap-2 py-6 pb-24 text-sm text-night-ink-2 md:flex-row md:justify-between md:pb-6">
        <p>© {new Date().getFullYear()} Design by Aarav</p>
        <p>Noida, Delhi NCR</p>
      </div>
    </div>
  </footer>
);

export default Footer;
