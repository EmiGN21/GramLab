import {
  expansionCities,
  expansionLessons,
  expansionQuestions,
  expansionStages,
  expansionStops,
} from './basic-course-expansion'
import {
  advancedCities,
  advancedLessons,
  advancedQuestions,
  advancedStages,
  advancedStops,
} from './advanced-course-expansion'
import {
  immersionCities,
  immersionLessons,
  immersionQuestions,
  immersionStages,
  immersionStops,
} from './immersion-course-expansion'

export type CityId =
  | 'nyc'
  | 'miami'
  | 'toronto'
  | 'chicago'
  | 'la'
  | 'sf'
  | 'vancouver'
  | 'dublin'
  | 'london'
  | 'edinburgh'
  | 'capetown'
  | 'sydney'
  | 'auckland'
  | 'singapore'
  | 'malta'
  | 'hongkong'

export type StageId = string

export type StopInteractionKind = 'building' | 'talk' | 'shop' | 'portal'

export type StopActivityType = 'lesson' | 'practice' | 'portal'

export type StageAmbience =
  | 'street'
  | 'cafe'
  | 'park'
  | 'subway'
  | 'soho'
  | 'hall'
  | 'rooftop'
  | 'bay'
  | 'bakery'
  | 'london'

export type StoryStopId = string
export type PracticeStopId = string
export type LessonStopId = string
export type PortalStopId = string

export type StoryStop = {
  id: StoryStopId
  stageId: StageId
  activity: StopActivityType
  interaction: StopInteractionKind
  kind: string
  name: string
  actionLabel: string
  title: string
  detail: string
  x: number // percentage 0..100
  pinBottom: number // percentage from bottom
  targetStageId?: StageId
  npcName?: string
  npcRole?: string
  npcGreeting?: string
  bonus?: boolean
}

export type StoryStage = {
  id: StageId
  cityId: CityId
  order: number // global 1..76
  cityOrder: number // order inside city 1..8
  environment: 'exterior' | 'interior'
  environmentLabel: string
  kicker: string
  name: string
  shortLabel: string
  subtitle: string
  avatarBottom: number
  themeAccent: string
  ambience: StageAmbience
  overworldX: number // percentage 0..100 on City Overworld Map
  overworldY: number // percentage 0..100 on City Overworld Map
  isBoss?: boolean
  stops: StoryStopId[]
}

export type StoryCity = {
  id: CityId
  code: string
  name: string
  country: string
  tagline: string
  worldX: number // percentage 0..100 on World Travel Map
  worldY: number // percentage 0..100 on World Travel Map
  stages: StageId[]
}

export type UpcomingWorldCity = {
  id: string
  name: string
  country: string
  blockLabel: string
  tagline: string
  worldX: number
  worldY: number
}

export type LessonMeta = {
  id: LessonStopId
  number: number
  badgeLabel: string
  format?: 'class' | 'exam' | 'audiobook'
  durationLabel?: string
  cityName: string
  placeName: string
  title: string
  videoId: string
  playlistUrl: string
  introQuote: string
  topics: ReadonlyArray<readonly [string, string]>
  reference: { route: string; label: string }
  nextStopId: StoryStopId
}

export type StoryQuestion = {
  id: string
  classId: LessonStopId
  objective: string
  speaker?: string
  contextLine?: string
  prompt: string
  answers: string[]
  explanation: string
  reference: { route: string; label: string }
} & ({ kind: 'choice' | 'order'; options: string[] } | { kind: 'input'; placeholder?: string })

export const avatarIds = ['avatar-1', 'avatar-2', 'avatar-3', 'avatar-4'] as const
export type AvatarId = (typeof avatarIds)[number]

export type CourseScore = { id: string; correct: number; at: string }

export type PracticeProgress = {
  skipped?: boolean
  last?: CourseScore
  best?: CourseScore
  draft?: { index: number; answers: string[] }
}

export type LessonHomeworkRecord = {
  answers: string[]
  correct: number
  total: number
  submittedAt: string
}

export type CourseProgress = {
  version: 1
  avatar: AvatarId
  started: boolean
  watched: boolean
  freeExplore?: boolean
  watchedLessons?: LessonStopId[]
  visitedStages?: StageId[]
  currentStage?: StageId
  lastStop: StoryStopId
  practices: Partial<Record<PracticeStopId, PracticeProgress>>
  homeworks?: Partial<Record<LessonStopId, LessonHomeworkRecord>>
  mistakes?: string[]
  studentName?: string
}

const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PL46G4t0fsnaJXK_SfaWdxHThKuvgCOnAZ'
const LISTENING_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PL46G4t0fsnaKg8FXKsuij7TSiq8rQV-xt'

export const storyCities: StoryCity[] = [
  {
    id: 'nyc',
    code: 'Ciudad 01',
    name: 'Nueva York',
    country: 'Estados Unidos',
    tagline: 'Clases 1 a 8 + Examen 1 + 2 Audiolibros Harry Potter A1–A2: barrio, cafetería, Central Park, Midtown, metro, SoHo, Gran Terminal y azotea.',
    worldX: 25.2,
    worldY: 36.4,
    stages: ['nyc-street', 'nyc-cafe', 'nyc-park', 'nyc-midtown', 'nyc-subway', 'nyc-soho', 'nyc-grand-hall', 'nyc-rooftop'],
  },
  ...expansionCities,
  ...advancedCities,
  ...immersionCities,
]

export const upcomingWorldCities: UpcomingWorldCity[] = []

export const storyStages: StoryStage[] = [
  // ===================== CIUDAD 01 · NUEVA YORK (8 ETAPAS SECUENCIALES) =====================
  {
    id: 'nyc-street',
    cityId: 'nyc',
    order: 1,
    cityOrder: 1,
    environment: 'exterior',
    environmentLabel: 'Calle exterior',
    kicker: 'Nueva York · Etapa 1 de 8 · Clase 1',
    name: 'Calle del Instituto',
    shortLabel: 'Instituto',
    subtitle: 'Tus primeros pasos entre el instituto, la tienda del barrio, la biblioteca y la puerta de la cafetería.',
    avatarBottom: 17.5,
    themeAccent: '#ffd47c',
    ambience: 'street',
    overworldX: 8.8,
    overworldY: 44,
    stops: ['class-1', 'practice-a', 'practice-b', 'enter-cafe'],
  },
  {
    id: 'nyc-cafe',
    cityId: 'nyc',
    order: 2,
    cityOrder: 2,
    environment: 'interior',
    environmentLabel: 'Interior · Cafetería',
    kicker: 'Nueva York · Etapa 2 de 8 · Clase 2',
    name: 'Interior de la Cafetería',
    shortLabel: 'Cafetería',
    subtitle: 'Entraste a la cafetería coral. Mira la Clase 2, conversa con Maya y Sofi, y escucha el 1.er Audiolibro de Harry Potter (A1–A2).',
    avatarBottom: 16.5,
    themeAccent: '#ffad7c',
    ambience: 'cafe',
    overworldX: 26.5,
    overworldY: 46,
    stops: ['class-2', 'cafe-chat', 'cafe-reading', 'listening-hp-1', 'exit-to-park'],
  },
  {
    id: 'nyc-park',
    cityId: 'nyc',
    order: 3,
    cityOrder: 3,
    environment: 'exterior',
    environmentLabel: 'Parque al atardecer',
    kicker: 'Nueva York · Etapa 3 de 8 · Clase 3',
    name: 'Atardecer en Central Park',
    shortLabel: 'Central Park',
    subtitle: 'Camina entre luciérnagas, la fuente y un músico callejero practicando presente continuo con -ing.',
    avatarBottom: 17,
    themeAccent: '#9bf4e1',
    ambience: 'park',
    overworldX: 46,
    overworldY: 47,
    stops: ['class-3', 'park-fountain', 'park-musician', 'bridge-to-midtown'],
  },
  {
    id: 'nyc-midtown',
    cityId: 'nyc',
    order: 4,
    cityOrder: 4,
    environment: 'exterior',
    environmentLabel: 'Avenida Midtown',
    kicker: 'Nueva York · Etapa 4 de 8 · Clase 4',
    name: 'Avenida Midtown',
    shortLabel: 'Midtown',
    subtitle: 'Conversa en el puesto callejero, orienta a un turista perdido y baja hacia la estación del metro.',
    avatarBottom: 16.5,
    themeAccent: '#ffd47c',
    ambience: 'street',
    overworldX: 49,
    overworldY: 75,
    stops: ['class-4', 'midtown-tourist', 'midtown-vendor', 'enter-subway'],
  },
  {
    id: 'nyc-subway',
    cityId: 'nyc',
    order: 5,
    cityOrder: 5,
    environment: 'interior',
    environmentLabel: 'Interior · Estación de Metro',
    kicker: 'Nueva York · Etapa 5 de 8 · Clase 5',
    name: 'Andén del Metro',
    shortLabel: 'Metro NYC',
    subtitle: 'Bajo las calles de Manhattan: domina artículos a / an / the y presente simple hablando con pasajeros.',
    avatarBottom: 17,
    themeAccent: '#7fe8da',
    ambience: 'subway',
    overworldX: 65,
    overworldY: 44,
    stops: ['class-5', 'subway-commuter', 'subway-booth', 'exit-to-soho'],
  },
  {
    id: 'nyc-soho',
    cityId: 'nyc',
    order: 6,
    cityOrder: 6,
    environment: 'exterior',
    environmentLabel: 'Calle de tiendas',
    kicker: 'Nueva York · Etapa 6 de 8 · Clase 6',
    name: 'Calle de SoHo y Galerías',
    shortLabel: 'SoHo',
    subtitle: 'Recorre la tienda de vinilos, conversa con la florista y cruza el arco de piedra hacia la Gran Terminal.',
    avatarBottom: 17,
    themeAccent: '#ff9ec2',
    ambience: 'soho',
    overworldX: 70,
    overworldY: 77,
    stops: ['class-6', 'soho-florist', 'soho-records', 'enter-grand-hall'],
  },
  {
    id: 'nyc-grand-hall',
    cityId: 'nyc',
    order: 7,
    cityOrder: 7,
    environment: 'interior',
    environmentLabel: 'Interior · Gran Terminal',
    kicker: 'Nueva York · Etapa 7 de 8 · Clase 7',
    name: 'Interior de la Gran Terminal',
    shortLabel: 'Gran Terminal',
    subtitle: 'Dentro del vestíbulo estrellado: practica números y horarios, y escucha el 2.º Audiolibro de Harry Potter (A1–A2) en la librería.',
    avatarBottom: 16.5,
    themeAccent: '#ffe294',
    ambience: 'hall',
    overworldX: 84.5,
    overworldY: 48,
    stops: ['class-7', 'hall-clock', 'hall-bookshop', 'listening-hp-2', 'ascend-rooftop'],
  },
  {
    id: 'nyc-rooftop',
    cityId: 'nyc',
    order: 8,
    cityOrder: 8,
    environment: 'exterior',
    environmentLabel: 'Azotea · Examen de Ciudad',
    kicker: 'Nueva York · Etapa 8 de 8 · Clase 8 + Examen 1',
    name: 'Azotea Mirador de Nueva York',
    shortLabel: 'Examen NY',
    subtitle: 'Última etapa en Nueva York: mira la Clase 8, haz el Examen 1 con Miguel y desbloquea tu viaje a Miami.',
    avatarBottom: 17,
    themeAccent: '#ffd47c',
    ambience: 'rooftop',
    overworldX: 94.2,
    overworldY: 73.5,
    isBoss: true,
    stops: ['class-8', 'exam-1-video', 'nyc-final-exam', 'depart-to-sf'],
  },

  // ===================== CIUDADES 02 A 12 · CURSO BÁSICO COMPLETO (CLASES 9–75) =====================
  ...expansionStages,
  ...advancedStages,
  ...immersionStages,
]

