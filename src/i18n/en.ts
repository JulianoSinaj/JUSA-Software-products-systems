import type { ProjectId } from '../data/projects'
import type { NavId } from '../data/site'
import type { SolutionId } from '../data/solutions'

/**
 * English copy: the default language, and the shape every other language
 * must match. `sq.ts` and `it.ts` are typed as `Copy`, so a missing or
 * misspelled key fails the build.
 */
export interface Copy {
  meta: { title: string; description: string }
  common: {
    language: string
    skipToContent: string
    startProject: string
    newTab: string
    close: string
    menu: string
  }
  nav: Record<NavId | 'contact', string>
  navLabels: { main: string; footer: string }
  /** Controls under a swipe rail. Whole phrases, because adjectives agree with the noun. */
  rail: Record<'project' | 'service' | 'step', { item: string; previous: string; next: string }>
  railOf: string
  hero: {
    role: string
    title: string
    accent: string
    intro: string
    seeWork: string
  }
  work: {
    label: string
    title: string
    accent: string
    lead: string
    list: string
    sourceCode: string
    firstDemo: string
    liveSite: string
    viewProject: string
    requestPath: string
    builtWith: string
    highlights: string
    previous: string
    nextProject: string
    swipe: string
    viewCode: string
    visitSite: string
    /** Read after a link's visible label by screen readers. */
    linkContext: (name: string) => string
    howBuilt: (name: string) => string
    onDesktop: (name: string) => string
    onPhone: (name: string) => string
  }
  projects: Record<
    ProjectId,
    {
      kind: string
      summary: string
      highlights: string[]
      linkLabel: string
      /** For systems with no public screen: the path a request takes. */
      flow?: { name: string; note: string }[]
    }
  >
  services: { label: string; title: string; accent: string; lead: string }
  solutions: Record<SolutionId, { title: string; summary: string }>
  process: {
    label: string
    title: string
    accent: string
    list: string
    steps: { title: string; body: string }[]
  }
  about: {
    label: string
    title: string
    accent: string
    lead: string
    career: string
    milestones: { when: string; title: string; org: string; href?: string; body: string; current?: boolean }[]
  }
  faq: { label: string; title: string; accent: string; items: { q: string; a: string }[] }
  contact: {
    label: string
    title: string
    accent: string
    lead: string
  }
  form: {
    required: string
    name: string
    email: string
    company: string
    topic: string
    timeline: string
    timelinePlaceholder: string
    message: string
    topics: Record<'mvp' | 'platform' | 'scaling' | 'support' | 'security' | 'other', string>
    errors: {
      nameRequired: string
      nameShort: string
      emailRequired: string
      emailInvalid: string
      messageLong: (max: number) => string
    }
    honeypot: string
    /** Followed by a link to GitHub and a full stop. */
    failed: string
    consent: string
    sending: string
    readyTitle: string
    readyBody: string
    sentTitle: string
    sentBody: string
    again: string
    mail: { subject: (topic: string) => string; timeline: string }
  }
  footer: { question: string; title: string; accent: string; index: string; elsewhere: string; backToTop: string }
}

