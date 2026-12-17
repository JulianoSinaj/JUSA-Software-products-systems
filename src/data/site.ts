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

/** Sections in the main navigation, in order. Labels live in `src/i18n/`. */
export const navIds = ['work', 'services', 'process', 'about', 'faq'] as const
export type NavId = (typeof navIds)[number]