export const storyStops: StoryStop[] = [
  // Stage 1 · NYC Street
  {
    id: 'class-1', stageId: 'nyc-street', activity: 'lesson', interaction: 'building',
    kind: 'Clase 01', name: 'Instituto', actionLabel: 'Ver Clase 01',
    title: 'Pronombres y verbo to be', detail: 'Entra al instituto turquesa para ver la Clase 1 oficial de Miguel dentro de GramLab.',
    x: 18.7, pinBottom: 30,
  },
  {
    id: 'practice-a', stageId: 'nyc-street', activity: 'practice', interaction: 'shop',
    kind: 'Práctica 01', name: 'Tienda del barrio', actionLabel: 'Entrar a la tienda',
    title: 'Quién es y de quién es', detail: 'Reconoce pronombres de sujeto y posesivos en situaciones cotidianas.',
    x: 38.7, pinBottom: 30,
    npcName: 'Leo', npcRole: 'Compañero de clase', npcGreeting: '¡Hola! Practiquemos cómo presentar personas aquí en la tienda.',
  },
  {
    id: 'practice-b', stageId: 'nyc-street', activity: 'practice', interaction: 'building',
    kind: 'Práctica 02', name: 'Biblioteca', actionLabel: 'Entrar a la biblioteca',
    title: 'Construye la frase', detail: 'Arma afirmaciones sobre familiares y amistades con am, is y are.',
    x: 60.4, pinBottom: 30,
    npcName: 'Ana', npcRole: 'Bibliotecaria', npcGreeting: 'Ordena y escribe frases claras usando el verbo to be.',
  },
  {
    id: 'enter-cafe', stageId: 'nyc-street', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 2 · Interior', name: 'Entrar a la Cafetería', actionLabel: 'Entrar a la cafetería',
    title: 'Cruza la puerta de la cafetería', detail: 'Entra al edificio coral para conversar con el barista y seguir con la Clase 2.',
    x: 82.2, pinBottom: 30, targetStageId: 'nyc-cafe',
  },

  // Stage 2 · Inside NYC Café
  {
    id: 'class-2', stageId: 'nyc-cafe', activity: 'lesson', interaction: 'talk',
    kind: 'Clase 02', name: 'Barra del Barista', actionLabel: 'Ver Clase 02',
    title: 'Oraciones negativas con to be', detail: 'Mira la Clase 2 con Miguel sobre negación, contracciones y el primer vistazo al -ing.',
    x: 16.5, pinBottom: 38,
    npcName: 'Sam', npcRole: 'Barista de la cafetería', npcGreeting: 'Welcome in! Antes de pedir café, veamos la Clase 2 de Miguel.',
  },
  {
    id: 'cafe-chat', stageId: 'nyc-cafe', activity: 'practice', interaction: 'talk',
    kind: 'Conversación 03', name: 'Mesa de la ventana', actionLabel: 'Hablar en la mesa',
    title: 'Charla con amigas en el café', detail: 'Practica negaciones con am not, isn’t y aren’t hablando con Maya y Sofi.',
    x: 35, pinBottom: 38,
    npcName: 'Maya y Sofi', npcRole: 'Clientas de la cafetería', npcGreeting: 'Siéntate con nosotras y corrige estos datos sobre nuestros amigos.',
  },
  {
    id: 'cafe-reading', stageId: 'nyc-cafe', activity: 'practice', interaction: 'shop',
    kind: 'Práctica 04', name: 'Rincón de lectura', actionLabel: 'Practicar en el rincón',
    title: 'Contracciones y detalles', detail: 'Combina pronombres, posesivos y negaciones en frases naturales.',
    x: 54.5, pinBottom: 38,
    npcName: 'Miguel', npcRole: 'Nota en la mesa', npcGreeting: 'Repasa las contracciones antes de salir a caminar por Central Park.',
  },
  {
    id: 'listening-hp-1', stageId: 'nyc-cafe', activity: 'lesson', interaction: 'building',
    kind: '🎧 Audiolibro A1–A2', name: 'Club Harry Potter', actionLabel: 'Escuchar Audiolibro',
    title: 'Listening: Historias de Harry Potter (Pt. 1)', detail: 'Escucha a Miguel leer 13 minutos de Harry Potter en inglés básico A1–A2 para entrenar tu oído.',
    x: 73, pinBottom: 38, bonus: true,
    npcName: 'Miguel', npcRole: 'Sesión de Audiolibro · 12:54', npcGreeting: 'Ponte cómodo con un café: vamos a entrenar tu oído escuchando historias de Harry Potter nivel A1–A2.',
  },
  {
    id: 'exit-to-park', stageId: 'nyc-cafe', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 3 · Parque', name: 'Salida a Central Park', actionLabel: 'Salir al parque',
    title: 'Camina hacia Central Park', detail: 'Abre las puertas turquesa y sal al atardecer del parque.',
    x: 91, pinBottom: 38, targetStageId: 'nyc-park',
  },

  // Stage 3 · Central Park Twilight
  {
    id: 'class-3', stageId: 'nyc-park', activity: 'lesson', interaction: 'talk',
    kind: 'Clase 03', name: 'Banca del farol', actionLabel: 'Ver Clase 03',
    title: 'Presente continuo en el parque', detail: 'Mira la Clase 3 de Miguel y describe acciones que ocurren justo ahora con -ing.',
    x: 17.5, pinBottom: 30,
    npcName: 'Miguel', npcRole: 'Tu guía en Central Park', npcGreeting: 'Mira alrededor: todos están haciendo algo ahora mismo. Usemos -ing.',
  },
  {
    id: 'park-fountain', stageId: 'nyc-park', activity: 'practice', interaction: 'talk',
    kind: 'Práctica 05', name: 'Fuente de Bethesda', actionLabel: 'Hablar en la fuente',
    title: '¿Qué está pasando ahora?', detail: 'Elige y construye frases en presente continuo mirando la escena del parque.',
    x: 40.5, pinBottom: 34,
    npcName: 'Nora', npcRole: 'Fotógrafa del parque', npcGreeting: 'Estoy tomando fotos en la fuente. Ayúdame a describir cada escena.',
  },
  {
    id: 'park-musician', stageId: 'nyc-park', activity: 'practice', interaction: 'talk',
    kind: 'Conversación 06', name: 'Músico callejero', actionLabel: 'Hablar con el músico',
    title: 'Preguntas rápidas con to be', detail: 'Haz y responde preguntas cortas como Are you playing? o Is she singing?',
    x: 63, pinBottom: 32,
    npcName: 'Lucas', npcRole: 'Guitarrista en el parque', npcGreeting: '¡Hey! Qué buena noche para tocar. Pregúntame en inglés qué estoy tocando.',
  },
  {
    id: 'bridge-to-midtown', stageId: 'nyc-park', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 4 · Avenida', name: 'Puente a Midtown', actionLabel: 'Cruzar hacia Midtown',
    title: 'Cruza hacia Avenida Midtown', detail: 'Atraviesa el puente iluminado rumbo a la avenida de Midtown.',
    x: 86.5, pinBottom: 32, targetStageId: 'nyc-midtown',
  },

  // Stage 4 · Midtown Avenue
  {
    id: 'class-4', stageId: 'nyc-midtown', activity: 'lesson', interaction: 'shop',
    kind: 'Clase 04', name: 'Puesto de Pretzels', actionLabel: 'Ver Clase 04',
    title: 'Preguntas Wh- y construcción', detail: 'Mira la Clase 4 de Miguel para dominar What, Where, Who y preguntas claras.',
    x: 13.5, pinBottom: 32,
    npcName: 'Carlos', npcRole: 'Vendedor callejero', npcGreeting: 'Fresh pretzels! En Midtown siempre te preguntan Where, What y Who.',
  },
  {
    id: 'midtown-tourist', stageId: 'nyc-midtown', activity: 'practice', interaction: 'talk',
    kind: 'Conversación 07', name: 'Turista con mapa', actionLabel: 'Ayudar al turista',
    title: 'Dar direcciones en la ciudad', detail: 'Responde a un viajero perdido usando preguntas Wh- y ubicaciones básicas.',
    x: 36, pinBottom: 31,
    npcName: 'Ben', npcRole: 'Turista con mapa', npcGreeting: 'Excuse me! I am a little lost. Ayúdame a entender estas preguntas.',
  },
  {
    id: 'midtown-vendor', stageId: 'nyc-midtown', activity: 'practice', interaction: 'shop',
    kind: 'Práctica 08', name: 'Esquina del Taxi', actionLabel: 'Practicar en la esquina',
    title: 'Preguntas cotidianas en Midtown', detail: 'Combina preguntas con to be, pronombres y vocabulario urbano.',
    x: 63, pinBottom: 32,
    npcName: 'Elena', npcRole: 'Vecina de Midtown', npcGreeting: 'Antes de bajar al metro, practiquemos cómo preguntar por horarios y lugares.',
  },
  {
    id: 'enter-subway', stageId: 'nyc-midtown', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 5 · Interior', name: 'Bajar al Metro', actionLabel: 'Bajar al andén del metro',
    title: 'Entra a la estación del Metro', detail: 'Desciende por la entrada del metro para descubrir el andén subterráneo de Nueva York.',
    x: 86, pinBottom: 32, targetStageId: 'nyc-subway',
  },

  // Stage 5 · Inside NYC Subway Platform (NEW)
  {
    id: 'class-5', stageId: 'nyc-subway', activity: 'lesson', interaction: 'building',
    kind: 'Clase 05', name: 'Vagón del Metro', actionLabel: 'Ver Clase 05',
    title: 'Artículos a / an / the y rutinas', detail: 'Mira la Clase 5 de Miguel dentro del metro para dominar artículos y presente simple.',
    x: 14.5, pinBottom: 36,
    npcName: 'Miguel', npcRole: 'En el andén del metro', npcGreeting: 'Subamos un momento: hoy dominamos a, an, the y el presente simple.',
  },
  {
    id: 'subway-commuter', stageId: 'nyc-subway', activity: 'practice', interaction: 'talk',
    kind: 'Conversación 09', name: 'Banca de pasajeros', actionLabel: 'Hablar con pasajeros',
    title: 'Artículos a, an y the en acción', detail: 'Elige correctamente a, an o the mientras conversas en la banca del andén.',
    x: 42, pinBottom: 42,
    npcName: 'Clara y David', npcRole: 'Pasajeros en la banca', npcGreeting: 'Esperamos el tren hacia SoHo. Ayúdanos a completar estas frases con a, an y the.',
  },
  {
    id: 'subway-booth', stageId: 'nyc-subway', activity: 'practice', interaction: 'shop',
    kind: 'Práctica 10', name: 'Cabina de MetroCard', actionLabel: 'Hablar en la cabina',
    title: 'Rutinas en presente simple', detail: 'Practica hábitos diarios en tercera persona (takes, works, goes) en la cabina.',
    x: 68, pinBottom: 44,
    npcName: 'Rosa', npcRole: 'Agente del metro', npcGreeting: 'Todos los días cientos de personas pasan por aquí. Practiquemos rutinas.',
  },
  {
    id: 'exit-to-soho', stageId: 'nyc-subway', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 6 · SoHo', name: 'Escaleras a SoHo', actionLabel: 'Subir hacia SoHo',
    title: 'Sube a las calles de SoHo', detail: 'Sube las escaleras hacia la noche estrellada y descubre las tiendas de SoHo.',
    x: 90, pinBottom: 40, targetStageId: 'nyc-soho',
  },

  // Stage 6 · SoHo Street & Galleries (NEW)
  {
    id: 'class-6', stageId: 'nyc-soho', activity: 'lesson', interaction: 'shop',
    kind: 'Clase 06', name: 'Tienda de Vinilos', actionLabel: 'Ver Clase 06',
    title: 'Verbos cotidianos y práctica inicial', detail: 'Mira la Clase 6 de Miguel en la tienda de discos para afianzar verbos diarios.',
    x: 17.5, pinBottom: 34,
    npcName: 'Miguel', npcRole: 'En la tienda de vinilos', npcGreeting: '¡Bienvenido a SoHo! En la Clase 6 combinamos verbos cotidianos y preguntas.',
  },
  {
    id: 'soho-florist', stageId: 'nyc-soho', activity: 'practice', interaction: 'talk',
    kind: 'Conversación 11', name: 'Puesto de Flores', actionLabel: 'Hablar con la florista',
    title: 'Pedir y describir en tiendas', detail: 'Conversa con la florista usando do / does, gustos y frases cotidianas.',
    x: 39.5, pinBottom: 38,
    npcName: 'Valeria', npcRole: 'Florista de SoHo', npcGreeting: '¡Buenas noches! Practiquemos preguntas con do y does entre flores.',
  },
  {
    id: 'soho-records', stageId: 'nyc-soho', activity: 'practice', interaction: 'building',
    kind: 'Práctica 12', name: 'Galería de Arte', actionLabel: 'Entrar a la galería',
    title: 'Afirmar y negar rutinas', detail: 'Distingue don’t y doesn’t hablando de arte, música y actividades semanales.',
    x: 61, pinBottom: 34,
    npcName: 'Daniel', npcRole: 'Curador de la galería', npcGreeting: 'Cada cuadro cuenta una rutina. Practica don’t y doesn’t conmigo.',
  },
  {
    id: 'enter-grand-hall', stageId: 'nyc-soho', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 7 · Interior', name: 'Arco a Gran Terminal', actionLabel: 'Entrar a la Gran Terminal',
    title: 'Cruza el arco hacia la Gran Terminal', detail: 'Pasa bajo el arco iluminado de piedra para entrar al vestíbulo de la Gran Terminal.',
    x: 84.5, pinBottom: 36, targetStageId: 'nyc-grand-hall',
  },

  // Stage 7 · Inside Grand Terminal
  {
    id: 'class-7', stageId: 'nyc-grand-hall', activity: 'lesson', interaction: 'shop',
    kind: 'Clase 07', name: 'Taquilla de Boletos', actionLabel: 'Ver Clase 07',
    title: 'Números, días y edad', detail: 'Mira la Clase 7 de Miguel en taquilla para dominar números, días de la semana y tu edad.',
    x: 10.8, pinBottom: 42,
    npcName: 'Claire', npcRole: 'Agente de boletos', npcGreeting: 'Welcome to Grand Terminal! Vamos a ver la Clase 7: números, días y edad.',
  },
  {
    id: 'hall-clock', stageId: 'nyc-grand-hall', activity: 'practice', interaction: 'building',
    kind: 'Práctica 13', name: 'Reloj Dorado Central', actionLabel: 'Practicar en el reloj',
    title: 'Horarios, edad y días', detail: 'Usa to be para decir la edad, pregunta la hora y ubica días con precisión.',
    x: 32, pinBottom: 37,
    npcName: 'Miguel', npcRole: 'Junto al Reloj Dorado', npcGreeting: 'El reloj marca la salida. Practiquemos edades, días y horas exactas.',
  },
  {
    id: 'hall-bookshop', stageId: 'nyc-grand-hall', activity: 'practice', interaction: 'shop',
    kind: 'Práctica 14', name: 'Librería de Viaje', actionLabel: 'Entrar a la librería',
    title: 'Vocabulario esencial de viaje', detail: 'Combina números, artículos y preguntas clave en la librería de la estación.',
    x: 53, pinBottom: 35,
    npcName: 'Arthur', npcRole: 'Librero de la estación', npcGreeting: 'Ya casi terminas Nueva York. Repasa estas frases antes de subir a la azotea.',
  },
  {
    id: 'listening-hp-2', stageId: 'nyc-grand-hall', activity: 'lesson', interaction: 'shop',
    kind: '🎧 Audiolibro A1–A2', name: 'Estante Mágico', actionLabel: 'Escuchar Audiolibro',
    title: 'Listening: Practica inglés con Harry Potter (Pt. 2)', detail: 'Segunda sesión oficial de 13 minutos con Miguel narrando historias de Harry Potter nivel básico.',
    x: 73, pinBottom: 35, bonus: true,
    npcName: 'Miguel', npcRole: 'Sesión de Audiolibro · 13:40', npcGreeting: 'Antes de subir al examen final de Nueva York, afina tu oído con esta segunda historia de Harry Potter.',
  },
  {
    id: 'ascend-rooftop', stageId: 'nyc-grand-hall', activity: 'portal', interaction: 'portal',
    kind: 'Etapa 8 · Final NY', name: 'Subir a la Azotea', actionLabel: 'Subir a la Azotea Mirador',
    title: 'Sube a la Azotea Mirador de Nueva York', detail: 'Asciende al mirador nocturno frente al Empire State para la Clase 8 y el Examen 1.',
    x: 91, pinBottom: 35, targetStageId: 'nyc-rooftop',
  },

  // Stage 8 · NYC Rooftop Skyline & Exam 1 (NEW — Boss Stage)
  {
    id: 'class-8', stageId: 'nyc-rooftop', activity: 'lesson', interaction: 'building',
    kind: 'Clase 08', name: 'Pérgola con Luces', actionLabel: 'Ver Clase 08',
    title: 'Repaso general previo al Examen 1', detail: 'Mira la Clase 8 oficial de Miguel bajo las luces de Manhattan antes de tu examen.',
    x: 16, pinBottom: 36,
    npcName: 'Miguel', npcRole: 'En la azotea de Nueva York', npcGreeting: '¡Llegaste a la última etapa de Nueva York! Repasemos todo en la Clase 8.',
  },
  {
    id: 'exam-1-video', stageId: 'nyc-rooftop', activity: 'lesson', interaction: 'building',
    kind: 'Examen 1 · Video', name: 'Podio del Trofeo', actionLabel: 'Ver Examen 1 con Miguel',
    title: 'Examen de Inglés para Principiantes', detail: 'Mira el video oficial del Examen 1 de Soy Miguel Idiomas directamente dentro de GramLab.',
    x: 42.5, pinBottom: 38,
    npcName: 'Miguel', npcRole: 'Evaluación Bloque 1', npcGreeting: 'Pon a prueba tu oído y tus reflejos con el Examen 1 oficial antes del reto final.',
  },
  {
    id: 'nyc-final-exam', stageId: 'nyc-rooftop', activity: 'practice', interaction: 'talk',
    kind: 'Prueba de Ciudad', name: 'Telescopio del Mirador', actionLabel: 'Hacer Prueba Final de NY',
    title: 'Prueba Final de Nueva York', detail: 'Evaluación integradora de las Clases 1 a 8. Al completarla, desbloqueas Miami.',
    x: 68, pinBottom: 36,
    npcName: 'Miguel', npcRole: 'Prueba de Ciudad · NY', npcGreeting: 'Demuestra lo aprendido en tus 8 etapas por Nueva York y gana tu boleto a Miami.',
  },
  {
    id: 'depart-to-sf', stageId: 'nyc-rooftop', activity: 'portal', interaction: 'portal',
    kind: 'Viajar · Ciudad 02', name: 'Portal a Miami', actionLabel: 'Viajar a Miami',
    title: '¡Nueva York completada! Viaja a Miami', detail: 'Cruza el arco dorado estrellado hacia tu segunda ciudad en la ruta: Miami, Florida.',
    x: 91, pinBottom: 36, targetStageId: 'miami-deco',
  },

  ...expansionStops,
  ...advancedStops,
  ...immersionStops,
]