export const en: Copy = {
  meta: {
    title: 'Juliano Sinaj — Full-Stack Developer',
    description:
      'Juliano Sinaj is a full-stack developer specializing in clean architecture, high-performance backends, and modern interfaces.',
  },
  common: {
    language: 'Language',
    skipToContent: 'Skip to content',
    startProject: 'Start a project',
    newTab: '(opens in a new tab)',
    close: 'Close',
    menu: 'Menu',
  },
  nav: {
    work: 'Work',
    services: 'Services',
    process: 'Process',
    about: 'About',
    faq: 'FAQ',
    contact: 'Contact',
  },
  navLabels: { main: 'Main', footer: 'Footer' },
  rail: {
    project: { item: 'project', previous: 'Previous project', next: 'Next project' },
    service: { item: 'service', previous: 'Previous service', next: 'Next service' },
    step: { item: 'step', previous: 'Previous step', next: 'Next step' },
  },
  railOf: 'of',
  hero: {
    role: 'Full-stack developer',
    title: 'Redefining the Art of',
    accent: 'Engineering',
    intro: 'I don’t just write code. I connect the dots, from idea to the screen in your hand.',
    seeWork: 'See the work',
  },
  work: {
    label: 'Work',
    title: 'Selected work,',
    accent: 'live and in code.',
    lead: 'Client sites you can visit, and engineering systems whose source you can read.',
    list: 'Projects',
    sourceCode: 'Source code',
    firstDemo: 'First demo',
    liveSite: 'Live site',
    viewProject: 'View project',
    requestPath: 'Request path',
    builtWith: 'Built with',
    highlights: 'Highlights',
    previous: 'Previous',
    nextProject: 'Next project',
    swipe: 'Swipe ← → for more',
    viewCode: 'View code',
    visitSite: 'Visit site',
    linkContext: (name) => `for ${name} (opens in a new tab)`,
    howBuilt: (name) => `How ${name} is put together`,
    onDesktop: (name) => `${name} on desktop`,
    onPhone: (name) => `${name} on a phone`,
  },
  projects: {
    'li-ro': {
      kind: 'Restaurant website in Panaja, Vlorë',
      summary:
        'Guests read the menu, find the taverna and reserve a table by phone or message.',
      highlights: ['Albanian and English', 'Menu with prices', 'Reservations by phone, WhatsApp or Viber'],
      linkLabel: 'Visit the live site',
    },
    krox: {
      kind: 'Corporate website for a construction company in Vlorë',
      summary:
        'Presents the company’s services and building projects, from design to final inspection.',
      highlights: ['Albanian, English and Italian', 'Project portfolio by category', 'Careers page'],
      linkLabel: 'Visit the live site',
    },
    ionis: {
      kind: 'Residence and hotel tower in Vlorë. First demo, unfinished',
      summary:
        'Visitors explore a 28-story waterfront tower, pick a floor and see its view and which residences are free.',
      highlights: ['Interactive floor-by-floor tower', 'Availability for each level', 'Day and night views of the shore'],
      linkLabel: 'Visit the first demo',
    },
    'maria-maria': {
      kind: 'Boutique wine e-commerce',
      summary:
        'Italian boutique wines sold in Germany, where each label gets its own story.',
      highlights: ['Story-led landing pages', 'Stripe payments', 'Wine region maps'],
      linkLabel: 'Visit the live site',
    },
    'school-library': {
      kind: 'Library management Web API',
      summary:
        'Teachers upload material and students download it, with admin oversight and audit logging.',
      highlights: ['Clean Architecture and CQRS', 'JWT in HTTP-only cookies', 'Containerised with Docker'],
      linkLabel: 'Read the code',
      flow: [
        { name: 'Web API', note: 'REST controllers, authentication' },
        { name: 'Application', note: 'Commands, queries, validation' },
        { name: 'Domain', note: 'Users, materials, download logs' },
        { name: 'Infrastructure', note: 'EF Core, PostgreSQL, file storage' },
      ],
    },
    'iot-dashboard': {
      kind: 'Environmental monitoring, University of Camerino',
      summary:
        'Temperature, humidity, CO₂ and light readings from university rooms, stored and streamed live to the browser.',
      highlights: ['MQTT ingestion', 'Live updates over WebSocket', 'Building, floor and room drill-down'],
      linkLabel: 'Read the code',
      flow: [
        { name: 'Sensors', note: 'Publish to an MQTT broker' },
        { name: 'Java backend', note: 'Subscribes and processes' },
        { name: 'MongoDB', note: 'Keeps the history' },
        { name: 'React dashboard', note: 'REST and live WebSocket' },
      ],
    },
  },
  services: {
    label: 'Services',
    title: 'What I can build',
    accent: 'for you.',
    lead: 'One developer across the whole product, so every part fits the others.',
  },
  solutions: {
    web: {
      title: 'Web & API architecture',
      summary: 'Typed APIs, clear service layers and web interfaces that hold up under real traffic.',
    },
    cloud: {
      title: 'Cloud & delivery',
      summary: 'Containers, managed databases and pipelines that build, test and ship on every push.',
    },
    mobile: {
      title: 'Mobile applications',
      summary: 'One React Native codebase for iOS and Android, with live location and notifications.',
    },
    iot: {
      title: 'Hardware & IoT',
      summary: 'Microcontroller prototypes, device-to-device communication and the dashboards that monitor them.',
    },
  },
  process: {
    label: 'Process',
    title: 'From first message',
    accent: 'to production.',
    list: 'Process steps',
    steps: [
      {
        title: 'Scope',
        body: 'You send the requirements and timeline. We talk through priorities and what the first release has to do.',
      },
      {
        title: 'Architecture',
        body: 'Domain boundaries, data model, API contracts and hosting are settled as a clear technical path.',
      },
      {
        title: 'Build',
        body: 'Backend and interface are developed together, against the same typed API.',
      },
      {
        title: 'Deploy',
        body: 'Containers, a managed database and an automated pipeline take it to production.',
      },
    ],
  },
  about: {
    label: 'About',
    title: 'The developer',
    accent: 'behind JUSA.',
    lead: 'I’m Juliano Sinaj, a full-stack developer. I design and build websites, mobile apps and the systems behind them, and I follow each project myself, from the first conversation to launch.',
    career: 'Career',
    milestones: [
      {
        when: 'Present',
        title: 'Software engineer',
        org: 'Visions Intelligence',
        href: 'https://visionsintelligence.com',
        body: 'Branding, web design and development agency in Brussels.',
        current: true,
      },
      {
        when: 'Present',
        title: 'Founder, full-stack engineer',
        org: 'JUSA',
        body: 'Architecture, development, deployment and interface design for client projects.',
        current: true,
      },
      {
        when: 'July 2026',
        title: 'Degree in Computer Science',
        org: 'University of Camerino (UNICAM)',
        body: 'Thesis on a platform for managing IoT devices over MQTT.',
      },
    ],
  },
  faq: {
    label: 'Questions',
    title: 'Before you',
    accent: 'write.',
    items: [
      {
        q: 'Which technologies do you work in?',
        a: 'Mainly .NET, FastAPI, Spring Boot, React, React Native, PostgreSQL, MongoDB and Docker. I can adapt to other technologies when your project needs it.',
      },
      {
        q: 'Where are you based?',
        a: 'I work fully remotely, and I’m happy to meet in person when it helps the project.',
      },
      {
        q: 'Can I see work that is not public?',
        a: 'Yes. Client and private repositories are not linked here, but I can walk you through them on a call.',
      },
    ],
  },
  contact: {
    label: 'Contact',
    title: 'Start your project',
    accent: 'this week.',
    lead: 'Tell me what you need and your timeline. I’ll reply within one business day.',
  },
  form: {
    required: 'Required',
    name: 'Full name',
    email: 'Email',
    company: 'Company (optional)',
    topic: 'What type of project?',
    timeline: 'Project timeline (optional)',
    timelinePlaceholder: 'e.g. 8–12 weeks',
    message: 'Project details (optional)',
    topics: {
      mvp: 'MVP development',
      platform: 'Full-scale platform',
      scaling: 'Optimization and scaling',
      support: 'Ongoing team support',
      security: 'Security and infrastructure',
      other: 'Other',
    },
    errors: {
      nameRequired: 'Enter your name.',
      nameShort: 'Enter at least 2 characters.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email, like name@company.com.',
      messageLong: (max) => `Keep the message under ${max} characters.`,
    },
    honeypot: 'Leave this field empty',
    failed: 'Your request could not be sent. It is still in the form: try again, or reach out on',
    consent:
      'I agree that my contact and project details may be used to respond to this inquiry. I will not include passwords or other sensitive credentials.',
    sending: 'Sending',
    readyTitle: 'Ready to send.',
    readyBody: 'Your mail app has opened with your request filled in. Send it from there to complete it.',
    sentTitle: 'Request received.',
    sentBody: 'Thank you. I will review your details and email you within one business day to discuss your project.',
    again: 'Send another request',
    mail: { subject: (topic) => `JUSA inquiry — ${topic}`, timeline: 'Timeline' },
  },
  footer: {
    question: 'Have a project in mind?',
    title: 'Start a',
    accent: 'conversation',
    index: 'Index',
    elsewhere: 'Elsewhere',
    backToTop: 'Back to top',
  },
}
