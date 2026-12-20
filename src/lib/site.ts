// One place for the studio's contact details, so every page says the same thing.
export const STUDIO = {
  name: 'Design by Aarav',
  phoneDisplay: '+91 95997 65044',
  phoneTel: '+919599765044',
  whatsapp: '919599765044',
  email: 'info@designbyaarav.in',
  instagram: 'https://www.instagram.com/designbyaarav/',
  facebook: 'https://www.facebook.com/profile.php?id=100090804632092',
  addressLine: 'Sector 62, Noida 201309',
  region: 'Uttar Pradesh, India',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sector+62+Noida+201309',
  replyPromise: 'Aarav replies within one working day',
};

export const telHref = `tel:${STUDIO.phoneTel}`;
export const mailHref = `mailto:${STUDIO.email}`;

export const whatsappHref = (text?: string) =>
  `https://wa.me/${STUDIO.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const DEFAULT_WHATSAPP_TEXT =
  'Hello Aarav, I would like to talk about an interior project.';

export const NAV = [
  { title: 'Work', path: '/gallery' },
  { title: 'Services', path: '/services' },
  { title: 'Live Updates', path: '/#live-updates' },
  { title: 'About', path: '/about' },
  { title: 'Contact', path: '/contact' },
];