const pronounsRef = { route: '#/topic/pronouns', label: 'Consultar pronombres y posesivos' }
const toBeRef = { route: '#/topic/present-simple?section=to-be', label: 'Consultar las formas de to be' }
const presentSimpleRef = { route: '#/topic/present-simple', label: 'Consultar presente simple' }
const presentContRef = { route: '#/topic/present-continuous', label: 'Consultar presente continuo' }
const questionsRef = { route: '#/topic/question-words', label: 'Consultar palabras de pregunta' }
const articlesRef = { route: '#/topic/articles', label: 'Consultar artículos a / an / the' }
const prepositionsRef = { route: '#/topic/prepositions', label: 'Consultar preposiciones at / on / in' }
const numbersRef = { route: '#/topic/numbers-time-age', label: 'Consultar números, horarios y edad' }
const futureRef = { route: '#/topic/future-simple', label: 'Consultar futuro con will' }
const countableRef = { route: '#/topic/countable-quantifiers', label: 'Consultar contables e incontables' }
const thereBeRef = { route: '#/topic/there-be', label: 'Consultar there is / there are' }
const someAnyRef = { route: '#/topic/some-any', label: 'Consultar some y any' }
const everNeverRef = { route: '#/topic/ever-never', label: 'Consultar ever y never' }

