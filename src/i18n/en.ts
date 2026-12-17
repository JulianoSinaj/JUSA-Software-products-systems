import type { ProjectId } from '../data/projects'
import type { NavId } from '../data/site'
import type { SolutionId } from '../data/solutions'
import type { StackGroupId } from '../data/stack'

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
  rail: Record<'project' | 'service' | 'step' | 'milestone', { item: string; previous: string; next: string }>
  railOf: string
  hero: {
    role: string
    title: string
    accent: string
    intro: string
    seeWork: string
    approach: string
    scope: string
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
  solutions: Record<SolutionId, { title: string; summary: string; capabilities: string[] }>
  process: {
    label: string
    title: string
    accent: string
    list: string
    step: string
    steps: { title: string; body: string }[]
  }
  disciplines: string[]
  stack: { label: string; title: string; accent: string; groups: Record<StackGroupId, string> }
  about: {
    label: string
    title: string
    accent: string
    lead: string
    career: string
    stats: { value: string; label: string }[]
    milestones: { when: string; title: string; org: string; body: string; points: string[]; current?: boolean }[]
  }
  faq: { label: string; title: string; accent: string; items: { q: string; a: string }[] }
  contact: {
    label: string
    title: string
    accent: string
    lead: string
    steps: string[]
    preferRepository: string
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
    topics: Record<'mvp' | 'platform' | 'scaling' | 'support' | 'security', string>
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
    milestone: { item: 'milestone', previous: 'Previous milestone', next: 'Next milestone' },
  },
  railOf: 'of',
  hero: {
    role: 'Full-stack developer',
    title: 'Redefining the Art of',
    accent: 'Engineering',
    intro:
      'I’m Juliano Sinaj, a remote full-stack developer who can take your product from first idea to production. From backend architecture and APIs to web and mobile interfaces, cloud delivery, and IoT, I bring the pieces together and adapt to the needs of your project.',
    seeWork: 'See the work',
    approach: 'Plan · Design · Build',
    scope: 'Architecture · Interface · Deployment',
  },
  work: {
    label: 'Selected work',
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
        'A site for a steak and seafood taverna among the olive groves: guests read the menu, find the place and reserve a table by phone or message.',
      highlights: ['Albanian and English', 'Menu with prices', 'Reservations by phone, WhatsApp or Viber'],
      linkLabel: 'Visit the live site',
    },
    krox: {
      kind: 'Corporate website for a construction company in Vlorë',
      summary:
        'A site that presents KROX SHPK from design to final inspection, with its services, its building projects and a way to get in touch.',
      highlights: ['Albanian, English and Italian', 'Project portfolio by category', 'Careers page'],
      linkLabel: 'Visit the live site',
    },
    ionis: {
      kind: 'Residence and hotel tower in Vlorë. First demo, unfinished',
      summary:
        'This is the first demo, and the site is not finished yet. Visitors explore a 28-story waterfront tower, pick a floor and see its height, its view and which residences are free.',
      highlights: ['Interactive floor-by-floor tower', 'Availability for each level', 'Day and night views of the shore'],
      linkLabel: 'Visit the first demo',
    },
    'maria-maria': {
      kind: 'Boutique wine e-commerce',
      summary: 'A storefront for Italian boutique wines sold in Germany, where each label gets its own story.',
      highlights: ['Story-led landing pages', 'Stripe payments', 'Wine region maps'],
      linkLabel: 'Visit the live site',
    },
    'school-library': {
      kind: 'Library management Web API',
      summary:
        'A digital library where teachers upload material and students download it, with admin oversight and audit logging.',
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
        'Temperature, humidity, CO₂ and light readings from university rooms, stored for history and streamed live to the browser.',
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
    lead: 'One developer across the whole product, so the database, the API and the screen are designed to fit each other.',
  },
  solutions: {
    web: {
      title: 'Web & API architecture',
      summary:
        'Backend systems designed around clear contracts: typed APIs, layered services and web interfaces that hold up under real traffic and real change.',
      capabilities: [
        'RESTful services with versioned, documented contracts',
        'Secure service boundaries and authentication',
        'Responsive web front ends wired to the same API',
      ],
    },
    cloud: {
      title: 'Cloud & delivery',
      summary:
        'From repository to running service without manual steps. Containers, managed databases and pipelines that build, test and ship on every push.',
      capabilities: [
        'Docker images for reproducible environments',
        'Automated CI/CD from commit to release',
        'Vercel and Render with managed PostgreSQL',
      ],
    },
    mobile: {
      title: 'Mobile applications',
      summary:
        'One React Native codebase for iOS and Android, backed by the same APIs as the web platform and tuned for everyday use.',
      capabilities: [
        'Real-time location and background processing',
        'Separate experiences for individual users and admins',
        'Reminders and notifications driven by live data',
      ],
    },
    iot: {
      title: 'Hardware & IoT',
      summary:
        'Software that reaches the physical world: microcontroller prototypes, device-to-device communication and the dashboards that monitor them.',
      capabilities: [
        'Microcontroller prototyping on Arduino Uno R4',
        'BLE mesh communication between devices',
        'Device data surfaced in web and mobile interfaces',
      ],
    },
  },
  process: {
    label: 'Process',
    title: 'From first message',
    accent: 'to production.',
    list: 'Process steps',
    step: 'Step',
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
  disciplines: ['Architecture', 'Interface', 'Data', 'Delivery'],
  stack: {
    label: 'Stack',
    title: 'Tools I',
    accent: 'work with.',
    groups: { languages: 'Languages', frameworks: 'Frameworks', infrastructure: 'Infrastructure' },
  },
  about: {
    label: 'About',
    title: 'The developer',
    accent: 'behind JUSA.',
    lead: 'Through JUSA, I make the work clear: what your project needs, what I can provide, and how architecture, interface design, implementation, and deployment fit together. I explain the options and guide you along a practical path from idea to production.',
    career: 'Career',
    /* Only claims the repository itself backs up. */
    stats: [
      { value: 'Full lifecycle', label: 'from architecture to deployment' },
      { value: 'Web and mobile', label: 'clients on a shared API' },
      { value: 'UNICAM', label: 'Computer Science degree, 2026' },
    ],
    milestones: [
      {
        when: 'Present',
        title: 'Founder, full-stack engineer',
        org: 'JUSA',
        body: 'Architecture, implementation, deployment and the design of every interface that ships.',
        points: [
          'Backend systems in .NET and FastAPI',
          'Web and mobile clients on a shared API',
          'Delivery with Docker and CI/CD',
        ],
        current: true,
      },
      {
        when: 'Client work',
        title: 'Full-stack client delivery',
        org: 'KROX SHPK · Maria Maria · independent clients',
        body: 'End-to-end delivery for client businesses, from first requirements to a live product: corporate websites, e-commerce and mobile applications.',
        points: [
          'Corporate site with automated contact flows',
          'E-commerce with Stripe payments',
          'Fleet maintenance app with live tracking',
        ],
      },
      {
        when: 'July 2026',
        title: 'Degree in Computer Science',
        org: 'University of Camerino (UNICAM)',
        body: 'A formal grounding in software engineering and algorithms, completed with a thesis on an IoT device management platform.',
        points: ['Software architecture', 'Algorithms and data structures', 'Thesis: MQTT device management'],
      },
    ],
  },
  faq: {
    label: 'Questions',
    title: 'Before you',
    accent: 'write.',
    items: [
      {
        q: 'What kind of projects do you take on?',
        a: 'I take on projects at every stage, from shaping an MVP and building custom web or mobile products to delivering full-scale platforms, backend APIs, and integrations. I can also help optimise or scale an existing system, strengthen its security and infrastructure, or provide ongoing engineering support. We can shape the scope around your goals, timeline, and existing stack.',
      },
      {
        q: 'Which technologies do you work in?',
        a: 'My core stack includes .NET, FastAPI, Spring Boot, React, React Native, PostgreSQL, MongoDB, and Docker. I can also adapt to other languages and technologies to meet your project requirements.',
      },
      {
        q: 'Where are you based?',
        a: 'I work fully remotely and am happy to arrange in-person meetings when useful, whether to clarify requirements, review milestones, or align on the next project steps.',
      },
      {
        q: 'Can I see work that is not public?',
        a: 'Yes. Client and private repositories are not linked here, but I can walk you through them on a call.',
      },
      {
        q: 'What should I send to get started?',
        a: 'A short description of what you need and your timeline. A full specification is not necessary for a first conversation.',
      },
    ],
  },
  contact: {
    label: 'Start a project',
    title: 'Start your project',
    accent: 'this week.',
    lead: 'Tell me your project scope and timeline. I will review your requirements and arrange a call to discuss architecture, stack, and delivery.',
    steps: [
      'I review your requirements within one business day.',
      'We discuss architecture, scope, and delivery priorities.',
      'You receive a clear technical path from build to production.',
    ],
    preferRepository: 'Prefer a repository?',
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
