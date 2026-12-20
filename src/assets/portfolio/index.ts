import { driveImages } from '../drive';
// Photos live in public/images so the site works on any host, not just Lovable.
const P = (f: string) => `/images/portfolio/${f}`;
const D = (f: string) => `/images/drive/${f}`;

export const portfolio = {
  a1: P('a1.jpg'),
  a4: P('a4.jpg'),
  a5: P('a5.jpg'),
  livingArch: P('living-arch.jpg'),
  livingDining: P('living-dining.jpg'),
  office1: P('office-1.jpg'),
  office2: P('office-2.jpg'),
  drive: driveImages,
};

export type Category = 'Homes' | 'Workspaces' | 'Hospitality';

export interface Project {
  key: string;
  title: string;
  category: Category;
  src: string;
  /** width / height of the file, so the grid reserves the right space */
  ratio: number;
  note: string;
  place?: string;
  year?: string;
}

// Every image appears once. Several files in /images/drive are copies of the
// portfolio files, so only the distinct ones are listed here. Locations and
// years were confirmed by the studio; projects without them have none on record.
export const projects: Project[] = [
  { key: 'living-arch', title: 'Living room with an arched mural', category: 'Homes', src: P('living-arch.jpg'), ratio: 1600 / 982, note: 'A lit arch frames a painted mural behind soft, rounded seating and a sculpted coffee table.' },
  { key: 'a1', title: 'Formal living under a brass chandelier', category: 'Homes', src: P('a1.jpg'), ratio: 1600 / 1097, note: 'Panelled walls, a marble-topped table and a brass chandelier in a calm ivory scheme.', place: 'Mumbai', year: '2024' },
  { key: 'd4', title: 'Lounge with fluted panelling', category: 'Homes', src: D('d4.jpg'), ratio: 1302 / 973, note: 'Warm cove light over fluted wall panels, open shelving and low, deep seating.', place: 'Delhi', year: '2023' },
  { key: 'living-dining', title: 'Living and dining together', category: 'Homes', src: P('living-dining.jpg'), ratio: 1600 / 1271, note: 'One long room zoned with a glass display unit, a statement lamp and a round dining set.', place: 'Gurugram', year: '2023' },
  { key: 'd5', title: 'Dining beneath a floating stair', category: 'Hospitality', src: D('d5.jpg'), ratio: 879 / 625, note: 'A sculptural dining table set under a cantilevered stair with a glass balustrade.', place: 'Goa', year: '2023' },
  { key: 'd3', title: 'Master bedroom', category: 'Homes', src: D('d3.jpg'), ratio: 1024 / 635, note: 'A tufted headboard wall, floral panelling and layered bedside lighting.', place: 'Pune', year: '2022' },
  { key: 'a5', title: 'Entrance with a sunburst mirror', category: 'Homes', src: P('a5.jpg'), ratio: 1600 / 1097, note: 'A carved console and sunburst mirror between panelled walls and wall lights.' },
  { key: 'a4', title: 'Foyer passage', category: 'Homes', src: P('a4.jpg'), ratio: 1600 / 1097, note: 'A recessed timber ceiling and framed art lead from the front door into the home.' },
  { key: 'office-1', title: 'Office with linear lighting', category: 'Workspaces', src: P('office-1.jpg'), ratio: 1600 / 1200, note: 'Continuous light lines, a glass partition and backlit shelving in a private office.', place: 'Bengaluru', year: '2024' },
  { key: 'office-2', title: 'Display wall with yellow niches', category: 'Workspaces', src: P('office-2.jpg'), ratio: 1200 / 1600, note: 'Black steel shelving with timber and lit yellow boxes, beside quilted lounge chairs.', place: 'Hyderabad', year: '2022' },
  { key: 'd12', title: 'Lit display cabinet', category: 'Workspaces', src: D('d12.jpg'), ratio: 1200 / 1600, note: 'Backlit timber shelves for awards and objects over closed storage.' },
  { key: 'd6', title: 'Reception console', category: 'Hospitality', src: D('d6.jpg'), ratio: 1200 / 1600, note: 'A slim console, round mirror and planting against a fluted wall at the entrance.', place: 'Rishikesh', year: '2022' },
  { key: 'd7', title: 'Cabin with oak shelving', category: 'Workspaces', src: D('d7.jpg'), ratio: 1600 / 1200, note: 'Built-in oak and white storage around a two-tone desk.' },
  { key: 'd8', title: 'Cabin with a steel display grid', category: 'Workspaces', src: D('d8.jpg'), ratio: 1600 / 1200, note: 'A black steel grid with yellow niches divides the cabin from the workspace.' },
];

/** Category, place and year, as one quiet caption line. */
export const projectMeta = (p: Project) => [p.category, p.place, p.year].filter(Boolean).join(', ');

export const projectByKey = (key: string) => projects.find((p) => p.key === key)!;

// Kept for components that still import it.
export const galleryProjects = projects;
