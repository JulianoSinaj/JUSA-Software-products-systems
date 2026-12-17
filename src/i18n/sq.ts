import type { Copy } from './en'

/** Albanian (shqip). Addresses the visitor as "ju". */
export const sq: Copy = {
  meta: {
    title: 'Juliano Sinaj — Zhvillues Full-Stack',
    description:
      'Juliano Sinaj është zhvillues full-stack i specializuar në arkitekturë të pastër, backend me performancë të lartë dhe ndërfaqe moderne.',
  },
  common: {
    language: 'Gjuha',
    skipToContent: 'Kalo te përmbajtja',
    startProject: 'Nis një projekt',
    newTab: '(hapet në një skedë të re)',
    close: 'Mbyll',
    menu: 'Menu',
  },
  nav: {
    work: 'Punët',
    services: 'Shërbimet',
    process: 'Procesi',
    about: 'Rreth meje',
    faq: 'Pyetje',
    contact: 'Kontakt',
  },
  navLabels: { main: 'Navigimi kryesor', footer: 'Navigimi në fund të faqes' },
  rail: {
    project: { item: 'projekti', previous: 'Projekti i mëparshëm', next: 'Projekti tjetër' },
    service: { item: 'shërbimi', previous: 'Shërbimi i mëparshëm', next: 'Shërbimi tjetër' },
    step: { item: 'hapi', previous: 'Hapi i mëparshëm', next: 'Hapi tjetër' },
    milestone: { item: 'etapa', previous: 'Etapa e mëparshme', next: 'Etapa tjetër' },
  },
  railOf: 'nga',
  hero: {
    role: 'Zhvillues full-stack',
    title: 'Ripërkufizoj artin e',
    accent: 'inxhinierisë',
    intro:
      'Jam Juliano Sinaj, zhvillues full-stack që punon në distancë dhe e çon produktin tuaj nga ideja e parë deri në publikim. Nga arkitektura e backend-it dhe API-të te ndërfaqet web e mobile, cloud-i dhe IoT, i bashkoj të gjitha pjesët dhe u përshtatem nevojave të projektit tuaj.',
    seeWork: 'Shiko punët',
    approach: 'Planifikim · Dizajn · Ndërtim',
    scope: 'Arkitekturë · Ndërfaqe · Publikim',
  },
  work: {
    label: 'Punë të zgjedhura',
    title: 'Punë të zgjedhura,',
    accent: 'online dhe në kod.',
    lead: 'Faqe klientësh që mund t’i vizitoni dhe sisteme inxhinierike, kodin e të cilave mund ta lexoni.',
    list: 'Projektet',
    sourceCode: 'Kodi burimor',
    firstDemo: 'Demo e parë',
    liveSite: 'Faqe online',
    viewProject: 'Shiko projektin',
    requestPath: 'Rruga e kërkesës',
    builtWith: 'Ndërtuar me',
    highlights: 'Pikat kryesore',
    previous: 'I mëparshmi',
    nextProject: 'Projekti tjetër',
    swipe: 'Rrëshqit ← → për më shumë',
    viewCode: 'Shiko kodin',
    visitSite: 'Vizito faqen',
    linkContext: (name) => `për ${name} (hapet në një skedë të re)`,
    howBuilt: (name) => `Si është ndërtuar ${name}`,
    onDesktop: (name) => `${name} në kompjuter`,
    onPhone: (name) => `${name} në telefon`,
  },
  projects: {
    'li-ro': {
      kind: 'Faqe interneti për një restorant në Panaja, Vlorë',
      summary:
        'Faqja e një taverne me mish dhe fruta deti mes ullishteve: klientët lexojnë menunë, gjejnë vendndodhjen dhe rezervojnë një tavolinë me telefon ose mesazh.',
      highlights: ['Shqip dhe anglisht', 'Menu me çmime', 'Rezervime me telefon, WhatsApp ose Viber'],
      linkLabel: 'Vizito faqen',
    },
    krox: {
      kind: 'Faqe korporative për një kompani ndërtimi në Vlorë',
      summary:
        'Një faqe që prezanton KROX SHPK nga projektimi deri te kolaudimi, me shërbimet, projektet e ndërtimit dhe mënyrën për ta kontaktuar.',
      highlights: ['Shqip, anglisht dhe italisht', 'Portofol projektesh sipas kategorisë', 'Faqe karriere'],
      linkLabel: 'Vizito faqen',
    },
    ionis: {
      kind: 'Kullë me rezidenca dhe hotel në Vlorë. Demo e parë, e papërfunduar',
      summary:
        'Kjo është demoja e parë dhe faqja nuk ka përfunduar ende. Vizitorët eksplorojnë një kullë 28-katëshe buzë detit, zgjedhin një kat dhe shohin lartësinë, pamjen dhe rezidencat e lira.',
      highlights: ['Kullë interaktive kat pas kati', 'Disponueshmëria për çdo kat', 'Pamje të bregdetit ditën dhe natën'],
      linkLabel: 'Vizito demon e parë',
    },
    'maria-maria': {
      kind: 'E-commerce për verëra butik',
      summary: 'Një dyqan online për verëra butik italiane që shiten në Gjermani, ku çdo etiketë ka historinë e vet.',
      highlights: ['Faqe që tregojnë historinë e verës', 'Pagesa me Stripe', 'Harta të zonave të verës'],
      linkLabel: 'Vizito faqen',
    },
    'school-library': {
      kind: 'Web API për menaxhimin e bibliotekës',
      summary:
        'Një bibliotekë digjitale ku mësuesit ngarkojnë materiale dhe nxënësit i shkarkojnë, me mbikëqyrje nga administratori dhe regjistrim të veprimeve.',
      highlights: ['Clean Architecture dhe CQRS', 'JWT në cookie HTTP-only', 'Kontejnerizuar me Docker'],
      linkLabel: 'Lexo kodin',
      flow: [
        { name: 'Web API', note: 'Kontrollues REST, autentikim' },
        { name: 'Aplikacioni', note: 'Komanda, kërkesa, validim' },
        { name: 'Domeni', note: 'Përdorues, materiale, regjistri i shkarkimeve' },
        { name: 'Infrastruktura', note: 'EF Core, PostgreSQL, ruajtje skedarësh' },
      ],
    },
    'iot-dashboard': {
      kind: 'Monitorim mjedisor, Universiteti i Camerinos',
      summary:
        'Matje të temperaturës, lagështisë, CO₂ dhe dritës nga sallat e universitetit, të ruajtura si histori dhe të transmetuara drejtpërdrejt në shfletues.',
      highlights: ['Marrje të dhënash me MQTT', 'Përditësime në kohë reale me WebSocket', 'Navigim sipas ndërtesës, katit dhe sallës'],
      linkLabel: 'Lexo kodin',
      flow: [
        { name: 'Sensorët', note: 'Publikojnë te një broker MQTT' },
        { name: 'Backend Java', note: 'Abonohet dhe përpunon' },
        { name: 'MongoDB', note: 'Ruan historinë' },
        { name: 'Paneli React', note: 'REST dhe WebSocket në kohë reale' },
      ],
    },
  },
  services: {
    label: 'Shërbimet',
    title: 'Çfarë mund të ndërtoj',
    accent: 'për ju.',
    lead: 'Një zhvillues i vetëm për të gjithë produktin, që databaza, API-ja dhe ekrani të projektohen për t’u përshtatur me njëri-tjetrin.',
  },
  solutions: {
    web: {
      title: 'Arkitekturë web dhe API',
      summary:
        'Sisteme backend të projektuara mbi kontrata të qarta: API të tipizuara, shërbime me shtresa dhe ndërfaqe web që përballojnë trafikun real dhe ndryshimet reale.',
      capabilities: [
        'Shërbime RESTful me kontrata të versionuara e të dokumentuara',
        'Kufij të sigurt mes shërbimeve dhe autentikim',
        'Ndërfaqe web responsive të lidhura me të njëjtën API',
      ],
    },
    cloud: {
      title: 'Cloud dhe publikim',
      summary:
        'Nga repository-ja te shërbimi në punë, pa hapa manualë. Kontejnerë, databaza të menaxhuara dhe pipeline që ndërtojnë, testojnë dhe publikojnë në çdo push.',
      capabilities: [
        'Imazhe Docker për mjedise të riprodhueshme',
        'CI/CD e automatizuar nga commit-i te publikimi',
        'Vercel dhe Render me PostgreSQL të menaxhuar',
      ],
    },
    mobile: {
      title: 'Aplikacione mobile',
      summary:
        'Një bazë e vetme kodi në React Native për iOS dhe Android, e mbështetur nga të njëjtat API si platforma web dhe e përshtatur për përdorim të përditshëm.',
      capabilities: [
        'Vendndodhje në kohë reale dhe përpunim në sfond',
        'Përvoja të ndara për përdoruesit dhe administratorët',
        'Kujtesa dhe njoftime të bazuara në të dhëna reale',
      ],
    },
    iot: {
      title: 'Hardware dhe IoT',
      summary:
        'Softuer që prek botën fizike: prototipe me mikrokontrollues, komunikim mes pajisjeve dhe panelet që i monitorojnë.',
      capabilities: [
        'Prototipe me mikrokontrollues në Arduino Uno R4',
        'Komunikim BLE mesh mes pajisjeve',
        'Të dhënat e pajisjeve në ndërfaqe web dhe mobile',
      ],
    },
  },
  process: {
    label: 'Procesi',
    title: 'Nga mesazhi i parë',
    accent: 'te publikimi.',
    list: 'Hapat e procesit',
    step: 'Hapi',
    steps: [
      {
        title: 'Analiza',
        body: 'Ju dërgoni kërkesat dhe afatin. Diskutojmë prioritetet dhe çfarë duhet të bëjë versioni i parë.',
      },
      {
        title: 'Arkitektura',
        body: 'Kufijtë e domenit, modeli i të dhënave, kontratat e API-së dhe hostimi përcaktohen si një rrugë e qartë teknike.',
      },
      {
        title: 'Ndërtimi',
        body: 'Backend-i dhe ndërfaqja zhvillohen së bashku, mbi të njëjtën API të tipizuar.',
      },
      {
        title: 'Publikimi',
        body: 'Kontejnerët, një databazë e menaxhuar dhe një pipeline e automatizuar e çojnë në produksion.',
      },
    ],
  },
  disciplines: ['Arkitekturë', 'Ndërfaqe', 'Të dhëna', 'Publikim'],
  stack: {
    label: 'Teknologjitë',
    title: 'Mjetet me të cilat',
    accent: 'punoj.',
    groups: { languages: 'Gjuhët', frameworks: 'Framework-et', infrastructure: 'Infrastruktura' },
  },
  about: {
    label: 'Rreth meje',
    title: 'Zhvilluesi',
    accent: 'pas JUSA-s.',
    lead: 'Përmes JUSA-s e bëj punën të qartë: çfarë i duhet projektit tuaj, çfarë mund të ofroj dhe si lidhen mes tyre arkitektura, dizajni i ndërfaqes, zhvillimi dhe publikimi. Ju shpjegoj mundësitë dhe ju udhëheq në një rrugë praktike nga ideja deri në publikim.',
    career: 'Karriera',
    stats: [
      { value: 'Cikël i plotë', label: 'nga arkitektura te publikimi' },
      { value: 'Web dhe mobile', label: 'aplikacione mbi një API të përbashkët' },
      { value: 'UNICAM', label: 'Diplomë në Informatikë, 2026' },
    ],
    milestones: [
      {
        when: 'Aktualisht',
        title: 'Themelues, inxhinier full-stack',
        org: 'JUSA',
        body: 'Arkitektura, zhvillimi, publikimi dhe dizajni i çdo ndërfaqeje që del online.',
        points: [
          'Sisteme backend në .NET dhe FastAPI',
          'Aplikacione web dhe mobile mbi një API të përbashkët',
          'Publikim me Docker dhe CI/CD',
        ],
        current: true,
      },
      {
        when: 'Punë për klientë',
        title: 'Projekte full-stack për klientë',
        org: 'KROX SHPK · Maria Maria · klientë të pavarur',
        body: 'Realizim i plotë për bizneset e klientëve, nga kërkesat e para te produkti online: faqe korporative, e-commerce dhe aplikacione mobile.',
        points: [
          'Faqe korporative me kontakt të automatizuar',
          'E-commerce me pagesa Stripe',
          'Aplikacion për mirëmbajtjen e flotës me gjurmim në kohë reale',
        ],
      },
      {
        when: 'Korrik 2026',
        title: 'Diplomë në Informatikë',
        org: 'Universiteti i Camerinos (UNICAM)',
        body: 'Bazë e plotë akademike në inxhinieri softuerike dhe algoritme, e përmbyllur me një tezë mbi një platformë për menaxhimin e pajisjeve IoT.',
        points: ['Arkitekturë softuerike', 'Algoritme dhe struktura të dhënash', 'Teza: menaxhimi i pajisjeve me MQTT'],
      },
    ],
  },
  faq: {
    label: 'Pyetje',
    title: 'Para se të',
    accent: 'shkruani.',
    items: [
      {
        q: 'Çfarë lloj projektesh merrni përsipër?',
        a: 'Marr përsipër projekte në çdo fazë: nga përcaktimi i një MVP-je dhe ndërtimi i produkteve web ose mobile me porosi, te platformat e plota, API-të backend dhe integrimet. Mund të ndihmoj edhe për të optimizuar ose zgjeruar një sistem ekzistues, për të forcuar sigurinë dhe infrastrukturën e tij, ose me mbështetje teknike të vazhdueshme. Qëllimin e punës e përcaktojmë sipas objektivave, afatit dhe teknologjive që përdorni.',
      },
      {
        q: 'Me cilat teknologji punoni?',
        a: 'Teknologjitë e mia kryesore janë .NET, FastAPI, Spring Boot, React, React Native, PostgreSQL, MongoDB dhe Docker. Mund të përshtatem edhe me gjuhë e teknologji të tjera, sipas kërkesave të projektit tuaj.',
      },
      {
        q: 'Ku ndodheni?',
        a: 'Punoj plotësisht në distancë dhe organizoj me kënaqësi takime personale kur është e dobishme: për të sqaruar kërkesat, për të shqyrtuar etapat ose për të rënë dakord për hapat e ardhshëm të projektit.',
      },
      {
        q: 'A mund të shoh punë që nuk janë publike?',
        a: 'Po. Repository-t private dhe ato të klientëve nuk janë të lidhura këtu, por mund t’jua tregoj në një telefonatë.',
      },
      {
        q: 'Çfarë duhet të dërgoj për të filluar?',
        a: 'Një përshkrim të shkurtër të asaj që ju nevojitet dhe afatin tuaj. Për një bisedë të parë nuk nevojitet një specifikim i plotë.',
      },
    ],
  },
  contact: {
    label: 'Nis një projekt',
    title: 'Niseni projektin tuaj',
    accent: 'këtë javë.',
    lead: 'Më tregoni qëllimin dhe afatin e projektit tuaj. Do t’i shqyrtoj kërkesat dhe do të caktoj një telefonatë për të diskutuar arkitekturën, teknologjitë dhe dorëzimin.',
    steps: [
      'I shqyrtoj kërkesat tuaja brenda një dite pune.',
      'Diskutojmë arkitekturën, qëllimin dhe prioritetet e dorëzimit.',
      'Merrni një rrugë të qartë teknike, nga ndërtimi deri në publikim.',
    ],
    preferRepository: 'Preferoni një repository?',
  },
  form: {
    required: 'E detyrueshme',
    name: 'Emri i plotë',
    email: 'Email',
    company: 'Kompania (opsionale)',
    topic: 'Çfarë lloj projekti?',
    timeline: 'Afati i projektit (opsional)',
    timelinePlaceholder: 'p.sh. 8–12 javë',
    message: 'Detajet e projektit (opsionale)',
    topics: {
      mvp: 'Zhvillim MVP-je',
      platform: 'Platformë e plotë',
      scaling: 'Optimizim dhe zgjerim',
      support: 'Mbështetje e vazhdueshme për ekipin',
      security: 'Siguri dhe infrastrukturë',
    },
    errors: {
      nameRequired: 'Shkruani emrin tuaj.',
      nameShort: 'Shkruani të paktën 2 karaktere.',
      emailRequired: 'Shkruani adresën tuaj të email-it.',
      emailInvalid: 'Shkruani një email të vlefshëm, si emri@kompania.com.',
      messageLong: (max) => `Mesazhi nuk duhet të kalojë ${max} karaktere.`,
    },
    honeypot: 'Lëreni bosh këtë fushë',
    failed: 'Kërkesa juaj nuk u dërgua. Të dhënat janë ende në formular: provoni përsëri ose më kontaktoni në',
    consent:
      'Pranoj që të dhënat e mia të kontaktit dhe të projektit të përdoren për t’iu përgjigjur kësaj kërkese. Nuk do të përfshij fjalëkalime ose kredenciale të tjera të ndjeshme.',
    sending: 'Duke dërguar',
    readyTitle: 'Gati për dërgim.',
    readyBody: 'Aplikacioni juaj i email-it u hap me kërkesën të plotësuar. Dërgojeni prej andej për ta përfunduar.',
    sentTitle: 'Kërkesa u mor.',
    sentBody: 'Faleminderit. Do t’i shqyrtoj të dhënat dhe do t’ju shkruaj me email brenda një dite pune për të diskutuar projektin tuaj.',
    again: 'Dërgo një kërkesë tjetër',
    mail: { subject: (topic) => `Kërkesë për JUSA — ${topic}`, timeline: 'Afati' },
  },
  footer: {
    question: 'Keni një projekt në mendje?',
    title: 'Nisni një',
    accent: 'bisedë',
    index: 'Përmbajtja',
    elsewhere: 'Më gjeni në',
    backToTop: 'Kthehu lart',
  },
}
