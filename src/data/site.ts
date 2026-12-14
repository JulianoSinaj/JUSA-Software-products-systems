/**
 * Single source of truth for brand and contact details.
 * Empty strings are treated as "not configured": the matching link or
 * channel is simply not rendered, so nothing ships pointing nowhere.
 */
interface SiteConfig {
  name: string
  /** Studio the site belongs to, credited in the footer. */
  studio: string
  location: string
  email: string
  links: { github: string; linkedin: string }
}

export const site: SiteConfig = {
  name: 'Juliano Sinaj',
  studio: 'JUSA',
  location: 'Ancona, Italy',

  email: 'julianosinaj@gmail.com',

  links: {
    github: 'https://github.com/JulianoSinaj',
    linkedin: 'https://www.linkedin.com/in/juliano-sinaj1/',
  },
}

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
] as const
