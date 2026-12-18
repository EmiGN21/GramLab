import { irregularVerbs } from './verbs'
import type { CourseProgress, LessonStopId, StageId } from './story-logic'
import { isLessonWatched } from './story-logic'

export type PackZone = 'books' | 'notebooks' | 'verbs' | 'notes'

export type PackIconKind =
  | 'book-guide'
  | 'book-audio-a1'
  | 'book-audio-b1'
  | 'book-audio-c1'
  | 'notebook-pencil'
  | 'verb-ledger'
  | 'tenses-scroll'
  | 'pinned-note'
  | 'review-notebook'
  | 'diploma-seal'

export type PackItem = {
  id: string
  zone: PackZone
  icon: PackIconKind
  accent: string
  title: string
  shortLabel: string
  subtitle: string
  unlockLabel: string
  // Real progression unlock criteria:
  alwaysEarned?: boolean
  unlockLessons?: LessonStopId[]
  unlockStages?: StageId[]
  minWatchedCount?: number
  // Action / inspector payload:
  topicId?: string
  audioStopId?: LessonStopId
  audioDuration?: string
  audioLevel?: string
  noteBullets?: ReadonlyArray<{ title: string; detail: string; good?: string; bad?: string }>
  isVerbLedger?: boolean
  isTensesMatrix?: boolean
  isReviewNotebook?: boolean
  isDiplomaSeal?: boolean
}

export const packZoneMeta: ReadonlyArray<{ id: PackZone; title: string; kicker: string }> = [
  { id: 'books', title: 'Libros y Audiolibros de Miguel', kicker: 'Escucha y lectura' },
  { id: 'notebooks', title: 'Cuadernos de Gramática', kicker: 'Tiempos y estructuras' },
  { id: 'verbs', title: 'Tablas de Verbos y Tiempos', kicker: 'Consulta rápida' },
  { id: 'notes', title: 'Apuntes Importantes', kicker: 'Reglas de oro del viaje' },
]

export const masterTensesRows: ReadonlyArray<{
  tense: string
  spanish: string
  formula: string
  example: string
  signal: string
}> = [
  {
    tense: 'Present Simple',
    spanish: 'Presente simple',
    formula: 'Sujeto + verbo (+ s en he/she/it)',
    example: 'She studies English every night.',
    signal: 'always, usually, every day',
  },
  {
    tense: 'Present Continuous',
    spanish: 'Presente continuo',
    formula: 'Sujeto + am / is / are + verbo-ing',
    example: 'We are walking through Central Park.',
    signal: 'now, right now, at the moment',
  },
  {
    tense: 'Present Perfect',
    spanish: 'Presente perfecto',
    formula: 'Sujeto + have / has + participio',
    example: 'I have already visited London.',
    signal: 'already, yet, ever, since, for',
  },
  {
    tense: 'Present Perfect Continuous',
    spanish: 'Presente perfecto continuo',
    formula: 'Sujeto + have / has + been + verbo-ing',
    example: 'I have been practicing all morning.',
    signal: 'for two hours, since 9 am, all day',
  },
  {
    tense: 'Past Simple',
    spanish: 'Pasado simple',
    formula: 'Sujeto + verbo pasado / did + base',
    example: 'Did you visit Toronto yesterday?',
    signal: 'yesterday, last week, ago',
  },
  {
    tense: 'Past Continuous',
    spanish: 'Pasado continuo',
    formula: 'Sujeto + was / were + verbo-ing',
    example: 'It was raining while we waited.',
    signal: 'while, when, at 8 pm',
  },
  {
    tense: 'Past Perfect',
    spanish: 'Pasado perfecto',
    formula: 'Sujeto + had + participio',
    example: 'The train had already left when I arrived.',
    signal: 'already, before, by the time',
  },
  {
    tense: 'Past Perfect Continuous',
    spanish: 'Pasado perfecto continuo',
    formula: 'Sujeto + had + been + verbo-ing',
    example: 'We had been walking for an hour before dinner.',
    signal: 'for, since, before + pasado',
  },
  {
    tense: 'Future Simple',
    spanish: 'Futuro simple (will / going to)',
    formula: 'will + base / be going to + base',
    example: 'I will call you / We are going to fly.',
    signal: 'tomorrow, next year, soon',
  },
  {
    tense: 'Future Continuous',
    spanish: 'Futuro continuo',
    formula: 'Sujeto + will be + verbo-ing',
    example: 'This time tomorrow, we will be flying to Malta.',
    signal: 'this time tomorrow, at 6 pm next Monday',
  },
  {
    tense: 'Future Perfect',
    spanish: 'Futuro perfecto',
    formula: 'Sujeto + will have + participio',
    example: 'By December, you will have completed 16 cities.',
    signal: 'by tomorrow, by 2027, by then',
  },
  {
    tense: 'Future Perfect Continuous',
    spanish: 'Futuro perfecto continuo',
    formula: 'Sujeto + will have been + verbo-ing',
    example: 'By June, I will have been studying English for a year.',
    signal: 'for + duración, by the end of',
  },
]

