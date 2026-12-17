import type { Copy } from './en'

/** Italian (italiano). Addresses the visitor as "tu". */
export const it: Copy = {
  meta: {
    title: 'Juliano Sinaj — Sviluppatore Full-Stack',
    description:
      'Juliano Sinaj è uno sviluppatore full-stack specializzato in architetture pulite, backend ad alte prestazioni e interfacce moderne.',
  },
  common: {
    language: 'Lingua',
    skipToContent: 'Vai al contenuto',
    startProject: 'Inizia un progetto',
    newTab: '(si apre in una nuova scheda)',
    close: 'Chiudi',
    menu: 'Menu',
  },
  nav: {
    work: 'Progetti',
    services: 'Servizi',
    process: 'Processo',
    about: 'Chi sono',
    faq: 'FAQ',
    contact: 'Contatti',
  },
  navLabels: { main: 'Navigazione principale', footer: 'Navigazione a piè di pagina' },
  rail: {
    project: { item: 'progetto', previous: 'Progetto precedente', next: 'Progetto successivo' },
    service: { item: 'servizio', previous: 'Servizio precedente', next: 'Servizio successivo' },
    step: { item: 'fase', previous: 'Fase precedente', next: 'Fase successiva' },
  },
  railOf: 'di',
  hero: {
    role: 'Sviluppatore full-stack',
    title: 'Ridefinire l’arte',
    accent: 'dell’ingegneria',
    intro: 'Non scrivo solo codice. Unisco i puntini, dall’idea allo schermo che hai in mano.',
    seeWork: 'Guarda i progetti',
  },
  work: {
    label: 'Progetti',
    title: 'Progetti scelti,',
    accent: 'online e nel codice.',
    lead: 'Siti di clienti che puoi visitare e sistemi software di cui puoi leggere il codice.',
    list: 'Progetti',
    sourceCode: 'Codice sorgente',
    firstDemo: 'Prima demo',
    liveSite: 'Sito online',
    viewProject: 'Vedi il progetto',
    requestPath: 'Percorso della richiesta',
    builtWith: 'Realizzato con',
    highlights: 'Punti chiave',
    previous: 'Precedente',
    nextProject: 'Progetto successivo',
    swipe: 'Scorri ← → per altri',
    viewCode: 'Vedi il codice',
    visitSite: 'Visita il sito',
    linkContext: (name) => `di ${name} (si apre in una nuova scheda)`,
    howBuilt: (name) => `Com’è costruito ${name}`,
    onDesktop: (name) => `${name} su desktop`,
    onPhone: (name) => `${name} su telefono`,
  },
  projects: {
    'li-ro': {
      kind: 'Sito web di un ristorante a Panaja, Valona',
      summary:
        'Gli ospiti leggono il menu, trovano la taverna e prenotano un tavolo per telefono o con un messaggio.',
      highlights: ['Albanese e inglese', 'Menu con prezzi', 'Prenotazioni per telefono, WhatsApp o Viber'],
      linkLabel: 'Visita il sito',
    },
    krox: {
      kind: 'Sito aziendale per un’impresa edile di Valona',
      summary:
        'Presenta i servizi e i progetti edilizi dell’azienda, dalla progettazione al collaudo finale.',
      highlights: ['Albanese, inglese e italiano', 'Portfolio dei progetti per categoria', 'Pagina “Lavora con noi”'],
      linkLabel: 'Visita il sito',
    },
    ionis: {
      kind: 'Torre con residenze e hotel a Valona. Prima demo, non completata',
      summary:
        'I visitatori esplorano una torre di 28 piani sul lungomare, scelgono un piano e ne vedono la vista e le residenze libere.',
      highlights: ['Torre interattiva piano per piano', 'Disponibilità per ogni piano', 'Viste della costa di giorno e di notte'],
      linkLabel: 'Visita la prima demo',
    },
    'maria-maria': {
      kind: 'E-commerce di vini boutique',
      summary:
        'Vini boutique italiani venduti in Germania, dove ogni etichetta ha la sua storia.',
      highlights: ['Landing page che raccontano una storia', 'Pagamenti con Stripe', 'Mappe delle regioni vinicole'],
      linkLabel: 'Visita il sito',
    },
    'school-library': {
      kind: 'Web API per la gestione di una biblioteca',
      summary:
        'Gli insegnanti caricano materiali e gli studenti li scaricano, con supervisione degli amministratori e registro delle attività.',
      highlights: ['Clean Architecture e CQRS', 'JWT in cookie HTTP-only', 'Containerizzata con Docker'],
      linkLabel: 'Leggi il codice',
      flow: [
        { name: 'Web API', note: 'Controller REST, autenticazione' },
        { name: 'Applicazione', note: 'Comandi, query, validazione' },
        { name: 'Dominio', note: 'Utenti, materiali, registro dei download' },
        { name: 'Infrastruttura', note: 'EF Core, PostgreSQL, archiviazione file' },
      ],
    },
    'iot-dashboard': {
      kind: 'Monitoraggio ambientale, Università di Camerino',
      summary:
        'Temperatura, umidità, CO₂ e luce dalle aule universitarie, salvate e trasmesse in tempo reale al browser.',
      highlights: ['Acquisizione dati via MQTT', 'Aggiornamenti in tempo reale via WebSocket', 'Navigazione per edificio, piano e aula'],
      linkLabel: 'Leggi il codice',
      flow: [
        { name: 'Sensori', note: 'Pubblicano su un broker MQTT' },
        { name: 'Backend Java', note: 'Si iscrive ed elabora' },
        { name: 'MongoDB', note: 'Conserva lo storico' },
        { name: 'Dashboard React', note: 'REST e WebSocket in tempo reale' },
      ],
    },
  },
  services: {
    label: 'Servizi',
    title: 'Cosa posso costruire',
    accent: 'per te.',
    lead: 'Un solo sviluppatore per l’intero prodotto, così ogni parte si incastra con le altre.',
  },
  solutions: {
    web: {
      title: 'Architettura web e API',
      summary: 'API tipizzate, servizi a livelli chiari e interfacce web che reggono il traffico reale.',
    },
    cloud: {
      title: 'Cloud e rilascio',
      summary: 'Container, database gestiti e pipeline che compilano, testano e rilasciano a ogni push.',
    },
    mobile: {
      title: 'Applicazioni mobile',
      summary: 'Un’unica base di codice React Native per iOS e Android, con posizione in tempo reale e notifiche.',
    },
    iot: {
      title: 'Hardware e IoT',
      summary: 'Prototipi con microcontrollori, comunicazione tra dispositivi e le dashboard che li monitorano.',
    },
  },
  process: {
    label: 'Processo',
    title: 'Dal primo messaggio',
    accent: 'alla produzione.',
    list: 'Fasi del processo',
    steps: [
      {
        title: 'Analisi',
        body: 'Mi invii requisiti e tempistiche. Parliamo delle priorità e di cosa deve fare la prima versione.',
      },
      {
        title: 'Architettura',
        body: 'Confini del dominio, modello dei dati, contratti API e hosting vengono definiti in un percorso tecnico chiaro.',
      },
      {
        title: 'Sviluppo',
        body: 'Backend e interfaccia vengono sviluppati insieme, sulla stessa API tipizzata.',
      },
      {
        title: 'Rilascio',
        body: 'Container, un database gestito e una pipeline automatizzata portano il prodotto in produzione.',
      },
    ],
  },
  about: {
    label: 'Chi sono',
    title: 'Lo sviluppatore',
    accent: 'dietro JUSA.',
    lead: 'Sono Juliano Sinaj, sviluppatore full-stack. Progetto e realizzo siti web, app mobile e i sistemi che li fanno funzionare, e seguo ogni progetto in prima persona, dal primo contatto alla messa online.',
    career: 'Percorso professionale',
    milestones: [
      {
        when: 'Oggi',
        title: 'Software engineer',
        org: 'Visions Intelligence',
        href: 'https://visionsintelligence.com',
        body: 'Agenzia di branding, web design e sviluppo a Bruxelles.',
        current: true,
      },
      {
        when: 'Oggi',
        title: 'Fondatore, ingegnere full-stack',
        org: 'JUSA',
        body: 'Architettura, sviluppo, rilascio e design delle interfacce per i progetti dei clienti.',
        current: true,
      },
      {
        when: 'Luglio 2026',
        title: 'Laurea in Informatica',
        org: 'Università di Camerino (UNICAM)',
        body: 'Tesi su una piattaforma per la gestione di dispositivi IoT via MQTT.',
      },
    ],
  },
  faq: {
    label: 'Domande',
    title: 'Prima di',
    accent: 'scrivermi.',
    items: [
      {
        q: 'Con quali tecnologie lavori?',
        a: 'Soprattutto .NET, FastAPI, Spring Boot, React, React Native, PostgreSQL, MongoDB e Docker. Posso adattarmi ad altre tecnologie quando il tuo progetto lo richiede.',
      },
      {
        q: 'Dove ti trovi?',
        a: 'Lavoro completamente da remoto e ci incontriamo volentieri di persona quando serve al progetto.',
      },
      {
        q: 'Posso vedere lavori non pubblici?',
        a: 'Sì. I repository privati e quelli dei clienti non sono collegati qui, ma posso mostrarteli durante una chiamata.',
      },
    ],
  },
  contact: {
    label: 'Contatti',
    title: 'Inizia il tuo progetto',
    accent: 'questa settimana.',
    lead: 'Raccontami di cosa hai bisogno e le tue tempistiche. Ti rispondo entro un giorno lavorativo.',
  },
  form: {
    required: 'Obbligatorio',
    name: 'Nome e cognome',
    email: 'Email',
    company: 'Azienda (facoltativo)',
    topic: 'Che tipo di progetto?',
    timeline: 'Tempistiche del progetto (facoltativo)',
    timelinePlaceholder: 'es. 8–12 settimane',
    message: 'Dettagli del progetto (facoltativo)',
    topics: {
      mvp: 'Sviluppo di un MVP',
      platform: 'Piattaforma completa',
      scaling: 'Ottimizzazione e scalabilità',
      support: 'Supporto continuativo al team',
      security: 'Sicurezza e infrastruttura',
      other: 'Altro',
    },
    errors: {
      nameRequired: 'Inserisci il tuo nome.',
      nameShort: 'Inserisci almeno 2 caratteri.',
      emailRequired: 'Inserisci il tuo indirizzo email.',
      emailInvalid: 'Inserisci un’email valida, ad esempio nome@azienda.com.',
      messageLong: (max) => `Il messaggio non deve superare ${max} caratteri.`,
    },
    honeypot: 'Lascia vuoto questo campo',
    failed: 'Non è stato possibile inviare la richiesta. I dati sono ancora nel modulo: riprova oppure contattami su',
    consent:
      'Accetto che i miei dati di contatto e del progetto vengano usati per rispondere a questa richiesta. Non includerò password o altre credenziali sensibili.',
    sending: 'Invio in corso',
    readyTitle: 'Pronta per l’invio.',
    readyBody: 'La tua app di posta si è aperta con la richiesta già compilata. Inviala da lì per completarla.',
    sentTitle: 'Richiesta ricevuta.',
    sentBody: 'Grazie. Esaminerò i dettagli e ti scriverò via email entro un giorno lavorativo per parlare del tuo progetto.',
    again: 'Invia un’altra richiesta',
    mail: { subject: (topic) => `Richiesta per JUSA — ${topic}`, timeline: 'Tempistiche' },
  },
  footer: {
    question: 'Hai un progetto in mente?',
    title: 'Iniziamo a',
    accent: 'parlarne',
    index: 'Indice',
    elsewhere: 'Altrove',
    backToTop: 'Torna su',
  },
}