// Official verified Soy Miguel Idiomas YouTube IDs (PL46G4t0fsnaJXK_SfaWdxHThKuvgCOnAZ)
export const storyLessons: Record<LessonStopId, LessonMeta> = {
  'class-1': {
    id: 'class-1', number: 1, badgeLabel: 'Clase 01', cityName: 'Nueva York', placeName: 'Instituto',
    title: 'Pronombres, posesivos y verbo to be',
    videoId: 'l0Xtt9WpHVY', playlistUrl: PLAYLIST_URL,
    introQuote: 'Empieza identificando quién habla y presentando a otras personas con seguridad.',
    topics: [
      ['Pronombres de sujeto', 'I, you, he, she, it, we, they.'],
      ['Posesivos', 'My name is Leo · His sister is Ana.'],
      ['Verbo to be', 'I am, she is, they are y sus contracciones.'],
    ],
    reference: pronounsRef,
    nextStopId: 'practice-a',
  },
  'class-2': {
    id: 'class-2', number: 2, badgeLabel: 'Clase 02', cityName: 'Nueva York', placeName: 'Interior de la Cafetería',
    title: 'Negación con to be y contracciones',
    videoId: 'vIz-e45XBxU', playlistUrl: PLAYLIST_URL,
    introQuote: 'Dentro de la cafetería aprendes a negar con naturalidad y contraer el verbo to be.',
    topics: [
      ['Negación con to be', 'Añade not justo después de am, is o are.'],
      ['Contracciones naturales', 'She is not → She isn’t · They are not → They aren’t.'],
      ['Primer vistazo al -ing', 'Escucha cómo to be se une a acciones en progreso.'],
    ],
    reference: toBeRef,
    nextStopId: 'cafe-chat',
  },
  'listening-hp-1': {
    id: 'listening-hp-1', number: 2, badgeLabel: '🎧 Audiolibro · A1–A2', format: 'audiobook', durationLabel: '12:54',
    cityName: 'Nueva York', placeName: 'Club de Lectura · Cafetería',
    title: 'Escucha historias de Harry Potter (Nivel A1–A2)',
    videoId: 'AG_mt4RrOTg', playlistUrl: LISTENING_PLAYLIST_URL,
    introQuote: 'Entrena tu comprensión auditiva escuchando a Miguel narrar historias adaptadas de Harry Potter a ritmo pausado.',
    topics: [
      ['Paso 1 · Escucha libre', 'Reproduce los primeros 3 minutos sin traducir palabra por palabra; capta la idea general.'],
      ['Paso 2 · Escucha con apoyo', 'Activa los subtítulos para conectar cómo suena cada frase básica con su escritura.'],
      ['Paso 3 · Shadowing', 'Pausa y repite en voz alta 3 frases que reconozcas con to be o presente simple.'],
    ],
    reference: presentSimpleRef,
    nextStopId: 'exit-to-park',
  },
  'class-3': {
    id: 'class-3', number: 3, badgeLabel: 'Clase 03', cityName: 'Nueva York', placeName: 'Central Park',
    title: 'Presente continuo y preguntas con to be',
    videoId: 'Ndws8Hdm_qY', playlistUrl: PLAYLIST_URL,
    introQuote: 'En Central Park todo está en movimiento: usa am/is/are + verbo con -ing para contarlo.',
    topics: [
      ['Fórmula clave', 'Sujeto + am / is / are + verbo-ing (He is playing guitar).'],
      ['Preguntas rápidas', 'Invierte el verbo to be: Are you walking in the park?'],
      ['Uso cotidiano', 'Acciones que ocurren justo en este momento.'],
    ],
    reference: presentContRef,
    nextStopId: 'park-fountain',
  },
  'class-4': {
    id: 'class-4', number: 4, badgeLabel: 'Clase 04', cityName: 'Nueva York', placeName: 'Avenida Midtown',
    title: 'Preguntas Wh- y construcción básica',
    videoId: '9Bb_bWCjaFk', playlistUrl: PLAYLIST_URL,
    introQuote: 'En Midtown necesitas preguntar dónde están los lugares, quién es quién y qué está pasando.',
    topics: [
      ['Palabras Wh-', 'What (qué), Where (dónde), Who (quién), When (cuándo).'],
      ['Orden de pregunta', 'Wh- + verbo to be + sujeto: Where is the subway?'],
      ['Orientación urbana', 'Preguntas útiles para conversar con viajeros y locales.'],
    ],
    reference: questionsRef,
    nextStopId: 'midtown-tourist',
  },
  'class-5': {
    id: 'class-5', number: 5, badgeLabel: 'Clase 05', cityName: 'Nueva York', placeName: 'Andén del Metro',
    title: 'Artículos a / an / the y presente simple',
    videoId: 'jKdNSAtuRdc', playlistUrl: PLAYLIST_URL,
    introQuote: 'En el andén del metro practicas cuándo usar a, an o the y cómo expresar hábitos diarios.',
    topics: [
      ['Artículos indefinidos', 'a antes de sonido consonante (a train) · an antes de vocal (an apple).'],
      ['Artículo definido', 'the cuando ambos saben de qué lugar o cosa hablan.'],
      ['Presente simple', 'Rutinas diarias: She takes the subway every morning.'],
    ],
    reference: articlesRef,
    nextStopId: 'subway-commuter',
  },
  'class-6': {
    id: 'class-6', number: 6, badgeLabel: 'Clase 06', cityName: 'Nueva York', placeName: 'Calle de SoHo',
    title: 'Verbos cotidianos, do / does y negación',
    videoId: 'uWY0eRQZhso', playlistUrl: PLAYLIST_URL,
    introQuote: 'En las tiendas de SoHo aprendes a preguntar y negar hábitos cotidianos usando do y does.',
    topics: [
      ['Preguntas con do / does', 'Do you like music? · Does she work in SoHo?'],
      ['Negación en rutinas', 'don’t para I/you/we/they · doesn’t para he/she/it.'],
      ['Verbo base', 'Después de does o doesn’t, el verbo principal vuelve a su forma base.'],
    ],
    reference: presentSimpleRef,
    nextStopId: 'soho-florist',
  },
  'class-7': {
    id: 'class-7', number: 7, badgeLabel: 'Clase 07', cityName: 'Nueva York', placeName: 'Gran Terminal',
    title: 'Números, días de la semana y edad',
    videoId: 'mDa3OQLtNQo', playlistUrl: PLAYLIST_URL,
    introQuote: 'En la taquilla de la Gran Terminal los números, los días y la edad abren tu siguiente etapa.',
    topics: [
      ['Edad con to be', 'En inglés siempre dices I am 24 years old (nunca I have 24).'],
      ['Días y horas', 'on Monday · at 8:30 PM · Platform five.'],
      ['Preparación final', 'Último paso antes de subir a la azotea para el Examen 1.'],
    ],
    reference: numbersRef,
    nextStopId: 'hall-clock',
  },
  'listening-hp-2': {
    id: 'listening-hp-2', number: 7, badgeLabel: '🎧 Audiolibro · A1–A2 Pt. 2', format: 'audiobook', durationLabel: '13:40',
    cityName: 'Nueva York', placeName: 'Librería de la Gran Terminal',
    title: 'Practica tu inglés básico con Harry Potter (Pt. 2)',
    videoId: 'gY8oQekQbZ4', playlistUrl: LISTENING_PLAYLIST_URL,
    introQuote: 'Segunda sesión oficial de listening con Miguel para afinar el oído antes del Examen 1 de Nueva York.',
    topics: [
      ['Escucha activa', 'Identifica preguntas Wh-, artículos a/an/the y rutinas que ya viste en Nueva York.'],
      ['Ritmo natural', 'Acostumbra tu oído a conectar palabras sin depender de traducciones literales.'],
      ['Meta de sesión', 'Anota 5 palabras nuevas de la historia antes de subir a la Azotea Mirador.'],
    ],
    reference: articlesRef,
    nextStopId: 'ascend-rooftop',
  },
  'class-8': {
    id: 'class-8', number: 8, badgeLabel: 'Clase 08', cityName: 'Nueva York', placeName: 'Azotea Mirador',
    title: 'Repaso integrador antes del Examen 1',
    videoId: '_qxdcxhhVjM', playlistUrl: PLAYLIST_URL,
    introQuote: 'Desde la azotea frente al Empire State unimos todas las herramientas de tus 8 clases en Nueva York.',
    topics: [
      ['To be vs. Presente simple', 'Cuándo usar am/is/are y cuándo usar do/does.'],
      ['Presente continuo', 'Diferenciar lo que haces cada día de lo que haces ahora mismo.'],
      ['Siguiente paso', 'Al terminar esta clase desbloqueas el video oficial del Examen 1.'],
    ],
    reference: presentSimpleRef,
    nextStopId: 'exam-1-video',
  },
  'exam-1-video': {
    id: 'exam-1-video', number: 8, badgeLabel: 'Examen 01', cityName: 'Nueva York', placeName: 'Azotea Mirador',
    title: 'Examen 1 de Inglés para Principiantes',
    videoId: 'CXNEu4AQspk', playlistUrl: PLAYLIST_URL,
    introQuote: 'Sigue el examen guiado de Miguel sin salir de GramLab y luego supera la Prueba Final de Nueva York.',
    topics: [
      ['Bloque 1 completo', 'Pronombres, posesivos, to be, negación, -ing, artículos y presente simple.'],
      ['Comprensión activa', 'Pausa el video y responde en voz alta antes de ver la solución de Miguel.'],
      ['Recompensa de ciudad', 'Superar la Prueba Final desbloquea tu viaje a Miami.'],
    ],
    reference: toBeRef,
    nextStopId: 'nyc-final-exam',
  },
  ...expansionLessons,
  ...advancedLessons,
  ...immersionLessons,
}

