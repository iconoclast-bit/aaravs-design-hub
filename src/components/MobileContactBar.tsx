import { Phone } from 'lucide-react';
import { telHref, whatsappHref, DEFAULT_WHATSAPP_TEXT } from '@/lib/site';
import { WhatsAppIcon } from './icons';

/** Phones get the two ways most clients reach the studio, always one tap away. */
const MobileContactBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-paper/95 backdrop-blur-sm lg:hidden">
    <div className="grid grid-cols-2 gap-3 px-4 py-3" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
      <a href={whatsappHref(DEFAULT_WHATSAPP_TEXT)} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-11">
        <WhatsAppIcon /> WhatsApp
      </a>
      <a href={telHref} className="btn btn-secondary h-11">
        <Phone className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" /> Call
      </a>
    </div>
  </div>
);

export default MobileContactBar;
