export interface Project {
  name: string
  kind: string
  summary: string
  highlights: string[]
  stack: string[]
  /** Live site or public repository. Omit when there is nothing to link. */
  href?: string
  linkLabel?: string
  /** Screenshots in public/work/: `<shot>.jpg` (desktop) and `<shot>-phone.jpg`. */
  shot?: string
  /** For systems with no public screen: the path a request takes. */
  flow?: { name: string; note: string }[]
}

export const projects: Project[] = [
  {
    name: 'Taverna Li-Ro',
    kind: 'Restaurant website in Panaja, Vlorë',
    summary:
      'A site for a steak and seafood taverna among the olive groves: guests read the menu, find the place and reserve a table by phone or message.',
    highlights: ['Albanian and English', 'Menu with prices', 'Reservations by phone, WhatsApp or Viber'],
    stack: ['UI/UX', 'Next.js'],
    href: 'https://www.li-ro.website/',
    linkLabel: 'Visit the live site',
    shot: 'li-ro',
  },
  {
    name: 'KROX',
    kind: 'Corporate website for a construction company in Vlorë',
    summary:
      'A site that presents KROX SHPK from design to final inspection, with its services, its building projects and a way to get in touch.',
    highlights: ['Albanian, English and Italian', 'Project portfolio by category', 'Careers page'],
    stack: ['UI/UX', 'React'],
    href: 'https://krox.estate/',
    linkLabel: 'Visit the live site',
    shot: 'krox',
  },
  {
    name: 'Maria Maria',
    kind: 'Boutique wine e-commerce',
    summary: 'A storefront for Italian boutique wines sold in Germany, where each label gets its own story.',
    highlights: ['Story-led landing pages', 'Stripe payments', 'Wine region maps'],
    stack: ['E-commerce', 'Stripe', 'Maps'],
    href: 'https://www.maria-maria.de/',
    linkLabel: 'Visit the live site',
    shot: 'maria-maria',
  },
  {
    name: 'School Library',
    kind: 'Library management Web API',
    summary:
      'A digital library where teachers upload material and students download it, with admin oversight and audit logging.',
    highlights: ['Clean Architecture and CQRS', 'JWT in HTTP-only cookies', 'Containerised with Docker'],
    stack: ['.NET 10', 'EF Core', 'PostgreSQL', 'Docker'],
    href: 'https://github.com/JulianoSinaj/School-Library-Teacher-Student',
    linkLabel: 'Read the code',
    flow: [
      { name: 'Web API', note: 'REST controllers, authentication' },
      { name: 'Application', note: 'Commands, queries, validation' },
      { name: 'Domain', note: 'Users, materials, download logs' },
      { name: 'Infrastructure', note: 'EF Core, PostgreSQL, file storage' },
    ],
  },
  {
    name: 'IoT Dashboard',
    kind: 'Environmental monitoring, University of Camerino',
    summary:
      'Temperature, humidity, CO₂ and light readings from university rooms, stored for history and streamed live to the browser.',
    highlights: ['MQTT ingestion', 'Live updates over WebSocket', 'Building, floor and room drill-down'],
    stack: ['Java', 'MQTT', 'MongoDB', 'React'],
    href: 'https://github.com/JulianoSinaj/Iot-UNICAM-Dashboard',
    linkLabel: 'Read the code',
    flow: [
      { name: 'Sensors', note: 'Publish to an MQTT broker' },
      { name: 'Java backend', note: 'Subscribes and processes' },
      { name: 'MongoDB', note: 'Keeps the history' },
      { name: 'React dashboard', note: 'REST and live WebSocket' },
    ],
  },
]

/** Smaller entries without a public link worth showing. */
export const moreWork = [
  {
    name: 'Vehicle App',
    kind: 'Fleet maintenance, mobile',
    detail: 'React Native, Python and PostgreSQL, with reminders driven by GPS mileage. Private repository.',
  },
]