export const courseQuestions: Record<PracticeStopId, StoryQuestion[]> = {
  // Stage 1 · NYC Street (Class 1)
  'practice-a': [
    { id: 'nyc-01-a1', classId: 'class-1', objective: 'subject', speaker: 'Leo', contextLine: 'En la tienda del barrio', kind: 'choice', prompt: 'Ana is here. ___ is here.', options: ['Her', 'She', 'He'], answers: ['She'], explanation: 'She sustituye a Ana cuando ella es el sujeto. Her no funciona como sujeto.', reference: pronounsRef },
    { id: 'nyc-01-a2', classId: 'class-1', objective: 'possessive', speaker: 'Leo', contextLine: 'Presentándote en clase', kind: 'choice', prompt: 'I am Leo. ___ name is Leo.', options: ['My', 'I', 'He'], answers: ['My'], explanation: 'My va delante de name para decir «mi nombre». I significa «yo» y funciona como sujeto.', reference: pronounsRef },
    { id: 'nyc-01-a3', classId: 'class-1', objective: 'subject', speaker: 'Leo', contextLine: 'Señalando a dos amigos', kind: 'choice', prompt: 'Ana and Leo are friends. ___ are friends.', options: ['Their', 'She', 'They'], answers: ['They'], explanation: 'They sustituye a Ana y Leo juntos. Their va delante de un sustantivo para indicar posesión.', reference: pronounsRef },
    { id: 'nyc-01-a4', classId: 'class-1', objective: 'possessive', speaker: 'Leo', contextLine: 'Hablando de familia', kind: 'choice', prompt: 'Leo has a sister. ___ sister is Ana.', options: ['He', 'Her', 'His'], answers: ['His'], explanation: 'His sister significa «su hermana» cuando el poseedor es Leo. He se usa como sujeto.', reference: pronounsRef },
  ],
  'practice-b': [
    { id: 'nyc-01-b1', classId: 'class-1', objective: 'to-be', speaker: 'Ana', contextLine: 'En la biblioteca morada', kind: 'choice', prompt: 'My cousins ___ here.', options: ['is', 'are', 'am'], answers: ['are'], explanation: 'My cousins equivale a they. Con un sujeto plural usamos are.', reference: toBeRef },
    { id: 'nyc-01-b2', classId: 'class-1', objective: 'to-be', speaker: 'Ana', contextLine: 'Ordenando fichas', kind: 'order', prompt: 'Ordena las palabras para decir «Leo es mi hermano».', options: ['my', 'Leo', 'brother', 'is'], answers: ['Leo is my brother'], explanation: 'El sujeto Leo va primero, seguido por is y luego my brother.', reference: toBeRef },
    { id: 'nyc-01-b3', classId: 'class-1', objective: 'to-be', speaker: 'Ana', contextLine: 'Escribiendo tu nota', kind: 'input', placeholder: 'We are students', prompt: 'Escribe en inglés «Nosotros somos estudiantes». Puedes usar una contracción.', answers: ['We are students', "We're students"], explanation: 'Con we usamos are. We’re es la contracción de we are.', reference: toBeRef },
    { id: 'nyc-01-b4', classId: 'class-1', objective: 'to-be', speaker: 'Ana', contextLine: 'Última frase', kind: 'input', placeholder: 'am', prompt: 'Completa con una palabra. I ___ Ana’s friend.', answers: ['am'], explanation: 'Con I usamos am. La oración dice «Soy amigo o amiga de Ana».', reference: toBeRef },
  ],

  // Stage 2 · NYC Café (Class 2)
  'cafe-chat': [
    { id: 'nyc-02-a1', classId: 'class-2', objective: 'negative-to-be', speaker: 'Maya', contextLine: 'Mesa junto a la ventana', kind: 'choice', prompt: 'Sam is a barista. He ___ a teacher.', options: ["isn't", "aren't", 'am not'], answers: ["isn't"], explanation: 'Con he usamos is not o la contracción isn’t.', reference: toBeRef },
    { id: 'nyc-02-a2', classId: 'class-2', objective: 'negative-to-be', speaker: 'Sofi', contextLine: 'Tomando café juntas', kind: 'choice', prompt: 'We are in New York. We ___ in Miami.', options: ["isn't", "aren't", 'not are'], answers: ["aren't"], explanation: 'Para negar con we colocamos not después de are: we are not / we aren’t.', reference: toBeRef },
    { id: 'nyc-02-a3', classId: 'class-2', objective: 'negative-to-be', speaker: 'Maya', contextLine: 'Corrigiendo un dato', kind: 'order', prompt: 'Ordena las palabras para decir «Ella no está cansada».', options: ['tired', 'She', 'is', 'not'], answers: ['She is not tired'], explanation: 'En negativo con to be, not va justo después de is: She is not tired.', reference: toBeRef },
  ],
  'cafe-reading': [
    { id: 'nyc-02-b1', classId: 'class-2', objective: 'contractions', speaker: 'Miguel', contextLine: 'Rincón de lectura', kind: 'input', placeholder: "I'm not ready", prompt: 'Escribe en inglés «No estoy listo» (usa I am not o I’m not + ready).', answers: ['I am not ready', "I'm not ready"], explanation: 'Con I la forma negativa es I am not o I’m not.', reference: toBeRef },
    { id: 'nyc-02-b2', classId: 'class-2', objective: 'review-pronouns', speaker: 'Miguel', contextLine: 'Repaso intercalado · Clase 1', kind: 'choice', prompt: 'This is Sofi. ___ coffee is hot.', options: ['She', 'Her', 'His'], answers: ['Her'], explanation: 'Her indica posesión para ella: «su café».', reference: pronounsRef },
    { id: 'nyc-02-b3', classId: 'class-2', objective: 'present-continuous-intro', speaker: 'Miguel', contextLine: 'Mirando la cafetería', kind: 'choice', prompt: 'They ___ drinking coffee right now.', options: ['is', 'am', 'are'], answers: ['are'], explanation: 'They siempre lleva are antes del verbo con -ing.', reference: presentContRef },
  ],

  // Stage 3 · Central Park (Class 3)
  'park-fountain': [
    { id: 'nyc-03-a1', classId: 'class-3', objective: 'present-continuous', speaker: 'Nora', contextLine: 'Frente a la Fuente de Bethesda', kind: 'choice', prompt: 'Look! The musician ___ playing the guitar.', options: ['are', 'is', 'am'], answers: ['is'], explanation: 'The musician equivale a he/she, así que usamos is + playing.', reference: presentContRef },
    { id: 'nyc-03-a2', classId: 'class-3', objective: 'present-continuous', speaker: 'Nora', contextLine: 'Tomando fotos en Central Park', kind: 'order', prompt: 'Ordena la frase «Estamos caminando en el parque».', options: ['walking', 'We', 'in the park', 'are'], answers: ['We are walking in the park'], explanation: 'Sujeto (We) + are + verbo con -ing (walking) + lugar.', reference: presentContRef },
    { id: 'nyc-03-a3', classId: 'class-3', objective: 'present-continuous', speaker: 'Nora', contextLine: 'Atardecer en el sendero', kind: 'input', placeholder: 'reading', prompt: 'Completa el verbo en -ing: She is ___ (read) a book on the bench.', answers: ['reading'], explanation: 'Agregamos -ing a read para expresar la acción en curso: reading.', reference: presentContRef },
  ],
  'park-musician': [
    { id: 'nyc-03-b1', classId: 'class-3', objective: 'questions-to-be', speaker: 'Lucas', contextLine: 'Junto al farol del parque', kind: 'choice', prompt: '___ you enjoying the music?', options: ['Is', 'Are', 'Am'], answers: ['Are'], explanation: 'Para preguntar con you colocamos Are al inicio: Are you enjoying...?', reference: presentContRef },
    { id: 'nyc-03-b2', classId: 'class-3', objective: 'questions-to-be', speaker: 'Lucas', contextLine: 'Conversación junto al puente', kind: 'order', prompt: 'Ordena la pregunta «¿Él está tocando ahora?».', options: ['playing', 'Is', 'now?', 'he'], answers: ['Is he playing now?'], explanation: 'En preguntas con to be, Is va antes del sujeto he.', reference: presentContRef },
    { id: 'nyc-03-b3', classId: 'class-3', objective: 'review-negation', speaker: 'Lucas', contextLine: 'Repaso intercalado · Clase 2', kind: 'choice', prompt: 'No, it ___ raining tonight.', options: ["isn't", "aren't", 'not'], answers: ["isn't"], explanation: 'Con it usamos is not / isn’t para negar.', reference: toBeRef },
  ],

  // Stage 4 · Midtown Avenue (Class 4)
  'midtown-tourist': [
    { id: 'nyc-04-a1', classId: 'class-4', objective: 'wh-questions', speaker: 'Ben', contextLine: 'Sosteniendo su mapa junto al taxi', kind: 'choice', prompt: '___ is the subway station? — It is right over there!', options: ['Who', 'Where', 'When'], answers: ['Where'], explanation: 'Where pregunta por un lugar («¿Dónde está...?»).', reference: questionsRef },
    { id: 'nyc-04-a2', classId: 'class-4', objective: 'wh-questions', speaker: 'Ben', contextLine: 'Preguntando por el guía', kind: 'choice', prompt: '___ is your English teacher? — Miguel.', options: ['What', 'Where', 'Who'], answers: ['Who'], explanation: 'Who se usa para preguntar por personas («¿Quién...?»).', reference: questionsRef },
    { id: 'nyc-04-a3', classId: 'class-4', objective: 'wh-questions', speaker: 'Ben', contextLine: 'Verificando el recorrido', kind: 'order', prompt: 'Ordena la pregunta «¿Dónde está el metro?».', options: ['the subway?', 'is', 'Where'], answers: ['Where is the subway?'], explanation: 'Palabra Wh- (Where) + verbo to be (is) + sujeto (the subway).', reference: questionsRef },
  ],
  'midtown-vendor': [
    { id: 'nyc-04-b1', classId: 'class-4', objective: 'wh-questions', speaker: 'Elena', contextLine: 'Esquina de Midtown', kind: 'choice', prompt: '___ is your favorite place in New York?', options: ['Who', 'What', 'Are'], answers: ['What'], explanation: 'What se usa para preguntar por cosas o preferencias («¿Cuál / Qué...?»).', reference: questionsRef },
    { id: 'nyc-04-b2', classId: 'class-4', objective: 'wh-questions', speaker: 'Elena', contextLine: 'Antes de bajar al metro', kind: 'input', placeholder: 'Where', prompt: 'Completa la palabra de pregunta: ___ are they going now?', answers: ['Where'], explanation: 'Where pregunta hacia dónde se dirigen.', reference: questionsRef },
  ],

  // Stage 5 · Inside NYC Subway (Class 5 · NEW)
  'subway-commuter': [
    { id: 'nyc-05-a1', classId: 'class-5', objective: 'articles', speaker: 'Clara', contextLine: 'Banca del andén', kind: 'choice', prompt: 'I have ___ umbrella in my backpack.', options: ['a', 'an', 'are'], answers: ['an'], explanation: 'Umbrella comienza con sonido vocal, así que usamos an.', reference: articlesRef },
    { id: 'nyc-05-a2', classId: 'class-5', objective: 'articles', speaker: 'David', contextLine: 'Esperando el tren', kind: 'choice', prompt: '___ train to SoHo arrives in two minutes.', options: ['A', 'An', 'The'], answers: ['The'], explanation: 'Usamos The porque hablamos de un tren específico que ambos conocen.', reference: articlesRef },
    { id: 'nyc-05-a3', classId: 'class-5', objective: 'articles', speaker: 'Clara', contextLine: 'Comprando un café', kind: 'choice', prompt: 'She wants ___ hot coffee and a croissant.', options: ['a', 'an', 'the'], answers: ['a'], explanation: 'Hot comienza con sonido de consonante (/h/), por eso usamos a.', reference: articlesRef },
  ],
  'subway-booth': [
    { id: 'nyc-05-b1', classId: 'class-5', objective: 'present-simple', speaker: 'Rosa', contextLine: 'Cabina de MetroCard', kind: 'input', placeholder: 'takes', prompt: 'Completa en presente simple: She ___ (take) the subway every morning.', answers: ['takes'], explanation: 'En tercera persona singular (he/she/it) añadimos -s al verbo: takes.', reference: presentSimpleRef },
    { id: 'nyc-05-b2', classId: 'class-5', objective: 'present-simple', speaker: 'Rosa', contextLine: 'Horario laboral', kind: 'choice', prompt: 'My brother ___ in Manhattan from Monday to Friday.', options: ['work', 'works', 'working'], answers: ['works'], explanation: 'My brother equivale a he, por lo que el verbo lleva -s: works.', reference: presentSimpleRef },
    { id: 'nyc-05-b3', classId: 'class-5', objective: 'present-simple', speaker: 'Rosa', contextLine: 'Rutina compartida', kind: 'order', prompt: 'Ordena «Nosotros estudiamos inglés todos los días».', options: ['English', 'We', 'every day', 'study'], answers: ['We study English every day'], explanation: 'Con We el verbo queda en su forma base (study) sin -s.', reference: presentSimpleRef },
  ],

  // Stage 6 · SoHo Street & Galleries (Class 6 · NEW)
  'soho-florist': [
    { id: 'nyc-06-a1', classId: 'class-6', objective: 'do-does', speaker: 'Valeria', contextLine: 'Puesto de flores en SoHo', kind: 'choice', prompt: '___ you like yellow flowers?', options: ['Does', 'Do', 'Are'], answers: ['Do'], explanation: 'Para preguntar rutinas o gustos con you usamos Do.', reference: presentSimpleRef },
    { id: 'nyc-06-a2', classId: 'class-6', objective: 'do-does', speaker: 'Valeria', contextLine: 'Conversando en la calle', kind: 'choice', prompt: '___ she open the flower shop at nine?', options: ['Do', 'Does', 'Is'], answers: ['Does'], explanation: 'Con she en preguntas de presente simple usamos Does y el verbo base open.', reference: presentSimpleRef },
    { id: 'nyc-06-a3', classId: 'class-6', objective: 'do-does', speaker: 'Valeria', contextLine: 'Repaso de vocabulario', kind: 'order', prompt: 'Ordena «¿Te gusta esta canción?».', options: ['this song?', 'you', 'Do', 'like'], answers: ['Do you like this song?'], explanation: 'Auxiliar Do + sujeto you + verbo base like + complemento.', reference: presentSimpleRef },
  ],
  'soho-records': [
    { id: 'nyc-06-b1', classId: 'class-6', objective: 'negative-simple', speaker: 'Daniel', contextLine: 'Galería de Arte de SoHo', kind: 'choice', prompt: 'He ___ drink coffee at night.', options: ["don't", "doesn't", "isn't"], answers: ["doesn't"], explanation: 'Para negar un hábito con he usamos doesn’t + verbo base (drink).', reference: presentSimpleRef },
    { id: 'nyc-06-b2', classId: 'class-6', objective: 'negative-simple', speaker: 'Daniel', contextLine: 'Observando las pinturas', kind: 'choice', prompt: 'We ___ live far from the gallery.', options: ["doesn't", "don't", 'not'], answers: ["don't"], explanation: 'Con we negamos hábitos en presente simple usando don’t.', reference: presentSimpleRef },
    { id: 'nyc-06-b3', classId: 'class-6', objective: 'negative-simple', speaker: 'Daniel', contextLine: 'Última práctica de SoHo', kind: 'input', placeholder: "doesn't", prompt: 'Completa el negativo: Ana ___ (does not) play the guitar.', answers: ["doesn't", 'does not'], explanation: 'Ana equivale a she; su forma negativa en presente simple es does not / doesn’t.', reference: presentSimpleRef },
  ],

  // Stage 7 · Inside Grand Terminal (Class 7)
  'hall-clock': [
    { id: 'nyc-07-a1', classId: 'class-7', objective: 'age-to-be', speaker: 'Miguel', contextLine: 'Junto al Reloj Dorado', kind: 'choice', prompt: 'How old are you? — I ___ twenty-five years old.', options: ['have', 'am', 'is'], answers: ['am'], explanation: 'En inglés la edad se expresa con el verbo to be: I am 25 years old.', reference: numbersRef },
    { id: 'nyc-07-a2', classId: 'class-7', objective: 'numbers-time', speaker: 'Miguel', contextLine: 'Tablero de salidas', kind: 'order', prompt: 'Ordena «¿Qué hora es ahora?».', options: ['is it', 'What', 'now?', 'time'], answers: ['What time is it now?'], explanation: 'La expresión estándar para preguntar la hora es What time is it?', reference: numbersRef },
    { id: 'nyc-07-a3', classId: 'class-7', objective: 'days-preposition', speaker: 'Miguel', contextLine: 'Calendario de la estación', kind: 'choice', prompt: 'My English class is ___ Monday.', options: ['in', 'on', 'at'], answers: ['on'], explanation: 'Con los días de la semana siempre usamos on (on Monday).', reference: prepositionsRef },
  ],
  'hall-bookshop': [
    { id: 'nyc-07-b1', classId: 'class-7', objective: 'numbers-time', speaker: 'Arthur', contextLine: 'Librería de Viaje', kind: 'choice', prompt: 'The express train leaves ___ 9:00 PM.', options: ['at', 'in', 'on'], answers: ['at'], explanation: 'Para horas exactas siempre usamos at (at 9:00 PM).', reference: prepositionsRef },
    { id: 'nyc-07-b2', classId: 'class-7', objective: 'articles', speaker: 'Arthur', contextLine: 'Comprando una guía', kind: 'choice', prompt: 'I need ___ English guidebook for my trip.', options: ['a', 'an', 'they'], answers: ['an'], explanation: 'English comienza con sonido vocal, así que lleva an.', reference: articlesRef },
  ],

  // Stage 8 · NYC Rooftop Final Exam (Class 8 + Exam 1 · NEW)
  'nyc-final-exam': [
    { id: 'nyc-08-e1', classId: 'exam-1-video', objective: 'exam-pronouns', speaker: 'Miguel', contextLine: 'Examen de Ciudad · Pregunta 1', kind: 'choice', prompt: 'This is my friend Carlos. ___ lives in New York.', options: ['His', 'He', 'Him'], answers: ['He'], explanation: 'Necesitamos un pronombre de sujeto antes del verbo lives: He.', reference: pronounsRef },
    { id: 'nyc-08-e2', classId: 'exam-1-video', objective: 'exam-negation', speaker: 'Miguel', contextLine: 'Examen de Ciudad · Pregunta 2', kind: 'choice', prompt: 'They ___ tired; they are excited!', options: ["isn't", "aren't", "doesn't"], answers: ["aren't"], explanation: 'Con they + adjetivo (tired) usamos el verbo to be en negativo: aren’t.', reference: toBeRef },
    { id: 'nyc-08-e3', classId: 'exam-1-video', objective: 'exam-continuous', speaker: 'Miguel', contextLine: 'Examen de Ciudad · Pregunta 3', kind: 'choice', prompt: 'Look at the skyline! We ___ watching the city lights right now.', options: ['watch', 'are', 'do'], answers: ['are'], explanation: 'Para acciones ocurriendo justo ahora usamos are + verbo-ing (are watching).', reference: presentContRef },
    { id: 'nyc-08-e4', classId: 'exam-1-video', objective: 'exam-simple', speaker: 'Miguel', contextLine: 'Examen de Ciudad · Pregunta 4', kind: 'choice', prompt: '___ your sister study English every evening?', options: ['Do', 'Does', 'Is'], answers: ['Does'], explanation: 'Your sister equivale a she y hay verbo de acción (study), por eso preguntamos con Does.', reference: presentSimpleRef },
    { id: 'nyc-08-e5', classId: 'exam-1-video', objective: 'exam-age', speaker: 'Miguel', contextLine: 'Examen de Ciudad · Pregunta 5', kind: 'input', placeholder: 'am', prompt: 'Completa la frase final de Nueva York: I ___ ready for Miami!', answers: ['am'], explanation: 'Con I usamos am para expresar estado: I am ready!', reference: toBeRef },
  ],

  ...expansionQuestions,
  ...advancedQuestions,
  ...immersionQuestions,
}

