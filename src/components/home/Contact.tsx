import { Mail, MapPin, Phone } from 'lucide-react';
import EnquiryForm from '../EnquiryForm';
import { WhatsAppIcon } from '../icons';
import { STUDIO, mailHref, telHref, whatsappHref, DEFAULT_WHATSAPP_TEXT } from '@/lib/site';

const channels = [
  { icon: <WhatsAppIcon />, label: 'WhatsApp', value: STUDIO.phoneDisplay, href: whatsappHref(DEFAULT_WHATSAPP_TEXT), external: true },
  { icon: <Phone className="h-[18px] w-[18px]" strokeWidth={1.5} />, label: 'Call', value: STUDIO.phoneDisplay, href: telHref },
  { icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.5} />, label: 'Email', value: STUDIO.email, href: mailHref },
  { icon: <MapPin className="h-[18px] w-[18px]" strokeWidth={1.5} />, label: 'Studio', value: STUDIO.addressLine, href: STUDIO.mapUrl, external: true },
];

/** The enquiry block: direct ways to reach the studio beside a short form. */
const Contact = ({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) => {
  const H = headingLevel;
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="band scroll-mt-20">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <H id="enquire-title" className={headingLevel === 'h1' ? 'display' : 'title'}>
            Tell us about your space
          </H>
          <p className="lede mt-6">
            Every enquiry reaches Aarav directly. The first consultation is free, and we reply within one working day.
          </p>

          <ul data-reveal="stagger" className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group grid grid-cols-[18px_88px_1fr] items-center gap-3 py-4 text-nav"
                >
                  <span className="text-ink-3 transition-colors duration-150 group-hover:text-ink" aria-hidden="true">{c.icon}</span>
                  <span className="text-ink-3">{c.label}</span>
                  <span className="break-all text-ink underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 group-hover:decoration-ink/40">
                    {c.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-sheet p-6 md:p-10 lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
