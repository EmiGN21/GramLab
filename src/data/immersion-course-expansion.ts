import type {
  LessonMeta,
  StageAmbience,
  StageId,
  StoryCity,
  StoryQuestion,
  StoryStage,
  StoryStop,
} from './story-logic'
import type { BackdropKey } from './basic-course-expansion'

const LISTENING_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PL46G4t0fsnaKg8FXKsuij7TSiq8rQV-xt'

const refs = {
  presentSimple: { route: '#/topic/present-simple', label: 'Consultar presente simple' },
  pastSimple: { route: '#/topic/past-simple', label: 'Consultar pasado simple' },
  presentPerfect: { route: '#/topic/present-perfect', label: 'Consultar presente perfecto' },
  modals: { route: '#/topic/modals', label: 'Consultar verbos modales' },
  passive: { route: '#/topic/passive-voice', label: 'Consultar voz pasiva' },
  phrasal: { route: '#/topic/phrasal-verbs', label: 'Consultar phrasal verbs' },
  prepositions: { route: '#/topic/prepositions', label: 'Consultar preposiciones' },
  verbs: { route: '#/topic/verbs', label: 'Consultar verbos esenciales' },
  adverbs: { route: '#/topic/manner-adverbs', label: 'Consultar adverbios' },
  questions: { route: '#/topic/question-words', label: 'Consultar preguntas Wh-' },
  articles: { route: '#/topic/articles', label: 'Consultar artículos a / an / the' },
  future: { route: '#/topic/future-simple', label: 'Consultar futuro simple' },
} as const

type RefKey = keyof typeof refs

type ImmersionVideoItem = {
  id: string
  number: number
  badgeLabel: string
  format?: 'class' | 'exam' | 'audiobook'
  durationLabel?: string
  kind: string
  placeName: string
  title: string
  videoId: string
  playlistUrl: string
  introQuote: string
  topics: ReadonlyArray<readonly [string, string]>
  ref: RefKey
  bonus?: boolean
}

type ImmersionQuestion = {
  kind: 'choice' | 'order' | 'input'
  prompt: string
  options?: string[]
  placeholder?: string
  answers: string[]
  explanation: string
  ref?: RefKey
}

type ImmersionStageSpec = {
  id: StageId
  cityId: 'malta' | 'hongkong'
  cityName: string
  cityOrder: number
  cityTotal: number
  environment: 'exterior' | 'interior'
  environmentLabel: string
  name: string
  shortLabel: string
  subtitle: string
  themeAccent: string
  ambience: StageAmbience
  backdrop: BackdropKey
  x: number
  y: number
  isBoss?: boolean
  videos: ImmersionVideoItem[]
  practicePlace: string
  practiceTitle: string
  practiceNpc: string
  practiceRole: string
  practiceGreeting: string
  practiceQuestions: ImmersionQuestion[]
  portalId: string
  portalKind: string
  portalName: string
  portalAction: string
  portalTitle: string
  portalDetail: string
  nextStageId: StageId
}

export const immersionCities: StoryCity[] = [
  {
    id: 'malta',
    code: 'Ciudad 15',
    name: 'La Valeta',
    country: 'Malta',
    tagline:
      'Arco III · Inmersión Global: 6 sesiones de Historias & Listening A1–A2 + Práctica Intermedia Parte 1 y Comprensión por el Gran Puerto de La Valeta y Mdina.',
    worldX: 52.2,
    worldY: 38.6,
    stages: ['malta-harbour', 'malta-mdina', 'malta-gardens', 'malta-fortress'],
  },
  {
    id: 'hongkong',
    code: 'Ciudad 16',
    name: 'Hong Kong',
    country: 'Hong Kong',
    tagline:
      'Arco III · Gran Final Mundial: 7 sesiones intensivas de Listening Intermedio B1–B2 + Harry Potter B1–B2 (Sesión 5) desde Tsim Sha Tsui hasta Victoria Peak.',
    worldX: 83.2,
    worldY: 47.5,
    stages: ['hongkong-tsim', 'hongkong-central', 'hongkong-starferry', 'hongkong-peak'],
  },
]