export const emptyCourse = (): CourseProgress => ({
  version: 1,
  avatar: 'avatar-1',
  started: false,
  watched: false,
  freeExplore: true,
  watchedLessons: [],
  visitedStages: ['nyc-street'],
  currentStage: 'nyc-street',
  lastStop: 'class-1',
  practices: {},
  homeworks: {},
  mistakes: [],
  studentName: '',
})

export const isFreeExploreEnabled = (progress: CourseProgress): boolean =>
  progress.freeExplore !== false

const isObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

const isScore = (score: unknown, total: number): score is CourseScore =>
  isObject(score) &&
  typeof score.id === 'string' &&
  typeof score.at === 'string' &&
  typeof score.correct === 'number' &&
  Number.isInteger(score.correct) &&
  score.correct >= 0 &&
  score.correct <= total

export const isStageId = (value: string): value is StageId =>
  storyStages.some((stage) => stage.id === value)

export const isCityId = (value: string): value is CityId =>
  storyCities.some((city) => city.id === value)

export const isStoryStopId = (value: string): value is StoryStopId =>
  storyStops.some((stop) => stop.id === value)

export const isPracticeStopId = (value: string): value is PracticeStopId =>
  Object.prototype.hasOwnProperty.call(courseQuestions, value)

export const isLessonStopId = (value: string): value is LessonStopId =>
  Object.prototype.hasOwnProperty.call(storyLessons, value)

