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
    milestone: { item: 'tappa', previous: 'Tappa precedente', next: 'Tappa successiva' },
  },
  railOf: 'di',
  hero: {
    role: 'Sviluppatore full-stack',
    title: 'Ridefinire l’arte',
    accent: 'dell’ingegneria',
    intro:
      'Sono Juliano Sinaj, sviluppatore full-stack da remoto, e posso portare il tuo prodotto dalla prima idea alla produzione. Dall’architettura backend e dalle API alle interfacce web e mobile, fino al cloud e all’IoT, metto insieme tutti i pezzi e mi adatto alle esigenze del tuo progetto.',
    seeWork: 'Guarda i progetti',
    approach: 'Pianificazione · Design · Sviluppo',
    scope: 'Architettura · Interfaccia · Deployment',
  },
  work: {
    label: 'Progetti scelti',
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
        'Il sito di una taverna di carne e pesce tra gli uliveti: gli ospiti leggono il menu, trovano il locale e prenotano un tavolo per telefono o con un messaggio.',
      highlights: ['Albanese e inglese', 'Menu con prezzi', 'Prenotazioni per telefono, WhatsApp o Viber'],
      linkLabel: 'Visita il sito',
    },
    krox: {
      kind: 'Sito aziendale per un’impresa edile di Valona',
      summary:
        'Un sito che presenta KROX SHPK dalla progettazione al collaudo finale, con i servizi, i progetti edilizi e un modo per mettersi in contatto.',
      highlights: ['Albanese, inglese e italiano', 'Portfolio dei progetti per categoria', 'Pagina “Lavora con noi”'],
      linkLabel: 'Visita il sito',
    },
    ionis: {
      kind: 'Torre con residenze e hotel a Valona. Prima demo, non completata',
      summary:
        'Questa è la prima demo e il sito non è ancora finito. I visitatori esplorano una torre di 28 piani sul lungomare, scelgono un piano e ne vedono l’altezza, la vista e le residenze libere.',
      highlights: ['Torre interattiva piano per piano', 'Disponibilità per ogni piano', 'Viste della costa di giorno e di notte'],
      linkLabel: 'Visita la prima demo',
    },
    'maria-maria': {
      kind: 'E-commerce di vini boutique',
      summary: 'Un negozio online di vini boutique italiani venduti in Germania, dove ogni etichetta ha la sua storia.',
      highlights: ['Landing page che raccontano una storia', 'Pagamenti con Stripe', 'Mappe delle regioni vinicole'],
      linkLabel: 'Visita il sito',
    },
    'school-library': {
      kind: 'Web API per la gestione di una biblioteca',
      summary:
        'Una biblioteca digitale in cui gli insegnanti caricano materiali e gli studenti li scaricano, con supervisione degli amministratori e registro delle attività.',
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
        'Misure di temperatura, umidità, CO₂ e luce dalle aule universitarie, salvate nello storico e trasmesse in tempo reale al browser.',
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
    lead: 'Un solo sviluppatore per l’intero prodotto, così database, API e interfaccia sono progettati per funzionare insieme.',
  },
  solutions: {
    web: {
      title: 'Architettura web e API',
      summary:
        'Sistemi backend progettati attorno a contratti chiari: API tipizzate, servizi a livelli e interfacce web che reggono traffico reale e cambiamenti reali.',
      capabilities: [
        'Servizi RESTful con contratti versionati e documentati',
        'Confini sicuri tra i servizi e autenticazione',
        'Front end web responsive collegati alla stessa API',
      ],
    },
    cloud: {
      title: 'Cloud e rilascio',
      summary:
        'Dal repository al servizio attivo senza passaggi manuali. Container, database gestiti e pipeline che compilano, testano e rilasciano a ogni push.',
      capabilities: [
        'Immagini Docker per ambienti riproducibili',
        'CI/CD automatizzata dal commit al rilascio',
        'Vercel e Render con PostgreSQL gestito',
      ],
    },
    mobile: {
      title: 'Applicazioni mobile',
      summary:
        'Un’unica base di codice React Native per iOS e Android, supportata dalle stesse API della piattaforma web e ottimizzata per l’uso quotidiano.',
      capabilities: [
        'Posizione in tempo reale ed elaborazione in background',
        'Esperienze separate per utenti e amministratori',
        'Promemoria e notifiche basati su dati in tempo reale',
      ],
    },
    iot: {
      title: 'Hardware e IoT',
      summary:
        'Software che raggiunge il mondo fisico: prototipi con microcontrollori, comunicazione tra dispositivi e le dashboard che li monitorano.',
      capabilities: [
        'Prototipi con microcontrollori su Arduino Uno R4',
        'Comunicazione BLE mesh tra dispositivi',
        'Dati dei dispositivi nelle interfacce web e mobile',
      ],
    },
  },
  process: {
    label: 'Processo',
    title: 'Dal primo messaggio',
    accent: 'alla produzione.',
    list: 'Fasi del processo',
    step: 'Fase',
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
  disciplines: ['Architettura', 'Interfaccia', 'Dati', 'Rilascio'],
  stack: {
    label: 'Stack',
    title: 'Gli strumenti',
    accent: 'che uso.',
    groups: { languages: 'Linguaggi', frameworks: 'Framework', infrastructure: 'Infrastruttura' },
  },
  about: {
    label: 'Chi sono',
    title: 'Lo sviluppatore',
    accent: 'dietro JUSA.',
    lead: 'Con JUSA rendo chiaro il lavoro: di cosa ha bisogno il tuo progetto, cosa posso offrire e come si combinano architettura, design dell’interfaccia, sviluppo e rilascio. Ti spiego le opzioni e ti guido lungo un percorso pratico dall’idea alla produzione.',
    career: 'Percorso professionale',
    stats: [
      { value: 'Ciclo completo', label: 'dall’architettura al rilascio' },
      { value: 'Web e mobile', label: 'client su un’API condivisa' },
      { value: 'UNICAM', label: 'Laurea in Informatica, 2026' },
    ],
    milestones: [
      {
        when: 'Oggi',
        title: 'Fondatore, ingegnere full-stack',
        org: 'JUSA',
        body: 'Architettura, sviluppo, rilascio e design di ogni interfaccia che va online.',
        points: [
          'Sistemi backend in .NET e FastAPI',
          'Client web e mobile su un’API condivisa',
          'Rilascio con Docker e CI/CD',
        ],
        current: true,
      },
      {
        when: 'Lavori per clienti',
        title: 'Progetti full-stack per clienti',
        org: 'KROX SHPK · Maria Maria · clienti indipendenti',
        body: 'Realizzazione completa per le aziende clienti, dai primi requisiti al prodotto online: siti aziendali, e-commerce e applicazioni mobile.',
        points: [
          'Sito aziendale con flussi di contatto automatizzati',
          'E-commerce con pagamenti Stripe',
          'App per la manutenzione di flotte con tracciamento in tempo reale',
        ],
      },
      {
        when: 'Luglio 2026',
        title: 'Laurea in Informatica',
        org: 'Università di Camerino (UNICAM)',
        body: 'Una solida formazione in ingegneria del software e algoritmi, conclusa con una tesi su una piattaforma di gestione di dispositivi IoT.',
        points: ['Architettura del software', 'Algoritmi e strutture dati', 'Tesi: gestione di dispositivi via MQTT'],
      },
    ],
  },
  faq: {
    label: 'Domande',
    title: 'Prima di',
    accent: 'scrivermi.',
    items: [
      {
        q: 'Che tipo di progetti accetti?',
        a: 'Accetto progetti in ogni fase: dalla definizione di un MVP e dallo sviluppo di prodotti web o mobile su misura, fino a piattaforme complete, API backend e integrazioni. Posso anche aiutarti a ottimizzare o scalare un sistema esistente, rafforzarne la sicurezza e l’infrastruttura, oppure offrire supporto tecnico continuativo. Definiamo insieme il lavoro in base ai tuoi obiettivi, alle tempistiche e allo stack esistente.',
      },
      {
        q: 'Con quali tecnologie lavori?',
        a: 'Il mio stack principale comprende .NET, FastAPI, Spring Boot, React, React Native, PostgreSQL, MongoDB e Docker. Posso adattarmi anche ad altri linguaggi e tecnologie in base ai requisiti del tuo progetto.',
      },
      {
        q: 'Dove ti trovi?',
        a: 'Lavoro completamente da remoto e organizzo volentieri incontri di persona quando servono, per chiarire i requisiti, rivedere le tappe o concordare i prossimi passi del progetto.',
      },
      {
        q: 'Posso vedere lavori non pubblici?',
        a: 'Sì. I repository privati e quelli dei clienti non sono collegati qui, ma posso mostrarteli durante una chiamata.',
      },
      {
        q: 'Cosa devo inviare per iniziare?',
        a: 'Una breve descrizione di ciò che ti serve e le tue tempistiche. Per una prima conversazione non serve una specifica completa.',
      },
    ],
  },
  contact: {
    label: 'Inizia un progetto',
    title: 'Inizia il tuo progetto',
    accent: 'questa settimana.',
    lead: 'Raccontami obiettivi e tempistiche del tuo progetto. Esaminerò i requisiti e organizzerò una chiamata per parlare di architettura, stack e consegna.',
    steps: [
      'Esamino i tuoi requisiti entro un giorno lavorativo.',
      'Parliamo di architettura, obiettivi e priorità di consegna.',
      'Ricevi un percorso tecnico chiaro, dallo sviluppo alla produzione.',
    ],
    preferRepository: 'Preferisci un repository?',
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