const immersionStageSpecs: ImmersionStageSpec[] = [
  // ===================== CIUDAD 15 · LA VALETA, MALTA (4 ETAPAS · ARCO III) =====================
  {
    id: 'malta-harbour',
    cityId: 'malta',
    cityName: 'La Valeta',
    cityOrder: 1,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Gran Puerto de La Valeta',
    name: 'Muelle del Gran Puerto',
    shortLabel: 'Gran Puerto',
    subtitle: 'Inicio del Arco III en el Mediterráneo: escucha guiada A1–A2 y primera historia narrada por Miguel.',
    themeAccent: '#ffd47c',
    ambience: 'bay',
    backdrop: 'malta-valletta',
    x: 18,
    y: 64,
    videos: [
      {
        id: 'listen-a1-1',
        number: 301,
        badgeLabel: '🎧 Listening A1–A2 · 1',
        format: 'audiobook',
        durationLabel: '12 min · Gratis',
        kind: 'Listening A1–A2',
        placeName: 'Muelle Victoria',
        title: 'Práctica de Listening A1–A2 · Sesión 1',
        videoId: 'nsaAfLG2F_8',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: '¡Bienvenido a Malta (Arco III)! Entrenamos tu oído con expresiones cotidianas claras y pausadas.',
        topics: [
          ['Escucha por bloques', 'Capta saludos, rutinas y preguntas completas sin traducir palabra a palabra.'],
          ['Ritmo real suave', 'Ideal para afianzar confianza antes de pasar a velocidades nativas.'],
        ],
        ref: 'presentSimple',
      },
      {
        id: 'story-a1-1',
        number: 302,
        badgeLabel: '📖 Historia A1–A2 · 1',
        format: 'audiobook',
        durationLabel: '11 min · Gratis',
        kind: 'Historia Guiada 1',
        placeName: 'Café del Puerto',
        title: 'Escuchando Historias · Nivel Básico (Sesión 1)',
        videoId: 'cGrjE36H0AM',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Las historias fijan vocabulario nuevo cinco veces mejor que una lista suelta.',
        topics: [
          ['Contexto narrativo', 'Deduce el sentido de nuevas palabras por la escena del relato.'],
          ['Shadowing corto', 'Repite en voz alta las frases clave del narrador al pausar el video.'],
        ],
        ref: 'presentSimple',
        bonus: true,
      },
    ],
    practicePlace: 'Terraza del Muelle',
    practiceTitle: 'Comprensión mediterránea A1–A2',
    practiceNpc: 'Elena',
    practiceRole: 'Guía del Gran Puerto',
    practiceGreeting: 'Welcome to Valletta! Let us check what you caught from the first audio stories.',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la respuesta natural en presente simple para hablar de una rutina diaria:',
        options: ['The ferry leaves Valletta every hour.', 'The ferry leave Valletta every hour.', 'The ferry is leave Valletta every hour.'],
        answers: ['The ferry leaves Valletta every hour.'],
        explanation: 'Con sujeto singular (the ferry = it) en presente simple, el verbo lleva -s: leaves.',
        ref: 'presentSimple',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta pregunta útil en el muelle:',
        options: ['Where', 'can', 'I', 'buy', 'a', 'ticket'],
        answers: ['Where can I buy a ticket'],
        explanation: 'En preguntas con modal (can), el orden es Wh- + modal + sujeto + verbo base.',
        ref: 'questions',
      },
      {
        kind: 'input',
        prompt: 'Completa con la preposición de hora correcta: “The harbor tour starts ___ 6 PM.”',
        placeholder: 'at',
        answers: ['at'],
        explanation: 'Las horas exactas del reloj siempre usan la preposición at.',
        ref: 'prepositions',
      },
    ],
    portalId: 'malta-to-mdina',
    portalKind: 'Puerta Antigua',
    portalName: 'Subir a Mdina',
    portalAction: 'Viajar a Mdina',
    portalTitle: 'Cruza las murallas hacia Mdina',
    portalDetail: 'Continúa con las sesiones 2 de Listening e Historias básicas en la Ciudad del Silencio.',
    nextStageId: 'malta-mdina',
  },
  {
    id: 'malta-mdina',
    cityId: 'malta',
    cityName: 'La Valeta',
    cityOrder: 2,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Ciudad Amurallada de Mdina',
    name: 'Callejones de Mdina',
    shortLabel: 'Mdina',
    subtitle: 'Diálogos breves, pasado simple en narración e Historia A1–A2 Sesión 2.',
    themeAccent: '#a5f3fc',
    ambience: 'hall',
    backdrop: 'celtic-oldtown',
    x: 42,
    y: 44,
    videos: [
      {
        id: 'listen-a1-2',
        number: 303,
        badgeLabel: '🎧 Listening A1–A2 · 2',
        format: 'audiobook',
        durationLabel: '12 min · Gratis',
        kind: 'Listening A1–A2',
        placeName: 'Arco de Mdina',
        title: 'Práctica de Listening A1–A2 · Sesión 2',
        videoId: '4gvpRRPBa0k',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Afinamos el oído distinguiendo sonidos frecuentes en conversaciones cotidianas.',
        topics: [
          ['Diálogos cortos', 'Reconoce preguntas rápidas y respuestas breves naturales.'],
          ['Pronunciación clave', 'Escucha cómo se enlazan preposiciones y artículos sin pausa.'],
        ],
        ref: 'articles',
      },
      {
        id: 'story-a1-2',
        number: 304,
        badgeLabel: '📖 Historia A1–A2 · 2',
        format: 'audiobook',
        durationLabel: '12 min · Gratis',
        kind: 'Historia Guiada 2',
        placeName: 'Librería Bastión',
        title: 'Escuchando Historias · Nivel Básico (Sesión 2)',
        videoId: 'wO3p1VQhuis',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Combinamos presente y pasado simple dentro de una historia envolvente.',
        topics: [
          ['Presente vs. Pasado', 'Identifica al instante cuándo el relato salta al pasado simple.'],
          ['Lectura acompañada', 'Sigue la entonación expresiva de Miguel en cada escena.'],
        ],
        ref: 'pastSimple',
        bonus: true,
      },
    ],
    practicePlace: 'Plaza de la Catedral',
    practiceTitle: 'Narración en pasado y artículos',
    practiceNpc: 'Matteo',
    practiceRole: 'Historiador local',
    practiceGreeting: 'Mdina is peaceful at night. Tell me about your walk in clear past tense.',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la frase correcta en pasado simple:',
        options: ['We walked through the stone gate at sunset.', 'We walk through the stone gate yesterday.', 'We was walking yesterday and see a tower.'],
        answers: ['We walked through the stone gate at sunset.'],
        explanation: 'Para acciones pasadas terminadas usamos el pasado simple: walked.',
        ref: 'pastSimple',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta frase descriptiva:',
        options: ['There', 'is', 'an', 'old', 'lantern', 'by', 'the', 'door'],
        answers: ['There is an old lantern by the door'],
        explanation: 'Usamos an antes de sonido vocal (“old”) y the cuando el objeto es específico.',
        ref: 'articles',
      },
      {
        kind: 'input',
        prompt: 'Completa con el pasado irregular de see: “I ___ the lighthouse from the wall.”',
        placeholder: 'saw',
        answers: ['saw'],
        explanation: 'El pasado simple de see es saw.',
        ref: 'pastSimple',
      },
    ],
    portalId: 'malta-to-gardens',
    portalKind: 'Balcón',
    portalName: 'Ir a Jardines Barrakka',
    portalAction: 'Caminar a Barrakka',
    portalTitle: 'Mira el puerto desde Upper Barrakka',
    portalDetail: 'Cierra el bloque A1–A2 con las sesiones 3 de Listening e Historias para principiantes.',
    nextStageId: 'malta-gardens',
  },
  {
    id: 'malta-gardens',
    cityId: 'malta',
    cityName: 'La Valeta',
    cityOrder: 3,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Jardines Upper Barrakka',
    name: 'Jardines Upper Barrakka',
    shortLabel: 'Barrakka',
    subtitle: 'Verbos esenciales, preposiciones en contexto e Historia Guiada Sesión 3.',
    themeAccent: '#9bf4e1',
    ambience: 'park',
    backdrop: 'cozy-town',
    x: 68,
    y: 56,
    videos: [
      {
        id: 'listen-a1-3',
        number: 305,
        badgeLabel: '🎧 Listening A1–A2 · 3',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Listening A1–A2',
        placeName: 'Arcadas del Jardín',
        title: 'Práctica de Inglés Básico · Listening A1–A2',
        videoId: 'Zq7fWqOiP2M',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Entrenamiento auditivo para atrapar verbos y preposiciones dentro de frases reales.',
        topics: [
          ['Preposiciones vivas', 'Escucha cómo in, on, at, for y to cambian el sentido completo.'],
          ['Comprensión sin subtítulos', 'Prueba los primeros minutos confiando solo en tu oído.'],
        ],
        ref: 'prepositions',
      },
      {
        id: 'story-a1-3',
        number: 306,
        badgeLabel: '📖 Historia A1–A2 · 3',
        format: 'audiobook',
        durationLabel: '13 min · Gratis',
        kind: 'Historia Guiada 3',
        placeName: 'Mirador del Cañón',
        title: 'Escuchando Historias · Nivel Principiante (Sesión 3)',
        videoId: 'i9U7HH7Gedc',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Tercera historia guiada diseñada para shadowing y fluidez oral inmediata.',
        topics: [
          ['Lectura rítmica', 'Imita las pausas y la música de cada oración completa.'],
          ['Memoria auditiva', 'Resume en 3 frases qué ocurrió al inicio, nudo y final.'],
        ],
        ref: 'verbs',
        bonus: true,
      },
    ],
    practicePlace: 'Mirador de Barrakka',
    practiceTitle: 'Preposiciones y fluidez narrativa',
    practiceNpc: 'Claire',
    practiceRole: 'Curadora de los jardines',
    practiceGreeting: 'From here you can see the whole harbour. Let us check verbs and prepositions!',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la preposición natural para medios de transporte generales o lugares cerrados:',
        options: ['We sat on a bench and looked at the boats.', 'We sat in a bench and looked on the boats.', 'We sat at a bench looking in the boats.'],
        answers: ['We sat on a bench and looked at the boats.'],
        explanation: 'Te sientas on a bench (superficie) y miras a un objetivo con look at.',
        ref: 'prepositions',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta reacción escuchando una historia:',
        options: ['The', 'story', 'kept', 'getting', 'more', 'interesting'],
        answers: ['The story kept getting more interesting'],
        explanation: 'Keep + verbo-ing expresa una acción continua o progresiva.',
        ref: 'verbs',
      },
      {
        kind: 'input',
        prompt: 'Completa el verbo modal de habilidad en pasado: “I ___ understand every word!”',
        placeholder: 'could',
        answers: ['could'],
        explanation: 'Could expresa capacidad general o logro puntual de comprensión en pasado.',
        ref: 'modals',
      },
    ],
    portalId: 'malta-to-fortress',
    portalKind: 'Fortaleza',
    portalName: 'Ir al Fuerte San Telmo',
    portalAction: 'Entrar al fuerte',
    portalTitle: 'Reto de Transición al B1 en San Telmo',
    portalDetail: 'Evalúa tu comprensión con Ejercicios para Mejorar tu Inglés y da el salto al Listening Intermedio Parte 1.',
    nextStageId: 'malta-fortress',
  },
  {
    id: 'malta-fortress',
    cityId: 'malta',
    cityName: 'La Valeta',
    cityOrder: 4,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Fuerte San Telmo',
    name: 'Bastión de San Telmo',
    shortLabel: 'San Telmo · Fin',
    subtitle: 'Cierre de Malta: ejercicios guiados de comprensión + Práctica Intermedia B1–B2 Parte 1.',
    themeAccent: '#ffad7c',
    ambience: 'rooftop',
    backdrop: 'malta-valletta',
    x: 86,
    y: 34,
    isBoss: true,
    videos: [
      {
        id: 'listen-b1-ex',
        number: 307,
        badgeLabel: '🎯 Comprensión',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Ejercicios de Audio',
        placeName: 'Muralla Norte',
        title: 'Ejercicios para Mejorar tu Inglés (Comprensión)',
        videoId: 'K-q7f4y79Ik',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Pon a prueba cuánto captas al instante con estos ejercicios guiados de Miguel.',
        topics: [
          ['Diagnóstico real', 'Responde cada pregunta antes de revelar la respuesta en pantalla.'],
          ['Conexión oído-escritura', 'Corrige confusiones entre palabras parecidas al escucharlas.'],
        ],
        ref: 'questions',
      },
      {
        id: 'listen-b1-1',
        number: 308,
        badgeLabel: '🎧 Intermedio B1–B2 · 1',
        format: 'audiobook',
        durationLabel: '15 min · Gratis',
        kind: 'Listening B1–B2 Pt. 1',
        placeName: 'Faro San Telmo',
        title: 'Práctica de Inglés Intermedio B1–B2 · Parte 1',
        videoId: 'DoOG3LQuyhk',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Subimos de velocidad al nivel B1–B2 antes de volar hacia Hong Kong.',
        topics: [
          ['Velocidad intermedia', 'Inmersión auditiva con frases enlazadas y tiempos compuestos.'],
          ['Puente a Hong Kong', 'Prepara el oído para la serie completa de 8 partes B1–B2.'],
        ],
        ref: 'presentPerfect',
        bonus: true,
      },
    ],
    practicePlace: 'Faro de San Telmo',
    practiceTitle: 'Salto a Comprensión B1–B2',
    practiceNpc: 'Captain Lucas',
    practiceRole: 'Navegante del fuerte',
    practiceGreeting: 'Malta is complete! Ready to cross the ocean to Hong Kong for deep B1–B2 listening?',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la opción más natural en nivel B1 para experiencia reciente:',
        options: ['I have just finished listening to the first intermediate session.', 'I just finish listening to the first intermediate session.', 'I am just finished listening to the session.'],
        answers: ['I have just finished listening to the first intermediate session.'],
        explanation: 'Have/has + just + participio pasado indica que algo acaba de ocurrir.',
        ref: 'presentPerfect',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta frase puente hacia el siguiente destino:',
        options: ['Listening', 'every', 'day', 'improves', 'comprehension', 'quickly'],
        answers: ['Listening every day improves comprehension quickly'],
        explanation: 'Un gerundio (Listening...) funciona como sujeto singular y lleva verbo con -s (improves).',
        ref: 'adverbs',
      },
      {
        kind: 'input',
        prompt: 'Completa el tiempo futuro para planes inmediatos: “Next stop, we ___ fly to Hong Kong.”',
        placeholder: 'will',
        answers: ['will'],
        explanation: 'Will + verbo base expresa una decisión o anuncio hacia el siguiente destino.',
        ref: 'future',
      },
    ],
    portalId: 'depart-to-hongkong',
    portalKind: 'Puerto Aéreo',
    portalName: 'Volar a Hong Kong',
    portalAction: 'Volar a Hong Kong',
    portalTitle: '¡Malta completada! Rumbo a Hong Kong',
    portalDetail: 'Has sellado la Ciudad 15 (Malta). Despega hacia Hong Kong para el tramo intensivo B1–B2 (Sesiones 2 a 8 + Harry Potter).',
    nextStageId: 'hongkong-tsim',
  },

  // ===================== CIUDAD 16 · HONG KONG (4 ETAPAS · GRAN FINAL ARCO III) =====================
  {
    id: 'hongkong-tsim',
    cityId: 'hongkong',
    cityName: 'Hong Kong',
    cityOrder: 1,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Paseo de Tsim Sha Tsui',
    name: 'Torre del Reloj · Tsim Sha Tsui',
    shortLabel: 'Tsim Sha Tsui',
    subtitle: 'Inmersión B1–B2 en Hong Kong: sesiones 2 y 3 de Listening Intermedio frente al puerto.',
    themeAccent: '#6ee7d8',
    ambience: 'bay',
    backdrop: 'hongkong-victoria',
    x: 16,
    y: 66,
    videos: [
      {
        id: 'listen-b1-2',
        number: 309,
        badgeLabel: '🎧 Intermedio B1–B2 · 2',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Listening B1–B2 Pt. 2',
        placeName: 'Torre del Reloj',
        title: 'Práctica de Inglés Intermedio B1–B2 · Parte 2',
        videoId: '2RMXf9d3Xs8',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Continuamos en Hong Kong entrenando frases conectadas y vocabulario intermedio.',
        topics: [
          ['Ideas conectadas', 'Sigue párrafos largos entendiendo los nexos but, although y so.'],
          ['Oído constante', 'Mantén la concentración sin detener el audio tras palabras desconocidas.'],
        ],
        ref: 'presentPerfect',
      },
      {
        id: 'listen-b1-3',
        number: 310,
        badgeLabel: '🎧 Intermedio B1–B2 · 3',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Listening B1–B2 Ses. 3',
        placeName: 'Avenida de las Estrellas',
        title: 'Clases de Listening Intermedio · Sesión 3',
        videoId: 'nNyAioH9CLY',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Enfocamos contracciones naturales y velocidad media de conversación real.',
        topics: [
          ['Contracciones rápidas', 'Detecta gonna, wanna y formas reducidas en contextos cotidianos.'],
          ['Repaso en voz alta', 'Elige dos expresiones útiles de la sesión e incorpóralas a tu vocabulario.'],
        ],
        ref: 'phrasal',
        bonus: true,
      },
    ],
    practicePlace: 'Promenade Victoria',
    practiceTitle: 'Contracciones y conectores B1',
    practiceNpc: 'Mei',
    practiceRole: 'Productora audiovisual en Kowloon',
    practiceGreeting: 'The harbor lights are glowing! Notice how connected English flows naturally.',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la frase que expresa contraste de forma correcta:',
        options: ['Although it was windy, we stayed by the harbour.', 'Although it was windy, but we stayed by the harbour.', 'Despite it was windy, we stayed by the harbour.'],
        answers: ['Although it was windy, we stayed by the harbour.'],
        explanation: 'Con although ya expresas contraste: nunca se combina con but en la misma oración.',
        ref: 'adverbs',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta frase conversacional natural:',
        options: ['I', 'am', 'used', 'to', 'fast', 'conversations', 'now'],
        answers: ['I am used to fast conversations now'],
        explanation: 'Be used to + sustantivo/gerundio indica estar acostumbrado a algo hoy.',
        ref: 'verbs',
      },
      {
        kind: 'input',
        prompt: 'Completa el conector de resultado natural: “She took clear notes, ___ she remembered every phrase.”',
        placeholder: 'so',
        answers: ['so'],
        explanation: '“So” enlaza una causa con su resultado lógico.',
        ref: 'questions',
      },
    ],
    portalId: 'hk-to-central',
    portalKind: 'Metro MTR',
    portalName: 'Cruzar a Central',
    portalAction: 'Ir a Central',
    portalTitle: 'Cruza bajo el puerto hacia Central',
    portalDetail: 'Continúa en los neones de Central con las Sesiones 4 y 5 de Listening Intermedio.',
    nextStageId: 'hongkong-central',
  },
  {
    id: 'hongkong-central',
    cityId: 'hongkong',
    cityName: 'Hong Kong',
    cityOrder: 2,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Calles de Neón en Central',
    name: 'Distrito Central y Escalators',
    shortLabel: 'Central',
    subtitle: 'Comprensión de ideas principales e historias activas: Sesiones 4 y 5 B1–B2.',
    themeAccent: '#ff9de2',
    ambience: 'street',
    backdrop: 'urban-murals',
    x: 42,
    y: 44,
    videos: [
      {
        id: 'listen-b1-4',
        number: 311,
        badgeLabel: '🎧 Intermedio B1–B2 · 4',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Listening B1–B2 Ses. 4',
        placeName: 'Mid-Levels Café',
        title: 'Clases de Listening Intermedio · Sesión 4',
        videoId: 'yI4197pkOt4',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Entrenamos captar la idea principal de cada intervención sin frenar el flujo.',
        topics: [
          ['Comprensión global B1', 'Resume cada bloque en una sola idea en inglés.'],
          ['Adverbios clave', 'Usa however, actually e instead para sonar articulado.'],
        ],
        ref: 'adverbs',
      },
      {
        id: 'listen-b1-5',
        number: 312,
        badgeLabel: '🎧 Intermedio B1–B2 · 5',
        format: 'audiobook',
        durationLabel: '15 min · Gratis',
        kind: 'Listening B1–B2 Ses. 5',
        placeName: 'Puesto de Hollywood Rd',
        title: 'Clases de Listening Intermedio · Sesión 5',
        videoId: 'ISTo1pbn4qE',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Escucha activa con narraciones, matices de tiempo y preguntas de comprobación.',
        topics: [
          ['Narración intermedia', 'Combina pasado continuo y pasado simple para dar contexto.'],
          ['Autoevaluación', 'Contesta las preguntas del video en voz alta sin mirar texto.'],
        ],
        ref: 'pastSimple',
        bonus: true,
      },
    ],
    practicePlace: 'Terraza de Central',
    practiceTitle: 'Narración en pasado continuo y matices',
    practiceNpc: 'Daniel',
    practiceRole: 'Traductor en Central',
    practiceGreeting: 'In Central, conversations move fast. Show me how you frame stories cleanly!',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la oración correcta con interrupción en el pasado:',
        options: ['I was walking up the street when it started to rain.', 'I walked up the street when it was start to rain.', 'I was walk up the street when it started to rain.'],
        answers: ['I was walking up the street when it started to rain.'],
        explanation: 'Was/were + -ing describe la acción en curso; el pasado simple marca el evento que interrumpe.',
        ref: 'pastSimple',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta corrección educada:',
        options: ['Actually,', 'the', 'train', 'arrives', 'ten', 'minutes', 'later'],
        answers: ['Actually, the train arrives ten minutes later'],
        explanation: '“Actually” significa “en realidad / de hecho”, no “actualmente”.',
        ref: 'adverbs',
      },
      {
        kind: 'input',
        prompt: 'Completa el verbo modal de sugerencia amable: “Could we ___ over the last audio again?” (go)',
        placeholder: 'go',
        answers: ['go'],
        explanation: 'Go over = repasar o revisar un material paso a paso.',
        ref: 'phrasal',
      },
    ],
    portalId: 'hk-to-starferry',
    portalKind: 'Embarcadero',
    portalName: 'Subir al Star Ferry',
    portalAction: 'Navegar en Star Ferry',
    portalTitle: 'Cruza la bahía en el Star Ferry nocturno',
    portalDetail: 'Domina phrasal verbs en audio real con las Sesiones 6 y 7 de Listening Intermedio.',
    nextStageId: 'hongkong-starferry',
  },
  {
    id: 'hongkong-starferry',
    cityId: 'hongkong',
    cityName: 'Hong Kong',
    cityOrder: 3,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Muelle del Star Ferry',
    name: 'Muelle del Star Ferry',
    shortLabel: 'Star Ferry',
    subtitle: 'Phrasal verbs conversacionales y fluidez auditiva en las Sesiones 6 y 7 B1–B2.',
    themeAccent: '#9bf4e1',
    ambience: 'bay',
    backdrop: 'tropical-waterfront',
    x: 66,
    y: 58,
    videos: [
      {
        id: 'listen-b1-6',
        number: 313,
        badgeLabel: '🎧 Intermedio B1–B2 · 6',
        format: 'audiobook',
        durationLabel: '15 min · Gratis',
        kind: 'Listening B1–B2 Ses. 6',
        placeName: 'Muelle Central 7',
        title: 'Clases de Listening Intermedio · Sesión 6',
        videoId: '-FubYnnENVo',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Vocabulario conversacional auténtico y phrasal verbs dentro de audio real.',
        topics: [
          ['Phrasal verbs reales', 'Reconoce figure out, look forward to y pick up al escuchar.'],
          ['Registro natural', 'Nota cuándo los hablantes eligen un phrasal verb sobre un verbo latino.'],
        ],
        ref: 'phrasal',
      },
      {
        id: 'listen-b1-7',
        number: 314,
        badgeLabel: '🎧 Intermedio B1–B2 · 7',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Listening B1–B2 Ses. 7',
        placeName: 'Cubierta del Ferry',
        title: 'Práctica de Listening Intermedio · Sesión 7',
        videoId: 'T_nk6Yzyvhg',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Escucha continua sobre el agua para responder con seguridad en tiempo real.',
        topics: [
          ['Agilidad mental', 'Formula respuestas cortas inmediatamente tras escuchar cada pregunta.'],
          ['Voz pasiva al vuelo', 'Identifica qué acción ocurrió sin centrarte solo en el sujeto.'],
        ],
        ref: 'passive',
        bonus: true,
      },
    ],
    practicePlace: 'Cubierta Superior',
    practiceTitle: 'Phrasal verbs y voz pasiva',
    practiceNpc: 'Kenji',
    practiceRole: 'Capitán del ferry',
    practiceGreeting: 'Enjoy the breeze across Victoria Harbour! Pick the phrasal verb that fits best.',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la opción correcta para “descubrir o resolver un problema”:',
        options: ['We finally figured out the quickest route.', 'We finally figured on the quickest route.', 'We finally figured up the quickest route.'],
        answers: ['We finally figured out the quickest route.'],
        explanation: '“Figure out” significa resolver, deducir o descifrar algo.',
        ref: 'phrasal',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta frase con voz pasiva en presente:',
        options: ['This', 'ferry', 'is', 'used', 'by', 'thousands', 'daily'],
        answers: ['This ferry is used by thousands daily'],
        explanation: 'Is/are + participio pasado forma la voz pasiva de hechos habituales.',
        ref: 'passive',
      },
      {
        kind: 'input',
        prompt: 'Completa la preposición fija: “I am really looking ___ to the final summit view!”',
        placeholder: 'forward',
        answers: ['forward'],
        explanation: '“Look forward to” = esperar algo con ilusión.',
        ref: 'phrasal',
      },
    ],
    portalId: 'hk-to-peak',
    portalKind: 'Funicular',
    portalName: 'Subir a Victoria Peak',
    portalAction: 'Subir a la cima',
    portalTitle: 'Asciende a Victoria Peak · Cierre Global',
    portalDetail: 'Te esperan la Sesión 8 B1–B2 y el 5.º Audiolibro de Harry Potter B1–B2 para completar las 16 ciudades.',
    nextStageId: 'hongkong-peak',
  },
  {
    id: 'hongkong-peak',
    cityId: 'hongkong',
    cityName: 'Hong Kong',
    cityOrder: 4,
    cityTotal: 4,
    environment: 'exterior',
    environmentLabel: 'Exterior · Mirador Victoria Peak',
    name: 'Victoria Peak · Final',
    shortLabel: 'Victoria Peak · Fin',
    subtitle: 'Gran cierre de Inmersión Global: Sesión 8 B1–B2 + Harry Potter B1–B2 (Sesión 5) sobre toda la bahía.',
    themeAccent: '#ffd166',
    ambience: 'rooftop',
    backdrop: 'hongkong-victoria',
    x: 87,
    y: 26,
    isBoss: true,
    videos: [
      {
        id: 'listen-b1-8',
        number: 315,
        badgeLabel: '🎧 Intermedio B1–B2 · 8',
        format: 'audiobook',
        durationLabel: '16 min · Gratis',
        kind: 'Listening B1–B2 Ses. 8',
        placeName: 'Terraza del Peak',
        title: 'Sesiones de Listening Intermedio · Sesión 8',
        videoId: 'MLG2iWwwYWI',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'Octava y última sesión del bloque B1–B2: consolida todo tu oído intermedio.',
        topics: [
          ['Ciclo B1–B2 completo', 'Ya puedes seguir explicaciones continuas de inglés práctico sin perder el hilo.'],
          ['Siguiente tesoro', 'Completa justo al lado la quinta sesión de Harry Potter B1–B2.'],
        ],
        ref: 'presentPerfect',
      },
      {
        id: 'audiobook-hp-b1-5',
        number: 316,
        badgeLabel: '🎧 Harry Potter B1–B2 · 5',
        format: 'audiobook',
        durationLabel: '14 min · Gratis',
        kind: 'Harry Potter B1–B2 Ses. 5',
        placeName: 'Mirador Literario Peak',
        title: 'Harry Potter · Nivel B1–B2 (Sesión 5)',
        videoId: 'z4KHGx0jB5E',
        playlistUrl: LISTENING_PLAYLIST_URL,
        introQuote: 'La quinta sesión gratuita de Harry Potter B1–B2 cierra el recorrido completo por las 16 ciudades.',
        topics: [
          ['Inmersión literaria', 'Disfruta de la narrativa completa uniendo gramática, vocabulario y ritmo real.'],
          ['Sello Arco III', 'Completa esta escucha y la práctica final para ganar el sello de Inmersión Global.'],
        ],
        ref: 'modals',
        bonus: true,
      },
    ],
    practicePlace: 'Observatorio del Peak',
    practiceTitle: 'Desafío de Inmersión Global',
    practiceNpc: 'Miguel',
    practiceRole: 'Profesor guía · Cierre Arco III',
    practiceGreeting: '¡16 ciudades y toda la ruta de listening completa! Último desafío en Victoria Peak:',
    practiceQuestions: [
      {
        kind: 'choice',
        prompt: 'Elige la frase más natural para celebrar el recorrido completo en presente perfecto:',
        options: ['We have listened to every story from Valletta to Hong Kong.', 'We have listen to every story from Valletta to Hong Kong.', 'We are listened every story from Valletta to Hong Kong.'],
        answers: ['We have listened to every story from Valletta to Hong Kong.'],
        explanation: 'Have + participio pasado (listened) conecta todo el viaje vivido hasta el momento actual.',
        ref: 'presentPerfect',
      },
      {
        kind: 'order',
        prompt: 'Ordena esta reflexión final de escucha avanzada:',
        options: ['The', 'more', 'you', 'listen,', 'the', 'more', 'natural', 'English', 'sounds'],
        answers: ['The more you listen, the more natural English sounds'],
        explanation: 'La estructura comparativa doble “The more..., the more...” indica proporción directa.',
        ref: 'adverbs',
      },
      {
        kind: 'input',
        prompt: 'Completa la despedida con modal de confianza: “Now you ___ hold a real conversation anywhere!”',
        placeholder: 'can',
        answers: ['can'],
        explanation: 'Can expresa capacidad real y lista para usar hoy mismo.',
        ref: 'modals',
      },
    ],
    portalId: 'hongkong-finale',
    portalKind: 'Corona Global',
    portalName: 'Trofeo Mundial Arco III',
    portalAction: 'Volver al Mapa Mundial',
    portalTitle: '¡Completaste los 3 Arcos y las 16 Ciudades!',
    portalDetail: 'Has terminado el Curso Básico (Arco I), el Curso Avanzado (Arco II) y la Inmersión Global en Malta y Hong Kong (Arco III). Vuelve al Mapa Mundial cuando quieras.',
    nextStageId: 'nyc-street',
  },
]