export const findStage = (id: StageId): StoryStage =>
  storyStages.find((stage) => stage.id === id) ?? storyStages[0]

export const findStop = (id: StoryStopId): StoryStop =>
  storyStops.find((stop) => stop.id === id) ?? storyStops[0]

export const findCity = (id: CityId): StoryCity =>
  storyCities.find((city) => city.id === id) ?? storyCities[0]

export const stagesForCity = (cityId: CityId): StoryStage[] =>
  findCity(cityId).stages.map((id) => findStage(id))

export const stopsForStage = (stageId: StageId): StoryStop[] =>
  findStage(stageId).stops.map((id) => findStop(id))

export function isLessonWatched(progress: CourseProgress, lessonId: LessonStopId): boolean {
  if (lessonId === 'class-1' && progress.watched) return true
  return Boolean(progress.watchedLessons?.includes(lessonId))
}

export function isPracticeResolved(progress: CourseProgress, practiceId: PracticeStopId): boolean {
  const entry = progress.practices[practiceId]
  return Boolean(entry?.last || entry?.skipped)
}

export function isStageCompleted(progress: CourseProgress, stageId: StageId): boolean {
  const stops = stopsForStage(stageId).filter((stop) => stop.activity !== 'portal' && !stop.bonus)
  return stops.every((stop) => {
    if (stop.activity === 'lesson') return isLessonWatched(progress, stop.id as LessonStopId)
    if (stop.activity === 'practice') return isPracticeResolved(progress, stop.id as PracticeStopId)
    return true
  })
}

export function isStageUnlocked(progress: CourseProgress, stageId: StageId): boolean {
  if (isFreeExploreEnabled(progress)) return true
  const index = storyStages.findIndex((stage) => stage.id === stageId)
  if (index <= 0) return true
  // Strictly sequential: every previous stage must be completed before unlocking this stage.
  for (let i = 0; i < index; i += 1) {
    if (!isStageCompleted(progress, storyStages[i].id)) return false
  }
  return true
}

export function isCityUnlocked(progress: CourseProgress, cityId: CityId): boolean {
  if (isFreeExploreEnabled(progress)) return true
  if (cityId === 'nyc') return true
  const city = findCity(cityId)
  return isStageUnlocked(progress, city.stages[0])
}

export function isCityCompleted(progress: CourseProgress, cityId: CityId): boolean {
  return findCity(cityId).stages.every((stageId) => isStageCompleted(progress, stageId))
}

export function cityCompletion(progress: CourseProgress, cityId: CityId): { done: number; total: number } {
  const stages = findCity(cityId).stages
  const done = stages.filter((stageId) => isStageCompleted(progress, stageId)).length
  return { done, total: stages.length }
}

export function highestUnlockedStage(progress: CourseProgress): StageId {
  if (isFreeExploreEnabled(progress)) {
    return progress.currentStage ?? storyStages[0].id
  }
  let latest: StageId = storyStages[0].id
  for (const stage of storyStages) {
    if (isStageUnlocked(progress, stage.id)) latest = stage.id
    else break
  }
  return latest
}

export function isStopUnlocked(progress: CourseProgress, stopId: StoryStopId): boolean {
  if (isFreeExploreEnabled(progress)) return true
  const stop = findStop(stopId)
  if (!isStageUnlocked(progress, stop.stageId)) return false
  const stops = stopsForStage(stop.stageId)
  const stopIndex = stops.findIndex((item) => item.id === stopId)

  if (stop.activity === 'portal') {
    return isStageCompleted(progress, stop.stageId)
  }

  // Every required lesson appearing earlier in the same stage must be watched first.
  for (let i = 0; i < stopIndex; i += 1) {
    const prior = stops[i]
    if (prior.activity === 'lesson' && !prior.bonus && !isLessonWatched(progress, prior.id as LessonStopId)) {
      return false
    }
  }
  return true
}

export function getCityLockReason(progress: CourseProgress, cityId: CityId): string | null {
  if (isCityUnlocked(progress, cityId)) return null
  const idx = storyCities.findIndex((c) => c.id === cityId)
  const prevCity = idx > 0 ? storyCities[idx - 1] : undefined
  const currCity = findCity(cityId)
  return prevCity
    ? `Completa ${prevCity.name} para desbloquear ${currCity.name}.`
    : `Completa la ciudad anterior para desbloquear ${currCity.name}.`
}

export function getStageLockReason(progress: CourseProgress, stageId: StageId): string | null {
  if (isStageUnlocked(progress, stageId)) return null
  const stage = findStage(stageId)
  const index = storyStages.findIndex((item) => item.id === stageId)
  const prevStage = storyStages[index - 1]
  if (prevStage && prevStage.cityId !== stage.cityId) {
    const prevCity = findCity(prevStage.cityId)
    const currCity = findCity(stage.cityId)
    return `Completa todas las etapas de ${prevCity.name} para viajar a ${currCity.name}.`
  }
  return prevStage
    ? `Completa la Etapa ${prevStage.cityOrder} (${prevStage.name}) para desbloquear este escenario.`
    : 'Completa la etapa anterior para desbloquear este escenario.'
}

export function getStopLockReason(progress: CourseProgress, stopId: StoryStopId): string | null {
  if (isStopUnlocked(progress, stopId)) return null
  const stop = findStop(stopId)
  const stageReason = getStageLockReason(progress, stop.stageId)
  if (stageReason) return stageReason

  if (stop.activity === 'portal') {
    return 'Completa la clase y las actividades de este escenario para cruzar al siguiente.'
  }

  const stops = stopsForStage(stop.stageId)
  const stopIndex = stops.findIndex((item) => item.id === stopId)
  for (let i = 0; i < stopIndex; i += 1) {
    const prior = stops[i]
    if (prior.activity === 'lesson' && !isLessonWatched(progress, prior.id as LessonStopId)) {
      return `Mira primero ${prior.kind} (${prior.name}) para desbloquear esta actividad.`
    }
  }
  return 'Completa la actividad anterior para continuar.'
}

export function markLessonWatched(progress: CourseProgress, lessonId: LessonStopId): CourseProgress {
  const existing = new Set<LessonStopId>(progress.watchedLessons ?? [])
  if (progress.watched) existing.add('class-1')
  existing.add(lessonId)
  const lesson = storyLessons[lessonId]
  return {
    ...progress,
    watched: progress.watched || lessonId === 'class-1',
    watchedLessons: [...existing],
    lastStop: lesson.nextStopId,
  }
}

export function markStageVisited(progress: CourseProgress, stageId: StageId): CourseProgress {
  const visited = new Set<StageId>(progress.visitedStages ?? ['nyc-street'])
  visited.add(stageId)
  return {
    ...progress,
    currentStage: stageId,
    visitedStages: [...visited],
  }
}

