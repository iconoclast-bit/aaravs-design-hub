import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Brand from './Brand';
import { NAV, STUDIO, telHref, whatsappHref, DEFAULT_WHATSAPP_TEXT } from '@/lib/site';
import { WhatsAppIcon } from './icons';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.key]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-paper/95 backdrop-blur-sm',
          'transition-[border-color] duration-200',
          scrolled ? 'border-ink/10' : 'border-transparent',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
          <Brand />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap text-nav transition-colors duration-150',
                    isActive && !item.path.includes('#') ? 'text-ink underline decoration-bronze underline-offset-8' : 'text-ink-2 hover:text-ink',
                  )
                }
              >
                {item.title}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <a href={telHref} className="hidden items-center gap-2 whitespace-nowrap text-nav xl:flex text-ink-2 transition-colors duration-150 hover:text-ink">
              <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {STUDIO.phoneDisplay}
            </a>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Book a consultation
            </Link>
          </div>

          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col bg-paper lg:hidden',
          'transition-[opacity,transform] duration-200',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="shell flex flex-col pt-6">
          {[{ title: 'Home', path: '/' }, ...NAV].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                cn('border-b border-ink/10 py-4 font-serif text-[32px] leading-tight', isActive && !item.path.includes('#') ? 'text-ink' : 'text-ink-2')
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>
        <div className="shell mt-auto grid gap-3 pb-8">
          <p className="text-sm text-ink-3">{STUDIO.replyPromise}</p>
          <a href={whatsappHref(DEFAULT_WHATSAPP_TEXT)} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="btn btn-primary">
            <WhatsAppIcon /> Message on WhatsApp
          </a>
          <a href={telHref} tabIndex={open ? 0 : -1} className="btn btn-secondary">
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" /> Call {STUDIO.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
