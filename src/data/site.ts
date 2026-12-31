export interface Localized {
  es: string;
  en: string;
}

export type ProjectCategory = 'physics' | 'tools' | 'games' | 'apps';
export type TimelineCategory = 'education' | 'work' | 'volunteering' | 'award';
export type SocialId = 'youtube' | 'github' | 'linkedin' | 'x';

export interface ProjectItem {
  id: string;
  name: Localized;
  cat: ProjectCategory;
  type: string;
  desc: Localized;
  href?: string;
  external?: boolean;
  download?: string;
  featured?: boolean;
  private: boolean;
}

export interface TimelineItem {
  id: string;
  date: Localized;
  cat: TimelineCategory;
  highlight?: boolean;
  title: Localized;
  org: Localized;
  desc: Localized;
}

export interface SocialProfile {
  id: SocialId;
  name: string;
  url: string;
}

export const SITE = {
  name: 'Jorge Acebes',
  seoTitle: {
    es: 'Jorge Acebes',
    en: 'Jorge Acebes',
  } satisfies Localized,
  seoDesc: {
    es: 'Físico, científico de datos e ingeniero de Machine Learning. Construyo modelos y pequeñas herramientas para mi día a día.',
    en: 'Physicist, data scientist, and Machine Learning engineer. I build models and small tools for my day-to-day.',
  } satisfies Localized,
  headline: {
    es: 'Físico, científico de datos e ingeniero de Machine Learning.\nConstruyo modelos y pequeñas herramientas para mi día a día.',
    en: 'Physicist, data scientist, and Machine Learning engineer.\nI build models and small tools for my day-to-day.',
  } satisfies Localized,
  nav: {
    projects: { es: 'Proyectos', en: 'Projects' } satisfies Localized,
    timeline: { es: 'Trayectoria', en: 'Timeline' } satisfies Localized,
    navLabel: { es: 'Navegación principal', en: 'Primary navigation' } satisfies Localized,
    profilesLabel: { es: 'Perfiles', en: 'Profiles' } satisfies Localized,
  },
  projectsPage: {
    title: { es: 'Proyectos', en: 'Projects' } satisfies Localized,
    lead: {
      es: 'Aplicaciones web, investigación en física y datos, y apuntes universitarios.',
      en: 'Web apps, physics and data projects, and university reference sheets.',
    } satisfies Localized,
    searchPlaceholder: { es: 'Buscar…', en: 'Search…' } satisfies Localized,
    searchLabel: { es: 'Buscar proyectos', en: 'Search projects' } satisfies Localized,
    empty: {
      es: 'No hay proyectos que coincidan con tu búsqueda.',
      en: 'No matching projects found.',
    } satisfies Localized,
    all: { es: 'Todos', en: 'All' } satisfies Localized,
    cats: {
      physics: { es: 'Física e IA', en: 'Physics & AI' },
      tools: { es: 'Herramientas', en: 'Tools' },
      games: { es: 'Juegos', en: 'Games' },
      apps: { es: 'Apps', en: 'Apps' },
    } satisfies Record<ProjectCategory, Localized>,
  },
  timelinePage: {
    title: { es: 'Trayectoria', en: 'Timeline' } satisfies Localized,
    lead: {
      es: 'Formación académica, experiencia, voluntariado y reconocimientos en orden cronológico.',
      en: 'Education, experience, volunteering and distinctions in chronological order.',
    } satisfies Localized,
    all: { es: 'Todo', en: 'All' } satisfies Localized,
    cats: {
      education: { es: 'Estudios', en: 'Education' },
      work: { es: 'Experiencia', en: 'Experience' },
      volunteering: { es: 'Voluntariado', en: 'Volunteering' },
      award: { es: 'Distinciones', en: 'Distinctions' },
    } satisfies Record<TimelineCategory, Localized>,
  },
  labPage: {
    title: { es: 'Lab privado', en: 'Private Lab' } satisfies Localized,
    lead: {
      es: 'Herramientas personales y proyectos experimentales ocultos del portfolio público.',
      en: 'Personal utilities and experimental projects hidden from the public portfolio.',
    } satisfies Localized,
    unlockedToast: { es: 'Modo privado activado', en: 'Private mode unlocked' } satisfies Localized,
    lockedToast: { es: 'Modo privado oculto', en: 'Private mode hidden' } satisfies Localized,
    privateTag: { es: 'Privado', en: 'Private' } satisfies Localized,
  },
  offlinePage: {
    title: { es: 'Sin conexión', en: 'Offline' } satisfies Localized,
    heading: {
      es: 'Lo siento, sin conexión a internet.',
      en: 'Sorry, internet not found.',
    } satisfies Localized,
    subtext: {
      es: 'La página se recargará al volver a conectarte.',
      en: 'This page will reload automatically once you are back online.',
    } satisfies Localized,
    retry: { es: 'Reintentar', en: 'Retry' } satisfies Localized,
    checking: { es: 'Comprobando…', en: 'Checking…' } satisfies Localized,
    stillOffline: { es: 'Sigue sin conexión', en: 'Still offline' } satisfies Localized,
    logoLabel: { es: 'Logotipo de Jorge Acebes sin conexión', en: 'Jorge Acebes offline logo' } satisfies Localized,
  },
  socials: [
    { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@Jorge_Acebes' },
    { id: 'github', name: 'GitHub', url: 'https://github.com/JorgeAcebes' },
    { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/jorge-acebes' },
    { id: 'x', name: 'X', url: 'https://x.com/JorgeAcebes_' },
  ] satisfies SocialProfile[],
};

export const PROJECTS: ProjectItem[] = [
  // Público (siempre visible)
  {
    id: 'atlas',
    name: { es: 'Atlas', en: 'Atlas' },
    cat: 'tools',
    type: 'Web App',
    desc: {
      es: 'Red social para registrar los países visitados, las experiencias vividas y los techos provinciales culminados.',
      en: 'Social network to log visited countries, lived experiences and completed provincial peaks.',
    },
    href: 'https://atlas-log.vercel.app',
    external: true,
    featured: true,
    private: false,
  },
  {
    id: 'datarium',
    name: { es: 'Datarium', en: 'Datarium' },
    cat: 'physics',
    type: 'Web App',
    desc: {
      es: 'Referencia técnica con los fundamentos de la ciencia de datos, big data y Machine Learning.',
      en: 'Technical reference covering the fundamentals of data science, big data and Machine Learning.',
    },
    href: 'https://datarium.vercel.app',
    external: true,
    featured: true,
    private: false,
  },
  {
    id: 'exoplanets',
    name: {
      es: 'Detección de Exoplanetas',
      en: 'Exoplanet Detection',
    },
    cat: 'physics',
    type: 'Time Series',
    desc: {
      es: 'Detección de señales de tránsito planetario analizando curvas de luz y series temporales de observaciones originales y de archivo (TESS).',
      en: 'Detection of planetary transit signals by analyzing time-series light curves from original and archival observations (TESS).',
    },
    href: 'https://github.com/JorgeAcebes/tess-exoplanet-detection',
    external: true,
    featured: true,
    private: false,
  },
  {
    id: 'symbolic-physics',
    name: {
      es: 'Descubrimiento de Leyes Físicas',
      en: 'Discovering Physical Laws',
    },
    cat: 'physics',
    type: 'ML · Python',
    desc: {
      es: 'Comparativa entre regresión simbólica (algoritmos genéticos) y perceptrones multicapa (MLP) en precisión e interpretabilidad sobre datos con ruido.',
      en: 'Benchmark of symbolic regression (genetic algorithms) against Multi-Layer Perceptrons (MLPs) in accuracy and interpretability on noisy data.',
    },
    href: 'https://github.com/JorgeAcebes/symbolic-physics-discovery',
    external: true,
    featured: true,
    private: false,
  },
  {
    id: 'formularios',
    name: { es: 'Formularios de Física', en: 'Physics Cheat Sheets' },
    cat: 'physics',
    type: 'PDFs',
    desc: {
      es: 'Colección de 7 formularios universitarios (UAM): cuántica avanzada, relatividad general, altas energías, atómica, IA en física y métodos matemáticos.',
      en: 'Collection of 7 university physics cheat sheets (UAM): advanced quantum, general relativity, high-energy, atomic, AI in physics and mathematical methods.',
    },
    href: 'https://github.com/JorgeAcebes/physics-cheat-sheets',
    external: true,
    private: false,
  },
  {
    id: 'numerical-sims',
    name: {
      es: 'Simulaciones Numéricas en Física',
      en: 'Numerical Simulations in Physics',
    },
    cat: 'physics',
    type: 'Monte Carlo',
    desc: {
      es: 'Modelos de mecánica orbital y dinámica molecular mediante paseos aleatorios, métodos de Monte Carlo y resolutores numéricos de EDO y EDP.',
      en: 'Orbital mechanics and molecular dynamics models using random walks, Monte Carlo methods, and numerical ODE and PDE solvers.',
    },
    href: 'https://github.com/JorgeAcebes/advanced-computing-uam',
    external: true,
    private: false,
  },
  {
    id: 'supercontrol',
    name: { es: 'SuperControl', en: 'SuperControl' },
    cat: 'tools',
    type: 'Python · Windows',
    desc: {
      es: 'Control del puntero en Windows apuntando con el dedo mediante webcam.',
      en: 'Windows pointer control by pointing with your finger via webcam.',
    },
    href: 'https://github.com/JorgeAcebes/supercontrol',
    external: true,
    private: false,
  },

  // Privado (visible tras 5 toques en el logo J o en /lab)
  {
    id: 'science-byte',
    name: { es: 'Science Byte', en: 'Science Byte' },
    cat: 'physics',
    type: 'Web App',
    desc: {
      es: 'Cápsula diaria de ciencia y curiosidades verificadas en formato ágil e instalable.',
      en: 'Daily bite-sized capsule of verified science facts in a fast, installable format.',
    },
    href: 'https://science-byte.vercel.app/',
    external: true,
    private: true,
  },
  {
    id: 'cercanias-renfe',
    name: { es: 'Cercanías Renfe', en: 'Cercanías Renfe' },
    cat: 'tools',
    type: 'Tool',
    desc: {
      es: 'Buscador directo de horarios y frecuencias habituales de la red de trenes de Cercanías.',
      en: 'Fast lookup for commuter rail schedules and frequencies on the Cercanías network.',
    },
    href: '/apps/renfe/index.html',
    private: true,
  },
  {
    id: 'marquesina-led',
    name: { es: 'Marquesina LED', en: 'LED Marquee' },
    cat: 'tools',
    type: 'Tool',
    desc: {
      es: 'Letrero LED a pantalla completa con animaciones, velocidad ajustable y selector de color.',
      en: 'Full-screen scrolling LED sign with animations, speed control and color picker.',
    },
    href: '/apps/led/index.html',
    private: true,
  },
  {
    id: 'ejercicios-en-casa',
    name: { es: 'Ejercicios en Casa', en: 'Home Workouts' },
    cat: 'tools',
    type: 'Web App',
    desc: {
      es: 'Entrena fuerza en casa utilizando únicamente una barra de dominadas y una esterilla, con visualización de progreso e integración con un servidor MCP para gestionar los datos de entrenamiento.',
      en: 'Train strength at home using only a pull-up bar and a mat, featuring progress visualization and MCP server integration to manage workout data.',
    },
    href: 'https://ejercicios-en-casa-ai.vercel.app/',
    external: true,
    private: true,
  },
  {
    id: 'cata-a-ciegas',
    name: { es: 'Cata a Ciegas', en: 'Blind Tasting' },
    cat: 'games',
    type: 'Web App',
    desc: {
      es: 'Organiza una cata a ciegas en minutos. Tanto asociación de productos como ranking de preferencias.',
      en: 'Organize a blind tasting in minutes, with both product matching and preference ranking.',
    },
    href: 'https://cata-a-ciegas-ranking.vercel.app/',
    external: true,
    private: true,
  },
  {
    id: 'heads-up',
    name: { es: 'Heads Up', en: 'Heads Up' },
    cat: 'games',
    type: 'Game',
    desc: {
      es: 'Juego de adivinanza de palabras por equipos con cuenta atrás para móvil y escritorio.',
      en: 'Team word-guessing party game with countdown timer for mobile and desktop.',
    },
    href: '/apps/headsup/index.html',
    private: true,
  },
  {
    id: 'no-te-pases-de-la-raya',
    name: { es: 'No te pases de la raya', en: 'No te pases de la raya' },
    cat: 'games',
    type: 'Web App',
    desc: {
      es: 'Juego multijugador de estimación numérica y riesgo para jugar en grupo desde un solo dispositivo.',
      en: 'Multiplayer number-estimation and risk party game for groups on one device.',
    },
    href: 'https://no-te-pases-de-la-raya.netlify.app/',
    external: true,
    private: true,
  },
  {
    id: 'random',
    name: { es: 'Random', en: 'Random' },
    cat: 'games',
    type: 'Tool',
    desc: {
      es: 'Aleatorizador rápido: moneda, dados, barajado de listas y formación de equipos.',
      en: 'Quick randomizer: coin flip, dice roller, list shuffler and team generator.',
    },
    href: '/apps/random/index.html',
    private: true,
  },
  {
    id: 'calendar-creator',
    name: { es: 'Calendar Creator', en: 'Calendar Creator' },
    cat: 'apps',
    type: 'Windows EXE',
    desc: {
      es: 'Aplicación de escritorio para diseñar y exportar calendarios fotográficos listos para imprenta (300 DPI).',
      en: 'Desktop app to design and export print-ready photo calendars (300 DPI PDF).',
    },
    href: 'https://github.com/JorgeAcebes/calendar-creator',
    external: true,
    private: true,
  },
  {
    id: 'camera-block',
    name: { es: 'CameraBlock', en: 'CameraBlock' },
    cat: 'apps',
    type: 'Android APK',
    desc: {
      es: 'Cámara Android con bloqueo por patrón en pantalla manteniendo zoom y cambio de lente.',
      en: 'Android camera app with screen-pattern lock keeping zoom and lens-switch controls.',
    },
    href: '/proyectos/Miscelánea/CameraBlock/CameraBlock.apk',
    download: 'CameraBlock.apk',
    private: true,
  },
  {
    id: 'camera-duo',
    name: { es: 'CameraDuo', en: 'CameraDuo' },
    cat: 'apps',
    type: 'Android APK',
    desc: {
      es: 'Grabación dual simultánea (frontal y trasera en PiP) en segundo plano con bloqueo por patrón.',
      en: 'Simultaneous dual-camera PiP recording in the background with pattern lock.',
    },
    href: '/proyectos/Miscelánea/CameraDuo/CameraDuo.apk',
    download: 'CameraDuo.apk',
    private: true,
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'msc-ucm',
    date: { es: 'Oct 2026 – Presente', en: 'Oct 2026 – Present' },
    cat: 'education',
    highlight: true,
    title: {
      es: 'Máster en Big Data, Data Science e Inteligencia Artificial',
      en: 'MSc in Big Data, Data Science & Artificial Intelligence',
    },
    org: {
      es: 'Universidad Complutense de Madrid · Madrid',
      en: 'Complutense University of Madrid · Madrid',
    },
    desc: {
      es: 'Pipelines reproducibles en Python, aprendizaje automático, optimización, SQL (Snowflake), NoSQL (MongoDB) e IA agéntica.',
      en: 'Reproducible Python pipelines, machine learning, optimization, SQL (Snowflake), NoSQL (MongoDB) and agentic AI.',
    },
  },
  {
    id: 'arcinature',
    date: { es: 'Jul – Ago (2024 – 2026)', en: 'Jul – Aug (2024 – 2026)' },
    cat: 'work',
    title: {
      es: 'Monitor de Ocio y Tiempo Libre',
      en: 'Leisure & Youth Camp Monitor',
    },
    org: { es: 'ArciNature · Madrid', en: 'ArciNature · Madrid' },
    desc: {
      es: 'Organización de actividades lúdicas y didácticas para niños (8–10 años) y supervisión de seguridad en excursiones.',
      en: 'Planning recreational and educational activities for children (8–10) and safety supervision on outdoor excursions.',
    },
  },
  {
    id: 'mar-acuatic',
    date: { es: 'Jun 2026', en: 'Jun 2026' },
    cat: 'work',
    title: {
      es: 'Monitor de Actividades Náuticas y Tiempo Libre',
      en: 'Water Sports & Camp Instructor',
    },
    org: {
      es: 'Mar Acuatic Resort · Murcia',
      en: 'Mar Acuatic Resort · Murcia',
    },
    desc: {
      es: 'Instrucción en kayak, paddle surf, surf y bodyboard, y coordinación logística de grupos escolares (10–12 años).',
      en: 'Instruction in kayaking, paddleboarding, surfing and bodyboarding, plus group logistics for school trips (ages 10–12).',
    },
  },
  {
    id: 'bsc-uam',
    date: { es: 'Sep 2022 – May 2026', en: 'Sep 2022 – May 2026' },
    cat: 'education',
    title: { es: 'Grado en Física', en: 'BSc in Physics' },
    org: {
      es: 'Universidad Autónoma de Madrid · Madrid',
      en: 'Autonomous University of Madrid · Madrid',
    },
    desc: {
      es: 'Matrícula de Honor en «Inteligencia Artificial en Física». TFG en calibración cosmológica (SHARK v1) con PSO en el clúster HPC Taurus (Slurm).',
      en: 'Awarded highest distinction (Matrícula de Honor) in Artificial Intelligence in Physics. Thesis on cosmological calibration (SHARK v1) with PSO on Taurus HPC (Slurm).',
    },
  },
  {
    id: 'rsef',
    date: { es: 'Mar 2022 – Mar 2026', en: 'Mar 2022 – Mar 2026' },
    cat: 'volunteering',
    title: { es: 'Divulgador Científico', en: 'Science Communicator' },
    org: {
      es: 'Real Sociedad Española de Física · Feria Madrid es Ciencia, IFEMA',
      en: 'Royal Spanish Society of Physics · Madrid es Ciencia Fair, IFEMA',
    },
    desc: {
      es: 'Desarrollo y presentación de demostraciones interactivas de física para el público general.',
      en: 'Design and presentation of interactive physics demonstrations for the general public.',
    },
  },
  {
    id: 'tutor',
    date: { es: 'Sep 2020 – Jun 2025', en: 'Sep 2020 – Jun 2025' },
    cat: 'work',
    title: {
      es: 'Profesor Particular de Física, Química y Matemáticas',
      en: 'Private Tutor in Physics, Chemistry & Mathematics',
    },
    org: { es: 'Autónomo · Madrid', en: 'Self-employed · Madrid' },
    desc: {
      es: 'Cinco años de docencia preuniversitaria traduciendo conceptos cuantitativos complejos en explicaciones claras y estructuradas.',
      en: 'Five years of pre-university tutoring translating complex quantitative concepts into clear, structured explanations.',
    },
  },
  {
    id: 'scout',
    date: { es: 'Sep 2022 – Mar 2024', en: 'Sep 2022 – Mar 2024' },
    cat: 'volunteering',
    title: { es: 'Monitor Scout', en: 'Scout Leader' },
    org: {
      es: 'Grupo Scout Wounded Knee · Coslada',
      en: 'Wounded Knee Scout Group · Coslada',
    },
    desc: {
      es: 'Diseño y gestión de actividades grupales de educación en valores para jóvenes (12–15 años) mediante el Método Scout.',
      en: 'Coordinated youth educational activities (ages 12–15) grounded in values using the Scout Method.',
    },
  },
  {
    id: 'bachillerato',
    date: { es: 'Sep 2020 – May 2022', en: 'Sep 2020 – May 2022' },
    cat: 'education',
    title: { es: 'Bachillerato de Ciencias', en: 'Science Baccalaureate' },
    org: {
      es: 'IES Manuel de Falla · Coslada',
      en: 'IES Manuel de Falla · Coslada',
    },
    desc: {
      es: 'Graduado con Matrícula de Honor. Calificación final: 10/10.',
      en: 'Graduated with Honors (Matrícula de Honor). Final grade: 10/10.',
    },
  },
  {
    id: 'carlomagno',
    date: { es: '2020', en: '2020' },
    cat: 'award',
    title: {
      es: 'Premio Carlomagno de la Juventud',
      en: 'European Charlemagne Youth Prize',
    },
    org: {
      es: 'Parlamento Europeo · Representante nacional español',
      en: 'European Parliament · Spanish national representative',
    },
    desc: {
      es: 'Selección como representante nacional de España en la edición europea de 2020.',
      en: 'Selected as Spain’s national representative in the 2020 European edition.',
    },
  },
  {
    id: 'comenius',
    date: { es: '2020', en: '2020' },
    cat: 'award',
    title: {
      es: 'Premio Jan Amos Comenius',
      en: 'Jan Amos Comenius Prize',
    },
    org: {
      es: 'Comisión Europea · Proyecto ganador a nivel europeo',
      en: 'European Commission · European winning project',
    },
    desc: {
      es: 'Reconocimiento europeo al proyecto educativo por su impacto y enfoque colaborativo.',
      en: 'European recognition for the educational project’s collaborative impact.',
    },
  },
  {
    id: 'embajador',
    date: { es: 'Sep 2019 – Jun 2020', en: 'Sep 2019 – Jun 2020' },
    cat: 'volunteering',
    title: { es: 'Embajador Junior', en: 'Junior Ambassador' },
    org: { es: 'Parlamento Europeo · Madrid', en: 'European Parliament · Madrid' },
    desc: {
      es: 'Desarrollo del proyecto «EUducation: a different approach» sobre valores de la Unión Europea.',
      en: 'Developed the project “EUducation: a different approach” focused on European Union values.',
    },
  },
  {
    id: 'coslada-awards',
    date: { es: '2018 – 2019', en: '2018 – 2019' },
    cat: 'award',
    title: {
      es: 'Premios de Educación de Coslada',
      en: 'Coslada Education Awards',
    },
    org: { es: 'Ayuntamiento de Coslada · Madrid', en: 'Coslada City Council · Madrid' },
    desc: {
      es: 'Reconocimiento al esfuerzo y rendimiento académico en dos ediciones consecutivas.',
      en: 'Recognized for academic effort and achievement across two consecutive years.',
    },
  },
];