export function isCourseProgress(value: unknown): value is CourseProgress {
  if (
    !isObject(value) ||
    value.version !== 1 ||
    !avatarIds.some((id) => id === value.avatar) ||
    typeof value.started !== 'boolean' ||
    typeof value.watched !== 'boolean' ||
    typeof value.lastStop !== 'string' ||
    !isStoryStopId(value.lastStop) ||
    !isObject(value.practices)
  ) {
    return false
  }
  if (value.freeExplore !== undefined && typeof value.freeExplore !== 'boolean') {
    return false
  }
  if (value.currentStage !== undefined && (typeof value.currentStage !== 'string' || !isStageId(value.currentStage))) {
    return false
  }
  if (
    value.watchedLessons !== undefined &&
    (!Array.isArray(value.watchedLessons) || !value.watchedLessons.every((item) => typeof item === 'string' && isLessonStopId(item)))
  ) {
    return false
  }
  if (
    value.visitedStages !== undefined &&
    (!Array.isArray(value.visitedStages) || !value.visitedStages.every((item) => typeof item === 'string' && isStageId(item)))
  ) {
    return false
  }
  if (
    value.mistakes !== undefined &&
    (!Array.isArray(value.mistakes) || !value.mistakes.every((item) => typeof item === 'string'))
  ) {
    return false
  }
  if (value.studentName !== undefined && typeof value.studentName !== 'string') {
    return false
  }
  if (value.homeworks !== undefined) {
    if (!isObject(value.homeworks)) return false
    const validHomeworks = Object.entries(value.homeworks).every(([id, entry]) => {
      if (!isLessonStopId(id) || !isObject(entry)) return false
      return (
        Array.isArray(entry.answers) &&
        entry.answers.every((item) => typeof item === 'string') &&
        typeof entry.correct === 'number' &&
        typeof entry.total === 'number' &&
        typeof entry.submittedAt === 'string'
      )
    })
    if (!validHomeworks) return false
  }
  return Object.entries(value.practices).every(([id, progress]) => {
    if (!isPracticeStopId(id) || !isObject(progress)) return false
    const total = courseQuestions[id].length
    const { skipped, last, best, draft } = progress
    return (
      (skipped === undefined || typeof skipped === 'boolean') &&
      (last === undefined || isScore(last, total)) &&
      (best === undefined || isScore(best, total)) &&
      (draft === undefined ||
        (isObject(draft) &&
          typeof draft.index === 'number' &&
          Number.isInteger(draft.index) &&
          draft.index >= 0 &&
          draft.index < total &&
          Array.isArray(draft.answers) &&
          draft.answers.every((answer) => typeof answer === 'string') &&
          (draft.answers.length === draft.index || draft.answers.length === draft.index + 1)))
    )
  })
}

export type StopVisualState = 'locked' | 'current' | 'available' | 'done' | 'skipped' | 'portal'

export function nextStopInStage(progress: CourseProgress, stageId: StageId): StoryStopId {
  const stops = stopsForStage(stageId)
  for (const stop of stops) {
    if (stop.activity === 'lesson' && !isLessonWatched(progress, stop.id as LessonStopId)) {
      return stop.id
    }
    if (stop.activity === 'practice' && !isPracticeResolved(progress, stop.id as PracticeStopId)) {
      return stop.id
    }
  }
  return stops[stops.length - 1].id
}

export function nextCourseStop(progress: CourseProgress): StoryStopId {
  for (const stage of storyStages) {
    const stops = stopsForStage(stage.id)
    for (const stop of stops) {
      if (stop.activity === 'lesson' && !isLessonWatched(progress, stop.id as LessonStopId)) {
        return stop.id
      }
      if (stop.activity === 'practice' && !isPracticeResolved(progress, stop.id as PracticeStopId)) {
        return stop.id
      }
    }
  }
  return 'hongkong-finale'
}

export function stopStateInStage(progress: CourseProgress, stopId: StoryStopId): StopVisualState {
  if (!isStopUnlocked(progress, stopId)) return 'locked'
  const stop = findStop(stopId)
  if (stop.activity === 'lesson' && isLessonWatched(progress, stop.id as LessonStopId)) return 'done'
  if (stop.activity === 'practice') {
    const p = progress.practices[stop.id as PracticeStopId]
    if (p?.last) return 'done'
    if (p?.skipped) return 'skipped'
  }
  if (stop.activity === 'portal') {
    return nextStopInStage(progress, stop.stageId) === stop.id ? 'current' : 'portal'
  }
  if (nextStopInStage(progress, stop.stageId) === stop.id) return 'current'
  return 'available'
}

export function stageCompletion(progress: CourseProgress, stageId: StageId): { done: number; total: number } {
  const stops = stopsForStage(stageId).filter((stop) => stop.activity !== 'portal')
  const done = stops.filter((stop) => {
    if (stop.activity === 'lesson') return isLessonWatched(progress, stop.id as LessonStopId)
    if (stop.activity === 'practice') return isPracticeResolved(progress, stop.id as PracticeStopId)
    return false
  }).length
  return { done, total: stops.length }
}

export function isCourseStopAvailable(progress: CourseProgress, stopId: StoryStopId): boolean {
  if (!progress.started) return false
  return isStopUnlocked(progress, stopId)
}

export const normalizeCourseAnswer = (answer: string): string =>
  answer
    .trim()
    .toLowerCase()
    .replace(/[’‘ʼ`]/g, "'")
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')

export const isCourseAnswerCorrect = (question: StoryQuestion, answer: string): boolean =>
  question.answers.some((accepted) => normalizeCourseAnswer(accepted) === normalizeCourseAnswer(answer))

export type MistakeEntry = {
  questionId: string
  practiceId: PracticeStopId
  question: StoryQuestion
  stop: StoryStop
  stage: StoryStage
  city: StoryCity
}

const questionIndexCache = new Map<string, { practiceId: PracticeStopId; question: StoryQuestion }>()
for (const [practiceId, list] of Object.entries(courseQuestions)) {
  for (const question of list) {
    questionIndexCache.set(question.id, { practiceId, question })
  }
}

export function findQuestionById(questionId: string): MistakeEntry | undefined {
  const hit = questionIndexCache.get(questionId)
  if (!hit) return undefined
  const stop = findStop(hit.practiceId)
  const stage = findStage(stop.stageId)
  const city = findCity(stage.cityId)
  return {
    questionId,
    practiceId: hit.practiceId,
    question: hit.question,
    stop,
    stage,
    city,
  }
}

export function recordMistake(progress: CourseProgress, questionId: string): CourseProgress {
  if (!questionIndexCache.has(questionId)) return progress
  const current = progress.mistakes ?? []
  if (current.includes(questionId)) return progress
  return {
    ...progress,
    mistakes: [questionId, ...current].slice(0, 60),
  }
}

export function resolveMistake(progress: CourseProgress, questionId: string): CourseProgress {
  const current = progress.mistakes ?? []
  if (!current.includes(questionId)) return progress
  return {
    ...progress,
    mistakes: current.filter((id) => id !== questionId),
  }
}

export function getPendingMistakes(progress: CourseProgress): MistakeEntry[] {
  const ids = progress.mistakes ?? []
  const entries: MistakeEntry[] = []
  for (const id of ids) {
    const entry = findQuestionById(id)
    if (entry) entries.push(entry)
  }
  return entries
}

export type GraduationTier = 'traveler' | 'basic-grad' | 'master-grad' | 'immersion-grad'

export type GraduationStatus = {
  tier: GraduationTier
  basicGraduated: boolean
  masterGraduated: boolean
  immersionGraduated: boolean
  citiesCompleted: number
  totalCities: number
  stagesCompleted: number
  totalStages: number
  lessonsWatched: number
  totalLessons: number
  practicesCompleted: number
  totalPractices: number
  audiobooksWatched: number
  totalAudiobooks: number
  pendingMistakes: number
  overallPercent: number
}

const BASIC_CITY_IDS = new Set<CityId>([
  'nyc',
  'miami',
  'toronto',
  'chicago',
  'la',
  'sf',
  'vancouver',
  'dublin',
  'london',
  'edinburgh',
  'capetown',
  'sydney',
])

export function getGraduationStatus(progress: CourseProgress): GraduationStatus {
  const allLessonIds = Object.keys(storyLessons)
  const audiobookIds = allLessonIds.filter((id) => storyLessons[id].format === 'audiobook')
  const allPracticeIds = Object.keys(courseQuestions)

  const citiesCompleted = storyCities.filter((c) => isCityCompleted(progress, c.id)).length
  const stagesCompleted = storyStages.filter((s) => isStageCompleted(progress, s.id)).length
  const lessonsWatched = allLessonIds.filter((id) => isLessonWatched(progress, id)).length
  const audiobooksWatched = audiobookIds.filter((id) => isLessonWatched(progress, id)).length
  const practicesCompleted = allPracticeIds.filter((id) => Boolean(progress.practices[id]?.last)).length

  const basicCitiesDone = storyCities
    .filter((c) => BASIC_CITY_IDS.has(c.id))
    .every((c) => isCityCompleted(progress, c.id))
  const sydneyStages = findCity('sydney').stages
  const sydneyFinalStage = sydneyStages[sydneyStages.length - 1]
  const basicGraduated = basicCitiesDone || (sydneyFinalStage ? isStageCompleted(progress, sydneyFinalStage) : false)

  const allCitiesDone = citiesCompleted === storyCities.length
  const singaporeStages = findCity('singapore').stages
  const singaporeFinalStage = singaporeStages[singaporeStages.length - 1]
  const masterGraduated =
    allCitiesDone || (singaporeFinalStage ? isStageCompleted(progress, singaporeFinalStage) : false)

  const hongkongStages = findCity('hongkong').stages
  const hongkongFinalStage = hongkongStages[hongkongStages.length - 1]
  const immersionGraduated =
    allCitiesDone || (hongkongFinalStage ? isStageCompleted(progress, hongkongFinalStage) : false)

  const tier: GraduationTier = immersionGraduated
    ? 'immersion-grad'
    : masterGraduated
      ? 'master-grad'
      : basicGraduated
        ? 'basic-grad'
        : 'traveler'
  const overallPercent = Math.round((stagesCompleted / Math.max(1, storyStages.length)) * 100)

  return {
    tier,
    basicGraduated,
    masterGraduated,
    immersionGraduated,
    citiesCompleted,
    totalCities: storyCities.length,
    stagesCompleted,
    totalStages: storyStages.length,
    lessonsWatched,
    totalLessons: allLessonIds.length,
    practicesCompleted,
    totalPractices: allPracticeIds.length,
    audiobooksWatched,
    totalAudiobooks: audiobookIds.length,
    pendingMistakes: getPendingMistakes(progress).length,
    overallPercent,
  }
}

