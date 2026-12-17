import type { Copy } from '../i18n'

export type ProjectId = 'li-ro' | 'krox' | 'ionis' | 'maria-maria' | 'school-library' | 'iot-dashboard'

interface ProjectEntry {
  id: ProjectId
  name: string
  stack: string[]
  /** Live site or public repository. Omit when there is nothing to link. */
  href?: string
  /** Online, but still a work in progress. */
  demo?: boolean
  /** Screenshots in public/work/: `<shot>.jpg` (desktop) and `<shot>-phone.jpg`. */
  shot?: string
}

/** A project with its copy in one language. */
export type Project = ProjectEntry & Copy['projects'][ProjectId]

/** Order, names and links. The copy for each id lives in `src/i18n/`. */
const entries: ProjectEntry[] = [
  {
    id: 'li-ro',
    name: 'Taverna Li-Ro',
    stack: ['UI/UX', 'Next.js'],
    href: 'https://www.li-ro.website/',
    shot: 'li-ro',
  },
  {
    id: 'krox',
    name: 'KROX',
    stack: ['UI/UX', 'React'],
    href: 'https://krox.estate/',
    shot: 'krox',
  },
  {
    id: 'ionis',
    name: 'The Ionis Grand',
    stack: ['UI/UX', 'Next.js'],
    href: 'https://ionis-five.vercel.app/',
    shot: 'ionis',
    demo: true,
  },
  {
    id: 'maria-maria',
    name: 'Maria Maria',
    stack: ['E-commerce', 'Stripe', 'Maps'],
    href: 'https://www.maria-maria.de/',
    shot: 'maria-maria',
  },
  {
    id: 'school-library',
    name: 'School Library',
    stack: ['.NET 10', 'EF Core', 'PostgreSQL', 'Docker'],
    href: 'https://github.com/JulianoSinaj/School-Library-Teacher-Student',
  },
  {
    id: 'iot-dashboard',
    name: 'IoT Dashboard',
    stack: ['Java', 'MQTT', 'MongoDB', 'React'],
    href: 'https://github.com/JulianoSinaj/Iot-UNICAM-Dashboard',
  },
]

export const projectsIn = (t: Copy): Project[] => entries.map((entry) => ({ ...entry, ...t.projects[entry.id] }))

/** Smaller entries without a public link worth showing. Not rendered yet, so not translated. */
export const moreWork = [
  {
    name: 'Vehicle App',
    kind: 'Fleet maintenance, mobile',
    detail: 'React Native, Python and PostgreSQL, with reminders driven by GPS mileage. Private repository.',
  },
]