export const packItems: PackItem[] = [
  // ===================== ZONA 1 · LIBROS Y AUDIOLIBROS DE MIGUEL =====================
  {
    id: 'book-miguel-guide',
    zone: 'books',
    icon: 'book-guide',
    accent: '#ffd166',
    title: 'Diario del Profesor Miguel',
    shortLabel: 'Guía Miguel',
    subtitle: 'Tu manual de viaje por las 16 ciudades (Arco I, II y III).',
    unlockLabel: 'Incluido al iniciar el curso',
    alwaysEarned: true,
    noteBullets: [
      {
        title: 'Orden oficial del curso',
        detail: 'Avanza desde Nueva York hasta Sídney (75 clases básicas), continúa por Auckland y Singapur (32 clases avanzadas) y cierra con Malta y Hong Kong.',
      },
      {
        title: 'Escucha sin traducir palabra por palabra',
        detail: 'Los audiolibros de Harry Potter entrenan tu oído real: primero capta la historia y luego afina detalles.',
      },
      {
        title: 'Tu pañuelo crece contigo',
        detail: 'Cada clase, examen y ciudad desbloquea nuevos cuadernos, apuntes y más verbos irregulares en esta mochila.',
      },
    ],
  },
  {
    id: 'book-hp-a1-1',
    zone: 'books',
    icon: 'book-audio-a1',
    accent: '#6ee7d8',
    title: 'Audiolibro Harry Potter · Vol. 1',
    shortLabel: 'HP A1–A2 · I',
    subtitle: 'Lectura guiada por Miguel en la Cafetería de Nueva York.',
    unlockLabel: 'Desbloquea al visitar la Cafetería (NY · Etapa 2)',
    unlockLessons: ['listening-hp-1', 'class-2'],
    unlockStages: ['nyc-cafe'],
    audioStopId: 'listening-hp-1',
    audioDuration: '13 min',
    audioLevel: 'Principiante A1–A2',
  },
  {
    id: 'book-hp-a1-2',
    zone: 'books',
    icon: 'book-audio-a1',
    accent: '#8ec5ff',
    title: 'Audiolibro Harry Potter · Vol. 2',
    shortLabel: 'HP A1–A2 · II',
    subtitle: 'Segunda sesión de listening en la Gran Terminal de Nueva York.',
    unlockLabel: 'Desbloquea al llegar a Gran Terminal (NY · Etapa 7)',
    unlockLessons: ['listening-hp-2', 'class-7'],
    unlockStages: ['nyc-grand-hall'],
    audioStopId: 'listening-hp-2',
    audioDuration: '13 min',
    audioLevel: 'Básico A1–A2',
  },
  {
    id: 'book-hp-b1-london',
    zone: 'books',
    icon: 'book-audio-b1',
    accent: '#c084fc',
    title: 'Audiolibro Harry Potter · Londres',
    shortLabel: 'HP B1–B2 · I',
    subtitle: 'Sesión intermedia de 14 min junto a Baker Street y el Támesis.',
    unlockLabel: 'Desbloquea al llegar a Londres (Ciudad 09)',
    unlockLessons: ['listening-hp-b1', 'class-53'],
    unlockStages: ['london-baker'],
    audioStopId: 'listening-hp-b1',
    audioDuration: '14 min',
    audioLevel: 'Intermedio B1–B2',
  },
  {
    id: 'book-hp-b1-auckland',
    zone: 'books',
    icon: 'book-audio-b1',
    accent: '#f472b6',
    title: 'Audiolibro Harry Potter · Auckland',
    shortLabel: 'HP B1–B2 · II',
    subtitle: 'Narración fluida en los cafés de Ponsonby, Nueva Zelanda.',
    unlockLabel: 'Desbloquea al llegar a Auckland (Ciudad 13)',
    unlockLessons: ['audiobook-hp-b1-2', 'adv-class-1'],
    unlockStages: ['auckland-ponsonby'],
    audioStopId: 'audiobook-hp-b1-2',
    audioDuration: '11 min',
    audioLevel: 'Intermedio Alto B1–B2',
  },
  {
    id: 'book-hp-c1-singapore',
    zone: 'books',
    icon: 'book-audio-c1',
    accent: '#fbbf24',
    title: 'Audiolibro Harry Potter · Nivel C1–C2',
    shortLabel: 'HP C1–C2',
    subtitle: 'Inmersión avanzada gratuita frente a Marina Bay Sands.',
    unlockLabel: 'Desbloquea al llegar a Marina Bay (Singapur)',
    unlockLessons: ['audiobook-hp-c1', 'adv-class-29'],
    unlockStages: ['singapore-marinabay'],
    audioStopId: 'audiobook-hp-c1',
    audioDuration: '13 min',
    audioLevel: 'Avanzado C1–C2',
  },
  {
    id: 'book-stories-malta',
    zone: 'books',
    icon: 'book-audio-a1',
    accent: '#9bf4e1',
    title: 'Historias y Listening · Malta',
    shortLabel: 'Arco III · A1–A2',
    subtitle: 'Serie oficial de historias narradas y escucha guiada en La Valeta.',
    unlockLabel: 'Desbloquea al llegar a Malta (Ciudad 15)',
    unlockLessons: ['listen-a1-1', 'story-a1-1'],
    unlockStages: ['malta-harbour'],
    audioStopId: 'listen-a1-1',
    audioDuration: '12 min',
    audioLevel: 'Inmersión A1–A2',
  },
  {
    id: 'book-listening-hk',
    zone: 'books',
    icon: 'book-audio-b1',
    accent: '#7ef2d2',
    title: 'Harry Potter B1–B2 · Hong Kong',
    shortLabel: 'HP B1–B2 · V',
    subtitle: 'Quinta sesión de Harry Potter B1–B2 + bloque de inmersión en Victoria Peak.',
    unlockLabel: 'Desbloquea al llegar a Hong Kong (Ciudad 16)',
    unlockLessons: ['audiobook-hp-b1-5', 'listen-b1-8'],
    unlockStages: ['hongkong-peak', 'hongkong-tsim'],
    audioStopId: 'audiobook-hp-b1-5',
    audioDuration: '14 min',
    audioLevel: 'Inmersión B1–B2',
  },

  // ===================== ZONA 2 · CUADERNOS CON LÁPIZ · GRAMÁTICA =====================
  {
    id: 'nb-present-simple',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#ffd166',
    title: 'Presente Simple y To Be',
    shortLabel: 'Presente',
    subtitle: 'Rutinas, hechos, am/is/are y auxiliares do/does.',
    unlockLabel: 'Se obtiene en Clase 1 (Nueva York)',
    alwaysEarned: true,
    topicId: 'present-simple',
  },
  {
    id: 'nb-pronouns',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#6ee7d8',
    title: 'Pronombres y Posesivos',
    shortLabel: 'Pronombres',
    subtitle: 'I, me, my, mine y quién hace o recibe la acción.',
    unlockLabel: 'Se obtiene en Clase 1–2 (Nueva York)',
    unlockLessons: ['class-1', 'class-2'],
    minWatchedCount: 1,
    topicId: 'pronouns',
  },
  {
    id: 'nb-there-countable',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#7ce39c',
    title: 'There is/are y Contables',
    shortLabel: 'Cantidades',
    subtitle: 'How much, how many, a/an, some y any en contexto.',
    unlockLabel: 'Se obtiene en Clase 2–4 (Nueva York)',
    unlockLessons: ['class-2', 'class-4'],
    minWatchedCount: 2,
    topicId: 'countable-quantifiers',
  },
  {
    id: 'nb-prepositions',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#8ec5ff',
    title: 'Preposiciones AT · ON · IN',
    shortLabel: 'At / On / In',
    subtitle: 'Horas exactas, superficies, días y lugares cerrados.',
    unlockLabel: 'Se obtiene en Clase 3–6 (Nueva York)',
    unlockLessons: ['class-3', 'class-6'],
    minWatchedCount: 3,
    topicId: 'prepositions',
  },
  {
    id: 'nb-present-continuous',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#a78bfa',
    title: 'Presente Continuo (-ing)',
    shortLabel: 'Pres. Cont.',
    subtitle: 'Acciones en progreso ahora mismo con am/is/are + -ing.',
    unlockLabel: 'Se obtiene en Clase 7 (Nueva York)',
    unlockLessons: ['class-7'],
    minWatchedCount: 5,
    topicId: 'present-continuous',
  },
  {
    id: 'nb-past-simple',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#fb923c',
    title: 'Pasado Simple (Did)',
    shortLabel: 'Pasado',
    subtitle: 'Acciones terminadas, verbos pasados y preguntas con did.',
    unlockLabel: 'Se obtiene en Toronto (Clases 14–16)',
    unlockLessons: ['class-14', 'class-15', 'class-16'],
    unlockStages: ['toronto-cn', 'toronto-kensington'],
    minWatchedCount: 10,
    topicId: 'past-simple',
  },
  {
    id: 'nb-past-continuous',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#f472b6',
    title: 'Pasado Continuo (Was/Were)',
    shortLabel: 'Pas. Cont.',
    subtitle: 'Escenas en desarrollo en el pasado con while y when.',
    unlockLabel: 'Se obtiene en Chicago (Clases 21–24)',
    unlockLessons: ['class-21', 'class-22', 'class-23'],
    unlockStages: ['chicago-loop', 'chicago-millennium'],
    minWatchedCount: 16,
    topicId: 'past-continuous',
  },
  {
    id: 'nb-future',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#38bdf8',
    title: 'Futuro (Will y Going to)',
    shortLabel: 'Futuro',
    subtitle: 'Decisiones espontáneas, promesas y planes ya decididos.',
    unlockLabel: 'Se obtiene en Toronto (Clase 19)',
    unlockLessons: ['class-19', 'class-20'],
    unlockStages: ['toronto-distillery'],
    minWatchedCount: 14,
    topicId: 'future-simple',
  },
  {
    id: 'nb-modals',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#facc15',
    title: 'Verbos Modales',
    shortLabel: 'Modales',
    subtitle: 'Can, could, should, must, may y might con verbo base.',
    unlockLabel: 'Se obtiene en Los Ángeles (Clases 27–31)',
    unlockLessons: ['class-27', 'class-28', 'class-29'],
    unlockStages: ['la-hollywood'],
    minWatchedCount: 22,
    topicId: 'modals',
  },
  {
    id: 'nb-present-perfect',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#34d399',
    title: 'Presente Perfecto',
    shortLabel: 'Pres. Perf.',
    subtitle: 'Experiencias de vida y acciones con resultado hoy (have/has).',
    unlockLabel: 'Se obtiene en San Francisco (Clases 34–38)',
    unlockLessons: ['class-34', 'class-35', 'class-36'],
    unlockStages: ['sf-cablecar', 'sf-painted'],
    minWatchedCount: 28,
    topicId: 'present-perfect',
  },
  {
    id: 'nb-passive',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#c084fc',
    title: 'Voz Pasiva',
    shortLabel: 'Pasiva',
    subtitle: 'Cuando importa el resultado o quien recibe la acción.',
    unlockLabel: 'Se obtiene en Dublín (Clases 47–50)',
    unlockLessons: ['class-47', 'class-48'],
    unlockStages: ['dublin-temple'],
    minWatchedCount: 38,
    topicId: 'passive-voice',
  },
  {
    id: 'nb-phrasal',
    zone: 'notebooks',
    icon: 'notebook-pencil',
    accent: '#fb7185',
    title: 'Phrasal Verbs',
    shortLabel: 'Phrasal V.',
    subtitle: 'Verbos compuestos indispensables para sonar natural.',
    unlockLabel: 'Se obtiene en Londres (Clases 53–60)',
    unlockLessons: ['class-53', 'class-54', 'class-60'],
    unlockStages: ['london-baker'],
    minWatchedCount: 44,
    topicId: 'phrasal-verbs',
  },

  // ===================== ZONA 3 · TABLAS DE VERBOS Y TIEMPOS =====================
  {
    id: 'ledger-irregular-verbs',
    zone: 'verbs',
    icon: 'verb-ledger',
    accent: '#f59e0b',
    title: 'Tabla de 100 Verbos Irregulares',
    shortLabel: '100 Verbos',
    subtitle: 'Infinitivo, pasado, participio y significado con buscador en vivo.',
    unlockLabel: 'Se llena progresivamente mientras completas el curso',
    alwaysEarned: true,
    isVerbLedger: true,
  },
  {
    id: 'ledger-tenses-matrix',
    zone: 'verbs',
    icon: 'tenses-scroll',
    accent: '#60a5fa',
    title: 'Tabla Maestra de Tiempos',
    shortLabel: 'Tiempos',
    subtitle: 'Mapa comparativo de presente, pasado, futuro y perfecto.',
    unlockLabel: 'Disponible desde Nueva York · Crece con tus clases',
    alwaysEarned: true,
    isTensesMatrix: true,
  },
  {
    id: 'tool-review-mistakes',
    zone: 'verbs',
    icon: 'review-notebook',
    accent: '#fb7185',
    title: 'Cuaderno de Repaso de Errores',
    shortLabel: 'Repaso',
    subtitle: 'Guarda automáticamente cada ejercicio que fallas para dominarlo sin salir del viaje.',
    unlockLabel: 'Siempre disponible en tu mochila',
    alwaysEarned: true,
    isReviewNotebook: true,
  },
  {
    id: 'tool-diploma-seal',
    zone: 'verbs',
    icon: 'diploma-seal',
    accent: '#fcd34d',
    title: 'Diploma y Progreso del Viaje',
    shortLabel: 'Diploma',
    subtitle: 'Tu sello oficial de GramLab por completar Arco I (Sídney), Arco II (Singapur) y Arco III (Hong Kong).',
    unlockLabel: 'Se sella oficialmente al graduarte en Sídney, Singapur y Hong Kong',
    alwaysEarned: true,
    isDiplomaSeal: true,
  },

  // ===================== ZONA 4 · APUNTES IMPORTANTES =====================
  {
    id: 'note-to-be',
    zone: 'notes',
    icon: 'pinned-note',
    accent: '#fde047',
    title: 'Apunte #1 · Edad y Verbo To Be',
    shortLabel: 'To Be',
    subtitle: 'Reglas que evitan los errores más comunes desde el día 1.',
    unlockLabel: 'Desbloqueado al empezar en Nueva York',
    alwaysEarned: true,
    noteBullets: [
      {
        title: 'La edad usa BE, nunca HAVE',
        detail: 'En inglés eres tus años, no los “tienes”.',
        good: 'I am 24 years old.',
        bad: 'I have 24 years old.',
      },
      {
        title: 'Nunca mezcles BE con DO en presente simple',
        detail: 'To be hace sus propias preguntas y negaciones sin do/does.',
        good: 'Are you ready? / She is not here.',
        bad: 'Do you are ready?',
      },
    ],
  },
  {
    id: 'note-at-on-in',
    zone: 'notes',
    icon: 'pinned-note',
    accent: '#93c5fd',
    title: 'Apunte #2 · Triángulo AT / ON / IN',
    shortLabel: 'At / On / In',
    subtitle: 'De lo más puntual a lo más amplio en tiempo y lugar.',
    unlockLabel: 'Se añade al completar Clase 3 (Central Park)',
    unlockLessons: ['class-3'],
    minWatchedCount: 3,
    noteBullets: [
      {
        title: 'AT = punto exacto u hora',
        detail: 'Horas exactas, puntos de encuentro y “at night / at home”.',
        good: 'Meet me at 7:00 at the station.',
        bad: 'Meet me in 7:00.',
      },
      {
        title: 'ON = día, fecha o superficie',
        detail: 'Días de la semana, fechas completas y contacto con superficies.',
        good: 'The class is on Monday morning.',
        bad: 'The class is in Monday.',
      },
      {
        title: 'IN = espacio cerrado o periodo amplio',
        detail: 'Ciudades, países, meses, años y partes del día (in the morning).',
        good: 'We live in New York in winter.',
      },
    ],
  },
  {
    id: 'note-did-base',
    zone: 'notes',
    icon: 'pinned-note',
    accent: '#fdba74',
    title: 'Apunte #3 · Regla de oro de DID',
    shortLabel: 'Regla DID',
    subtitle: 'Cuando aparece DID o DIDN’T, el verbo regresa a forma base.',
    unlockLabel: 'Se añade al llegar a Toronto (Pasado Simple)',
    unlockLessons: ['class-14', 'class-15'],
    unlockStages: ['toronto-cn'],
    minWatchedCount: 10,
    noteBullets: [
      {
        title: 'DID ya carga todo el pasado',
        detail: 'No conjugues el verbo principal dos veces en preguntas o negaciones.',
        good: 'Did you go? / I didn’t see him.',
        bad: 'Did you went? / I didn’t saw him.',
      },
      {
        title: 'Excepción: verbo TO BE',
        detail: 'Con was/were no se usa did.',
        good: 'Were you at the concert?',
        bad: 'Did you were at the concert?',
      },
    ],
  },
  {
    id: 'note-since-for',
    zone: 'notes',
    icon: 'pinned-note',
    accent: '#6ee7b7',
    title: 'Apunte #4 · Since vs. For · Yet',
    shortLabel: 'Since / For',
    subtitle: 'Claves para dominar el Presente Perfecto sin dudar.',
    unlockLabel: 'Se añade al llegar a San Francisco',
    unlockLessons: ['class-34', 'class-35'],
    unlockStages: ['sf-cablecar'],
    minWatchedCount: 25,
    noteBullets: [
      {
        title: 'SINCE = punto de inicio',
        detail: 'Desde una fecha, año o momento exacto.',
        good: 'I have studied English since 2024.',
      },
      {
        title: 'FOR = duración total',
        detail: 'Durante un periodo medible (días, meses, años).',
        good: 'We have practiced for three months.',
        bad: 'We have practiced since three months.',
      },
    ],
  },
  {
    id: 'note-c1-mastery',
    zone: 'notes',
    icon: 'pinned-note',
    accent: '#f9a8d4',
    title: 'Apunte #5 · Claves Avanzadas B2–C1',
    shortLabel: 'Claves C1',
    subtitle: 'Modales en pasado, wish, condicionales mixtos e inversión.',
    unlockLabel: 'Se añade al llegar a Auckland o Singapur',
    unlockLessons: ['adv-class-1', 'adv-class-10', 'adv-class-29'],
    unlockStages: ['auckland-ponsonby', 'singapore-chinatown'],
    minWatchedCount: 55,
    noteBullets: [
      {
        title: 'Arrepentimiento pasado: should have + participio',
        detail: 'Expresa algo que convenía haber hecho.',
        good: 'We should have booked earlier.',
        bad: 'We should booked earlier.',
      },
      {
        title: 'Inversión elegante C1',
        detail: 'Al iniciar con Rarely / Never / Not only, invierte el auxiliar.',
        good: 'Rarely have I seen such a view.',
      },
    ],
  },
]

