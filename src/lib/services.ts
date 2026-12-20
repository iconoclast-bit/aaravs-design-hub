import { portfolio, projectByKey } from '@/assets/portfolio';

export interface Service {
  id: string;
  title: string;
  /** what the enquiry form calls it */
  formType: string;
  short: string;
  long: string;
  image: string;
  imageAlt: string;
  includes: string[];
}

export const services: Service[] = [
  {
    id: 'residential',
    title: 'Homes',
    formType: 'Home interior',
    short: 'Apartments, villas and family homes, room by room or the whole house.',
    long: 'A home that reflects the people in it and works for the way they live, from the layout to the last lamp.',
    image: projectByKey('d3').src,
    imageAlt: 'Master bedroom with a tufted headboard wall',
    includes: [
      'Complete home makeovers or single rooms',
      'Space planning and furniture layouts',
      'Furniture selection and placement',
      'Colour, material and finish schedules',
      'Lighting design',
      'Storage and joinery',
    ],
  },
  {
    id: 'commercial',
    title: 'Workplaces',
    formType: 'Office or retail',
    short: 'Offices, cabins and retail that work for your team and speak for your brand.',
    long: 'Workplaces that help people do their best work and leave clients with the right impression.',
    image: projectByKey('d12').src,
    imageAlt: 'Backlit timber display cabinet in an office',
    includes: [
      'Office space planning',
      'Cabins, lounges and meeting rooms',
      'Retail store design',
      'Brand colours and materials built in',
      'Ergonomic workstations',
      'Reception and client areas',
    ],
  },
  {
    id: 'turnkey',
    title: 'Turnkey builds',
    formType: 'Turnkey build',
    short: 'Bare shell to finished space, with one team accountable from start to handover.',
    long: 'From the concept sketch to the final door handle under one roof, so you deal with one team, not ten contractors.',
    image: portfolio.a4,
    imageAlt: 'Foyer passage with a recessed timber ceiling',
    includes: [
      'Site survey of the bare shell',
      'Photoreal 3D renders before work starts',
      'Joinery, lighting and furniture installed by our crews',
      'Site supervision through every stage',
      'Styling and handover',
    ],
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    formType: 'Hospitality',
    short: 'Hotels, restaurants and cafés where the room is part of the experience.',
    long: 'Spaces that tell your brand story and make guests want to stay longer and come back.',
    image: portfolio.livingDining,
    imageAlt: 'Living and dining room zoned with a glass display unit',
    includes: [
      'Hotel lobbies and guest rooms',
      'Restaurants and cafés',
      'Spa and wellness areas',
      'Event and conference spaces',
      'Boutique stays',
    ],
  },
];

export const extraServices = [
  { title: 'Design consultation', text: 'One meeting to talk through your space, your style and your budget, and leave with a clear next step.' },
  { title: 'Colour and material selection', text: 'Help choosing the paint, stone, wood, fabric and finishes that hold the room together.' },
  { title: 'Lighting design', text: 'Layered lighting for mood and for use, planned before the ceiling goes up.' },
];

export const steps = [
  { title: 'Consultation', text: 'We meet, listen and look at the site. You tell us how you live or work, your style and your budget.' },
  { title: 'Concept and 3D', text: 'Layouts, mood boards and photoreal 3D renders, so you walk the room before a single tile is laid.' },
  { title: 'Build', text: 'Joinery, lighting and furniture installed by our own crews, supervised on site.' },
  { title: 'Handover', text: 'The finished space, styled and handed over. You just bring the people.' },
];