export const immersionStages: StoryStage[] = []
export const immersionStops: StoryStop[] = []
export const immersionLessons: Record<string, LessonMeta> = {}
export const immersionQuestions: Record<string, StoryQuestion[]> = {}
export const immersionStageBackdrops: Record<StageId, BackdropKey> = {}

let immersionGlobalOrder = 88 // Follows the 88 stages of Cities 1..14

for (const spec of immersionStageSpecs) {
  immersionGlobalOrder += 1
  const practiceId = `imm-p-${spec.id}`
  const stopIds: StoryStop['id'][] = [...spec.videos.map((v) => v.id), practiceId, spec.portalId]

  const count = stopIds.length
  const xCoords =
    count === 5
      ? [12, 31, 50, 70, 88]
      : [15, 39, 63, 87]

  immersionStageBackdrops[spec.id] = spec.backdrop

  immersionStages.push({
    id: spec.id,
    cityId: spec.cityId,
    order: immersionGlobalOrder,
    cityOrder: spec.cityOrder,
    environment: spec.environment,
    environmentLabel: spec.environmentLabel,
    kicker: `${spec.cityName} · Etapa ${spec.cityOrder} de ${spec.cityTotal} · Arco III · Inmersión Global`,
    name: spec.name,
    shortLabel: spec.shortLabel,
    subtitle: spec.subtitle,
    avatarBottom: spec.environment === 'interior' ? 11 : 10,
    themeAccent: spec.themeAccent,
    ambience: spec.ambience,
    overworldX: spec.x,
    overworldY: spec.y,
    isBoss: spec.isBoss,
    stops: stopIds,
  })

  spec.videos.forEach((vid, idx) => {
    const nextStopId = idx < spec.videos.length - 1 ? spec.videos[idx + 1].id : practiceId
    immersionStops.push({
      id: vid.id,
      stageId: spec.id,
      activity: 'lesson',
      interaction: 'building',
      kind: vid.kind,
      name: vid.placeName,
      actionLabel: 'Escuchar gratis',
      title: vid.title,
      detail: vid.introQuote,
      x: xCoords[idx],
      pinBottom: idx % 2 === 0 ? 48 : 42,
      npcName: 'Miguel',
      npcRole: 'Club de Audiolibros e Inmersión',
      npcGreeting: vid.introQuote,
      bonus: vid.bonus,
    })

    immersionLessons[vid.id] = {
      id: vid.id,
      number: vid.number,
      badgeLabel: vid.badgeLabel,
      format: vid.format ?? 'audiobook',
      durationLabel: vid.durationLabel,
      cityName: spec.cityName,
      placeName: vid.placeName,
      title: vid.title,
      videoId: vid.videoId,
      playlistUrl: vid.playlistUrl,
      introQuote: vid.introQuote,
      topics: vid.topics,
      reference: refs[vid.ref],
      nextStopId,
    }
  })

  const pIdx = spec.videos.length
  immersionStops.push({
    id: practiceId,
    stageId: spec.id,
    activity: 'practice',
    interaction: 'talk',
    kind: spec.cityId === 'malta' ? 'Práctica Audio' : 'Práctica B1–B2',
    name: spec.practicePlace,
    actionLabel: 'Practicar',
    title: spec.practiceTitle,
    detail: `${spec.practiceNpc} te propone 3 retos de escucha y expresión en ${spec.cityName}.`,
    x: xCoords[pIdx],
    pinBottom: 38,
    npcName: spec.practiceNpc,
    npcRole: spec.practiceRole,
    npcGreeting: spec.practiceGreeting,
  })

  const primaryClassId = spec.videos[0].id
  immersionQuestions[practiceId] = spec.practiceQuestions.map((q, qIdx) => {
    const refObj = refs[q.ref ?? spec.videos[0].ref]
    const base = {
      id: `${practiceId}-q${qIdx + 1}`,
      classId: primaryClassId,
      objective: spec.practiceTitle,
      speaker: spec.practiceNpc,
      contextLine: spec.practiceGreeting,
      prompt: q.prompt,
      answers: q.answers,
      explanation: q.explanation,
      reference: refObj,
    }
    if (q.kind === 'input') {
      return { ...base, kind: 'input', placeholder: q.placeholder }
    }
    return { ...base, kind: q.kind, options: q.options ?? [] }
  })

  immersionStops.push({
    id: spec.portalId,
    stageId: spec.id,
    activity: 'portal',
    interaction: 'portal',
    kind: spec.portalKind,
    name: spec.portalName,
    actionLabel: spec.portalAction,
    title: spec.portalTitle,
    detail: spec.portalDetail,
    x: xCoords[pIdx + 1],
    pinBottom: 46,
    targetStageId: spec.nextStageId,
  })
}