export function getWatchedCount(progress: CourseProgress): number {
  const watched = new Set(progress.watchedLessons ?? [])
  if (progress.watched) watched.add('class-1')
  return watched.size
}

export function getUnlockedVerbsCount(progress: CourseProgress): number {
  const watchedCount = getWatchedCount(progress)
  const practicesDone = Object.values(progress.practices).filter((p) => Boolean(p?.last)).length
  const totalSteps = watchedCount + practicesDone
  // Starts with 20 essential irregular verbs and fills smoothly up to all 100 verbs
  return Math.min(irregularVerbs.length, 20 + totalSteps * 2)
}

export function isPackItemEarned(progress: CourseProgress, item: PackItem): boolean {
  if (item.alwaysEarned) return true
  if (item.unlockLessons?.some((id) => isLessonWatched(progress, id))) return true
  if (item.unlockStages?.some((st) => progress.visitedStages?.includes(st))) return true
  if (item.minWatchedCount !== undefined && getWatchedCount(progress) >= item.minWatchedCount) {
    return true
  }
  return false
}

export function getPackStats(progress: CourseProgress): {
  earned: number
  total: number
  unlockedVerbs: number
  totalVerbs: number
} {
  const earned = packItems.filter((item) => isPackItemEarned(progress, item)).length
  return {
    earned,
    total: packItems.length,
    unlockedVerbs: getUnlockedVerbsCount(progress),
    totalVerbs: irregularVerbs.length,
  }
}
