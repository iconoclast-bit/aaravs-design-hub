// Short clips cut from the studio's own phone footage of real sites (Google
// Drive, Dec 2026). Each is a silent, looping 540x960 H.264 file with a poster.
// Order tells the story of a project: bare shell, work in progress, handover.

export type Stage = 'Shell' | 'In progress' | 'Handover';

export interface SiteFilm {
  key: string;
  title: string;
  stage: Stage;
  /** what the clip shows, read out to screen readers and shown in the viewer */
  note: string;
}

const V = (key: string) => `/videos/site/${key}`;
export const filmSrc = (f: SiteFilm) => `${V(f.key)}.mp4`;
export const filmPoster = (f: SiteFilm) => `${V(f.key)}.jpg`;

export const siteFilms: SiteFilm[] = [
  { key: 'shell', title: 'Where it starts', stage: 'Shell', note: 'A bare concrete floor plate with a brick stair, before any interior work.' },
  { key: 'site-visit', title: 'Walking the site with drawings', stage: 'In progress', note: 'Checking the drawings against the rooms with the client and the site team.' },
  { key: 'arch-niche', title: 'A lit arch going in', stage: 'In progress', note: 'A layered arch niche with its cove light on, still wrapped for the painters.' },
  { key: 'light-lines', title: 'Light lines down the corridor', stage: 'In progress', note: 'Recessed light lines running along the ceiling and walls of the entrance passage.' },
  { key: 'living-handover', title: 'Living room on handover day', stage: 'Handover', note: 'Light-line ceilings, a painted arch mural and new furniture still in its wrap.' },
  { key: 'arched-passage', title: 'Through the arch to the bedrooms', stage: 'Handover', note: 'A timber-lined arch and panelled passage leading from the lounge to the bedrooms.' },
  { key: 'chandelier-living', title: 'The door opens on the living room', stage: 'Handover', note: 'A brass chandelier, a lit display tower and light lines across the ceiling.' },
  { key: 'mandir', title: 'Mandir with a carved jaali', stage: 'Handover', note: 'A carved arch panel outlined in light above a marble ledge.' },
  { key: 'dining', title: 'Dining under a crystal chandelier', stage: 'Handover', note: 'A long marble-topped table, velvet chairs and a stone-look feature wall.' },
  { key: 'kids-room', title: "A child's jungle bedroom", stage: 'Handover', note: 'A hand-drawn jungle mural over an upholstered bed and a curved study desk.' },
];
