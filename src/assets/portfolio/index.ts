import { driveImages } from '../drive';
// Photos live in public/images so the site works on any host, not just Lovable.
const a1 = { url: '/images/portfolio/a1.jpg' };
const a4 = { url: '/images/portfolio/a4.jpg' };
const a5 = { url: '/images/portfolio/a5.jpg' };
const livingArch = { url: '/images/portfolio/living-arch.jpg' };
const livingDining = { url: '/images/portfolio/living-dining.jpg' };
const office1 = { url: '/images/portfolio/office-1.jpg' };
const office2 = { url: '/images/portfolio/office-2.jpg' };

export const portfolio = {
  a1: a1.url,
  a4: a4.url,
  a5: a5.url,
  livingArch: livingArch.url,
  livingDining: livingDining.url,
  office1: office1.url,
  office2: office2.url,
  drive: driveImages,
};

export const galleryProjects = [
  { key: 'livingArch', title: 'Arched Mural Living Room', category: 'Residential', src: livingArch.url, span: 'md:col-span-7 md:row-span-2 aspect-[4/5]' },
  { key: 'office1', title: 'Corporate Lounge Suite', category: 'Commercial', src: office1.url, span: 'md:col-span-5 aspect-[4/3]' },
  { key: 'a1', title: 'Classical Penthouse Living', category: 'Residential', src: a1.url, span: 'md:col-span-5 aspect-[4/3]' },
  { key: 'a4', title: 'Sculpted Foyer Passage', category: 'Complete Build', src: a4.url, span: 'md:col-span-6 aspect-[3/4]' },
  { key: 'livingDining', title: 'Living & Dining Ensemble', category: 'Residential', src: livingDining.url, span: 'md:col-span-6 aspect-[3/4]' },
  { key: 'a5', title: 'Sunburst Entryway', category: 'Residential', src: a5.url, span: 'md:col-span-7 aspect-[16/10]' },
  { key: 'office2', title: 'Curated Display Wall', category: 'Commercial', src: office2.url, span: 'md:col-span-5 aspect-[4/5]' },
];
