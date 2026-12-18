import type {
  CityId,
  LessonMeta,
  StageAmbience,
  StageId,
  StoryCity,
  StoryQuestion,
  StoryStage,
  StoryStop,
} from './story-logic'

export type BackdropKey =
  | 'nyc-street'
  | 'nyc-cafe'
  | 'nyc-park'
  | 'nyc-midtown'
  | 'nyc-subway'
  | 'nyc-soho'
  | 'nyc-grand-hall'
  | 'nyc-rooftop'
  | 'sf-bay'
  | 'sf-bakery'
  | 'london-lane'
  | 'tropical-waterfront'
  | 'northern-skyline'
  | 'celtic-oldtown'
  | 'singapore-gardens'
  | 'miami-ocean'
  | 'chicago-loop'
  | 'la-boulevard'
  | 'edinburgh-mile'
  | 'sydney-harbour'
  | 'capetown-bokaap'
  | 'toronto-kensington'
  | 'vancouver-gastown'
  | 'dublin-temple'
  | 'auckland-ponsonby'
  | 'urban-murals'
  | 'cozy-town'
  | 'malta-valletta'
  | 'hongkong-victoria'

const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PL46G4t0fsnaJXK_SfaWdxHThKuvgCOnAZ'
const LISTENING_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PL46G4t0fsnaKg8FXKsuij7TSiq8rQV-xt'

const refs = {
  pronouns: { route: '#/topic/pronouns', label: 'Consultar pronombres y posesivos' },
  toBe: { route: '#/topic/present-simple?section=to-be', label: 'Consultar verbo to be' },
  presentSimple: { route: '#/topic/present-simple', label: 'Consultar presente simple' },
  presentCont: { route: '#/topic/present-continuous', label: 'Consultar presente continuo' },
  pastSimple: { route: '#/topic/past-simple', label: 'Consultar pasado simple' },
  presentPerfect: { route: '#/topic/present-perfect', label: 'Consultar presente perfecto' },
  questions: { route: '#/topic/question-words', label: 'Consultar palabras de pregunta' },
  articles: { route: '#/topic/articles', label: 'Consultar artículos a / an / the' },
  prepositions: { route: '#/topic/prepositions', label: 'Consultar preposiciones at / on / in' },
  future: { route: '#/topic/future-simple', label: 'Consultar futuro con will y going to' },
  countable: { route: '#/topic/countable-quantifiers', label: 'Consultar contables e incontables' },
  thereBe: { route: '#/topic/there-be', label: 'Consultar there is / there are' },
  someAny: { route: '#/topic/some-any', label: 'Consultar some y any' },
  everNever: { route: '#/topic/ever-never', label: 'Consultar ever y never' },
  modals: { route: '#/topic/modals', label: 'Consultar verbos modales' },
  passive: { route: '#/topic/passive-voice', label: 'Consultar voz pasiva' },
  verbs: { route: '#/topic/verbs', label: 'Consultar verbos esenciales' },
  adverbs: { route: '#/topic/manner-adverbs', label: 'Consultar adverbios' },
  demonstratives: { route: '#/topic/demonstratives', label: 'Consultar this / that / these / those' },
  phrasal: { route: '#/topic/phrasal-verbs', label: 'Consultar phrasal verbs' },
} as const

type RefKey = keyof typeof refs

type MiniQuestion = {
  kind: 'choice' | 'order' | 'input'
  prompt: string
  options?: string[]
  placeholder?: string
  answers: string[]
  explanation: string
  ref?: RefKey
}

type BonusVideoSpec = {
  id: string
  kind: string
  badgeLabel: string
  format?: 'class' | 'exam' | 'audiobook'
  durationLabel?: string
  placeName: string
  title: string
  videoId: string
  playlistUrl?: string
  greeting: string
  topics: ReadonlyArray<readonly [string, string]>
  ref: RefKey
  required?: boolean
}

type StageSpec = {
  id: StageId
  cityId: CityId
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
  // Primary lesson
  lessonId: string
  lessonNumber: number
  lessonBadge: string
  lessonPlace: string
  lessonTitle: string
  videoId: string
  lessonQuote: string
  topics: ReadonlyArray<readonly [string, string]>
  ref: RefKey
  // Practice 1 (conversation / shop)
  p1Place: string
  p1Title: string
  p1Npc: string
  p1Role: string
  p1Greeting: string
  p1Questions: MiniQuestion[]
  // Practice 2 (challenge / building)
  p2Place: string
  p2Title: string
  p2Npc: string
  p2Role: string
  p2Greeting: string
  p2Questions: MiniQuestion[]
  // Optional bonus or required exam video
  extraVideo?: BonusVideoSpec
  // Portal to next stage or city
  portalId: string
  portalKind: string
  portalName: string
  portalAction: string
  portalTitle: string
  portalDetail: string
  nextStageId: StageId
}

export const expansionCities: StoryCity[] = [
  {
    id: 'miami',
    code: 'Ciudad 02',
    name: 'Miami',
    country: 'Estados Unidos',
    tagline: 'Clases 9 a 13: Art Deco en Ocean Drive, Little Havana, Wynwood, preposiciones y pronombres objeto.',
    worldX: 23.5,
    worldY: 43.2,
    stages: ['miami-deco', 'miami-havana', 'miami-wynwood', 'miami-bayside', 'miami-beach'],
  },
  {
    id: 'toronto',
    code: 'Ciudad 03',
    name: 'Toronto',
    country: 'Canadá',
    tagline: 'Clases 14 a 20 + Examen 2: Distillery District, Kensington, Union Station, futuro con will y cataratas del Niágara.',
    worldX: 23.2,
    worldY: 31.2,
    stages: ['toronto-distillery', 'toronto-kensington', 'toronto-streetcar', 'toronto-downtown', 'toronto-union', 'toronto-rom', 'toronto-niagara'],
  },
  {
    id: 'chicago',
    code: 'Ciudad 04',
    name: 'Chicago',
    country: 'Estados Unidos',
    tagline: 'Clases 21 a 26: Millennium Park, restaurantes, verbo auxiliar do, contables e incontables y clubes de jazz.',
    worldX: 19.4,
    worldY: 35.0,
    stages: ['chicago-bean', 'chicago-diner', 'chicago-loop', 'chicago-jazz', 'chicago-riverwalk', 'chicago-pier'],
  },
  {
    id: 'la',
    code: 'Ciudad 05',
    name: 'Los Ángeles',
    country: 'Estados Unidos',
    tagline: 'Clases 27 a 33 + Examen 3: Hollywood, estudios de cine, Venice Beach, there is / there are y Santa Monica Pier.',
    worldX: 13.8,
    worldY: 42.6,
    stages: ['la-sunset', 'la-cinema', 'la-studio', 'la-beverly', 'la-venice', 'la-melrose', 'la-pier'],
  },
  {
    id: 'sf',
    code: 'Ciudad 06',
    name: 'San Francisco',
    country: 'Estados Unidos',
    tagline: 'Clases 34 a 39 + Prácticas 1–3: tranvía, panadería victoriana, Painted Ladies, should, ever/never y presente perfecto.',
    worldX: 11.8,
    worldY: 36.8,
    stages: ['sf-bay', 'sf-bakery', 'sf-painted', 'sf-chinatown', 'sf-wharf', 'sf-goldengate'],
  },
  {
    id: 'vancouver',
    code: 'Ciudad 07',
    name: 'Vancouver',
    country: 'Canadá',
    tagline: 'Clases 40 a 46: Gastown, Granville Island, Capilano, how long, already/yet, still, at/on/in y going to.',
    worldX: 12.0,
    worldY: 28.2,
    stages: ['vancouver-gastown', 'vancouver-library', 'vancouver-downtown', 'vancouver-granville', 'vancouver-waterfront', 'vancouver-capilano', 'vancouver-lodge'],
  },
  {
    id: 'dublin',
    code: 'Ciudad 08',
    name: 'Dublín',
    country: 'Irlanda',
    tagline: 'Clases 47 a 52: Temple Bar, Trinity Library, puente Ha’penny, too/neither/either, voz pasiva y other/another.',
    worldX: 44.2,
    worldY: 26.2,
    stages: ['dublin-temple', 'dublin-trinity', 'dublin-grafton', 'dublin-bridge', 'dublin-liffey', 'dublin-castle'],
  },
  {
    id: 'london',
    code: 'Ciudad 09',
    name: 'Londres',
    country: 'Reino Unido',
    tagline: 'Clases 53 a 60 + Coldplay + Harry Potter B1–B2: Baker Street, Covent Garden, Underground, Soho, Big Ben y Tower Bridge.',
    worldX: 47.6,
    worldY: 28.0,
    stages: ['london-baker', 'london-cafe', 'london-lane', 'london-tube', 'london-soho', 'london-vinyl', 'london-bigben', 'london-tower'],
  },
  {
    id: 'edinburgh',
    code: 'Ciudad 10',
    name: 'Edimburgo',
    country: 'Escocia',
    tagline: 'Clases 61 a 66: Victoria Street, Royal Mile, Calton Hill, Castillo nocturno, few/little, some/any y adverbios.',
    worldX: 46.4,
    worldY: 22.8,
    stages: ['edinburgh-highland', 'edinburgh-victoria', 'edinburgh-royal', 'edinburgh-gardens', 'edinburgh-calton', 'edinburgh-castle'],
  },
  {
    id: 'capetown',
    code: 'Ciudad 11',
    name: 'Ciudad del Cabo',
    country: 'Sudáfrica',
    tagline: 'Clases 67 a 71 + Taylor Swift: Bo-Kaap, Signal Hill, Kirstenbosch, V&A Waterfront, compras, demonstrativos y usos de get.',
    worldX: 54.4,
    worldY: 80.0,
    stages: ['capetown-bokaap', 'capetown-signal', 'capetown-plaza', 'capetown-gardens', 'capetown-waterfront'],
  },
  {
    id: 'sydney',
    code: 'Ciudad 12',
    name: 'Sídney',
    country: 'Australia',
    tagline: 'Clases 72 a 75 + Speaking + Inglés Real: The Rocks, Bondi Beach, Circular Quay, Harbour Bridge y Ópera de Sídney.',
    worldX: 93.4,
    worldY: 82.0,
    stages: ['sydney-rocks', 'sydney-bondi', 'sydney-quay', 'sydney-bridge', 'sydney-opera'],
  },
]

const stageSpecs: StageSpec[] = [
  // ===================== CIUDAD 02 · MIAMI (CLASES 9–13) =====================
  {
    id: 'miami-deco', cityId: 'miami', cityName: 'Miami', cityOrder: 1, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Bulevar Art Deco', name: 'Ocean Drive Neón', shortLabel: 'Ocean Drive',
    subtitle: 'Arranca Miami entre hoteles Art Deco: amplía tus estructuras básicas y verbos cotidianos.',
    themeAccent: '#ff9ec2', ambience: 'bay', backdrop: 'sf-bay', x: 11, y: 45,
    lessonId: 'class-9', lessonNumber: 9, lessonBadge: 'Clase 09', lessonPlace: 'Hotel Art Deco',
    lessonTitle: 'Bases del presente y vocabulario práctico', videoId: '3UUr-yiY9Xk',
    lessonQuote: '¡Llegaste a Miami! En la Clase 9 consolidamos verbos diarios y frases clave para conversar sin trabarte.',
    topics: [
      ['Estructuras sólidas', 'Combina sujeto, verbo y complemento con orden natural en inglés.'],
      ['Verbos de uso diario', 'Habla de planes, gustos y actividades en la ciudad.'],
      ['Escucha activa', 'Repite en voz alta los ejemplos de Miguel para afinar tu ritmo.'],
    ],
    ref: 'presentSimple',
    p1Place: 'Terraza de palmeras', p1Title: 'Saludar y contar tu rutina', p1Npc: 'Mateo', p1Role: 'Recepcionista en Ocean Drive',
    p1Greeting: 'Welcome to Miami! Practiquemos frases naturales del presente simple.',
    p1Questions: [
      { kind: 'choice', prompt: 'Mateo ___ at a hotel near the beach.', options: ['work', 'works', 'working'], answers: ['works'], explanation: 'En tercera persona singular (he/Mateo) el verbo lleva -s: works.' },
      { kind: 'choice', prompt: 'Do you ___ near Ocean Drive?', options: ['lives', 'live', 'living'], answers: ['live'], explanation: 'Después del auxiliar Do siempre usamos el verbo en forma base: live.' },
    ],
    p2Place: 'Esquina de neón', p2Title: 'Armar oraciones claras', p2Npc: 'Camila', p2Role: 'Guía local',
    p2Greeting: 'Ordena y completa estas frases antes de caminar hacia Little Havana.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Ella camina por la playa cada tarde».', options: ['walks', 'She', 'every evening', 'by the beach'], answers: ['She walks by the beach every evening'], explanation: 'Orden estándar: sujeto (She) + verbo (walks) + lugar + tiempo.' },
      { kind: 'input', prompt: 'Completa el negativo: I ___ (do not) speak fast.', placeholder: "don't", answers: ["don't", 'do not'], explanation: 'Con I negamos en presente simple usando do not o don’t.' },
    ],
    portalId: 'miami-to-havana', portalKind: 'Etapa 2 · Interior', portalName: 'Café Little Havana', portalAction: 'Entrar a Little Havana',
    portalTitle: 'Cruza hacia el Café Little Havana', portalDetail: 'Entra al café tropical para dominar las preposiciones de la Clase 10.', nextStageId: 'miami-havana',
  },
  {
    id: 'miami-havana', cityId: 'miami', cityName: 'Miami', cityOrder: 2, cityTotal: 5,
    environment: 'interior', environmentLabel: 'Interior · Café Tropical', name: 'Café de Little Havana', shortLabel: 'Little Havana',
    subtitle: 'Domina las preposiciones esenciales en inglés (in, on, at, to, from) en el café de la esquina.',
    themeAccent: '#ffd47c', ambience: 'cafe', backdrop: 'nyc-cafe', x: 27, y: 45,
    lessonId: 'class-10', lessonNumber: 10, lessonBadge: 'Clase 10', lessonPlace: 'Ventanita del Café',
    lessonTitle: 'Preposiciones clave en inglés', videoId: 'eaTdPxSpksU',
    lessonQuote: 'Con la Clase 10 de Miguel dejarás de confundir in, on, at y to al ubicar personas y horarios.',
    topics: [
      ['In / On / At', 'In = interior o ciudad · On = superficie o día · At = punto o hora exacta.'],
      ['Dirección y origen', 'Usa to para destino (go to Miami) y from para origen (from Mexico).'],
      ['Errores comunes', 'En inglés las fechas y días llevan on, nunca in.'],
    ],
    ref: 'prepositions',
    p1Place: 'Barra de cafecito', p1Title: 'Ubicar objetos y lugares', p1Npc: 'Rosa', p1Role: 'Dueña del café',
    p1Greeting: 'Un cafecito y tres preposiciones exactas para empezar con energía.',
    p1Questions: [
      { kind: 'choice', prompt: 'Your coffee cup is ___ the table.', options: ['in', 'on', 'at'], answers: ['on'], explanation: 'Sobre una superficie plana siempre usamos on.' },
      { kind: 'choice', prompt: 'We are ___ Miami this week.', options: ['at', 'on', 'in'], answers: ['in'], explanation: 'Con ciudades y países usamos in (in Miami).' },
    ],
    p2Place: 'Mesa de dominó', p2Title: 'Horarios y destinos', p2Npc: 'Luis', p2Role: 'Vecino de la calle 8',
    p2Greeting: 'Dime a qué hora y hacia dónde vamos usando la preposición correcta.',
    p2Questions: [
      { kind: 'choice', prompt: 'The music starts ___ 8:00 PM.', options: ['in', 'on', 'at'], answers: ['at'], explanation: 'Para horas exactas siempre se usa at.' },
      { kind: 'input', prompt: 'Completa la preposición de día: See you ___ Friday!', placeholder: 'on', answers: ['on'], explanation: 'Los días de la semana siempre llevan on (on Friday).' },
    ],
    portalId: 'miami-to-wynwood', portalKind: 'Etapa 3 · Galerías', portalName: 'Salir a Wynwood', portalAction: 'Ir a Wynwood',
    portalTitle: 'Explora los murales de Wynwood', portalDetail: 'Sal al distrito de arte callejero para la Clase 11.', nextStageId: 'miami-wynwood',
  },
  {
    id: 'miami-wynwood', cityId: 'miami', cityName: 'Miami', cityOrder: 3, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Distrito de Murales', name: 'Murales de Wynwood', shortLabel: 'Wynwood',
    subtitle: 'Recorre galerías nocturnas ampliando vocabulario descriptivo y preguntas rápidas.',
    themeAccent: '#7fe8da', ambience: 'soho', backdrop: 'nyc-soho', x: 51, y: 47,
    lessonId: 'class-11', lessonNumber: 11, lessonBadge: 'Clase 11', lessonPlace: 'Mural Principal',
    lessonTitle: 'Descripciones, adjetivos y conversación', videoId: 'CnZgJNzpAz8',
    lessonQuote: 'Entre los murales de Wynwood aprendemos a describir lugares y objetos poniendo el adjetivo antes del sustantivo.',
    topics: [
      ['Orden del adjetivo', 'El adjetivo va siempre ANTES del sustantivo (a colorful wall).'],
      ['Sin plural en adjetivos', 'Decimos bright murals, nunca brights murals.'],
      ['Preguntas naturales', 'Combina What kind of...? y descripciones claras.'],
    ],
    ref: 'questions',
    p1Place: 'Galería abierta', p1Title: 'Orden de adjetivos en inglés', p1Npc: 'Sofía', p1Role: 'Muralista',
    p1Greeting: 'En inglés los colores y cualidades van antes del objeto. ¡Probemos!',
    p1Questions: [
      { kind: 'choice', prompt: 'That is a ___ mural.', options: ['wall colorful', 'colorful', 'colorfuls'], answers: ['colorful'], explanation: 'Los adjetivos van antes del sustantivo y nunca llevan plural.' },
      { kind: 'order', prompt: 'Ordena «Es una noche muy cálida».', options: ['a very', 'night', 'It is', 'warm'], answers: ['It is a very warm night'], explanation: 'El adverbio very + adjetivo warm van justo antes de night.' },
    ],
    p2Place: 'Tienda de vinilos', p2Title: 'Preguntar por gustos', p2Npc: 'Diego', p2Role: 'Artista urbano',
    p2Greeting: 'Pregúntame qué tipo de arte y música prefiero.',
    p2Questions: [
      { kind: 'choice', prompt: '___ kind of music do you like?', options: ['Who', 'What', 'Where'], answers: ['What'], explanation: 'What kind of...? significa «¿Qué tipo de...?».' },
      { kind: 'input', prompt: 'Escribe el adjetivo correcto: These paintings are very ___ (hermosas -> beautiful).', placeholder: 'beautiful', answers: ['beautiful'], explanation: 'Los adjetivos en inglés son invariables incluso con plurales.' },
    ],
    portalId: 'miami-to-bayside', portalKind: 'Etapa 4 · Marina', portalName: 'Muelle Bayside', portalAction: 'Ir a la Marina Bayside',
    portalTitle: 'Camina a la Marina de Bayside', portalDetail: 'Baja hacia los yates iluminados para la Clase 12 de pronombres.', nextStageId: 'miami-bayside',
  },
  {
    id: 'miami-bayside', cityId: 'miami', cityName: 'Miami', cityOrder: 4, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Marina Nocturna', name: 'Marina de Bayside', shortLabel: 'Bayside',
    subtitle: 'Domina los pronombres objeto (me, you, him, her, us, them) frente a los yates.',
    themeAccent: '#9bf4e1', ambience: 'bay', backdrop: 'nyc-midtown', x: 74, y: 79,
    lessonId: 'class-12', lessonNumber: 12, lessonBadge: 'Clase 12', lessonPlace: 'Muelle de Yates',
    lessonTitle: 'Pronombres personales y pronombres objeto', videoId: '3FTe_qW9pEQ',
    lessonQuote: 'En la Clase 12 descubres cuándo usar he vs. him, she vs. her y they vs. them sin dudar.',
    topics: [
      ['Sujeto vs. Objeto', 'Sujeto antes del verbo (She calls) · Objeto después (Call her).'],
      ['Tabla esencial', 'I→me, he→him, she→her, we→us, they→them.'],
      ['Después de preposiciones', 'Siempre usamos pronombre objeto: for me, with him, to them.'],
    ],
    ref: 'pronouns',
    p1Place: 'Kiosco del puerto', p1Title: 'Elegir el pronombre objeto', p1Npc: 'Elena', p1Role: 'Capitana del bote',
    p1Greeting: 'Después de un verbo o una preposición nunca pongas I, he o they.',
    p1Questions: [
      { kind: 'choice', prompt: 'Can you help ___ with the map?', options: ['I', 'me', 'my'], answers: ['me'], explanation: 'Después del verbo help usamos el pronombre objeto me.' },
      { kind: 'choice', prompt: 'I know Carlos. I see ___ every Tuesday.', options: ['he', 'his', 'him'], answers: ['him'], explanation: 'Him recibe la acción del verbo see («lo veo»).' },
    ],
    p2Place: 'Pasarela del muelle', p2Title: 'Preposición + pronombre', p2Npc: 'Marco', p2Role: 'Guía náutico',
    p2Greeting: 'Completa estas frases hablando de nuestro grupo de viajeros.',
    p2Questions: [
      { kind: 'choice', prompt: 'Come with ___ to South Beach!', options: ['we', 'us', 'our'], answers: ['us'], explanation: 'Tras la preposición with usamos us («con nosotros»).' },
      { kind: 'input', prompt: 'Completa con el pronombre objeto de they: Call ___ tonight.', placeholder: 'them', answers: ['them'], explanation: 'El pronombre objeto correspondiente a they es them.' },
    ],
    portalId: 'miami-to-beach', portalKind: 'Etapa 5 · Final Miami', portalName: 'Paseo South Beach', portalAction: 'Ir a South Beach',
    portalTitle: 'Llega al mirador de South Beach', portalDetail: 'Supera la Clase 13 en la playa para despegar hacia Canadá (Toronto).', nextStageId: 'miami-beach',
  },
  {
    id: 'miami-beach', cityId: 'miami', cityName: 'Miami', cityOrder: 5, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Playa · Cierre Miami', name: 'Mirador de South Beach', shortLabel: 'South Beach',
    subtitle: 'Última etapa en Miami: domina la Clase 13 y desbloquea tu viaje al norte rumbo a Toronto.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 94, y: 49, isBoss: true,
    lessonId: 'class-13', lessonNumber: 13, lessonBadge: 'Clase 13', lessonPlace: 'Torre del Salvavidas',
    lessonTitle: 'Integración de pronombres, preposiciones y verbos', videoId: 'CwUxyVU3rUE',
    lessonQuote: 'Cerramos Miami uniendo todo lo visto desde la Clase 9 hasta la 13 antes de volar a Canadá.',
    topics: [
      ['Conversación fluida', 'Enlaza preguntas, pronombres objeto y preposiciones en una misma frase.'],
      ['Verbos frecuentes', 'Practica want, need, like y have en afirmación y negación.'],
      ['Siguiente ciudad', 'Al terminar esta etapa desbloqueas Toronto, Canadá.'],
    ],
    ref: 'verbs',
    p1Place: 'Malecón iluminado', p1Title: 'Conversación de despedida', p1Npc: 'Valeria', p1Role: 'Fotógrafa costera',
    p1Greeting: 'Un último reto junto al Atlántico antes de tu vuelo a Toronto.',
    p1Questions: [
      { kind: 'choice', prompt: 'This postcard is for ___.', options: ['she', 'her', 'hers'], answers: ['her'], explanation: 'Después de la preposición for usamos el pronombre objeto her.' },
      { kind: 'choice', prompt: 'My flight to Toronto leaves ___ 7:30 AM.', options: ['in', 'on', 'at'], answers: ['at'], explanation: 'Las horas exactas siempre llevan la preposición at.' },
    ],
    p2Place: 'Faro de la playa', p2Title: 'Pase de abordar a Toronto', p2Npc: 'Miguel', p2Role: 'Cierre de Miami',
    p2Greeting: '¡Excelente avance! Completa estas dos frases para desbloquear Canadá.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Me gusta mucho esta ciudad».', options: ['this city', 'like', 'I', 'very much'], answers: ['I like this city very much'], explanation: 'En inglés very much va al final de la frase, nunca entre el verbo y el objeto.' },
      { kind: 'input', prompt: 'Completa el pronombre objeto de we: Miguel teaches ___ every day.', placeholder: 'us', answers: ['us'], explanation: 'Us recibe la acción del verbo teaches («nos enseña»).' },
    ],
    portalId: 'depart-to-toronto', portalKind: 'Viajar · Ciudad 03', portalName: 'Vuelo a Toronto', portalAction: 'Viajar a Toronto',
    portalTitle: '¡Miami completada! Viaja a Toronto', portalDetail: 'Cruza el portal hacia Canadá para explorar Toronto y el Bloque 14–20.', nextStageId: 'toronto-distillery',
  },

  // ===================== CIUDAD 03 · TORONTO (CLASES 14–20 + EXAMEN 2) =====================
  {
    id: 'toronto-distillery', cityId: 'toronto', cityName: 'Toronto', cityOrder: 1, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Plaza Histórica', name: 'Distillery District', shortLabel: 'Distillery',
    subtitle: 'Bienvenido a Canadá: calles de ladrillo iluminadas y Clase 14 de verbos y conectores.',
    themeAccent: '#ffad7c', ambience: 'soho', backdrop: 'nyc-soho', x: 9, y: 45,
    lessonId: 'class-14', lessonNumber: 14, lessonBadge: 'Clase 14', lessonPlace: 'Arco de Ladrillo',
    lessonTitle: 'Verbos esenciales y conectores básicos', videoId: 'zQoA9egag3U',
    lessonQuote: 'Bienvenido a Toronto. En la Clase 14 damos fluidez a tus frases uniendo ideas con naturalidad.',
    topics: [
      ['Conectores cotidianos', 'Usa and, but, because y so para sonar mucho más natural.'],
      ['Verbos en acción', 'Construye oraciones más largas sin perder el orden correcto.'],
      ['Práctica auditiva', 'Escucha cómo se enlazan las palabras al hablar rápido.'],
    ],
    ref: 'verbs',
    p1Place: 'Café de ladrillo', p1Title: 'Unir ideas con conectores', p1Npc: 'Liam', p1Role: 'Barista en Toronto',
    p1Greeting: 'Welcome to Canada! Elige el conector adecuado para cada situación.',
    p1Questions: [
      { kind: 'choice', prompt: 'It is cold outside, ___ the café is very warm.', options: ['because', 'but', 'or'], answers: ['but'], explanation: 'Usamos but («pero») para contrastar dos ideas opuestas.' },
      { kind: 'choice', prompt: 'I study English ___ I want to travel.', options: ['because', 'but', 'who'], answers: ['because'], explanation: 'Because introduce la razón o motivo («porque»).' },
    ],
    p2Place: 'Galería de linternas', p2Title: 'Frases completas en contexto', p2Npc: 'Claire', p2Role: 'Diseñadora local',
    p2Greeting: 'Arma una oración bien conectada antes de pasar al mercado.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Estoy en Toronto porque quiero aprender».', options: ['I am in Toronto', 'to learn', 'because', 'I want'], answers: ['I am in Toronto because I want to learn'], explanation: 'Because une la idea principal con la causa.' },
      { kind: 'input', prompt: 'Completa el conector de resultado («así que»): It is snowing, ___ wear a coat.', placeholder: 'so', answers: ['so'], explanation: 'So introduce la consecuencia («así que / por eso»).' },
    ],
    portalId: 'toronto-to-kensington', portalKind: 'Etapa 2 · Mercado', portalName: 'Ir a Kensington', portalAction: 'Ir a Kensington Market',
    portalTitle: 'Explora Kensington Market', portalDetail: 'Pasa por los puestos coloridos para la Clase 15.', nextStageId: 'toronto-kensington',
  },
  {
    id: 'toronto-kensington', cityId: 'toronto', cityName: 'Toronto', cityOrder: 2, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Mercado Nocturno', name: 'Kensington Market', shortLabel: 'Kensington',
    subtitle: 'Conversa entre librerías vintage y puestos locales mientras avanzas con la Clase 15.',
    themeAccent: '#9bf4e1', ambience: 'street', backdrop: 'nyc-street', x: 26, y: 43,
    lessonId: 'class-15', lessonNumber: 15, lessonBadge: 'Clase 15', lessonPlace: 'Puesto Vintage',
    lessonTitle: 'Expresiones cotidianas y vocabulario útil', videoId: '7NzqSbYgz2M',
    lessonQuote: 'En Kensington Market practicamos expresiones muy frecuentes que escucharás en cualquier conversación.',
    topics: [
      ['Vocabulario real', 'Frases para preguntar precios, horarios y recomendaciones.'],
      ['Verbo have / has', 'Diferencia I have de she has en afirmaciones y preguntas.'],
      ['Preguntas corteses', 'Usa Excuse me y Could you...? para sonar amable.'],
    ],
    ref: 'presentSimple',
    p1Place: 'Librería vintage', p1Title: 'Usar have y has correctamente', p1Npc: 'Noah', p1Role: 'Librero en Kensington',
    p1Greeting: 'En tercera persona have cambia a has. ¡Apliquémoslo!',
    p1Questions: [
      { kind: 'choice', prompt: 'This shop ___ many old books in English.', options: ['have', 'has', 'having'], answers: ['has'], explanation: 'This shop equivale a it, por eso usamos has.' },
      { kind: 'choice', prompt: 'Do you ___ a map of Toronto?', options: ['has', 'have', 'had'], answers: ['have'], explanation: 'Con el auxiliar Do siempre volvemos a la forma base have.' },
    ],
    p2Place: 'Puesto de especias', p2Title: 'Pedir información', p2Npc: 'Maya', p2Role: 'Vendedora local',
    p2Greeting: 'Practica preguntas útiles para moverte por un mercado en inglés.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Tienes libros en inglés?».', options: ['English books?', 'have', 'Do', 'you'], answers: ['Do you have English books?'], explanation: 'Auxiliar Do + sujeto you + verbo base have + complemento.' },
      { kind: 'input', prompt: 'Completa: She ___ (tener) two sisters in Canada.', placeholder: 'has', answers: ['has'], explanation: 'Con she usamos has en presente simple afirmativo.' },
    ],
    portalId: 'toronto-to-streetcar', portalKind: 'Etapa 3 · Avenida', portalName: 'Avenida del Tranvía', portalAction: 'Ir a la Avenida del Tranvía',
    portalTitle: 'Sube a la Avenida del Tranvía Rojo', portalDetail: 'Avanza por las vías iluminadas de Toronto hacia la Clase 16.', nextStageId: 'toronto-streetcar',
  },
  {
    id: 'toronto-streetcar', cityId: 'toronto', cityName: 'Toronto', cityOrder: 3, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Avenida del Tranvía', name: 'Avenida del Tranvía Rojo', shortLabel: 'Tranvía',
    subtitle: 'Domina el verbo modal can / can’t para habilidades y permisos con la Clase 16.',
    themeAccent: '#ff9ec2', ambience: 'street', backdrop: 'nyc-midtown', x: 48, y: 49,
    lessonId: 'class-16', lessonNumber: 16, lessonBadge: 'Clase 16', lessonPlace: 'Parada del Tranvía',
    lessonTitle: 'Habilidades y permisos con can / can’t', videoId: '-mBm7ma0eyY',
    lessonQuote: 'Con can y can’t expresas lo que sabes hacer y pides permisos sin conjugaciones complicadas.',
    topics: [
      ['Modal invariable', 'I can, she can, they can — nunca añadas -s ni to después de can.'],
      ['Negación directa', 'Usa cannot o can’t (She can’t come tonight).'],
      ['Preguntas rápidas', 'Can va al principio: Can you speak English?'],
    ],
    ref: 'modals',
    p1Place: 'Banca de la parada', p1Title: 'Habilidades con can y can’t', p1Npc: 'Owen', p1Role: 'Conductor del tranvía',
    p1Greeting: 'Recuerda: después de can el verbo va limpio, sin to y sin -s.',
    p1Questions: [
      { kind: 'choice', prompt: 'She ___ speak English and French.', options: ['cans', 'can', 'can to'], answers: ['can'], explanation: 'Can es invariable y nunca lleva -s ni to.' },
      { kind: 'choice', prompt: '___ you see the CN Tower from here?', options: ['Do can', 'Can', 'Are can'], answers: ['Can'], explanation: 'Para preguntar con can solo lo colocamos al inicio.' },
    ],
    p2Place: 'Kiosco de boletos', p2Title: 'Pedir ayuda con cortesía', p2Npc: 'Hannah', p2Role: 'Pasajera',
    p2Greeting: 'Practica cómo pedir favores rápidos en el transporte público.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Puedes ayudarme, por favor?».', options: ['help me,', 'Can', 'please?', 'you'], answers: ['Can you help me, please?'], explanation: 'Estructura: Can + sujeto + verbo base + complemento.' },
      { kind: 'input', prompt: 'Completa la forma negativa corta de can: Sorry, I ___ find my ticket.', placeholder: "can't", answers: ["can't", 'cannot'], explanation: 'La negación de can es cannot o can’t.' },
    ],
    portalId: 'toronto-to-downtown', portalKind: 'Etapa 4 · Centro', portalName: 'Plaza Downtown', portalAction: 'Ir a Plaza Downtown',
    portalTitle: 'Baja en la Plaza Downtown', portalDetail: 'Cruza la esquina iluminada rumbo a la Clase 17.', nextStageId: 'toronto-downtown',
  },
  {
    id: 'toronto-downtown', cityId: 'toronto', cityName: 'Toronto', cityOrder: 4, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Centro de Toronto', name: 'Esquina de la Torre CN', shortLabel: 'Torre CN',
    subtitle: 'Habla de acciones pasadas y bases del pasado simple bajo la Torre CN en la Clase 17.',
    themeAccent: '#7fe8da', ambience: 'rooftop', backdrop: 'nyc-soho', x: 49, y: 75,
    lessonId: 'class-17', lessonNumber: 17, lessonBadge: 'Clase 17', lessonPlace: 'Plaza Central',
    lessonTitle: 'Introducción al pasado en inglés (was / were)', videoId: 'Vw_xMqKd024',
    lessonQuote: 'Mirando la Torre CN aprendemos a contar dónde estuvimos usando was y were.',
    topics: [
      ['Was vs. Were', 'I / he / she / it → was · you / we / they → were.'],
      ['Negación en pasado', 'was not (wasn’t) y were not (weren’t).'],
      ['Expresiones de tiempo', 'yesterday, last night, two days ago.'],
    ],
    ref: 'pastSimple',
    p1Place: 'Mirador peatonal', p1Title: 'Elegir was o were', p1Npc: 'Chloe', p1Role: 'Guía urbana',
    p1Greeting: '¿Dónde estuviste ayer? Elige was o were según el sujeto.',
    p1Questions: [
      { kind: 'choice', prompt: 'Yesterday I ___ in Miami, and today I am in Toronto.', options: ['were', 'was', 'am'], answers: ['was'], explanation: 'Con I en pasado del verbo to be usamos was.' },
      { kind: 'choice', prompt: 'We ___ very happy at the concert last night.', options: ['was', 'were', 'are'], answers: ['were'], explanation: 'Con we usamos were en pasado.' },
    ],
    p2Place: 'Café de la esquina', p2Title: 'Preguntas y negaciones en pasado', p2Npc: 'Ethan', p2Role: 'Músico callejero',
    p2Greeting: 'Niega y pregunta en pasado con was y were.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Estabas cansado ayer?».', options: ['tired', 'Were', 'yesterday?', 'you'], answers: ['Were you tired yesterday?'], explanation: 'En preguntas con to be en pasado, Were va antes de you.' },
      { kind: 'input', prompt: 'Completa el negativo: It ___ (was not) raining last night.', placeholder: "wasn't", answers: ["wasn't", 'was not'], explanation: 'El pasado negativo de is es was not / wasn’t.' },
    ],
    portalId: 'toronto-to-union', portalKind: 'Etapa 5 · Interior', portalName: 'Entrar a Union Station', portalAction: 'Entrar a Union Station',
    portalTitle: 'Entra al vestíbulo de Union Station', portalDetail: 'Cruza las puertas doradas de la estación para la Clase 18.', nextStageId: 'toronto-union',
  },
  {
    id: 'toronto-union', cityId: 'toronto', cityName: 'Toronto', cityOrder: 5, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Estación Central', name: 'Vestíbulo de Union Station', shortLabel: 'Union Station',
    subtitle: 'Dentro de la gran estación de Toronto: pasado simple con verbos regulares e irregulares (Clase 18).',
    themeAccent: '#ffe294', ambience: 'hall', backdrop: 'nyc-grand-hall', x: 66, y: 69,
    lessonId: 'class-18', lessonNumber: 18, lessonBadge: 'Clase 18', lessonPlace: 'Salón Dorado',
    lessonTitle: 'Pasado simple y auxiliar did', videoId: 'Fqdtvpy4qH4',
    lessonQuote: 'En Union Station aprendes a contar tus viajes pasados usando verbos en pasado y el auxiliar did.',
    topics: [
      ['Verbos regulares', 'Añaden -ed en afirmativo (visited, walked, studied).'],
      ['Auxiliar did', 'En preguntas y negaciones did carga el pasado y el verbo vuelve a su forma base.'],
      ['No dupliques el pasado', 'Decimos Did you go? (nunca Did you went?).'],
    ],
    ref: 'pastSimple',
    p1Place: 'Tablero de trenes', p1Title: 'Contar viajes pasados', p1Npc: 'Grace', p1Role: 'Agente ferroviaria',
    p1Greeting: 'Recuerda: cuando aparece did o didn’t, el verbo principal queda en forma base.',
    p1Questions: [
      { kind: 'choice', prompt: 'Did you ___ the museum yesterday?', options: ['visited', 'visit', 'visiting'], answers: ['visit'], explanation: 'Did ya marca el pasado, así que el verbo va en forma base: visit.' },
      { kind: 'choice', prompt: 'We ___ to Toronto last Monday.', options: ['arrive', 'arrived', 'arriving'], answers: ['arrived'], explanation: 'En afirmación en pasado simple, el verbo regular lleva -ed: arrived.' },
    ],
    p2Place: 'Librería de la estación', p2Title: 'Negaciones con didn’t', p2Npc: 'Sam', p2Role: 'Viajero frecuente',
    p2Greeting: 'Practica cómo decir lo que NO hiciste ayer.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «No vimos la nieve ayer».', options: ['see', 'didn’t', 'We', 'the snow yesterday'], answers: ['We didn’t see the snow yesterday', "We didn't see the snow yesterday"], explanation: 'Sujeto + didn’t + verbo base (see) + complemento.' },
      { kind: 'input', prompt: 'Completa el auxiliar de pregunta en pasado: ___ she call you last night?', placeholder: 'Did', answers: ['Did'], explanation: 'Todas las personas usan Did para preguntar en pasado simple.' },
    ],
    portalId: 'toronto-to-rom', portalKind: 'Etapa 6 · Museo', portalName: 'Museo Cristal ROM', portalAction: 'Ir al Museo ROM',
    portalTitle: 'Visita el Museo Cristal ROM', portalDetail: 'Sal hacia el museo de arquitectura moderna para el futuro con will (Clase 19).', nextStageId: 'toronto-rom',
  },
  {
    id: 'toronto-rom', cityId: 'toronto', cityName: 'Toronto', cityOrder: 6, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Museo Moderno', name: 'Museo Cristal ROM', shortLabel: 'Museo ROM',
    subtitle: 'Domina el futuro simple con will y predicciones en la Clase 19 de Miguel.',
    themeAccent: '#7fe8da', ambience: 'hall', backdrop: 'nyc-subway', x: 81, y: 31,
    lessonId: 'class-19', lessonNumber: 19, lessonBadge: 'Clase 19', lessonPlace: 'Salón de Cristal',
    lessonTitle: 'Futuro en inglés con will (Parte 1)', videoId: 'jWbtibOQkGI',
    lessonQuote: 'Con la Clase 19 proyectas el futuro con una sola palabra mágica: will + verbo base.',
    topics: [
      ['Fórmula universal', 'Sujeto + will + verbo base (I will travel · She will learn).'],
      ['Contracciones', 'I’ll, you’ll, he’ll, we’ll, they’ll en inglés hablado.'],
      ['Decisiones y promesas', 'Usa will para promesas, predicciones y decisiones espontáneas.'],
    ],
    ref: 'future',
    p1Place: 'Galería de dinosaurios', p1Title: 'Afirmar en futuro con will', p1Npc: 'Dr. Patel', p1Role: 'Curador del museo',
    p1Greeting: 'Will funciona igual para todos los pronombres. ¡Vamos a probarlo!',
    p1Questions: [
      { kind: 'choice', prompt: 'Tomorrow we ___ visit Niagara Falls.', options: ['will', 'will to', 'wills'], answers: ['will'], explanation: 'Will es invariable y va seguido del verbo base sin to.' },
      { kind: 'order', prompt: 'Ordena «Aprenderé mucho inglés este año».', options: ['a lot of English', 'I will', 'this year', 'learn'], answers: ['I will learn a lot of English this year'], explanation: 'Sujeto + will + verbo base (learn) + complemento.' },
    ],
    p2Place: 'Mirador geométrico', p2Title: 'Promesas y contracciones', p2Npc: 'Ava', p2Role: 'Estudiante canadiense',
    p2Greeting: 'Practica contracciones como I’ll y predicciones rápidas.',
    p2Questions: [
      { kind: 'choice', prompt: 'Don’t worry, ___ help you practice.', options: ["I'll", 'I will to', "I'm will"], answers: ["I'll"], explanation: 'I’ll es la contracción natural de I will.' },
      { kind: 'input', prompt: 'Completa el auxiliar de futuro: She ___ arrive at 6 PM.', placeholder: 'will', answers: ['will'], explanation: 'Usamos will + verbo base arrive para el futuro.' },
    ],
    portalId: 'toronto-to-niagara', portalKind: 'Etapa 7 · Examen 2', portalName: 'Mirador del Niágara', portalAction: 'Ir a Cataratas del Niágara',
    portalTitle: 'Asciende al Mirador del Niágara', portalDetail: 'Mira la Clase 20, supera el Examen 2 y viaja hacia Chicago.', nextStageId: 'toronto-niagara',
  },
  {
    id: 'toronto-niagara', cityId: 'toronto', cityName: 'Toronto', cityOrder: 7, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Mirador · Examen 2', name: 'Mirador del Niágara', shortLabel: 'Examen 2',
    subtitle: 'Cierre de Toronto: futuro negativo/interrogativo con will (Clase 20) + Examen 2 oficial.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 92, y: 37, isBoss: true,
    lessonId: 'class-20', lessonNumber: 20, lessonBadge: 'Clase 20', lessonPlace: 'Pabellón del Niágara',
    lessonTitle: 'Futuro con will: negación y preguntas (Parte 2)', videoId: 'ZaCo_tnOMtw',
    lessonQuote: 'Frente a las cataratas dominamos won’t y las preguntas con Will antes de tu Examen 2.',
    topics: [
      ['Negación won’t', 'will not se contrae en won’t (I won’t forget this trip).'],
      ['Preguntas con Will', 'Will you travel to Chicago? — Yes, I will / No, I won’t.'],
      ['Examen 2 (Clases 9–20)', 'Pon a prueba todo el bloque de Miami y Toronto.'],
    ],
    ref: 'future',
    p1Place: 'Barandal de la cascada', p1Title: 'Won’t y preguntas en futuro', p1Npc: 'Liam', p1Role: 'Guía del mirador',
    p1Greeting: 'Domina won’t y las respuestas cortas antes del examen.',
    p1Questions: [
      { kind: 'choice', prompt: 'We ___ miss our train to Chicago.', options: ["won't", "willn't", "don't will"], answers: ["won't"], explanation: 'La forma negativa contraída de will not es siempre won’t.' },
      { kind: 'order', prompt: 'Ordena «¿Viajarás a Chicago mañana?».', options: ['to Chicago', 'travel', 'Will', 'you', 'tomorrow?'], answers: ['Will you travel to Chicago tomorrow?'], explanation: 'Para preguntar en futuro simple, Will va al inicio.' },
    ],
    p2Place: 'Podio del Examen 2', p2Title: 'Prueba Integradora · Examen 2', p2Npc: 'Miguel', p2Role: 'Evaluación Clases 9–20',
    p2Greeting: 'Combina preposiciones, pronombres objeto, pasado y futuro con will.',
    p2Questions: [
      { kind: 'choice', prompt: 'Did she ___ you yesterday?', options: ['called', 'call', 'calls'], answers: ['call'], explanation: 'Después de Did el verbo principal siempre va en forma base.' },
      { kind: 'choice', prompt: 'This ticket is for ___.', options: ['he', 'him', 'his'], answers: ['him'], explanation: 'Después de la preposición for usamos el pronombre objeto him.' },
      { kind: 'input', prompt: 'Completa el futuro negativo: I ___ (will not) give up!', placeholder: "won't", answers: ["won't", 'will not'], explanation: 'will not / won’t expresa determinación en futuro.' },
    ],
    extraVideo: {
      id: 'exam-2-video', kind: 'Examen 2 · Video', badgeLabel: 'Examen 02', format: 'exam',
      placeName: 'Mirador del Examen', title: 'Examen 2 de Inglés (Lecciones 9 a 20)',
      videoId: 'kRQ-8Vf3bEg', required: true,
      greeting: 'Haz el Examen 2 oficial de Miguel aquí mismo. Si quieres revisar cada respuesta luego, recuerda la Revisión oficial (3erd1DATx9w).',
      topics: [
        ['Repaso Bloque 2', 'Preposiciones, pronombres objeto, can, pasado simple y futuro con will.'],
        ['Método activo', 'Pausa el video antes de cada respuesta de Miguel y responde en voz alta.'],
        ['Siguiente destino', 'Al terminar este bloque cruzas los Grandes Lagos hacia Chicago.'],
      ],
      ref: 'future',
    },
    portalId: 'depart-to-chicago', portalKind: 'Viajar · Ciudad 04', portalName: 'Tren a Chicago', portalAction: 'Viajar a Chicago',
    portalTitle: '¡Toronto completada! Viaja a Chicago', portalDetail: 'Cruza los Grandes Lagos hacia Chicago para las Clases 21 a 26.', nextStageId: 'chicago-bean',
  },

  // ===================== CIUDAD 04 · CHICAGO (CLASES 21–26) =====================
  {
    id: 'chicago-bean', cityId: 'chicago', cityName: 'Chicago', cityOrder: 1, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Parque Urbano', name: 'Millennium Park (The Bean)', shortLabel: 'Millennium',
    subtitle: 'Bienvenido a Chicago: frente al espejo de The Bean repasamos estructuras clave en la Clase 21.',
    themeAccent: '#9bf4e1', ambience: 'park', backdrop: 'nyc-park', x: 18.5, y: 46,
    lessonId: 'class-21', lessonNumber: 21, lessonBadge: 'Clase 21', lessonPlace: 'Plaza del Frijol',
    lessonTitle: 'Conversación cotidiana y verbos frecuentes', videoId: '30rPLRs5My4',
    lessonQuote: 'Arrancamos Chicago frente a The Bean afinando tus preguntas y respuestas del día a día.',
    topics: [
      ['Respuestas naturales', 'Responde sin repetir toda la frase usando auxiliares cortos.'],
      ['Vocabulario urbano', 'Expresiones útiles para pasear, preguntar y recomendar lugares.'],
      ['Fluidez auditiva', 'Conecta preguntas y respuestas al ritmo de una charla real.'],
    ],
    ref: 'presentSimple',
    p1Place: 'Espejo de acero', p1Title: 'Respuestas cortas en inglés', p1Npc: 'Jordan', p1Role: 'Fotógrafo en Millennium Park',
    p1Greeting: 'En inglés respondemos Yes, I do / No, I don’t en vez de un simple Yes.',
    p1Questions: [
      { kind: 'choice', prompt: 'Do you like Chicago? — Yes, ___.', options: ['I like', 'I do', 'I am'], answers: ['I do'], explanation: 'Si la pregunta usa Do, la respuesta corta usa do.' },
      { kind: 'choice', prompt: 'Does he live near the park? — No, ___.', options: ["he don't", "he doesn't", "he isn't"], answers: ["he doesn't"], explanation: 'Con he respondemos con doesn’t para mantener el mismo auxiliar.' },
    ],
    p2Place: 'Jardín de luces', p2Title: 'Conversación rápida', p2Npc: 'Maya', p2Role: 'Visitante',
    p2Greeting: 'Practica respuestas rápidas con to be y presente simple.',
    p2Questions: [
      { kind: 'choice', prompt: 'Are you hungry? — Yes, ___.', options: ['I do', 'I am', 'I will'], answers: ['I am'], explanation: 'La pregunta usa Are (to be), así que respondemos I am.' },
      { kind: 'input', prompt: 'Completa la respuesta corta: Will you try deep-dish pizza? — Yes, I ___.', placeholder: 'will', answers: ['will'], explanation: 'Repetimos el auxiliar will en la respuesta corta.' },
    ],
    portalId: 'chicago-to-diner', portalKind: 'Etapa 2 · Restaurante', portalName: 'Ir al Diner de Pizza', portalAction: 'Entrar al Diner de Chicago',
    portalTitle: 'Entra al Diner de Chicago', portalDetail: 'Aprende vocabulario de restaurante y alimentos con la Clase 22.', nextStageId: 'chicago-diner',
  },
  {
    id: 'chicago-diner', cityId: 'chicago', cityName: 'Chicago', cityOrder: 2, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Diner Clásico', name: 'Diner de Deep-Dish Pizza', shortLabel: 'Diner',
    subtitle: 'Vocabulario esencial de restaurante y alimentos en la Clase 22 de Miguel.',
    themeAccent: '#ffad7c', ambience: 'cafe', backdrop: 'sf-bakery', x: 28, y: 76,
    lessonId: 'class-22', lessonNumber: 22, lessonBadge: 'Clase 22', lessonPlace: 'Mostrador del Diner',
    lessonTitle: 'Vocabulario de restaurante y alimentos', videoId: 'OWT3aizIvbM',
    lessonQuote: 'Entramos a un diner clásico de Chicago para aprender el vocabulario real de menús y comida.',
    topics: [
      ['En la mesa', 'Menu, waiter, bill/check, appetizer, main course y dessert.'],
      ['Alimentos frecuentes', 'Bread, cheese, chicken, soup, salad, water y juice.'],
      ['Cortesía al ordenar', 'Usa I would like... (I’d like...) en lugar de I want.'],
    ],
    ref: 'countable',
    p1Place: 'Mesa roja', p1Title: 'Vocabulario del menú', p1Npc: 'Tony', p1Role: 'Mesero del diner',
    p1Greeting: 'Welcome! ¿Cómo pides la cuenta o el menú con cortesía en inglés?',
    p1Questions: [
      { kind: 'choice', prompt: 'Excuse me, could I see the ___, please?', options: ['menu', 'kitchen', 'table'], answers: ['menu'], explanation: 'Menu es la carta de alimentos en un restaurante.' },
      { kind: 'choice', prompt: 'We are ready to pay. Can we have the ___, please?', options: ['check', 'plate', 'fork'], answers: ['check'], explanation: 'En EE. UU. se usa check (o bill en Reino Unido) para pedir la cuenta.' },
    ],
    p2Place: 'Barra de postres', p2Title: 'Ordenar con cortesía', p2Npc: 'Gina', p2Role: 'Chef de Chicago',
    p2Greeting: 'Usa I would like para pedir tu plato principal.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Me gustaría una sopa caliente, por favor».', options: ['a hot soup,', 'I would', 'please', 'like'], answers: ['I would like a hot soup, please'], explanation: 'I would like es la forma cortés estándar para pedir comida.' },
      { kind: 'input', prompt: 'Escribe la palabra en inglés para «postre» (dessert): What is for ___?', placeholder: 'dessert', answers: ['dessert'], explanation: 'Dessert (con doble s) significa postre; desert (una s) es desierto.' },
    ],
    portalId: 'chicago-to-loop', portalKind: 'Etapa 3 · Tren L', portalName: 'Subir al Loop Elevado', portalAction: 'Ir a la Estación del Loop',
    portalTitle: 'Sube a la Estación del Loop', portalDetail: 'Descubre los dos usos de do (verbo y auxiliar) en la Clase 23.', nextStageId: 'chicago-loop',
  },
  {
    id: 'chicago-loop', cityId: 'chicago', cityName: 'Chicago', cityOrder: 3, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Tren Elevado', name: 'Estación Elevada del Loop', shortLabel: 'Loop L-Train',
    subtitle: 'Aclara de una vez por todas cuándo do es verbo («hacer») y cuándo es auxiliar (Clase 23).',
    themeAccent: '#7fe8da', ambience: 'subway', backdrop: 'nyc-subway', x: 52, y: 43,
    lessonId: 'class-23', lessonNumber: 23, lessonBadge: 'Clase 23', lessonPlace: 'Andén del Loop',
    lessonTitle: 'Do como verbo principal y como auxiliar', videoId: 'fUQCdpecSnU',
    lessonQuote: '¿Por qué existe «What do you do?» con dos do? En la Clase 23 Miguel lo deja 100% claro.',
    topics: [
      ['Do auxiliar', 'No se traduce; solo abre preguntas y negaciones (Do you work?).'],
      ['Do verbo principal', 'Significa «hacer» (I do my homework · What do you do?).'],
      ['Juntos en una frase', 'En «What do you do?» el primero es auxiliar y el segundo es «hacer».'],
    ],
    ref: 'presentSimple',
    p1Place: 'Puerta del vagón', p1Title: 'Distinguir do auxiliar y verbo', p1Npc: 'Devon', p1Role: 'Pasajero del Loop',
    p1Greeting: 'Fíjate bien en qué posición va cada do en la pregunta.',
    p1Questions: [
      { kind: 'choice', prompt: 'What ___ you ___ on weekends?', options: ['do / do', 'are / do', 'does / does'], answers: ['do / do'], explanation: 'El primer do es auxiliar de pregunta y el segundo do es el verbo «hacer».' },
      { kind: 'choice', prompt: 'She ___ her English practice every night.', options: ['do', 'does', 'doing'], answers: ['does'], explanation: 'Como verbo principal con she, do cambia a does.' },
    ],
    p2Place: 'Mapa del tren', p2Title: 'Negaciones con don’t do', p2Npc: 'Rachel', p2Role: 'Estudiante en el tren',
    p2Greeting: 'Practica combinar don’t / doesn’t con el verbo principal do.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿A qué te dedicas? (What do you do?)».', options: ['you', 'do', 'What', 'do?'], answers: ['What do you do?'], explanation: 'What do you do? es la pregunta estándar para saber la ocupación de alguien.' },
      { kind: 'input', prompt: 'Completa: He doesn’t ___ his homework late.', placeholder: 'do', answers: ['do'], explanation: 'Después de doesn’t el verbo principal siempre vuelve a su forma base do.' },
    ],
    portalId: 'chicago-to-jazz', portalKind: 'Etapa 4 · Club de Jazz', portalName: 'Entrar al Club de Jazz', portalAction: 'Entrar al Club de Jazz',
    portalTitle: 'Entra al Green Mill Jazz Club', portalDetail: 'Aprende a pedir alimentos y bebidas en situaciones reales con la Clase 24.', nextStageId: 'chicago-jazz',
  },
  {
    id: 'chicago-jazz', cityId: 'chicago', cityName: 'Chicago', cityOrder: 4, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Club de Jazz', name: 'Green Mill Jazz Club', shortLabel: 'Club de Jazz',
    subtitle: 'Frases reales para pedir alimentos y bebidas sin nervios en la Clase 24.',
    themeAccent: '#ff9ec2', ambience: 'cafe', backdrop: 'nyc-cafe', x: 65, y: 76,
    lessonId: 'class-24', lessonNumber: 24, lessonBadge: 'Clase 24', lessonPlace: 'Escenario de Jazz',
    lessonTitle: 'Cómo pedir alimentos y bebidas en inglés', videoId: '0g96IfrZ2UQ',
    lessonQuote: 'Entre notas de saxofón practicas diálogos completos para pedir en restaurantes y cafés.',
    topics: [
      ['Can I have...? / Could I get...?', 'Fórmulas naturales que usan los nativos al pedir.'],
      ['For here or to go?', 'Comer aquí o para llevar — pregunta infaltable.'],
      ['Anything else?', 'Responde That’s all, thank you cuando termines tu pedido.'],
    ],
    ref: 'modals',
    p1Place: 'Mesa del saxofón', p1Title: 'Pedir bebidas con naturalidad', p1Npc: 'Miles', p1Role: 'Anfitrión del club',
    p1Greeting: 'Good evening! ¿Cómo pedirías agua y un sándwich aquí?',
    p1Questions: [
      { kind: 'choice', prompt: '___ I have a glass of water, please?', options: ['Can', 'Do', 'Am'], answers: ['Can'], explanation: 'Can I have...? o Could I have...? es ideal para pedir algo.' },
      { kind: 'choice', prompt: 'For here or ___?', options: ['to go', 'to going', 'for go'], answers: ['to go'], explanation: 'To go significa «para llevar» en inglés norteamericano.' },
    ],
    p2Place: 'Barra vintage', p2Title: 'Cerrar tu pedido', p2Npc: 'Nora', p2Role: 'Cantante de jazz',
    p2Greeting: 'Responde con seguridad cuando el mesero pregunta Anything else?',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Eso es todo, gracias».', options: ['thank you', 'all,', "That's"], answers: ["That's all, thank you", 'That’s all, thank you'], explanation: 'That’s all, thank you cierra cualquier pedido de forma amable.' },
      { kind: 'input', prompt: 'Completa la oferta cortés: Would you ___ some coffee?', placeholder: 'like', answers: ['like'], explanation: 'Would you like...? significa «¿Te gustaría...?».' },
    ],
    portalId: 'chicago-to-riverwalk', portalKind: 'Etapa 5 · Río', portalName: 'Salir al Riverwalk', portalAction: 'Salir al Riverwalk',
    portalTitle: 'Camina por el Chicago Riverwalk', portalDetail: 'Domina sustantivos contables e incontables en la Clase 25.', nextStageId: 'chicago-riverwalk',
  },
  {
    id: 'chicago-riverwalk', cityId: 'chicago', cityName: 'Chicago', cityOrder: 5, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Paseo del Río', name: 'Chicago Riverwalk', shortLabel: 'Riverwalk',
    subtitle: 'Distingue contables e incontables (how many / how much) junto al río iluminado (Clase 25).',
    themeAccent: '#9bf4e1', ambience: 'bay', backdrop: 'sf-bay', x: 71, y: 49,
    lessonId: 'class-25', lessonNumber: 25, lessonBadge: 'Clase 25', lessonPlace: 'Cafés del Río',
    lessonTitle: 'Sustantivos contables e incontables', videoId: 'lNU_LpOK-eo',
    lessonQuote: 'A lo largo del río aprendes por qué decimos many cups pero much water y much money.',
    topics: [
      ['Contables', 'Se pueden contar y tienen plural (two tickets, three apples → how many).'],
      ['Incontables', 'Líquidos, masas y conceptos (water, bread, money, information → how much).'],
      ['Trampa clásica', 'Money, bread e information son incontables en inglés (nunca llevan -s).'],
    ],
    ref: 'countable',
    p1Place: 'Kiosco del muelle', p1Title: 'How much vs. How many', p1Npc: 'Hannah', p1Role: 'Vendedora del Riverwalk',
    p1Greeting: '¿Se puede contar uno por uno? Esa es la pista para elegir many o much.',
    p1Questions: [
      { kind: 'choice', prompt: 'How ___ bridges are there in downtown Chicago?', options: ['much', 'many', 'any'], answers: ['many'], explanation: 'Bridges es contable plural, por eso usamos How many.' },
      { kind: 'choice', prompt: 'How ___ water do we need for the walk?', options: ['many', 'much', 'a'], answers: ['much'], explanation: 'Water es incontable, así que siempre usa How much.' },
    ],
    p2Place: 'Puente peatonal', p2Title: 'Evita errores con incontables', p2Npc: 'Leo', p2Role: 'Guía arquitectónico',
    p2Greeting: 'Cuidado con money e information: ¡en inglés son incontables!',
    p2Questions: [
      { kind: 'choice', prompt: 'How ___ money does the boat tour cost?', options: ['many', 'much', 'are'], answers: ['much'], explanation: 'Money es incontable en inglés, así que preguntamos How much money...?' },
      { kind: 'input', prompt: 'Completa con many o much: How ___ tickets did you buy?', placeholder: 'many', answers: ['many'], explanation: 'Tickets es contable plural → How many tickets.' },
    ],
    portalId: 'chicago-to-pier', portalKind: 'Etapa 6 · Final Chicago', portalName: 'Rueda de Navy Pier', portalAction: 'Ir a Navy Pier',
    portalTitle: 'Llega a la rueda de Navy Pier', portalDetail: 'Supera la Clase 26 frente al Lago Michigan y vuela a Los Ángeles.', nextStageId: 'chicago-pier',
  },
  {
    id: 'chicago-pier', cityId: 'chicago', cityName: 'Chicago', cityOrder: 6, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Muelle · Cierre Chicago', name: 'Navy Pier & Rueda Nocturna', shortLabel: 'Navy Pier',
    subtitle: 'Cierre de Chicago: integra cantidades, verbos y restaurante con la Clase 26 antes de volar a California.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 89.5, y: 31, isBoss: true,
    lessonId: 'class-26', lessonNumber: 26, lessonBadge: 'Clase 26', lessonPlace: 'Rueda de la Fortuna',
    lessonTitle: 'Práctica de cantidades y conversaciones reales', videoId: 'U4ZXb995VPk',
    lessonQuote: 'Desde la rueda de Navy Pier repasamos todo Chicago antes de despegar rumbo a Los Ángeles.',
    topics: [
      ['Contables en contexto', 'Combina a lot of, much y many en diálogos reales.'],
      ['Auxiliar do consolidado', 'Pregunta y responde con soltura en cualquier restaurante.'],
      ['Siguiente parada', 'Vuelo directo a la costa oeste: Los Ángeles, California.'],
    ],
    ref: 'countable',
    p1Place: 'Mirador del Lago', p1Title: 'A lot of, much y many', p1Npc: 'Chloe', p1Role: 'Operadora de la rueda',
    p1Greeting: 'A lot of funciona tanto con contables como con incontables.',
    p1Questions: [
      { kind: 'choice', prompt: 'There is ___ wind near Lake Michigan tonight.', options: ['many', 'a lot of', 'a'], answers: ['a lot of'], explanation: 'Wind es incontable; a lot of encaja perfecto en afirmativo.' },
      { kind: 'choice', prompt: 'Do we have ___ time before our flight?', options: ['many', 'much', 'few'], answers: ['much'], explanation: 'Time (tiempo) es incontable, así que usamos much.' },
    ],
    p2Place: 'Puerta al aeropuerto', p2Title: 'Pase de abordar a Los Ángeles', p2Npc: 'Miguel', p2Role: 'Cierre de Chicago',
    p2Greeting: 'Demuestra tu dominio del bloque de Chicago y despega a Hollywood.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Cuántas horas dura el vuelo?».', options: ['hours', 'many', 'is', 'How', 'the flight?'], answers: ['How many hours is the flight?'], explanation: 'Hours es contable plural → How many hours.' },
      { kind: 'input', prompt: 'Completa: Can I ___ (pedir/tener) a coffee to go?', placeholder: 'have', answers: ['have', 'get'], explanation: 'Can I have / Can I get es la forma natural para pedir.' },
    ],
    portalId: 'depart-to-la', portalKind: 'Viajar · Ciudad 05', portalName: 'Vuelo a Los Ángeles', portalAction: 'Viajar a Los Ángeles',
    portalTitle: '¡Chicago completada! Viaja a Los Ángeles', portalDetail: 'Aterriza en California para explorar Hollywood y las Clases 27 a 33 + Examen 3.', nextStageId: 'la-sunset',
  },

  // ===================== CIUDAD 05 · LOS ÁNGELES (CLASES 27–33 + EXAMEN 3) =====================
  {
    id: 'la-sunset', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 1, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Café de Guionistas', name: 'Sunset Boulevard Café', shortLabel: 'Sunset Café',
    subtitle: 'Aterrizaste en Los Ángeles: domina it’s vs. its y la posesión en la Clase 27.',
    themeAccent: '#ffad7c', ambience: 'cafe', backdrop: 'nyc-cafe', x: 13, y: 47,
    lessonId: 'class-27', lessonNumber: 27, lessonBadge: 'Clase 27', lessonPlace: 'Café de Guionistas',
    lessonTitle: 'Diferencia entre it’s, its y posesión', videoId: 'QqfDEz3G3rA',
    lessonQuote: 'En Sunset Boulevard aclaramos uno de los detalles más importantes al escribir y hablar: it’s vs. its.',
    topics: [
      ['It’s = It is / It has', 'Con apóstrofo siempre es contracción (It’s a sunny day).'],
      ['Its = su (posesivo)', 'Sin apóstrofo indica posesión de una cosa o animal (its color).'],
      ['Posesión natural', 'Aplica posesión sin confundir sustantivos y pronombres.'],
    ],
    ref: 'pronouns',
    p1Place: 'Mesa del guion', p1Title: 'It’s vs. Its sin fallos', p1Npc: 'Dylan', p1Role: 'Guionista en Sunset',
    p1Greeting: 'Truco de oro: si puedes decir «it is», lleva apóstrofo (it’s).',
    p1Questions: [
      { kind: 'choice', prompt: '___ a famous cinema on Hollywood Boulevard.', options: ['Its', "It's", 'Is'], answers: ["It's"], explanation: 'Aquí equivale a «It is a famous cinema», por eso lleva apóstrofo: It’s.' },
      { kind: 'choice', prompt: 'I love Los Angeles and ___ warm nights.', options: ["it's", 'its', 'is'], answers: ['its'], explanation: 'Indica posesión («sus noches cálidas»), así que va sin apóstrofo: its.' },
    ],
    p2Place: 'Terraza de palmeras', p2Title: 'Aplicar posesión', p2Npc: 'Sofía', p2Role: 'Productora',
    p2Greeting: 'Completa estas dos líneas de nuestro guion en inglés.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Es tarde pero es divertido».', options: ['but', "it's", "It's", 'late', 'fun'], answers: ["It's late but it's fun"], explanation: 'Ambos casos contraen It is → It’s.' },
      { kind: 'input', prompt: 'Completa con its o it’s: The dog loves ___ new toy.', placeholder: 'its', answers: ['its'], explanation: 'Posesivo de animal/cosa → its sin apóstrofo.' },
    ],
    portalId: 'la-to-cinema', portalKind: 'Etapa 2 · Cine', portalName: 'Ir al Cine Hollywood', portalAction: 'Entrar al Cine Hollywood',
    portalTitle: 'Entra al Cine Clásico de Hollywood', portalDetail: 'Descubre los secretos de la Clase 28 bajo la marquesina brillante.', nextStageId: 'la-cinema',
  },
  {
    id: 'la-cinema', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 2, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Cine Clásico', name: 'Cine Clásico de Hollywood', shortLabel: 'Hollywood',
    subtitle: 'Vocabulario de cine, historias y estructuras esenciales con la Clase 28.',
    themeAccent: '#ff9ec2', ambience: 'hall', backdrop: 'nyc-grand-hall', x: 26.5, y: 48,
    lessonId: 'class-28', lessonNumber: 28, lessonBadge: 'Clase 28', lessonPlace: 'Sala Principal',
    lessonTitle: 'Expresar gustos, preferencias y rutinas', videoId: 'Ie5cRxGQd1U',
    lessonQuote: 'Dentro del cine de Hollywood practicamos cómo opinar sobre películas y actividades con naturalidad.',
    topics: [
      ['Like / Love / Hate + -ing', 'I love watching movies · She likes reading scripts.'],
      ['Comparar gustos', 'Usa prefer A to B para hablar de tus favoritos.'],
      ['Pronunciación natural', 'Escucha cómo suenan las terminaciones -ing al hablar rápido.'],
    ],
    ref: 'verbs',
    p1Place: 'Taquilla iluminada', p1Title: 'Hablar de gustos en el cine', p1Npc: 'Lucas', p1Role: 'Taquillero',
    p1Greeting: 'Después de like, love o enjoy podemos usar un verbo terminado en -ing.',
    p1Questions: [
      { kind: 'choice', prompt: 'I really enjoy ___ movies in English.', options: ['watch', 'watching', 'watched'], answers: ['watching'], explanation: 'Después de enjoy siempre usamos verbo con -ing.' },
      { kind: 'choice', prompt: 'She loves ___ to music on the beach.', options: ['listening', 'listen', 'listens'], answers: ['listening'], explanation: 'Love + verbo-ing expresa una actividad que disfrutas.' },
    ],
    p2Place: 'Alfombra roja', p2Title: 'Opiniones de película', p2Npc: 'Elena', p2Role: 'Crítica de cine',
    p2Greeting: 'Cuéntame qué tipo de historias prefieres ver.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Nos encanta aprender inglés juntos».', options: ['learning', 'We', 'together', 'love', 'English'], answers: ['We love learning English together'], explanation: 'Sujeto + love + verbo-ing (learning) + complemento.' },
      { kind: 'input', prompt: 'Completa con -ing: They like ___ (travel) across California.', placeholder: 'traveling', answers: ['traveling', 'travelling'], explanation: 'Like + traveling / travelling expresa gusto por viajar.' },
    ],
    portalId: 'la-to-studio', portalKind: 'Etapa 3 · Estudio', portalName: 'Ir al Estudio de Cine', portalAction: 'Entrar al Estudio de Cine',
    portalTitle: 'Cruza las puertas del Estudio de Cine', portalDetail: 'Entra al set de grabación para practicar la Clase 29.', nextStageId: 'la-studio',
  },
  {
    id: 'la-studio', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 3, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Set de Grabación', name: 'Estudios de Cine LA', shortLabel: 'Estudios',
    subtitle: 'En el set de grabación dominamos imperativos, instrucciones y peticiones (Clase 29).',
    themeAccent: '#7fe8da', ambience: 'subway', backdrop: 'nyc-subway', x: 46, y: 47,
    lessonId: 'class-29', lessonNumber: 29, lessonBadge: 'Clase 29', lessonPlace: 'Set 04',
    lessonTitle: 'Instrucciones, imperativos y peticiones', videoId: 'ewKBaCEMc9k',
    lessonQuote: '¡Luces, cámara, acción! En la Clase 29 aprendes a dar indicaciones y responder rápido.',
    topics: [
      ['Imperativo afirmativo', 'Empieza directo con el verbo base: Listen carefully · Open the door.'],
      ['Imperativo negativo', 'Usa Don’t + verbo base: Don’t worry · Don’t forget.'],
      ['Suavizar con please', 'Añade please o Let’s para sonar cercano y colaborativo.'],
    ],
    ref: 'verbs',
    p1Place: 'Silla del director', p1Title: 'Dar indicaciones en el set', p1Npc: 'Marcus', p1Role: 'Director de cine',
    p1Greeting: 'En inglés los imperativos nunca llevan sujeto al inicio.',
    p1Questions: [
      { kind: 'choice', prompt: '___ worry, we can try that scene again.', options: ['Not', "Don't", "Doesn't"], answers: ["Don't"], explanation: 'Para negar una orden o consejo usamos siempre Don’t + verbo base.' },
      { kind: 'choice', prompt: '___ practice our lines before filming!', options: ["Let's", 'Let', 'We let'], answers: ["Let's"], explanation: 'Let’s + verbo base propone hacer algo juntos («Practiquemos...»).' },
    ],
    p2Place: 'Cabina de audio', p2Title: 'Indicaciones claras', p2Npc: 'Zoe', p2Role: 'Ingeniera de sonido',
    p2Greeting: 'Arma una instrucción clara para el equipo.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Escucha con atención y repite».', options: ['and', 'Listen', 'repeat', 'carefully'], answers: ['Listen carefully and repeat'], explanation: 'Imperativo directo con verbos en forma base.' },
      { kind: 'input', prompt: 'Completa el imperativo negativo: ___ forget your script!', placeholder: "Don't", answers: ["Don't", 'Do not'], explanation: 'Don’t forget significa «No olvides».' },
    ],
    portalId: 'la-to-beverly', portalKind: 'Etapa 4 · Bulevar', portalName: 'Salir a Beverly', portalAction: 'Ir a Beverly Boulevard',
    portalTitle: 'Sal al bulevar de Beverly', portalDetail: 'Pasea por las tiendas nocturnas para dominar la Clase 30.', nextStageId: 'la-beverly',
  },
  {
    id: 'la-beverly', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 4, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Bulevar Comercial', name: 'Boutiques de Beverly', shortLabel: 'Beverly',
    subtitle: 'Compara cosas y lugares usando comparativos (-er / more) en la Clase 30.',
    themeAccent: '#ffd47c', ambience: 'soho', backdrop: 'nyc-soho', x: 49, y: 75,
    lessonId: 'class-30', lessonNumber: 30, lessonBadge: 'Clase 30', lessonPlace: 'Bulevar de Palmeras',
    lessonTitle: 'Comparativos y descripciones urbanas', videoId: 'Vd4G5qD1hSw',
    lessonQuote: 'En Beverly aprendemos a comparar precios, tamaños y ciudades usando -er y more... than.',
    topics: [
      ['Adjetivos cortos', 'Añaden -er + than (bigger than, faster than, warmer than).'],
      ['Adjetivos largos', 'Usan more + adjetivo + than (more expensive than).'],
      ['Irregulares clave', 'good → better · bad → worse.'],
    ],
    ref: 'adverbs',
    p1Place: 'Escaparate dorado', p1Title: 'Comparar opciones', p1Npc: 'Chloe', p1Role: 'Asesora de tienda',
    p1Greeting: 'Recuerda: con adjetivos cortos usamos -er; con largos usamos more.',
    p1Questions: [
      { kind: 'choice', prompt: 'Los Angeles is ___ than Toronto in winter.', options: ['warm', 'warmer', 'more warm'], answers: ['warmer'], explanation: 'Warm es un adjetivo corto de 1 sílaba → warmer than.' },
      { kind: 'choice', prompt: 'This jacket is ___ than the blue one.', options: ['expensiver', 'more expensive', 'most expensive'], answers: ['more expensive'], explanation: 'Expensive es un adjetivo largo → more expensive than.' },
    ],
    p2Place: 'Esquina del bulevar', p2Title: 'Irregulares better y worse', p2Npc: 'Leo', p2Role: 'Diseñador',
    p2Greeting: 'Nunca digas «more good»: ¡usa better!',
    p2Questions: [
      { kind: 'choice', prompt: 'My English is getting ___ every week!', options: ['more good', 'gooder', 'better'], answers: ['better'], explanation: 'El comparativo irregular de good es siempre better.' },
      { kind: 'input', prompt: 'Completa la palabra «que» en comparaciones: This café is bigger ___ that one.', placeholder: 'than', answers: ['than'], explanation: 'Para comparar dos elementos siempre usamos than (no that).' },
    ],
    portalId: 'la-to-venice', portalKind: 'Etapa 5 · Canales', portalName: 'Canales de Venice', portalAction: 'Ir a Venice Canals',
    portalTitle: 'Pasea por los Canales de Venice', portalDetail: 'Cruza los puentes iluminados hacia la Clase 31.', nextStageId: 'la-venice',
  },
  {
    id: 'la-venice', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 5, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Canales Costeros', name: 'Canales de Venice', shortLabel: 'Venice',
    subtitle: 'Superlativos y expresiones de lugar junto a los puentes iluminados de Venice (Clase 31).',
    themeAccent: '#9bf4e1', ambience: 'park', backdrop: 'nyc-park', x: 67, y: 49,
    lessonId: 'class-31', lessonNumber: 31, lessonBadge: 'Clase 31', lessonPlace: 'Puente de Palmeras',
    lessonTitle: 'Superlativos y descripciones destacadas', videoId: '1H_mXl713jY',
    lessonQuote: 'Bajo las luces de Venice aprendemos a hablar de lo mejor y más grande con the -est y the most.',
    topics: [
      ['Adjetivos cortos', 'the + adjetivo-est (the biggest, the nicest, the warmest).'],
      ['Adjetivos largos', 'the most + adjetivo (the most beautiful sunset).'],
      ['Irregulares', 'good → the best · bad → the worst.'],
    ],
    ref: 'adverbs',
    p1Place: 'Puente del canal', p1Title: 'Usar the -est y the most', p1Npc: 'Maya', p1Role: 'Ciclista en Venice',
    p1Greeting: 'Con superlativos casi siempre ponemos the antes del adjetivo.',
    p1Questions: [
      { kind: 'choice', prompt: 'This is ___ best sunset in California!', options: ['a', 'the', 'most'], answers: ['the'], explanation: 'Los superlativos llevan el artículo the: the best.' },
      { kind: 'choice', prompt: 'Venice is one of the ___ interesting places here.', options: ['more', 'most', 'very'], answers: ['most'], explanation: 'Con adjetivos largos en superlativo usamos the most + adjetivo.' },
    ],
    p2Place: 'Muelle de madera', p2Title: 'Destacar lugares', p2Npc: 'Sam', p2Role: 'Fotógrafo costero',
    p2Greeting: 'Completa estas dos frases sobre tu viaje.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Este es el puente más bonito».', options: ['the', 'This is', 'bridge', 'prettiest'], answers: ['This is the prettiest bridge'], explanation: 'Pretty cambia la y por i + est: the prettiest.' },
      { kind: 'input', prompt: 'Escribe el superlativo de good (mejor): You are the ___!', placeholder: 'best', answers: ['best'], explanation: 'El superlativo irregular de good es best.' },
    ],
    portalId: 'la-to-melrose', portalKind: 'Etapa 6 · Tiendas', portalName: 'Calle Melrose', portalAction: 'Ir a Melrose Avenue',
    portalTitle: 'Explora Melrose Avenue', portalDetail: 'Domina there is y there are con la Clase 32.', nextStageId: 'la-melrose',
  },
  {
    id: 'la-melrose', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 6, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Calle de Tiendas', name: 'Melrose Avenue', shortLabel: 'Melrose',
    subtitle: 'Domina there is / there are en afirmativo, negativo y pregunta con la Clase 32.',
    themeAccent: '#ff9ec2', ambience: 'street', backdrop: 'nyc-street', x: 71, y: 77,
    lessonId: 'class-32', lessonNumber: 32, lessonBadge: 'Clase 32', lessonPlace: 'Tiendas de Melrose',
    lessonTitle: 'Cómo usar there is y there are', videoId: '68yOtRtsRsE',
    lessonQuote: 'Para decir «hay» en inglés no usamos have: en la Clase 32 dominamos there is y there are.',
    topics: [
      ['Singular e incontables', 'There is a bookstore · There is some coffee.'],
      ['Plural', 'There are many shops · Are there any cafés nearby?'],
      ['Error a evitar', 'Nunca digas «Have a shop here»; di «There is a shop here».'],
    ],
    ref: 'thereBe',
    p1Place: 'Tienda de música', p1Title: 'Elegir there is o there are', p1Npc: 'Alex', p1Role: 'Dueño de la tienda',
    p1Greeting: 'Mira si lo que sigue es singular o plural para acertar siempre.',
    p1Questions: [
      { kind: 'choice', prompt: '___ a cool record store on Melrose Avenue.', options: ['There are', 'There is', 'Have'], answers: ['There is'], explanation: 'Un solo objeto (a cool record store) siempre lleva There is.' },
      { kind: 'choice', prompt: '___ many neon signs along this street.', options: ['There is', 'There are', 'Is there'], answers: ['There are'], explanation: 'Para plurales (many neon signs) usamos There are.' },
    ],
    p2Place: 'Esquina de murales', p2Title: 'Preguntas y negaciones con there', p2Npc: 'Lucía', p2Role: 'Vecina de LA',
    p2Greeting: 'Invierte el orden para preguntar si hay algo cerca.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Hay una cafetería cerca de aquí?».', options: ['a coffee shop', 'near here?', 'there', 'Is'], answers: ['Is there a coffee shop near here?'], explanation: 'Para preguntar con singular invertimos a Is there...?' },
      { kind: 'input', prompt: 'Completa el negativo plural: There ___ (are not) any cars right now.', placeholder: "aren't", answers: ["aren't", 'are not'], explanation: 'El negativo plural es There are not / There aren’t.' },
    ],
    portalId: 'la-to-pier', portalKind: 'Etapa 7 · Examen 3', portalName: 'Santa Monica Pier', portalAction: 'Ir a Santa Monica Pier',
    portalTitle: 'Llega a Santa Monica Pier', portalDetail: 'Mira la Clase 33, haz el Examen 3 y sube por la costa a San Francisco.', nextStageId: 'la-pier',
  },
  {
    id: 'la-pier', cityId: 'la', cityName: 'Los Ángeles', cityOrder: 7, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Muelle · Examen 3', name: 'Santa Monica Pier', shortLabel: 'Examen 3',
    subtitle: 'Cierre de Los Ángeles: Clase 33 + Examen 3 oficial bajo la rueda iluminada del Pacífico.',
    themeAccent: '#ffd47c', ambience: 'bay', backdrop: 'sf-bay', x: 93, y: 27, isBoss: true,
    lessonId: 'class-33', lessonNumber: 33, lessonBadge: 'Clase 33', lessonPlace: 'Muelle del Pacífico',
    lessonTitle: 'Repaso integrador antes del Examen 3', videoId: 'gnug7gVdgWk',
    lessonQuote: 'En el muelle de Santa Mónica reunimos todo lo aprendido en Chicago y Los Ángeles antes del Examen 3.',
    topics: [
      ['Bloque 21–33', 'Do auxiliar, contables, comparativos, superlativos y there is/are.'],
      ['Confianza al hablar', 'Construye oraciones completas describiendo lugares y preferencias.'],
      ['Siguiente ciudad', 'Subimos por la costa de California hacia San Francisco.'],
    ],
    ref: 'thereBe',
    p1Place: 'Barandal del océano', p1Title: 'Repaso rápido en el muelle', p1Npc: 'Mateo', p1Role: 'Músico del muelle',
    p1Greeting: 'Un calentamiento rápido antes del Examen 3 con Miguel.',
    p1Questions: [
      { kind: 'choice', prompt: '___ a giant Ferris wheel at Santa Monica Pier.', options: ['There are', 'There is', 'It have'], answers: ['There is'], explanation: 'Singular (a giant Ferris wheel) → There is.' },
      { kind: 'choice', prompt: 'How ___ people are walking on the pier?', options: ['much', 'many', 'is'], answers: ['many'], explanation: 'People es contable plural → How many people.' },
    ],
    p2Place: 'Podio del Examen 3', p2Title: 'Prueba Integradora · Examen 3', p2Npc: 'Miguel', p2Role: 'Evaluación Clases 21–33',
    p2Greeting: 'Supera este reto integrador para subir rumbo a San Francisco.',
    p2Questions: [
      { kind: 'choice', prompt: 'This movie is ___ than the one we saw last week.', options: ['gooder', 'better', 'best'], answers: ['better'], explanation: 'Comparativo irregular de good → better than.' },
      { kind: 'choice', prompt: '___ forget to bring your jacket to San Francisco!', options: ['Not', "Don't", "Doesn't"], answers: ["Don't"], explanation: 'Imperativo negativo → Don’t + verbo base.' },
      { kind: 'input', prompt: 'Completa: I love California and ___ beaches.', placeholder: 'its', answers: ['its'], explanation: 'Posesivo de lugar/cosa sin apóstrofo: its.' },
    ],
    extraVideo: {
      id: 'exam-3-video', kind: 'Examen 3 · Video', badgeLabel: 'Examen 03', format: 'exam',
      placeName: 'Rueda del Examen', title: 'Examen 3 de Inglés con Miguel',
      videoId: 'ZcWZV7iaROc', required: true,
      greeting: 'Pon a prueba todo lo que llevas hasta la Clase 33 con el Examen 3 oficial dentro de GramLab.',
      topics: [
        ['Evaluación real', 'Mide tu progreso acumulado de las primeras 33 clases.'],
        ['Autocorrección', 'Anota cualquier estructura que dudes y consúltala en la Biblioteca.'],
        ['Recompensa', 'Desbloquea las 6 etapas del nuevo mapa expandido de San Francisco.'],
      ],
      ref: 'presentSimple',
    },
    portalId: 'depart-to-sf-coast', portalKind: 'Viajar · Ciudad 06', portalName: 'Ruta a San Francisco', portalAction: 'Viajar a San Francisco',
    portalTitle: '¡Los Ángeles completada! Viaja a San Francisco', portalDetail: 'Sube por la costa hacia el Golden Gate para las Clases 34 a 39.', nextStageId: 'sf-bay',
  },

  // ===================== CIUDAD 06 · SAN FRANCISCO EXPANDIDO (CLASES 34–39 + PRÁCTICAS 1–3) =====================
  {
    id: 'sf-bay', cityId: 'sf', cityName: 'San Francisco', cityOrder: 1, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Colina del Tranvía', name: 'Tranvía de Powell Street', shortLabel: 'Powell St.',
    subtitle: 'Bienvenido a San Francisco: arranca las Clases 34 a 39 en el giro del tranvía histórico.',
    themeAccent: '#ff9ec2', ambience: 'bay', backdrop: 'sf-bay', x: 12, y: 47,
    lessonId: 'class-34', lessonNumber: 34, lessonBadge: 'Clase 34', lessonPlace: 'Giro del Tranvía',
    lessonTitle: 'Verbos modales y expresiones de necesidad', videoId: 'V2ynDR3dww0',
    lessonQuote: 'Subiendo las colinas de San Francisco aprendemos a expresar consejos, deberes y necesidades.',
    topics: [
      ['Have to vs. Need to', 'Expresa obligaciones y necesidades cotidianas con precisión.'],
      ['Forma negativa', 'Don’t have to significa «no hace falta / no tienes que».'],
      ['Conversación de viaje', 'Útil para horarios, boletos y planes en la bahía.'],
    ],
    ref: 'modals',
    p1Place: 'Estación del tranvía', p1Title: 'Expresar obligaciones', p1Npc: 'Sofía', p1Role: 'Conductora del tranvía',
    p1Greeting: 'En tercera persona have to cambia a has to. ¡Probemos!',
    p1Questions: [
      { kind: 'choice', prompt: 'She ___ buy a ticket before boarding.', options: ['have to', 'has to', 'having to'], answers: ['has to'], explanation: 'Con she usamos has to + verbo base.' },
      { kind: 'choice', prompt: 'We ___ hurry; the next cable car leaves in ten minutes.', options: ['don’t have to', 'doesn’t have to', 'not have to'], answers: ['don’t have to'], explanation: 'Con we negamos usando don’t have to.' },
    ],
    p2Place: 'Mirador de la colina', p2Title: 'Planes en la bahía', p2Npc: 'Mateo', p2Role: 'Vecino de SF',
    p2Greeting: 'Arma frases claras sobre lo que necesitas hacer hoy.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Tengo que practicar inglés hoy».', options: ['practice', 'I', 'today', 'have to', 'English'], answers: ['I have to practice English today'], explanation: 'Sujeto + have to + verbo base + complemento.' },
      { kind: 'input', prompt: 'Completa: Do you ___ to go now?', placeholder: 'have', answers: ['have', 'need'], explanation: 'Después de Do usamos la forma base have o need.' },
    ],
    portalId: 'sf-to-bakery', portalKind: 'Etapa 2 · Interior', portalName: 'Panadería Victoriana', portalAction: 'Entrar a la Panadería',
    portalTitle: 'Entra a la Panadería Victoriana', portalDetail: 'Pasa a la panadería turquesa para la Clase 35 y la Práctica 1.', nextStageId: 'sf-bakery',
  },
  {
    id: 'sf-bakery', cityId: 'sf', cityName: 'San Francisco', cityOrder: 2, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Panadería', name: 'Panadería Victoriana SF', shortLabel: 'Panadería SF',
    subtitle: 'Dentro de la panadería turquesa: Clase 35 + Práctica Guiada 1 con Miguel.',
    themeAccent: '#7fe8da', ambience: 'bakery', backdrop: 'sf-bakery', x: 15, y: 76,
    lessonId: 'class-35', lessonNumber: 35, lessonBadge: 'Clase 35', lessonPlace: 'Mostrador Turquesa',
    lessonTitle: 'Construcción de frases y práctica aplicada', videoId: 'lFwZDgAt2wg',
    lessonQuote: 'Con pan recién horneado practicamos cómo unir verbos y expresiones en diálogos fluidos.',
    topics: [
      ['Estructuras en cadena', 'Verbo + to + infinitivo (want to try, need to buy, plan to visit).'],
      ['Fluidez oral', 'Evita pausas largas conectando frases cortas.'],
      ['Práctica extra incluida', 'Tienes la Práctica 1 oficial de Miguel disponible en esta misma etapa.'],
    ],
    ref: 'verbs',
    p1Place: 'Mesa del ventanal', p1Title: 'Verbo + to + infinitivo', p1Npc: 'Hannah', p1Role: 'Panadera de SF',
    p1Greeting: 'Recuerda poner to entre verbos como want, need o plan y el siguiente verbo.',
    p1Questions: [
      { kind: 'choice', prompt: 'I want ___ try the sourdough bread.', options: ['to', 'for', 'at'], answers: ['to'], explanation: 'Want siempre conecta con otro verbo usando to: want to try.' },
      { kind: 'choice', prompt: 'They plan ___ walk across the Golden Gate.', options: ['to', 'going', 'for'], answers: ['to'], explanation: 'Plan to + verbo base expresa una intención clara.' },
    ],
    p2Place: 'Barra de espresso', p2Title: 'Diálogo en la panadería', p2Npc: 'Miguel', p2Role: 'Consejo en SF',
    p2Greeting: 'Practica estas dos frases antes de salir a Painted Ladies.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Necesito comprar dos panes».', options: ['two loaves', 'I', 'to buy', 'need'], answers: ['I need to buy two loaves'], explanation: 'Need + to + verbo base (buy).' },
      { kind: 'input', prompt: 'Completa: She wants ___ (ver -> to see) the bay.', placeholder: 'to see', answers: ['to see'], explanation: 'Want + to + verbo base see.' },
    ],
    extraVideo: {
      id: 'practice-video-1', kind: '🎯 Práctica 1 · Video', badgeLabel: 'Práctica 01', format: 'class',
      placeName: 'Rincón de Práctica', title: 'Práctica 1 del Curso Básico con Miguel',
      videoId: '2aSsPR1Jemo',
      greeting: 'Sesión extra oficial de práctica guiada con Miguel para soltar la lengua en voz alta.',
      topics: [
        ['Práctica oral', 'Responde cada ejercicio antes de que aparezca la solución en pantalla.'],
        ['Refuerzo real', 'Ideal para consolidar rapidez mental sin traducir palabra por palabra.'],
      ],
      ref: 'presentSimple',
    },
    portalId: 'sf-to-painted', portalKind: 'Etapa 3 · Casas', portalName: 'Ir a Painted Ladies', portalAction: 'Ir a Painted Ladies',
    portalTitle: 'Camina hacia Painted Ladies', portalDetail: 'Sal al parque victoriano para aprender a dar consejos con should (Clase 36).', nextStageId: 'sf-painted',
  },
  {
    id: 'sf-painted', cityId: 'sf', cityName: 'San Francisco', cityOrder: 3, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Parque Victoriano', name: 'Painted Ladies & Fuente', shortLabel: 'Painted Ladies',
    subtitle: 'Aprende a dar consejos y recomendaciones usando should y shouldn’t en la Clase 36.',
    themeAccent: '#ffd47c', ambience: 'park', backdrop: 'nyc-park', x: 37, y: 43,
    lessonId: 'class-36', lessonNumber: 36, lessonBadge: 'Clase 36', lessonPlace: 'Alamo Square',
    lessonTitle: 'Cómo usar should y shouldn’t', videoId: 'TvdZtTs8gug',
    lessonQuote: 'Frente a las casas victorianas aprendes should para recomendar y dar buenos consejos.',
    topics: [
      ['Should = deberías', 'Siempre seguido del verbo base sin to: You should bring a jacket.'],
      ['Shouldn’t', 'Para aconsejar no hacer algo: You shouldn’t miss Chinatown.'],
      ['Preguntas', 'Should I take the cable car? — Yes, you should.'],
    ],
    ref: 'modals',
    p1Place: 'Banca de la fuente', p1Title: 'Dar recomendaciones', p1Npc: 'Clara', p1Role: 'Fotógrafa en Alamo Square',
    p1Greeting: 'En San Francisco refresca de noche. ¡Dame consejos con should!',
    p1Questions: [
      { kind: 'choice', prompt: 'It’s chilly tonight. You ___ wear a sweater.', options: ['should', 'should to', 'shoulds'], answers: ['should'], explanation: 'Should es modal invariable y nunca lleva to ni -s.' },
      { kind: 'choice', prompt: 'You ___ go to bed too late before your trip.', options: ["shouldn't", "don't should", 'not should'], answers: ["shouldn't"], explanation: 'La forma negativa directa es should not / shouldn’t.' },
    ],
    p2Place: 'Mirador victoriano', p2Title: 'Pedir consejo', p2Npc: 'Daniel', p2Role: 'Guía turístico',
    p2Greeting: 'Pregunta qué deberías hacer usando Should I...?',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Deberíamos caminar al muelle?».', options: ['walk', 'Should', 'to the pier?', 'we'], answers: ['Should we walk to the pier?'], explanation: 'En preguntas con should, el modal va primero.' },
      { kind: 'input', prompt: 'Completa el consejo: You ___ visit Chinatown tonight.', placeholder: 'should', answers: ['should'], explanation: 'Should + verbo base visit recomienda una visita.' },
    ],
    portalId: 'sf-to-chinatown', portalKind: 'Etapa 4 · Barrio', portalName: 'Puerta de Chinatown', portalAction: 'Entrar a Chinatown',
    portalTitle: 'Cruza la Puerta de Chinatown', portalDetail: 'Entra bajo los faroles rojos para dominar ever y never (Clase 37).', nextStageId: 'sf-chinatown',
  },
  {
    id: 'sf-chinatown', cityId: 'sf', cityName: 'San Francisco', cityOrder: 4, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Barrio de Faroles', name: 'Puerta de Chinatown', shortLabel: 'Chinatown',
    subtitle: 'Domina ever y never para hablar de experiencias de vida en la Clase 37 + Práctica 2.',
    themeAccent: '#ff9ec2', ambience: 'soho', backdrop: 'nyc-soho', x: 59, y: 53,
    lessonId: 'class-37', lessonNumber: 37, lessonBadge: 'Clase 37', lessonPlace: 'Arco de Faroles',
    lessonTitle: 'Experiencias con ever y never', videoId: 'E6ihpYtHZRU',
    lessonQuote: 'Bajo los faroles de Chinatown preguntas por experiencias inolvidables usando Have you ever...?',
    topics: [
      ['Ever = alguna vez', 'Se usa en preguntas: Have you ever eaten dim sum?'],
      ['Never = nunca', 'Ya es negativo por sí mismo: I have never been there (sin not).'],
      ['Práctica 2 incluida', 'Refuerza con el video oficial de la Práctica 2 aquí mismo.'],
    ],
    ref: 'everNever',
    p1Place: 'Casa de té de faroles', p1Title: 'Preguntar con ever', p1Npc: 'Mei', p1Role: 'Anfitriona de té',
    p1Greeting: 'Pregunta a tus amigos qué lugares han conocido con Have you ever...?',
    p1Questions: [
      { kind: 'choice', prompt: 'Have you ___ visited San Francisco before?', options: ['never', 'ever', 'yet'], answers: ['ever'], explanation: 'En preguntas de experiencia usamos ever («alguna vez»).' },
      { kind: 'choice', prompt: 'I have ___ seen such bright lanterns!', options: ['ever', 'never', 'not never'], answers: ['never'], explanation: 'Never ya niega la oración, así que no se combina con not.' },
    ],
    p2Place: 'Tienda de faroles', p2Title: 'Contar experiencias', p2Npc: 'Kenji', p2Role: 'Artesano',
    p2Greeting: 'Coloca never entre have/has y el participio.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Nunca he probado este té».', options: ['tried', 'I have', 'this tea', 'never'], answers: ['I have never tried this tea'], explanation: 'Never siempre va justo después de have/has.' },
      { kind: 'input', prompt: 'Completa la pregunta: Have you ___ tried dumplings?', placeholder: 'ever', answers: ['ever'], explanation: 'Ever acompaña preguntas de experiencia en presente perfecto.' },
    ],
    extraVideo: {
      id: 'practice-video-2', kind: '🎯 Práctica 2 · Video', badgeLabel: 'Práctica 02', format: 'class',
      placeName: 'Plaza de Faroles', title: 'Práctica 2 del Curso Básico con Miguel',
      videoId: 'fylwbhuAiuY',
      greeting: 'Entrena tu oído y agilidad con la Práctica 2 oficial del curso básico.',
      topics: [
        ['Repaso activo', 'Combina modales, consejos y experiencias de vida en inglés.'],
        ['Respuestas en voz alta', 'Habla mientras pausas el video para ganar reflejos reales.'],
      ],
      ref: 'everNever',
    },
    portalId: 'sf-to-wharf', portalKind: 'Etapa 5 · Muelle', portalName: 'Ir a Fisherman’s Wharf', portalAction: 'Ir a Fisherman’s Wharf',
    portalTitle: 'Camina hacia Fisherman’s Wharf', portalDetail: 'Baja al muelle iluminado para dominar el participio pasado (Clase 38).', nextStageId: 'sf-wharf',
  },
  {
    id: 'sf-wharf', cityId: 'sf', cityName: 'San Francisco', cityOrder: 5, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Muelle Pesquero', name: 'Fisherman’s Wharf', shortLabel: 'Wharf',
    subtitle: 'Entiende el participio pasado y la estructura completa del presente perfecto (Clase 38).',
    themeAccent: '#7fe8da', ambience: 'bay', backdrop: 'nyc-midtown', x: 81, y: 51,
    lessonId: 'class-38', lessonNumber: 38, lessonBadge: 'Clase 38', lessonPlace: 'Muelle 39',
    lessonTitle: 'Participio pasado y presente perfecto', videoId: 'BEr3FKsPL4g',
    lessonQuote: 'En el muelle dominas la fórmula clave del inglés intermedio: have/has + participio pasado.',
    topics: [
      ['Fórmula del presente perfecto', 'Sujeto + have / has + participio (I have visited · She has seen).'],
      ['Tercera columna de verbos', 'go→gone, see→seen, eat→eaten, write→written.'],
      ['Puente pasado-presente', 'Conecta experiencias pasadas con el momento actual.'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Restaurante del muelle', p1Title: 'Have vs. Has + participio', p1Npc: 'Marco', p1Role: 'Marinero del muelle',
    p1Greeting: 'Recuerda usar has con he/she/it y la tercera columna en irregulares.',
    p1Questions: [
      { kind: 'choice', prompt: 'She ___ visited five cities so far.', options: ['have', 'has', 'is'], answers: ['has'], explanation: 'Con she el auxiliar del presente perfecto es has.' },
      { kind: 'choice', prompt: 'We have ___ the Golden Gate Bridge!', options: ['see', 'saw', 'seen'], answers: ['seen'], explanation: 'El participio pasado de see es seen (see - saw - seen).' },
    ],
    p2Place: 'Faro del muelle', p2Title: 'Irregulares en participio', p2Npc: 'Nora', p2Role: 'Viajera',
    p2Greeting: 'Practica los participios más usados en conversación.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «He escrito muchas notas».', options: ['written', 'many notes', 'I', 'have'], answers: ['I have written many notes'], explanation: 'Sujeto + have + participio irregular (written).' },
      { kind: 'input', prompt: 'Escribe el participio de eat (comido): Have you ___ clam chowder?', placeholder: 'eaten', answers: ['eaten'], explanation: 'Eat - ate - eaten.' },
    ],
    portalId: 'sf-to-goldengate', portalKind: 'Etapa 6 · Final SF', portalName: 'Mirador Golden Gate', portalAction: 'Ir al Mirador Golden Gate',
    portalTitle: 'Sube al Mirador del Golden Gate', portalDetail: 'Supera la Clase 39 + Práctica 3 para viajar al norte rumbo a Vancouver.', nextStageId: 'sf-goldengate',
  },
  {
    id: 'sf-goldengate', cityId: 'sf', cityName: 'San Francisco', cityOrder: 6, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Mirador · Cierre SF', name: 'Faro y Mirador Golden Gate', shortLabel: 'Golden Gate',
    subtitle: 'Cierre de San Francisco: vocabulario esencial (Clase 39) + Práctica 3 antes de subir a Vancouver.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 80.5, y: 29, isBoss: true,
    lessonId: 'class-39', lessonNumber: 39, lessonBadge: 'Clase 39', lessonPlace: 'Faro de la Bahía',
    lessonTitle: 'Vocabulario clave y cierre de San Francisco', videoId: 'nfd97gBmgdY',
    lessonQuote: 'Frente al Golden Gate ampliamos tu vocabulario activo para seguir hacia el Pacífico canadiense.',
    topics: [
      ['Vocabulario en contexto', 'Aprende palabras dentro de frases completas, nunca aisladas.'],
      ['Presente perfecto en uso', 'Resume lo que ya has logrado en tu recorrido.'],
      ['Práctica 3 incluida', 'Desbloquea tu vuelo costero hacia Vancouver, Canadá.'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Telescopio del puente', p1Title: 'Consolidar el presente perfecto', p1Npc: 'Elena', p1Role: 'Guardaparques',
    p1Greeting: 'Antes de volar a Vancouver, confirma estos participios.',
    p1Questions: [
      { kind: 'choice', prompt: 'Have you ___ your bags for Vancouver?', options: ['pack', 'packed', 'packing'], answers: ['packed'], explanation: 'Verbo regular en participio → packed.' },
      { kind: 'choice', prompt: 'He has ___ English for three months.', options: ['studied', 'study', 'studying'], answers: ['studied'], explanation: 'Has + participio pasado studied.' },
    ],
    p2Place: 'Faro costero', p2Title: 'Pase de abordar a Vancouver', p2Npc: 'Miguel', p2Role: 'Cierre de San Francisco',
    p2Greeting: '¡Gran trabajo en California! Dos preguntas y nos vamos a Vancouver.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Hemos aprendido muchísimo en California».', options: ['a lot', 'in California', 'We have', 'learned'], answers: ['We have learned a lot in California'], explanation: 'We have + learned + complemento.' },
      { kind: 'input', prompt: 'Completa: You ___ (deberías) take a photo of the bridge!', placeholder: 'should', answers: ['should'], explanation: 'Should expresa una recomendación amistosa.' },
    ],
    extraVideo: {
      id: 'practice-video-3', kind: '🎯 Práctica 3 · Video', badgeLabel: 'Práctica 03', format: 'class',
      placeName: 'Mirador de Práctica', title: 'Práctica 3 del Curso Básico con Miguel',
      videoId: 'xG7VsFXPRas',
      greeting: 'Tercera práctica guiada oficial con Miguel para asegurar todo antes de volar a Vancouver.',
      topics: [
        ['Práctica integradora', 'Une presente perfecto, should y vocabulario de las Clases 34–39.'],
        ['Fluidez real', 'Intenta responder cada frase en menos de 3 segundos.'],
      ],
      ref: 'presentPerfect',
    },
    portalId: 'depart-to-vancouver', portalKind: 'Viajar · Ciudad 07', portalName: 'Vuelo a Vancouver', portalAction: 'Viajar a Vancouver',
    portalTitle: '¡San Francisco completada! Viaja a Vancouver', portalDetail: 'Sube por la costa del Pacífico hacia Vancouver para las Clases 40 a 46.', nextStageId: 'vancouver-gastown',
  },

  // ===================== CIUDAD 07 · VANCOUVER (CLASES 40–46) =====================
  {
    id: 'vancouver-gastown', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 1, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Barrio Histórico', name: 'Calle de Ladrillo Gastown', shortLabel: 'Gastown',
    subtitle: 'Bienvenido a Vancouver: domina how long, for y since con presente perfecto (Clase 40).',
    themeAccent: '#9bf4e1', ambience: 'soho', backdrop: 'nyc-soho', x: 16, y: 48,
    lessonId: 'class-40', lessonNumber: 40, lessonBadge: 'Clase 40', lessonPlace: 'Reloj de Vapor',
    lessonTitle: 'Presente perfecto: How long, for y since', videoId: 'zJt_BqfwU34',
    lessonQuote: 'Junto al reloj de vapor de Gastown aprendes a decir cuánto tiempo llevas haciendo algo.',
    topics: [
      ['How long have you...?', 'Pregunta la duración de una acción que empezó atrás y continúa.'],
      ['For = duración', 'for two weeks, for three years, for a long time.'],
      ['Since = punto de inicio', 'since Monday, since 2024, since January.'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Reloj de vapor', p1Title: 'For vs. Since', p1Npc: 'Liam', p1Role: 'Relojero de Gastown',
    p1Greeting: 'Si es cantidad de tiempo usa for; si es la fecha de inicio usa since.',
    p1Questions: [
      { kind: 'choice', prompt: 'I have studied English ___ six months.', options: ['since', 'for', 'from'], answers: ['for'], explanation: 'Six months es una duración total → for.' },
      { kind: 'choice', prompt: 'She has lived in Vancouver ___ 2021.', options: ['for', 'since', 'at'], answers: ['since'], explanation: '2021 es un punto de inicio exacto → since.' },
    ],
    p2Place: 'Café adoquinado', p2Title: 'Preguntar con How long', p2Npc: 'Maya', p2Role: 'Arquitecta',
    p2Greeting: 'Pregunta cuánto tiempo lleva alguien viviendo aquí.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Cuánto tiempo llevas aquí?».', options: ['been', 'have you', 'here?', 'How long'], answers: ['How long have you been here?'], explanation: 'How long + have/has + sujeto + participio (been).' },
      { kind: 'input', prompt: 'Completa con for o since: We have known Miguel ___ last year.', placeholder: 'since', answers: ['since'], explanation: 'Last year marca el punto de inicio → since.' },
    ],
    portalId: 'van-to-library', portalKind: 'Etapa 2 · Biblioteca', portalName: 'Biblioteca del Pacífico', portalAction: 'Entrar a la Biblioteca',
    portalTitle: 'Entra a la Biblioteca de Cristal', portalDetail: 'Cruza las puertas iluminadas hacia la Clase 41.', nextStageId: 'vancouver-library',
  },
  {
    id: 'vancouver-library', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 2, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Biblioteca', name: 'Biblioteca de Cristal', shortLabel: 'Biblioteca',
    subtitle: 'Afina diferencias entre pasado simple y presente perfecto en la Clase 41.',
    themeAccent: '#7fe8da', ambience: 'hall', backdrop: 'nyc-grand-hall', x: 44, y: 49,
    lessonId: 'class-41', lessonNumber: 41, lessonBadge: 'Clase 41', lessonPlace: 'Atrio de Lectura',
    lessonTitle: 'Pasado simple vs. Presente perfecto', videoId: '7xIgjz12C6o',
    lessonQuote: 'Aquí resuelves una de las dudas más famosas del inglés: ¿cuándo uso went y cuándo have gone?',
    topics: [
      ['Tiempo terminado → Pasado simple', 'Yesterday, last year, in 2020 siempre piden pasado simple.'],
      ['Sin fecha exacta → Presente perfecto', 'Experiencias o hechos con impacto hoy (I have visited Canada).'],
      ['Regla rápida', 'Si dices CUÁNDO ocurrió con fecha cerrada, usa pasado simple.'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Sala de lectura', p1Title: 'Elegir el tiempo correcto', p1Npc: 'Dr. Chen', p1Role: 'Bibliotecario',
    p1Greeting: 'Busca pistas de tiempo como yesterday para saber si va pasado simple.',
    p1Questions: [
      { kind: 'choice', prompt: 'I ___ to New York last year.', options: ['have gone', 'went', 'have been'], answers: ['went'], explanation: 'Last year es un tiempo terminado → pasado simple (went).' },
      { kind: 'choice', prompt: 'I ___ visited three Canadian cities in my life.', options: ['did', 'have', 'was'], answers: ['have'], explanation: 'Experiencia abierta sin fecha cerrada → presente perfecto (have visited).' },
    ],
    p2Place: 'Mesa de estudio', p2Title: 'Contraste práctico', p2Npc: 'Claire', p2Role: 'Investigadora',
    p2Greeting: 'Distingue acciones cerradas de experiencias abiertas.',
    p2Questions: [
      { kind: 'choice', prompt: 'Did you ___ the library yesterday?', options: ['visited', 'visit', 'have visited'], answers: ['visit'], explanation: 'Yesterday + Did → verbo base visit.' },
      { kind: 'input', prompt: 'Completa en presente perfecto: She has ___ (ver -> seen) the mountains.', placeholder: 'seen', answers: ['seen'], explanation: 'Has + participio pasado seen.' },
    ],
    portalId: 'van-to-downtown', portalKind: 'Etapa 3 · Avenida', portalName: 'Centro de Vancouver', portalAction: 'Salir al Centro',
    portalTitle: 'Sal a la Avenida del Centro', portalDetail: 'Recorre las luces de Vancouver para la Clase 42.', nextStageId: 'vancouver-downtown',
  },
  {
    id: 'vancouver-downtown', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 3, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Avenida Nocturna', name: 'Centro de Vancouver', shortLabel: 'Downtown',
    subtitle: 'Mejora tu expresión de ideas, tiempos compuestos y vocabulario con la Clase 42.',
    themeAccent: '#ffad7c', ambience: 'street', backdrop: 'nyc-midtown', x: 49, y: 75,
    lessonId: 'class-42', lessonNumber: 42, lessonBadge: 'Clase 42', lessonPlace: 'Cruce Principal',
    lessonTitle: 'Expresiones clave con presente perfecto', videoId: 'IEk0RVwMZdw',
    lessonQuote: 'Seguimos consolidando el presente perfecto con expresiones muy usadas por hablantes nativos.',
    topics: [
      ['Just = acabar de', 'I have just arrived in Vancouver (acabo de llegar).'],
      ['Contracciones', 'I’ve, you’ve, she’s (= she has), we’ve.'],
      ['Práctica hablada', 'Escucha cómo suena I’ve just en conversación rápida.'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Esquina del reloj', p1Title: 'Usar just correctamente', p1Npc: 'Noah', p1Role: 'Guía local',
    p1Greeting: 'Just va justo entre have/has y el participio para decir «acabar de».',
    p1Questions: [
      { kind: 'choice', prompt: 'We have ___ finished our English lesson!', options: ['just', 'since', 'ago'], answers: ['just'], explanation: 'Have just + participio significa «acabar de hacer algo».' },
      { kind: 'order', prompt: 'Ordena «Ella acaba de llegar».', options: ['arrived', 'She', 'just', 'has'], answers: ['She has just arrived'], explanation: 'Just se coloca entre has y arrived.' },
    ],
    p2Place: 'Café de la esquina', p2Title: 'Contracciones naturales', p2Npc: 'Emma', p2Role: 'Barista',
    p2Greeting: 'Reconoce contracciones como I’ve y We’ve.',
    p2Questions: [
      { kind: 'choice', prompt: '___ never seen mountains so close to the ocean.', options: ["I've", "I'm", "I'll"], answers: ["I've"], explanation: 'I’ve contrae I have antes de never seen.' },
      { kind: 'input', prompt: 'Completa «acabo de»: I have ___ ordered coffee.', placeholder: 'just', answers: ['just'], explanation: 'I have just ordered significa «Acabo de pedir».' },
    ],
    portalId: 'van-to-granville', portalKind: 'Etapa 4 · Mercado', portalName: 'Granville Island', portalAction: 'Ir a Granville Island',
    portalTitle: 'Cruza a Granville Island Market', portalDetail: 'Entra al mercado de madera para dominar already y yet (Clase 43).', nextStageId: 'vancouver-granville',
  },
  {
    id: 'vancouver-granville', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 4, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Interior · Mercado', name: 'Granville Island Market', shortLabel: 'Granville',
    subtitle: 'Domina already («ya») y yet («todavía / ya en preguntas») en la Clase 43.',
    themeAccent: '#ffd47c', ambience: 'bakery', backdrop: 'sf-bakery', x: 63, y: 49,
    lessonId: 'class-43', lessonNumber: 43, lessonBadge: 'Clase 43', lessonPlace: 'Mercado de Madera',
    lessonTitle: 'Diferencia entre already y yet', videoId: '6_13hFSPUTQ',
    lessonQuote: 'En Granville Island aprendes a usar already y yet en la posición exacta de cada frase.',
    topics: [
      ['Already = ya (afirmativo)', 'Va entre have/has y el participio: I have already eaten.'],
      ['Yet = todavía no (negativo)', 'Va siempre al final: I haven’t visited Capilano yet.'],
      ['Yet = ya (en preguntas)', 'Have you finished yet?'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Puesto artesanal', p1Title: 'Already vs. Yet', p1Npc: 'Olivia', p1Role: 'Artesana local',
    p1Greeting: '¿Es afirmación o es pregunta/negación? Eso decide entre already y yet.',
    p1Questions: [
      { kind: 'choice', prompt: 'I have ___ bought souvenirs for my family.', options: ['yet', 'already', 'still'], answers: ['already'], explanation: 'Already significa «ya» en oraciones afirmativas.' },
      { kind: 'choice', prompt: 'Have you tried maple syrup ___?', options: ['already', 'yet', 'since'], answers: ['yet'], explanation: 'Yet al final de una pregunta significa «¿ya...?».' },
    ],
    p2Place: 'Muelle del mercado', p2Title: 'Negaciones con yet', p2Npc: 'Owen', p2Role: 'Panadero',
    p2Greeting: 'Coloca yet al final de las oraciones negativas.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Todavía no hemos almorzado».', options: ["haven't", 'yet', 'We', 'eaten lunch'], answers: ["We haven't eaten lunch yet"], explanation: 'Yet va siempre al final de la negación.' },
      { kind: 'input', prompt: 'Completa al final de la frase: She hasn’t arrived ___.', placeholder: 'yet', answers: ['yet'], explanation: 'En negaciones de presente perfecto usamos yet al final.' },
    ],
    portalId: 'van-to-waterfront', portalKind: 'Etapa 5 · Malecón', portalName: 'Malecón Waterfront', portalAction: 'Ir al Malecón',
    portalTitle: 'Pasea por el Malecón Waterfront', portalDetail: 'Aprende todos los usos de still («todavía / aún») en la Clase 44.', nextStageId: 'vancouver-waterfront',
  },
  {
    id: 'vancouver-waterfront', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 5, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Malecón Costero', name: 'Malecón Waterfront', shortLabel: 'Waterfront',
    subtitle: 'Distingue still de yet y already mirando las luces del puerto (Clase 44).',
    themeAccent: '#9bf4e1', ambience: 'bay', backdrop: 'sf-bay', x: 70, y: 77,
    lessonId: 'class-44', lessonNumber: 44, lessonBadge: 'Clase 44', lessonPlace: 'Muelle del Puerto',
    lessonTitle: 'Cómo usar still en inglés', videoId: 'n-rmnU7lztY',
    lessonQuote: 'Con la Clase 44 de Miguel sabes exactamente dónde colocar still cuando algo sigue ocurriendo.',
    topics: [
      ['Still = todavía continúa', 'Se usa para situaciones que siguen activas ahora mismo.'],
      ['Posición clave', 'Antes del verbo principal (I still live here), pero después de to be (It is still raining).'],
      ['Still vs. Yet', 'Still enfatiza continuidad en el centro · Yet espera un cambio al final.'],
    ],
    ref: 'adverbs',
    p1Place: 'Muelle iluminado', p1Title: 'Posición de still', p1Npc: 'Hannah', p1Role: 'Capitana del ferry',
    p1Greeting: 'Recuerda: después de am/is/are, pero antes de otros verbos.',
    p1Questions: [
      { kind: 'choice', prompt: 'It is midnight, and the market is ___ open!', options: ['yet', 'still', 'already not'], answers: ['still'], explanation: 'Still va después del verbo to be (is still open).' },
      { kind: 'choice', prompt: 'I ___ remember my first English class in New York.', options: ['still', 'yet', 'since'], answers: ['still'], explanation: 'Still va antes del verbo principal remember.' },
    ],
    p2Place: 'Banca del puerto', p2Title: 'Contraste still y yet', p2Npc: 'Lucas', p2Role: 'Viajero',
    p2Greeting: 'Elige entre still y yet según el sentido de la frase.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Todavía estamos aprendiendo juntos».', options: ['learning', 'still', 'We are', 'together'], answers: ['We are still learning together'], explanation: 'Still va después de are y antes de learning.' },
      { kind: 'input', prompt: 'Completa «todavía»: She ___ lives in Canada.', placeholder: 'still', answers: ['still'], explanation: 'Still antes del verbo lives indica continuidad.' },
    ],
    portalId: 'van-to-capilano', portalKind: 'Etapa 6 · Bosque', portalName: 'Puente Capilano', portalAction: 'Ir al Puente Capilano',
    portalTitle: 'Cruza el Puente Colgante Capilano', portalDetail: 'Perfecciona at, on e in a nivel avanzado en la Clase 45.', nextStageId: 'vancouver-capilano',
  },
  {
    id: 'vancouver-capilano', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 6, cityTotal: 7,
    environment: 'exterior', environmentLabel: 'Bosque Nocturno', name: 'Puente Colgante Capilano', shortLabel: 'Capilano',
    subtitle: 'Domina los matices de at, on e in para lugares, transporte y tiempo (Clase 45).',
    themeAccent: '#7fe8da', ambience: 'park', backdrop: 'nyc-park', x: 82, y: 22,
    lessonId: 'class-45', lessonNumber: 45, lessonBadge: 'Clase 45', lessonPlace: 'Puente de Luces',
    lessonTitle: 'Dominio total de at, on e in', videoId: 'eAlUtHquU6k',
    lessonQuote: 'Entre pinos iluminados perfeccionamos at, on e in con transporte, fechas y lugares exactos.',
    topics: [
      ['Transporte', 'On the bus / on the train / on the plane · In a car / in a taxi.'],
      ['Partes del día', 'In the morning / in the afternoon · At night (¡excepción clásica!).'],
      ['Lugares precisos', 'At the entrance, on the bridge, in the forest.'],
    ],
    ref: 'prepositions',
    p1Place: 'Entrada del puente', p1Title: 'At, on e in en transporte y noche', p1Npc: 'Ben', p1Role: 'Guía del bosque',
    p1Greeting: 'Ojo con las excepciones favoritas de los exámenes: at night y on the plane.',
    p1Questions: [
      { kind: 'choice', prompt: 'The bridge lights look magical ___ night.', options: ['in', 'on', 'at'], answers: ['at'], explanation: 'Decimos in the morning, pero siempre at night.' },
      { kind: 'choice', prompt: 'We are ___ the bridge right now.', options: ['in', 'on', 'to'], answers: ['on'], explanation: 'Caminamos sobre la superficie del puente → on the bridge.' },
    ],
    p2Place: 'Mirador de pinos', p2Title: 'Meses, fechas y coches', p2Npc: 'Clara', p2Role: 'Bióloga',
    p2Greeting: 'Completa estas dos preposiciones con total precisión.',
    p2Questions: [
      { kind: 'choice', prompt: 'My flight to Ireland is ___ October 12th.', options: ['in', 'on', 'at'], answers: ['on'], explanation: 'Cuando hay una fecha completa con día, siempre usamos on.' },
      { kind: 'input', prompt: 'Completa: We drove here ___ a car.', placeholder: 'in', answers: ['in'], explanation: 'Con car y taxi usamos in (in a car).' },
    ],
    portalId: 'van-to-lodge', portalKind: 'Etapa 7 · Final América', portalName: 'Refugio de la Montaña', portalAction: 'Subir al Refugio',
    portalTitle: 'Sube al Refugio de la Montaña', portalDetail: 'Domina el futuro con going to (Clase 46) para cruzar el Atlántico hacia Dublín.', nextStageId: 'vancouver-lodge',
  },
  {
    id: 'vancouver-lodge', cityId: 'vancouver', cityName: 'Vancouver', cityOrder: 7, cityTotal: 7,
    environment: 'interior', environmentLabel: 'Refugio · Cierre América', name: 'Refugio de Montaña Grouse', shortLabel: 'Cierre América',
    subtitle: 'Última etapa en Norteamérica: futuro con going to (Clase 46) antes de cruzar a Europa (Dublín).',
    themeAccent: '#ffd47c', ambience: 'cafe', backdrop: 'nyc-rooftop', x: 95, y: 22, isBoss: true,
    lessonId: 'class-46', lessonNumber: 46, lessonBadge: 'Clase 46', lessonPlace: 'Mirador de Pinos',
    lessonTitle: 'Futuro con going to (planes e intenciones)', videoId: 'YDiO0oPtUB8',
    lessonQuote: 'Desde la cima de Vancouver planeamos nuestro salto a Europa usando be going to.',
    topics: [
      ['Fórmula clave', 'Sujeto + am/is/are + going to + verbo base (I am going to visit Dublin).'],
      ['Going to vs. Will', 'Going to = plan ya decidido · Will = decisión del momento o promesa.'],
      ['Cruce del Atlántico', 'Al completar Vancouver desbloqueas Dublín, Irlanda.'],
    ],
    ref: 'future',
    p1Place: 'Chimenea del refugio', p1Title: 'Armar planes con going to', p1Npc: 'Sam', p1Role: 'Guía de montaña',
    p1Greeting: 'Nunca olvides el verbo to be (am/is/are) antes de going to.',
    p1Questions: [
      { kind: 'choice', prompt: 'We ___ going to fly to Dublin tomorrow!', options: ['is', 'are', 'will'], answers: ['are'], explanation: 'Going to siempre requiere am, is o are según el sujeto.' },
      { kind: 'order', prompt: 'Ordena «Ella va a visitar Irlanda».', options: ['visit', 'She is', 'Ireland', 'going to'], answers: ['She is going to visit Ireland'], explanation: 'Sujeto + is + going to + verbo base (visit).' },
    ],
    p2Place: 'Mirador transatlántico', p2Title: 'Pase de abordar a Europa', p2Npc: 'Miguel', p2Role: 'Cierre de Norteamérica',
    p2Greeting: '¡Completaste las 7 ciudades de América! Dos preguntas y cruzamos a Dublín.',
    p2Questions: [
      { kind: 'choice', prompt: 'Are you ___ study more in Europe?', options: ['going to', 'go to', 'going'], answers: ['going to'], explanation: 'La estructura completa es going to + verbo base.' },
      { kind: 'input', prompt: 'Completa: I am ___ to explore Temple Bar in Dublin!', placeholder: 'going', answers: ['going'], explanation: 'I am going to + verbo base expresa un plan concreto.' },
    ],
    portalId: 'depart-to-dublin', portalKind: 'Viajar · Ciudad 08', portalName: 'Vuelo a Dublín', portalAction: 'Cruzar a Dublín',
    portalTitle: '¡Vancouver completada! Cruza el Atlántico a Dublín', portalDetail: 'Aterriza en Irlanda para descubrir las Clases 47 a 52.', nextStageId: 'dublin-temple',
  },

  // ===================== CIUDAD 08 · DUBLÍN (CLASES 47–52) =====================
  {
    id: 'dublin-temple', cityId: 'dublin', cityName: 'Dublín', cityOrder: 1, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Barrio Musical', name: 'Temple Bar Nocturno', shortLabel: 'Temple Bar',
    subtitle: '¡Bienvenido a Europa! Arranca Dublín en Temple Bar con la Clase 47.',
    themeAccent: '#ffad7c', ambience: 'london', backdrop: 'london-lane', x: 8.5, y: 45,
    lessonId: 'class-47', lessonNumber: 47, lessonBadge: 'Clase 47', lessonPlace: 'Pub Rojo Temple Bar',
    lessonTitle: 'Expresiones de tiempo y planes en contexto', videoId: 'xnp52wY79Zk',
    lessonQuote: 'Cruzamos el Atlántico hasta Dublín. En la Clase 47 afianzamos tiempos y fluidez conversacional.',
    topics: [
      ['Conversación en pubs y cafés', 'Frases cálidas para conocer gente en Irlanda.'],
      ['Combinar tiempos', 'Salta con seguridad entre presente, pasado y futuro.'],
      ['Acento y ritmo', 'Entrena tu oído para seguir frases completas sin pausa.'],
    ],
    ref: 'future',
    p1Place: 'Puerta de música en vivo', p1Title: 'Mezclar tiempos con claridad', p1Npc: 'Sean', p1Role: 'Músico irlandés',
    p1Greeting: 'Welcome to Dublin! Elige el tiempo que encaja con cada pista.',
    p1Questions: [
      { kind: 'choice', prompt: 'Yesterday we ___ from Canada to Ireland.', options: ['fly', 'flew', 'have fly'], answers: ['flew'], explanation: 'Yesterday pide pasado simple; el pasado irregular de fly es flew.' },
      { kind: 'choice', prompt: 'Tonight we are ___ listen to live music.', options: ['going to', 'go to', 'will'], answers: ['going to'], explanation: 'Plan decidido para esta noche → are going to + verbo base.' },
    ],
    p2Place: 'Esquina de adoquines', p2Title: 'Conversación en Temple Bar', p2Npc: 'Aoife', p2Role: 'Guía de Dublín',
    p2Greeting: 'Practica preguntas amables para iniciar una charla.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Cuánto tiempo te vas a quedar en Dublín?».', options: ['going to stay', 'How long', 'are you', 'in Dublin?'], answers: ['How long are you going to stay in Dublin?'], explanation: 'How long + are you + going to + stay.' },
      { kind: 'input', prompt: 'Completa: Nice ___ meet you!', placeholder: 'to', answers: ['to'], explanation: 'La expresión fija de saludo es Nice to meet you.' },
    ],
    portalId: 'dublin-to-trinity', portalKind: 'Etapa 2 · Biblioteca', portalName: 'Trinity Old Library', portalAction: 'Entrar a Trinity Library',
    portalTitle: 'Entra a Trinity College Old Library', portalDetail: 'Recorre los arcos dorados de la biblioteca histórica para la Clase 48.', nextStageId: 'dublin-trinity',
  },
  {
    id: 'dublin-trinity', cityId: 'dublin', cityName: 'Dublín', cityOrder: 2, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Biblioteca Histórica', name: 'Trinity Old Library', shortLabel: 'Trinity',
    subtitle: 'Dentro de la legendaria biblioteca de Dublín avanzamos con la Clase 48.',
    themeAccent: '#ffe294', ambience: 'hall', backdrop: 'nyc-grand-hall', x: 35.5, y: 42,
    lessonId: 'class-48', lessonNumber: 48, lessonBadge: 'Clase 48', lessonPlace: 'Salón de Arcos',
    lessonTitle: 'Verbos modales de posibilidad y permiso', videoId: 'Y9TZ4lCzbpk',
    lessonQuote: 'Entre siglos de libros practicamos matices de cortesía y posibilidad con could, may y might.',
    topics: [
      ['Could = podrías / podía', 'Más cortés que can al pedir algo (Could you help me?).'],
      ['May / Might = tal vez', 'Expresan posibilidad sin certeza total (It might rain tonight).'],
      ['Regla de oro', 'Todos los modales van seguidos del verbo base sin to.'],
    ],
    ref: 'modals',
    p1Place: 'Galería de manuscritos', p1Title: 'Could, may y might', p1Npc: 'Prof. Byrne', p1Role: 'Historiador de Trinity',
    p1Greeting: 'En Dublín siempre puede llover: usa might para esa posibilidad.',
    p1Questions: [
      { kind: 'choice', prompt: 'Take an umbrella — it ___ rain later.', options: ['might', 'might to', 'mights'], answers: ['might'], explanation: 'Might expresa posibilidad y nunca lleva to ni -s.' },
      { kind: 'choice', prompt: '___ you tell me where Grafton Street is?', options: ['Could', 'Might', 'Do could'], answers: ['Could'], explanation: 'Could you...? es la forma más cortés de pedir ayuda.' },
    ],
    p2Place: 'Estante antiguo', p2Title: 'Peticiones elegantes', p2Npc: 'Siobhan', p2Role: 'Archivista',
    p2Greeting: 'Practica pedir permiso con May I...?',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Puedo tomar una foto aquí?».', options: ['a photo', 'May', 'here?', 'I take'], answers: ['May I take a photo here?'], explanation: 'May I + verbo base pide permiso de forma muy educada.' },
      { kind: 'input', prompt: 'Completa la posibilidad («tal vez»): We ___ visit London next week.', placeholder: 'might', answers: ['might', 'may'], explanation: 'Might o may expresan posibilidad futura.' },
    ],
    portalId: 'dublin-to-grafton', portalKind: 'Etapa 3 · Librería', portalName: 'Grafton Street', portalAction: 'Salir a Grafton Street',
    portalTitle: 'Pasea por Grafton Street', portalDetail: 'Domina too, neither y either en la Clase 49.', nextStageId: 'dublin-grafton',
  },
  {
    id: 'dublin-grafton', cityId: 'dublin', cityName: 'Dublín', cityOrder: 3, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Calle Georgiana', name: 'Librería de Grafton Street', shortLabel: 'Grafton St.',
    subtitle: 'Aprende a decir «yo también» y «yo tampoco» con too, neither y either (Clase 49).',
    themeAccent: '#9bf4e1', ambience: 'soho', backdrop: 'nyc-soho', x: 48.5, y: 76,
    lessonId: 'class-49', lessonNumber: 49, lessonBadge: 'Clase 49', lessonPlace: 'Librería Georgiana',
    lessonTitle: 'Cómo usar too, neither y either', videoId: 'PhwMygv46jw',
    lessonQuote: 'En la Clase 49 Miguel te enseña a coincidir con alguien en afirmativo y en negativo sin errores.',
    topics: [
      ['Too = también (afirmativo)', 'I like Dublin too · Me too.'],
      ['Either = tampoco (con verbo negativo)', 'I don’t like cold rain either.'],
      ['Neither = tampoco (sin not)', 'Me neither · Neither do I.'],
    ],
    ref: 'adverbs',
    p1Place: 'Mostrador de novelas', p1Title: 'Too vs. Either vs. Neither', p1Npc: 'Liam', p1Role: 'Librero en Grafton',
    p1Greeting: 'Si ya hay un not (don’t / didn’t), usa either. Si no hay not, usa neither.',
    p1Questions: [
      { kind: 'choice', prompt: 'I love Irish music! — I love it ___.', options: ['either', 'neither', 'too'], answers: ['too'], explanation: 'En oraciones afirmativas usamos too al final («también»).' },
      { kind: 'choice', prompt: 'I don’t drink soda. — I don’t drink soda ___.', options: ['too', 'either', 'neither'], answers: ['either'], explanation: 'Con verbo negativo (don’t) usamos either al final («tampoco»).' },
    ],
    p2Place: 'Café literario', p2Title: 'Respuestas rápidas de coincidencia', p2Npc: 'Maeve', p2Role: 'Escritora',
    p2Greeting: 'Responde rápido con Me too o Me neither.',
    p2Questions: [
      { kind: 'choice', prompt: 'I have never been to Scotland. — Me ___.', options: ['too', 'either', 'neither'], answers: ['neither'], explanation: 'Para coincidir con una frase negativa decimos Me neither.' },
      { kind: 'input', prompt: 'Completa «yo tampoco» con verbo negativo: She isn’t tired, and I’m not ___.', placeholder: 'either', answers: ['either'], explanation: 'Como ya usamos not, cerramos con either.' },
    ],
    portalId: 'dublin-to-bridge', portalKind: 'Etapa 4 · Puente', portalName: 'Puente Ha’penny', portalAction: 'Cruzar el Puente Ha’penny',
    portalTitle: 'Cruza el Puente Ha’penny sobre el Liffey', portalDetail: 'Aprende las partes del cuerpo y expresiones prácticas en la Clase 50.', nextStageId: 'dublin-bridge',
  },
  {
    id: 'dublin-bridge', cityId: 'dublin', cityName: 'Dublín', cityOrder: 4, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Puente del Río', name: 'Puente Ha’penny', shortLabel: 'Ha’penny',
    subtitle: 'Vocabulario esencial de partes del cuerpo y salud sobre el río Liffey (Clase 50).',
    themeAccent: '#7fe8da', ambience: 'london', backdrop: 'london-lane', x: 68.5, y: 53,
    lessonId: 'class-50', lessonNumber: 50, lessonBadge: 'Clase 50', lessonPlace: 'Arco Blanco',
    lessonTitle: 'Partes del cuerpo y expresiones cotidianas', videoId: '1PDOHI9ki18',
    lessonQuote: 'Cruzando el puente blanco de Dublín aprendes vocabulario del cuerpo y frases útiles para viajes.',
    topics: [
      ['Vocabulario básico', 'Head, eyes, hands, arms, legs, feet (plural irregular de foot).'],
      ['Posesivos con el cuerpo', 'En inglés decimos my head hurts, my hands are cold (con posesivo).'],
      ['Expresiones frecuentes', 'Headache, sore throat y frases en una farmacia o médico.'],
    ],
    ref: 'pronouns',
    p1Place: 'Barandal del puente', p1Title: 'Partes del cuerpo y plurales', p1Npc: 'Patrick', p1Role: 'Corredor nocturno',
    p1Greeting: 'Recuerda los plurales irregulares: foot → feet y tooth → teeth.',
    p1Questions: [
      { kind: 'choice', prompt: 'After walking all day, my ___ are tired.', options: ['foots', 'feet', 'feets'], answers: ['feet'], explanation: 'El plural irregular de foot es feet.' },
      { kind: 'choice', prompt: 'It’s chilly on the bridge; ___ hands are cold.', options: ['the', 'my', 'me'], answers: ['my'], explanation: 'En inglés usamos posesivos (my hands) con partes del cuerpo.' },
    ],
    p2Place: 'Orilla del río', p2Title: 'Expresiones útiles', p2Npc: 'Fiona', p2Role: 'Farmacéutica',
    p2Greeting: 'Practica cómo decir que te duele la cabeza o necesitas descansar.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Me duele la cabeza hoy».', options: ['a headache', 'I', 'today', 'have'], answers: ['I have a headache today'], explanation: 'En inglés decimos I have a headache.' },
      { kind: 'input', prompt: 'Escribe el plural de tooth (dientes): Brush your ___.', placeholder: 'teeth', answers: ['teeth'], explanation: 'El plural irregular de tooth es teeth.' },
    ],
    portalId: 'dublin-to-liffey', portalKind: 'Etapa 5 · Terraza', portalName: 'Pub del Río Liffey', portalAction: 'Ir a la Terraza del Liffey',
    portalTitle: 'Llega a la Terraza del Río Liffey', portalDetail: 'Entiende la voz pasiva (Passive Voice) sin complicaciones en la Clase 51.', nextStageId: 'dublin-liffey',
  },
  {
    id: 'dublin-liffey', cityId: 'dublin', cityName: 'Dublín', cityOrder: 5, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Pub del Río', name: 'Terraza del Río Liffey', shortLabel: 'Río Liffey',
    subtitle: 'Aprende cómo funciona la voz pasiva (is made, was built) en la Clase 51.',
    themeAccent: '#ffad7c', ambience: 'cafe', backdrop: 'nyc-cafe', x: 89.5, y: 75,
    lessonId: 'class-51', lessonNumber: 51, lessonBadge: 'Clase 51', lessonPlace: 'Terraza Iluminada',
    lessonTitle: 'Introducción a la voz pasiva (Passive Voice)', videoId: 'kk1_P1tBbiI',
    lessonQuote: 'En la Clase 51 descubres cómo hablar de libros escritos, puentes construidos y cosas hechas en inglés.',
    topics: [
      ['Fórmula de pasiva', 'Verbo to be (is/are/was/were) + participio pasado.'],
      ['Cuándo usarla', 'Cuando importa el resultado u objeto más que quién hizo la acción.'],
      ['Ejemplos reales', 'English is spoken here · This bridge was built in 1816.'],
    ],
    ref: 'passive',
    p1Place: 'Mesa junto al agua', p1Title: 'Reconocer la voz pasiva', p1Npc: 'Connor', p1Role: 'Guía histórico',
    p1Greeting: 'La voz pasiva siempre combina to be + el participio (3.ª columna).',
    p1Questions: [
      { kind: 'choice', prompt: 'English ___ spoken in Ireland and Canada.', options: ['is', 'does', 'has'], answers: ['is'], explanation: 'Pasiva en presente: is + participio spoken.' },
      { kind: 'choice', prompt: 'Ha’penny Bridge was ___ in 1816.', options: ['build', 'built', 'building'], answers: ['built'], explanation: 'Pasiva en pasado: was + participio irregular built.' },
    ],
    p2Place: 'Barra de madera', p2Title: 'Armar frases en pasiva', p2Npc: 'Niamh', p2Role: 'Historiadora',
    p2Greeting: 'Usa by cuando quieras mencionar al autor de la acción.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Este libro fue escrito en Dublín».', options: ['was', 'written', 'This book', 'in Dublin'], answers: ['This book was written in Dublin'], explanation: 'Sujeto receptor + was + participio (written).' },
      { kind: 'input', prompt: 'Completa el participio de make (hecho): This bread is ___ fresh every day.', placeholder: 'made', answers: ['made'], explanation: 'Make - made - made → is made.' },
    ],
    portalId: 'dublin-to-castle', portalKind: 'Etapa 6 · Final Dublín', portalName: 'Castillo de Dublín', portalAction: 'Ir al Castillo de Dublín',
    portalTitle: 'Asciende a la Torre del Castillo de Dublín', portalDetail: 'Domina other y another (Clase 52) para cruzar el mar hacia Londres.', nextStageId: 'dublin-castle',
  },
  {
    id: 'dublin-castle', cityId: 'dublin', cityName: 'Dublín', cityOrder: 6, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Castillo · Cierre Dublín', name: 'Castillo de Dublín', shortLabel: 'Castillo',
    subtitle: 'Última etapa en Irlanda: domina other, another y the other (Clase 52) para volar a Londres.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 91.5, y: 31, isBoss: true,
    lessonId: 'class-52', lessonNumber: 52, lessonBadge: 'Clase 52', lessonPlace: 'Torre de Piedra',
    lessonTitle: 'Diferencia entre other y another', videoId: 'dU206io3kRs',
    lessonQuote: 'Desde el Castillo de Dublín cerramos Irlanda aclarando another (singular) vs. other (plural).',
    topics: [
      ['Another = otro/a (singular)', 'Siempre con sustantivo singular contable: another cup, another city.'],
      ['Other = otros/as (plural)', 'Con sustantivos plurales o incontables: other cities, other books.'],
      ['Siguiente parada', 'Saltamos a través del Mar de Irlanda hacia Londres (8 etapas).'],
    ],
    ref: 'articles',
    p1Place: 'Patio de piedra', p1Title: 'Another vs. Other', p1Npc: 'Aoife', p1Role: 'Guía del castillo',
    p1Greeting: 'Truco fácil: another lleva «an» adentro, por eso solo va con singular.',
    p1Questions: [
      { kind: 'choice', prompt: 'Would you like ___ cup of tea?', options: ['other', 'another', 'others'], answers: ['another'], explanation: 'Cup es singular contable → another cup.' },
      { kind: 'choice', prompt: 'We are going to visit ___ cities in the UK.', options: ['another', 'other', 'an other'], answers: ['other'], explanation: 'Cities es plural → other cities.' },
    ],
    p2Place: 'Torre iluminada', p2Title: 'Boleto a Londres', p2Npc: 'Miguel', p2Role: 'Cierre de Dublín',
    p2Greeting: '¡Excelente paso por Irlanda! Dos frases y aterrizamos en Londres.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Quiero leer otro libro».', options: ['book', 'another', 'I want', 'to read'], answers: ['I want to read another book'], explanation: 'Book es singular → another book.' },
      { kind: 'input', prompt: 'Completa con other o another: Show me ___ place in Europe!', placeholder: 'another', answers: ['another'], explanation: 'Place es singular → another place.' },
    ],
    portalId: 'depart-to-london-uk', portalKind: 'Viajar · Ciudad 09', portalName: 'Vuelo a Londres', portalAction: 'Viajar a Londres',
    portalTitle: '¡Dublín completada! Viaja a Londres', portalDetail: 'Aterriza en Reino Unido para recorrer las 8 etapas del nuevo mapa de Londres.', nextStageId: 'london-baker',
  },

  // ===================== CIUDAD 09 · LONDRES EXPANDIDO (CLASES 53–60 + COLDPLAY + HP B1–B2) =====================
  {
    id: 'london-baker', cityId: 'london', cityName: 'Londres', cityOrder: 1, cityTotal: 8,
    environment: 'interior', environmentLabel: 'Interior · Librería Detective', name: 'Librería de Baker Street', shortLabel: 'Baker St.',
    subtitle: 'Bienvenido a Londres: repaso maestro de pronombres (sujeto, objeto, posesivos) en la Clase 53.',
    themeAccent: '#ffad7c', ambience: 'london', backdrop: 'london-lane', x: 9, y: 46,
    lessonId: 'class-53', lessonNumber: 53, lessonBadge: 'Clase 53', lessonPlace: 'Librería Baker Street',
    lessonTitle: 'Sistema completo de pronombres en inglés', videoId: 'qciJrO1l7RE',
    lessonQuote: 'En Baker Street reunimos todas las pistas de los pronombres (my vs. mine, your vs. yours).',
    topics: [
      ['Adjetivo posesivo vs. Pronombre posesivo', 'my book → mine · your hat → yours · her umbrella → hers.'],
      ['Sin sustantivo después', 'Mine, yours, hers, ours y theirs reemplazan al objeto completo.'],
      ['Claridad británica', 'Evita repetir el mismo sustantivo dos veces en la misma frase.'],
    ],
    ref: 'pronouns',
    p1Place: 'Escritorio de lupa', p1Title: 'Mine, yours, hers y ours', p1Npc: 'Arthur', p1Role: 'Librero de Baker Street',
    p1Greeting: 'Si el objeto ya no se repite después, usa mine, yours o hers.',
    p1Questions: [
      { kind: 'choice', prompt: 'Is this your umbrella? — Yes, it is ___.', options: ['my', 'mine', 'me'], answers: ['mine'], explanation: 'Al no ir seguido de sustantivo usamos el pronombre posesivo mine.' },
      { kind: 'choice', prompt: 'That red coat is not mine; it is ___.', options: ['her', 'hers', 'she'], answers: ['hers'], explanation: 'Hers sustituye a «her coat» («el suyo de ella»).' },
    ],
    p2Place: 'Estante de misterio', p2Title: 'Resolver pistas con pronombres', p2Npc: 'Clara', p2Role: 'Lectora de misterio',
    p2Greeting: 'Acierta la forma posesiva exacta en estas dos pistas.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Este mapa es nuestro».', options: ['map', 'is', 'This', 'ours'], answers: ['This map is ours'], explanation: 'Ours significa «nuestro» al final de la frase.' },
      { kind: 'input', prompt: 'Completa el pronombre posesivo de you: This seat is ___.', placeholder: 'yours', answers: ['yours'], explanation: 'Yours reemplaza a «your seat».' },
    ],
    portalId: 'ldn-to-cafe', portalKind: 'Etapa 2 · Café', portalName: 'Café Victoriano', portalAction: 'Ir al Café Victoriano',
    portalTitle: 'Cruza hacia el Café Victoriano', portalDetail: 'Domina los pronombres reflexivos (myself, yourself...) en la Clase 54.', nextStageId: 'london-cafe',
  },
  {
    id: 'london-cafe', cityId: 'london', cityName: 'Londres', cityOrder: 2, cityTotal: 8,
    environment: 'interior', environmentLabel: 'Interior · Café y Cabina Roja', name: 'Café Victoriano y Cabina Roja', shortLabel: 'Café Rojo',
    subtitle: 'Domina los pronombres reflexivos (myself, yourself, himself, ourselves) en la Clase 54.',
    themeAccent: '#ff9ec2', ambience: 'cafe', backdrop: 'nyc-cafe', x: 15.5, y: 76,
    lessonId: 'class-54', lessonNumber: 54, lessonBadge: 'Clase 54', lessonPlace: 'Salón de Té',
    lessonTitle: 'Pronombres reflexivos (myself, yourself...)', videoId: 'j36dPIlS934',
    lessonQuote: 'Aprende cuándo usar myself, himself y by myself para expresar autonomía en inglés.',
    topics: [
      ['Singular (-self)', 'myself, yourself, himself, herself, itself.'],
      ['Plural (-selves)', 'ourselves, yourselves, themselves.'],
      ['By myself = solo/a', 'I traveled to London by myself (por mi cuenta).'],
    ],
    ref: 'pronouns',
    p1Place: 'Mesa de té', p1Title: 'Elegir el reflexivo correcto', p1Npc: 'Oliver', p1Role: 'Anfitrión de té',
    p1Greeting: 'Fíjate en si el sujeto es singular (-self) o plural (-selves).',
    p1Questions: [
      { kind: 'choice', prompt: 'I taught ___ how to order tea in London.', options: ['me', 'myself', 'my'], answers: ['myself'], explanation: 'Cuando sujeto y objeto son la misma persona (I → myself) usamos el reflexivo.' },
      { kind: 'choice', prompt: 'We enjoyed ___ at the theatre last night!', options: ['ourself', 'ourselves', 'us'], answers: ['ourselves'], explanation: 'En plural cambia a -selves: ourselves.' },
    ],
    p2Place: 'Cabina telefónica', p2Title: 'Hacer cosas por tu cuenta', p2Npc: 'Beatrice', p2Role: 'Vecina londinense',
    p2Greeting: 'Usa by + reflexivo para decir «sin ayuda / solo».',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Ella lo hizo por sí misma».', options: ['did it', 'herself', 'She', 'by'], answers: ['She did it by herself'], explanation: 'By herself significa «sola / por su cuenta».' },
      { kind: 'input', prompt: 'Completa el reflexivo de he: He looked at ___ in the mirror.', placeholder: 'himself', answers: ['himself'], explanation: 'El reflexivo de he es himself (nunca hisself).' },
    ],
    portalId: 'ldn-to-lane', portalKind: 'Etapa 3 · Mercado', portalName: 'Covent Garden', portalAction: 'Ir a Covent Garden',
    portalTitle: 'Entra al Mercado de Covent Garden', portalDetail: 'Profundiza en pronombres y conversación británica en la Clase 55.', nextStageId: 'london-lane',
  },
  {
    id: 'london-lane', cityId: 'london', cityName: 'Londres', cityOrder: 3, cityTotal: 8,
    environment: 'exterior', environmentLabel: 'Mercado de Cristal', name: 'Mercado de Covent Garden', shortLabel: 'Covent Garden',
    subtitle: 'Domina todos los matices de pronombres en situaciones reales bajo los arcos de cristal (Clase 55).',
    themeAccent: '#9bf4e1', ambience: 'london', backdrop: 'london-lane', x: 26.5, y: 46,
    lessonId: 'class-55', lessonNumber: 55, lessonBadge: 'Clase 55', lessonPlace: 'Arcos de Covent Garden',
    lessonTitle: 'Pronombres en acción y práctica intensiva', videoId: '8ZW1Cw4D0as',
    lessonQuote: 'En Covent Garden ponemos a prueba todos los pronombres juntos para no dudar ni un segundo.',
    topics: [
      ['Cada pronombre en su lugar', 'Sujeto (they), objeto (them), posesivo (their/theirs), reflexivo (themselves).'],
      ['Each other', 'Expresa reciprocidad: We help each other (nos ayudamos mutuamente).'],
      ['Conversación fluida', 'Aplica cada forma en diálogos rápidos de tiendas.'],
    ],
    ref: 'pronouns',
    p1Place: 'Casa de Té', p1Title: 'Combinar pronombres', p1Npc: 'Oliver', p1Role: 'Comerciante',
    p1Greeting: 'Diferencia themselves (a sí mismos) de each other (el uno al otro).',
    p1Questions: [
      { kind: 'choice', prompt: 'My friends and I text ___ every week.', options: ['ourselves', 'each other', 'us'], answers: ['each other'], explanation: 'Each other expresa una acción mutua entre dos o más personas.' },
      { kind: 'choice', prompt: 'Those tickets are ___; ours are in my bag.', options: ['their', 'theirs', 'them'], answers: ['theirs'], explanation: 'Theirs es el pronombre posesivo («de ellos») sin sustantivo detrás.' },
    ],
    p2Place: 'Librería Anticuaria', p2Title: 'Precisión en tiendas', p2Npc: 'Beatrice', p2Role: 'Librera',
    p2Greeting: 'Un último reto de pronombres antes de bajar al Underground.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Nos ayudamos mutuamente a aprender».', options: ['help', 'to learn', 'We', 'each other'], answers: ['We help each other to learn', 'We help each other learn'], explanation: 'Each other indica ayuda recíproca.' },
      { kind: 'input', prompt: 'Completa el reflexivo de they: They cooked dinner ___.', placeholder: 'themselves', answers: ['themselves'], explanation: 'El reflexivo plural de they es themselves.' },
    ],
    portalId: 'ldn-to-tube', portalKind: 'Etapa 4 · Metro', portalName: 'London Underground', portalAction: 'Bajar al Underground',
    portalTitle: 'Desciende al London Underground', portalDetail: 'Entra por el icónico letrero redondo para la Clase 56 de conversación.', nextStageId: 'london-tube',
  },
  {
    id: 'london-tube', cityId: 'london', cityName: 'Londres', cityOrder: 4, cityTotal: 8,
    environment: 'interior', environmentLabel: 'Interior · Estación Tube', name: 'London Underground', shortLabel: 'Underground',
    subtitle: 'Mind the gap! Practica conversación natural y expresiones cotidianas en la Clase 56.',
    themeAccent: '#7fe8da', ambience: 'subway', backdrop: 'nyc-subway', x: 46, y: 48,
    lessonId: 'class-56', lessonNumber: 56, lessonBadge: 'Clase 56', lessonPlace: 'Andén Piccadilly',
    lessonTitle: 'Conversación práctica en inglés (Parte 1)', videoId: 'g-tL4APAQuc',
    lessonQuote: 'En el Underground londinense entrenas frases rápidas para moverte y conversar con nativos.',
    topics: [
      ['Cómo preguntar direcciones', 'Which line goes to...? · How many stops is it?'],
      ['Muletillas naturales', 'Actually, by the way, I mean, sounds great!'],
      ['Comprensión real', 'Aprende a reaccionar con naturalidad en una charla espontánea.'],
    ],
    ref: 'questions',
    p1Place: 'Mapa del Tube', p1Title: 'Preguntar en el metro', p1Npc: 'Harry', p1Role: 'Agente del Underground',
    p1Greeting: 'Mind the gap! Practica cómo confirmar paradas y líneas.',
    p1Questions: [
      { kind: 'choice', prompt: 'Excuse me, ___ line goes to Westminster?', options: ['Who', 'Which', 'Where'], answers: ['Which'], explanation: 'Usamos Which cuando elegimos entre un grupo definido de líneas.' },
      { kind: 'choice', prompt: 'How many ___ is it to Soho?', options: ['stops', 'stop', 'stopping'], answers: ['stops'], explanation: 'How many siempre lleva sustantivo contable plural: stops.' },
    ],
    p2Place: 'Andén iluminado', p2Title: 'Reacciones naturales', p2Npc: 'Emily', p2Role: 'Pasajera',
    p2Greeting: 'Usa expresiones como Sounds great! para sonar súper natural.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Por cierto, me encanta Londres».', options: ['love', 'By the way,', 'London', 'I'], answers: ['By the way, I love London'], explanation: 'By the way sirve para introducir un comentario espontáneo.' },
      { kind: 'input', prompt: 'Completa la reacción positiva («¡Suena genial!»): ___ great!', placeholder: 'Sounds', answers: ['Sounds', 'That sounds'], explanation: 'Sounds great! es una respuesta muy frecuente en inglés.' },
    ],
    portalId: 'ldn-to-soho', portalKind: 'Etapa 5 · Soho', portalName: 'Subir a Soho', portalAction: 'Subir a Soho',
    portalTitle: 'Sube a las calles de Soho', portalDetail: 'Entra al mundo de los Phrasal Verbs esenciales con la Clase 57.', nextStageId: 'london-soho',
  },
  {
    id: 'london-soho', cityId: 'london', cityName: 'Londres', cityOrder: 5, cityTotal: 8,
    environment: 'exterior', environmentLabel: 'Barrio de Soho', name: 'Esquina de Soho', shortLabel: 'Soho',
    subtitle: 'Domina tus primeros Phrasal Verbs indispensables (wake up, look for, turn on) en la Clase 57.',
    themeAccent: '#ff9ec2', ambience: 'soho', backdrop: 'nyc-soho', x: 49, y: 75,
    lessonId: 'class-57', lessonNumber: 57, lessonBadge: 'Clase 57', lessonPlace: 'Avenida de Soho',
    lessonTitle: 'Phrasal Verbs esenciales para el día a día', videoId: 'iNfZiM6Uxok',
    lessonQuote: 'Los phrasal verbs son el secreto para entender el inglés real: verbo + preposición = nuevo significado.',
    topics: [
      ['Rutina diaria', 'wake up (despertar), get up (levantarse), go out (salir).'],
      ['Acciones útiles', 'look for (buscar), turn on/off (encender/apagar), find out (descubrir).'],
      ['Aprender en contexto', 'Asocia cada phrasal verb con una escena real, nunca en listas secas.'],
    ],
    ref: 'phrasal',
    p1Place: 'Escaparate de moda', p1Title: 'Phrasal verbs de rutina', p1Npc: 'Chloe', p1Role: 'Diseñadora en Soho',
    p1Greeting: 'Cambia la preposición y cambia el sentido completo del verbo.',
    p1Questions: [
      { kind: 'choice', prompt: 'I am ___ my keys; I can’t find them!', options: ['looking at', 'looking for', 'looking up'], answers: ['looking for'], explanation: 'Look for significa «buscar».' },
      { kind: 'choice', prompt: 'Could you ___ the lights? It is getting dark.', options: ['turn on', 'turn off', 'turn out'], answers: ['turn on'], explanation: 'Turn on significa «encender» un aparato o luz.' },
    ],
    p2Place: 'Café de Soho', p2Title: 'Aplicar phrasal verbs', p2Npc: 'Jack', p2Role: 'Músico',
    p2Greeting: 'Completa estas dos frases con el phrasal verb adecuado.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Me desperté a las siete hoy».', options: ['at seven', 'woke up', 'I', 'today'], answers: ['I woke up at seven today'], explanation: 'El pasado de wake up es woke up.' },
      { kind: 'input', prompt: 'Completa «rendirse» (give ___): Never give ___!', placeholder: 'up', answers: ['up'], explanation: 'Give up significa rendirse.' },
    ],
    portalId: 'ldn-to-vinyl', portalKind: 'Etapa 6 · Club', portalName: 'Club de Vinilos Soho', portalAction: 'Entrar al Club de Vinilos',
    portalTitle: 'Entra al Club de Vinilos & Teatro', portalDetail: 'Practica conversación fluida en inglés con la Clase 58.', nextStageId: 'london-vinyl',
  },
  {
    id: 'london-vinyl', cityId: 'london', cityName: 'Londres', cityOrder: 6, cityTotal: 8,
    environment: 'interior', environmentLabel: 'Interior · Club y Teatro', name: 'Soho Vinyl Club & Theater', shortLabel: 'Vinyl Club',
    subtitle: 'Segunda sesión de conversación real en inglés con la Clase 58 bajo luces neón.',
    themeAccent: '#9bf4e1', ambience: 'cafe', backdrop: 'nyc-cafe', x: 64, y: 78,
    lessonId: 'class-58', lessonNumber: 58, lessonBadge: 'Clase 58', lessonPlace: 'Club Neón',
    lessonTitle: 'Conversación práctica en inglés (Parte 2)', videoId: '9Sbg_fFo-Gw',
    lessonQuote: 'Entre vinilos y teatro entrenamos cómo mantener una charla fluida haciendo buenas preguntas de seguimiento.',
    topics: [
      ['Preguntas de seguimiento', 'Really? How was it? · What happened next?'],
      ['Expresar acuerdo', 'I agree · You’re right · That makes sense.'],
      ['Seguridad al hablar', 'Cuando no entiendas algo, di Could you repeat that, please?'],
    ],
    ref: 'questions',
    p1Place: 'Cabina de DJ', p1Title: 'Mantener viva la conversación', p1Npc: 'Ruby', p1Role: 'DJ en Soho',
    p1Greeting: 'Una buena charla se apoya en frases cortas de interés y acuerdo.',
    p1Questions: [
      { kind: 'choice', prompt: 'Sorry, I didn’t catch that. Could you ___ that, please?', options: ['repeat', 'repeating', 'repeated'], answers: ['repeat'], explanation: 'Could you + verbo base repeat.' },
      { kind: 'choice', prompt: 'That explanation ___ total sense!', options: ['does', 'makes', 'has'], answers: ['makes'], explanation: 'En inglés decimos make sense («tener sentido»).' },
    ],
    p2Place: 'Taquilla del teatro', p2Title: 'Acuerdo y opinión', p2Npc: 'George', p2Role: 'Actor londinense',
    p2Greeting: 'Expresa tu opinión con claridad.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Estoy totalmente de acuerdo contigo».', options: ['with you', 'I', 'agree', 'totally'], answers: ['I totally agree with you'], explanation: 'En inglés agree es verbo: I agree with you (nunca I am agree).' },
      { kind: 'input', prompt: 'Completa sin usar to be: I ___ (estoy de acuerdo) with Miguel!', placeholder: 'agree', answers: ['agree'], explanation: 'Agree es verbo principal: I agree.' },
    ],
    portalId: 'ldn-to-bigben', portalKind: 'Etapa 7 · Big Ben', portalName: 'Ir al Big Ben', portalAction: 'Ir a Westminster y Big Ben',
    portalTitle: 'Camina hacia Westminster y Big Ben', portalDetail: 'Domina la ’s posesiva (Clase 59) y escucha Harry Potter nivel B1–B2.', nextStageId: 'london-bigben',
  },
  {
    id: 'london-bigben', cityId: 'london', cityName: 'Londres', cityOrder: 7, cityTotal: 8,
    environment: 'exterior', environmentLabel: 'Plaza de Westminster', name: 'Big Ben & Westminster', shortLabel: 'Big Ben',
    subtitle: 'Domina el apóstrofo posesivo ’s (Clase 59) + Audiolibro Harry Potter nivel B1–B2.',
    themeAccent: '#ffd47c', ambience: 'london', backdrop: 'london-lane', x: 64.5, y: 39,
    lessonId: 'class-59', lessonNumber: 59, lessonBadge: 'Clase 59', lessonPlace: 'Torre del Reloj',
    lessonTitle: 'Uso completo de la ’s posesiva en inglés', videoId: 'F8f2wcKDrNc',
    lessonQuote: 'Frente al Big Ben dominamos el sajón genitivo (’s): la forma más natural de expresar pertenencia.',
    topics: [
      ['Singular + ’s', 'Miguel’s class · London’s bridges · my friend’s house.'],
      ['Plural acabado en s', 'Solo añadimos el apóstrofo al final: my parents’ car.'],
      ['Audiolibro B1–B2 incluido', 'Escucha 13 minutos de Harry Potter nivel intermedio con Miguel.'],
    ],
    ref: 'pronouns',
    p1Place: 'Puente de Westminster', p1Title: 'Usar ’s correctamente', p1Npc: 'William', p1Role: 'Guía de Westminster',
    p1Greeting: 'En inglés primero va el dueño + ’s y después lo que posee.',
    p1Questions: [
      { kind: 'choice', prompt: 'We are watching ___ English lesson right now.', options: ["Miguel's", 'the class of Miguel', 'Miguels'], answers: ["Miguel's"], explanation: 'Dueño (Miguel) + ’s + objeto (English lesson).' },
      { kind: 'choice', prompt: 'That is my ___ house (de mis padres, plural).', options: ["parent's", "parents'", 'parents'], answers: ["parents'"], explanation: 'En plurales que ya acaban en s solo añadimos el apóstrofo: parents’.' },
    ],
    p2Place: 'Mirador del Támesis', p2Title: 'Orden posesivo', p2Npc: 'Sophie', p2Role: 'Fotógrafa',
    p2Greeting: 'Arma una frase posesiva como un hablante nativo.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «El reloj de Londres es famoso».', options: ['clock', 'famous', "London's", 'is'], answers: ["London's clock is famous"], explanation: 'London’s clock = el reloj de Londres.' },
      { kind: 'input', prompt: 'Completa el posesivo de Ana: This is ___ notebook.', placeholder: "Ana's", answers: ["Ana's"], explanation: 'Nombre singular + ’s.' },
    ],
    extraVideo: {
      id: 'listening-hp-b1', kind: '🎧 Audiolibro B1–B2', badgeLabel: '🎧 Audiolibro · B1–B2', format: 'audiobook',
      durationLabel: '13:15', placeName: 'Club Harry Potter Londres',
      title: 'Listening: Aprende inglés con Harry Potter (Nivel B1–B2)',
      videoId: '1hcSQ_ll2bg', playlistUrl: LISTENING_PLAYLIST_URL,
      greeting: '¡Subimos de nivel en Londres! Escucha a Miguel leer Harry Potter nivel B1–B2 para entrenar tu oído intermedio.',
      topics: [
        ['Reto B1–B2', 'Intenta escuchar los primeros 4 minutos sin mirar subtítulos.'],
        ['Vocabulario narrativo', 'Identifica phrasal verbs y pasados mientras disfrutas la historia.'],
        ['Shadowing', 'Repite en voz alta los diálogos con entonación británica y natural.'],
      ],
      ref: 'pastSimple',
    },
    portalId: 'ldn-to-tower', portalKind: 'Etapa 8 · Final Londres', portalName: 'Tower Bridge', portalAction: 'Ir a Tower Bridge',
    portalTitle: 'Llega a Tower Bridge', portalDetail: 'Cierra Londres cantando y aprendiendo con Coldplay (Clase 60) antes de subir a Edimburgo.', nextStageId: 'london-tower',
  },
  {
    id: 'london-tower', cityId: 'london', cityName: 'Londres', cityOrder: 8, cityTotal: 8,
    environment: 'exterior', environmentLabel: 'Puente · Cierre Londres', name: 'Tower Bridge & Támesis', shortLabel: 'Coldplay · Fin',
    subtitle: 'Gran cierre de Londres: aprende inglés con Coldplay en la Clase 60 y desbloquea Escocia (Edimburgo).',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 90.5, y: 47, isBoss: true,
    lessonId: 'class-60', lessonNumber: 60, lessonBadge: 'Clase 60 · 🎵 Música', lessonPlace: 'Ribera del Támesis',
    lessonTitle: 'Aprende inglés con Coldplay', videoId: '_vpp3ZkwCw4',
    lessonQuote: 'Cerramos Londres frente a Tower Bridge entrenando oído, pronunciación y vocabulario con música de Coldplay.',
    topics: [
      ['Listening musical', 'Las canciones fijan pronunciación, contracciones y ritmo natural.'],
      ['Vocabulario poético y real', 'Conecta metáforas cotidianas con estructuras que ya dominas.'],
      ['Siguiente destino', 'Tomamos el tren al norte hacia Edimburgo, Escocia.'],
    ],
    ref: 'phrasal',
    p1Place: 'Pub del Támesis', p1Title: 'Comprensión musical', p1Npc: 'Oliver', p1Role: 'Guitarrista británico',
    p1Greeting: 'En las canciones el inglés conecta palabras: gonna, wanna y contracciones.',
    p1Questions: [
      { kind: 'choice', prompt: 'In songs, "gonna" is a fast spoken form of ___.', options: ['going to', 'want to', 'got to'], answers: ['going to'], explanation: 'Gonna equivale a going to en el habla informal y canciones.' },
      { kind: 'choice', prompt: 'And "wanna" is a fast spoken form of ___.', options: ['going to', 'want to', 'were to'], answers: ['want to'], explanation: 'Wanna contrae want to en música y conversación casual.' },
    ],
    p2Place: 'Arco de Tower Bridge', p2Title: 'Tren nocturno a Edimburgo', p2Npc: 'Miguel', p2Role: 'Cierre de Londres',
    p2Greeting: '¡Superaste las 8 etapas de Londres! Dos frases y partimos a Escocia.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Me encanta aprender inglés con canciones».', options: ['with songs', 'learning English', 'I love'], answers: ['I love learning English with songs'], explanation: 'Love + verbo-ing + complemento.' },
      { kind: 'input', prompt: 'Completa el posesivo: That is ___ (de Londres) most iconic bridge.', placeholder: "London's", answers: ["London's"], explanation: 'London’s = de Londres.' },
    ],
    portalId: 'depart-to-edinburgh', portalKind: 'Viajar · Ciudad 10', portalName: 'Tren a Edimburgo', portalAction: 'Viajar a Edimburgo',
    portalTitle: '¡Londres completada! Viaja a Edimburgo', portalDetail: 'Sube hacia los callejones de piedra de Escocia para las Clases 61 a 66.', nextStageId: 'edinburgh-highland',
  },

  // ===================== CIUDAD 10 · EDIMBURGO (CLASES 61–66) =====================
  {
    id: 'edinburgh-highland', cityId: 'edinburgh', cityName: 'Edimburgo', cityOrder: 1, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Café Escocés', name: 'Highland Stone Café', shortLabel: 'Highland Café',
    subtitle: 'Bienvenido a Escocia: descubre qué significa ain’t en canciones y películas (Clase 61).',
    themeAccent: '#ffad7c', ambience: 'cafe', backdrop: 'nyc-cafe', x: 9.5, y: 36,
    lessonId: 'class-61', lessonNumber: 61, lessonBadge: 'Clase 61', lessonPlace: 'Café de Piedra',
    lessonTitle: 'Qué significa ain’t y cuándo se escucha', videoId: 'ltMKwpBlv-0',
    lessonQuote: 'En el café de piedra de Edimburgo descifras ain’t para entender películas, series y canciones al instante.',
    topics: [
      ['Significado múltiple', 'Ain’t sustituye en habla informal a am not, isn’t, aren’t, haven’t y hasn’t.'],
      ['Registro informal', 'Escúchalo y compréndelo siempre; en contextos formales usa isn’t / aren’t.'],
      ['Frase famosa', 'Ain’t no sunshine · It ain’t over yet.'],
    ],
    ref: 'toBe',
    p1Place: 'Mesa junto al fuego', p1Title: 'Traducir ain’t a inglés estándar', p1Npc: 'Callum', p1Role: 'Barista escocés',
    p1Greeting: 'Si entiendes ain’t, las películas y canciones en inglés se vuelven mucho más claras.',
    p1Questions: [
      { kind: 'choice', prompt: 'In informal songs, "It ain’t easy" means ___.', options: ['It is easy', "It isn't easy", 'It was easy'], answers: ["It isn't easy"], explanation: 'Ain’t aquí equivale a is not / isn’t.' },
      { kind: 'choice', prompt: 'In a job interview, which form should you use?', options: ["I ain't ready", "I'm not ready", 'I no ready'], answers: ["I'm not ready"], explanation: 'En contextos formales siempre usamos I’m not / isn’t / aren’t.' },
    ],
    p2Place: 'Ventana de piedra', p2Title: 'Reconocer equivalencias', p2Npc: 'Isla', p2Role: 'Estudiante escocesa',
    p2Greeting: 'Identifica el equivalente estándar de cada expresión.',
    p2Questions: [
      { kind: 'choice', prompt: '"I ain’t seen him" is informal for ___.', options: ["I haven't seen him", "I don't seen him", "I wasn't seen him"], answers: ["I haven't seen him"], explanation: 'Antes de un participio (seen), ain’t sustituye a haven’t.' },
      { kind: 'input', prompt: 'Escribe la forma estándar de "We ain’t tired": We ___ tired.', placeholder: "aren't", answers: ["aren't", 'are not'], explanation: 'Con we la forma estándar es aren’t / are not.' },
    ],
    portalId: 'edi-to-victoria', portalKind: 'Etapa 2 · Tiendas', portalName: 'Victoria Street', portalAction: 'Ir a Victoria Street',
    portalTitle: 'Camina por la curva de Victoria Street', portalDetail: 'Domina few, a few, little y a little en la Clase 62.', nextStageId: 'edinburgh-victoria',
  },
  {
    id: 'edinburgh-victoria', cityId: 'edinburgh', cityName: 'Edimburgo', cityOrder: 2, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Calle Curva de Tiendas', name: 'Victoria Street', shortLabel: 'Victoria St.',
    subtitle: 'Distingue few / a few de little / a little entre las fachadas coloridas de Victoria Street (Clase 62).',
    themeAccent: '#ff9ec2', ambience: 'soho', backdrop: 'nyc-soho', x: 25, y: 62,
    lessonId: 'class-62', lessonNumber: 62, lessonBadge: 'Clase 62', lessonPlace: 'Tiendas Curvas',
    lessonTitle: 'Diferencia entre few y little (y a few / a little)', videoId: 'nA-ZF9s_3Vo',
    lessonQuote: 'Entre tiendas mágicas de Edimburgo dominamos las cantidades pequeñas para contables e incontables.',
    topics: [
      ['Few / A few → Contables plurales', 'a few books (algunos libros) · few people (muy poca gente).'],
      ['Little / A little → Incontables', 'a little time (un poco de tiempo) · little water (muy poca agua).'],
      ['El matiz de «a»', 'A few / a little suena positivo (suficiente); sin «a» suena escaso.'],
    ],
    ref: 'countable',
    p1Place: 'Tienda de magia', p1Title: 'Few vs. Little', p1Npc: 'Fiona', p1Role: 'Dueña de tienda',
    p1Greeting: '¿Se puede contar? Usa few/a few. ¿Es incontable? Usa little/a little.',
    p1Questions: [
      { kind: 'choice', prompt: 'I have ___ minutes before the castle tour.', options: ['a little', 'a few', 'little'], answers: ['a few'], explanation: 'Minutes es contable plural → a few minutes.' },
      { kind: 'choice', prompt: 'Could I have ___ milk in my tea, please?', options: ['a few', 'a little', 'few'], answers: ['a little'], explanation: 'Milk es incontable → a little milk.' },
    ],
    p2Place: 'Librería curva', p2Title: 'Precisión en cantidades', p2Npc: 'Gregor', p2Role: 'Librero',
    p2Greeting: 'Aplica a few y a little en frases de viaje.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Hablo un poco de inglés».', options: ['a little', 'I', 'English', 'speak'], answers: ['I speak a little English'], explanation: 'Los idiomas son incontables → a little English.' },
      { kind: 'input', prompt: 'Completa con few o little: We bought a ___ souvenirs.', placeholder: 'few', answers: ['few'], explanation: 'Souvenirs es contable plural → a few.' },
    ],
    portalId: 'edi-to-royal', portalKind: 'Etapa 3 · Avenida', portalName: 'Royal Mile', portalAction: 'Ir a Royal Mile',
    portalTitle: 'Recorre la Royal Mile', portalDetail: 'Domina todos los usos de some y any en la Clase 63.', nextStageId: 'edinburgh-royal',
  },
  {
    id: 'edinburgh-royal', cityId: 'edinburgh', cityName: 'Edimburgo', cityOrder: 3, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Calle Gótica', name: 'Royal Mile', shortLabel: 'Royal Mile',
    subtitle: 'Domina some y any en afirmaciones, negaciones, preguntas y ofertas (Clase 63).',
    themeAccent: '#9bf4e1', ambience: 'london', backdrop: 'london-lane', x: 49.5, y: 64,
    lessonId: 'class-63', lessonNumber: 63, lessonBadge: 'Clase 63', lessonPlace: 'Aguja Gótica',
    lessonTitle: 'Reglas completas de some y any', videoId: 'bqgOsr5mh3M',
    lessonQuote: 'A lo largo de la Royal Mile despejamos todas las dudas sobre cuándo elegir some y cuándo any.',
    topics: [
      ['Some', 'Oraciones afirmativas y ofertas/peticiones corteses (Would you like some tea?).'],
      ['Any', 'Preguntas generales y oraciones negativas (Do you have any questions? · I don’t have any).'],
      ['Any en afirmativo', 'Significa «cualquiera» (You can visit any museum here).'],
    ],
    ref: 'someAny',
    p1Place: 'Plaza de la Catedral', p1Title: 'Some vs. Any', p1Npc: 'Duncan', p1Role: 'Guía de la Royal Mile',
    p1Greeting: 'Ojo con las ofertas corteses: Would you like...? lleva some.',
    p1Questions: [
      { kind: 'choice', prompt: 'Do you have ___ maps of Edinburgh?', options: ['some', 'any', 'a'], answers: ['any'], explanation: 'En preguntas abiertas sobre disponibilidad usamos any.' },
      { kind: 'choice', prompt: 'Would you like ___ hot chocolate?', options: ['any', 'some', 'many'], answers: ['some'], explanation: 'Al ofrecer algo con cortesía usamos some.' },
    ],
    p2Place: 'Tienda de tartán', p2Title: 'Negaciones con any', p2Npc: 'Kirsten', p2Role: 'Artesana',
    p2Greeting: 'En inglés nunca ponemos doble negación: usa don’t + any.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «No tengo preguntas ahora».', options: ['any questions', "I don't", 'now', 'have'], answers: ["I don't have any questions now"], explanation: 'Con don’t usamos any para decir «ninguna».' },
      { kind: 'input', prompt: 'Completa con some o any: I bought ___ Scottish shortbread.', placeholder: 'some', answers: ['some'], explanation: 'Oración afirmativa → some.' },
    ],
    portalId: 'edi-to-gardens', portalKind: 'Etapa 4 · Jardines', portalName: 'Princes Gardens', portalAction: 'Ir a Princes Gardens',
    portalTitle: 'Entra al Invernadero de Princes Gardens', portalDetail: 'Aprende los adverbios de modo (-ly) en la Clase 64.', nextStageId: 'edinburgh-gardens',
  },
  {
    id: 'edinburgh-gardens', cityId: 'edinburgh', cityName: 'Edimburgo', cityOrder: 4, cityTotal: 6,
    environment: 'interior', environmentLabel: 'Interior · Invernadero', name: 'Invernadero Princes Gardens', shortLabel: 'Princes Gardens',
    subtitle: 'Describe CÓMO haces las cosas con adverbios de modo (slowly, carefully, well) en la Clase 64.',
    themeAccent: '#7fe8da', ambience: 'park', backdrop: 'nyc-park', x: 73, y: 70,
    lessonId: 'class-64', lessonNumber: 64, lessonBadge: 'Clase 64', lessonPlace: 'Invernadero de Cristal',
    lessonTitle: 'Adverbios de modo (quickly, carefully, well)', videoId: 'hJezTHJTNHo',
    lessonQuote: 'Entre plantas iluminadas aprendes a transformar adjetivos en adverbios añadiendo -ly (y los irregulares).',
    topics: [
      ['Regla -ly', 'slow → slowly, careful → carefully, easy → easily.'],
      ['Irregulares clave', 'good → well (She speaks English well) · fast → fast · hard → hard.'],
      ['Adjetivo vs. Adverbio', 'Adjetivo describe sustantivos · Adverbio describe cómo ocurre el verbo.'],
    ],
    ref: 'adverbs',
    p1Place: 'Pasillo botánico', p1Title: 'Adjetivo vs. Adverbio de modo', p1Npc: 'Clara', p1Role: 'Botánica',
    p1Greeting: 'Recuerda: decimos «speak well», nunca «speak good».',
    p1Questions: [
      { kind: 'choice', prompt: 'Miguel explains English very ___.', options: ['clear', 'clearly', 'clearness'], answers: ['clearly'], explanation: 'Describe cómo explica (verbo) → adverbio clearly.' },
      { kind: 'choice', prompt: 'You speak English really ___!', options: ['good', 'well', 'goodly'], answers: ['well'], explanation: 'El adverbio irregular de good es well.' },
    ],
    p2Place: 'Fuente del jardín', p2Title: 'Irregulares fast y hard', p2Npc: 'Ian', p2Role: 'Jardinero',
    p2Greeting: 'Fast no cambia: nunca digas «fastly».',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Por favor habla más despacio».', options: ['speak', 'more', 'Please', 'slowly'], answers: ['Please speak more slowly'], explanation: 'Slowly modifica al verbo speak.' },
      { kind: 'input', prompt: 'Escribe el adverbio de careful (cuidadosamente): Drive ___!', placeholder: 'carefully', answers: ['carefully'], explanation: 'Careful + ly = carefully.' },
    ],
    portalId: 'edi-to-calton', portalKind: 'Etapa 5 · Observatorio', portalName: 'Calton Hill', portalAction: 'Subir a Calton Hill',
    portalTitle: 'Sube al Observatorio de Calton Hill', portalDetail: 'Domina los adverbios de frecuencia (always, usually, rarely, never) en la Clase 65.', nextStageId: 'edinburgh-calton',
  },
  {
    id: 'edinburgh-calton', cityId: 'edinburgh', cityName: 'Edimburgo', cityOrder: 5, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Colina Observatorio', name: 'Observatorio de Calton Hill', shortLabel: 'Calton Hill',
    subtitle: 'Coloca always, usually, often, sometimes y never en la posición exacta (Clase 65).',
    themeAccent: '#ffe294', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 73, y: 24,
    lessonId: 'class-65', lessonNumber: 65, lessonBadge: 'Clase 65', lessonPlace: 'Pabellón Astronómico',
    lessonTitle: 'Adverbios de frecuencia y su posición exacta', videoId: 'ZP3SPQ7rH0w',
    lessonQuote: 'Bajo las estrellas de Edimburgo fijamos la posición exacta de always, often y never en cualquier frase.',
    topics: [
      ['Escala de frecuencia', 'always (100%), usually, often, sometimes, rarely, never (0%).'],
      ['Posición regla 1', 'ANTES del verbo principal: I always study at night.'],
      ['Posición regla 2', 'DESPUÉS del verbo to be: She is always punctual.'],
    ],
    ref: 'adverbs',
    p1Place: 'Domo del observatorio', p1Title: 'Dónde colocar el adverbio', p1Npc: 'Dr. Scott', p1Role: 'Astrónomo',
    p1Greeting: '¿Es verbo to be o es otro verbo? Ahí está toda la clave.',
    p1Questions: [
      { kind: 'choice', prompt: 'I ___ practice English for 15 minutes every evening.', options: ['always', 'am always', 'always am'], answers: ['always'], explanation: 'Antes del verbo principal practice → I always practice.' },
      { kind: 'choice', prompt: 'The Scottish sky ___ very starry at night.', options: ['often is', 'is often', 'does often'], answers: ['is often'], explanation: 'Después del verbo to be (is) → is often.' },
    ],
    p2Place: 'Columnata nocturna', p2Title: 'Preguntar con How often', p2Npc: 'Isla', p2Role: 'Guía nocturna',
    p2Greeting: 'Pregunta con qué frecuencia hace algo una persona.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Ella nunca llega tarde».', options: ['late', 'She', 'is', 'never'], answers: ['She is never late'], explanation: 'Never va después de is.' },
      { kind: 'input', prompt: 'Completa «¿Con qué frecuencia...?»: How ___ do you listen to English?', placeholder: 'often', answers: ['often'], explanation: 'How often...? pregunta por la frecuencia.' },
    ],
    portalId: 'edi-to-castle', portalKind: 'Etapa 6 · Final Europa', portalName: 'Castillo de Edimburgo', portalAction: 'Subir al Castillo',
    portalTitle: 'Asciende al Castillo de Edimburgo', portalDetail: 'Domina nothing y anything (Clase 66) para volar hacia el hemisferio sur: Ciudad del Cabo.', nextStageId: 'edinburgh-castle',
  },
  {
    id: 'edinburgh-castle', cityId: 'edinburgh', cityName: 'Edimburgo', cityOrder: 6, cityTotal: 6,
    environment: 'exterior', environmentLabel: 'Castillo · Cierre Europa', name: 'Castillo de Edimburgo', shortLabel: 'Castillo',
    subtitle: 'Última etapa en Europa: nothing vs. anything (Clase 66) antes de despegar a Sudáfrica.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 91.5, y: 22, isBoss: true,
    lessonId: 'class-66', lessonNumber: 66, lessonBadge: 'Clase 66', lessonPlace: 'Roca del Castillo',
    lessonTitle: 'Cómo usar nothing y anything sin doble negación', videoId: 'hurqcWw1_u8',
    lessonQuote: 'Desde la cima del castillo eliminamos uno de los errores más comunes del hispanohablante: la doble negación.',
    topics: [
      ['Regla de oro', 'En inglés estándar solo hay UNA negación por cláusula.'],
      ['Nothing con verbo afirmativo', 'I have nothing to hide · There is nothing in the box.'],
      ['Anything con verbo negativo', 'I don’t have anything · Is there anything else?'],
    ],
    ref: 'someAny',
    p1Place: 'Muralla iluminada', p1Title: 'Nothing vs. Anything', p1Npc: 'Callum', p1Role: 'Guía del castillo',
    p1Greeting: 'Si ya pusiste don’t / isn’t, usa anything. Si el verbo es afirmativo, usa nothing.',
    p1Questions: [
      { kind: 'choice', prompt: 'I don’t know ___ about that secret room.', options: ['nothing', 'anything', 'no thing'], answers: ['anything'], explanation: 'Como el verbo ya está en negativo (don’t), usamos anything.' },
      { kind: 'choice', prompt: 'There is ___ to worry about!', options: ['anything', 'nothing', 'not nothing'], answers: ['nothing'], explanation: 'Verbo afirmativo (is) + nothing = «no hay nada».' },
    ],
    p2Place: 'Torre sur', p2Title: 'Vuelo al Hemisferio Sur', p2Npc: 'Miguel', p2Role: 'Cierre de Europa',
    p2Greeting: '¡Completaste Irlanda, Inglaterra y Escocia! Dos preguntas y volamos a Ciudad del Cabo.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «¿Necesitas algo más?».', options: ['anything', 'Do', 'else?', 'you need'], answers: ['Do you need anything else?'], explanation: 'En preguntas usamos anything.' },
      { kind: 'input', prompt: 'Completa sin doble negación: She didn’t say ___.', placeholder: 'anything', answers: ['anything'], explanation: 'Con didn’t siempre usamos anything.' },
    ],
    portalId: 'depart-to-capetown', portalKind: 'Viajar · Ciudad 11', portalName: 'Vuelo a Ciudad del Cabo', portalAction: 'Viajar a Ciudad del Cabo',
    portalTitle: '¡Edimburgo completada! Viaja a Ciudad del Cabo', portalDetail: 'Cruza hacia el extremo sur de África para las Clases 67 a 71 + Taylor Swift.', nextStageId: 'capetown-bokaap',
  },

  // ===================== CIUDAD 11 · CIUDAD DEL CABO (CLASES 67–71 + TAYLOR SWIFT) =====================
  {
    id: 'capetown-bokaap', cityId: 'capetown', cityName: 'Ciudad del Cabo', cityOrder: 1, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Barrio de Colores', name: 'Casas de Bo-Kaap', shortLabel: 'Bo-Kaap',
    subtitle: 'Bienvenido a Sudáfrica: domina something y everything entre las casas de colores de Bo-Kaap (Clase 67).',
    themeAccent: '#ff9ec2', ambience: 'street', backdrop: 'nyc-street', x: 8.5, y: 47,
    lessonId: 'class-67', lessonNumber: 67, lessonBadge: 'Clase 67', lessonPlace: 'Calle Pastel',
    lessonTitle: 'Uso correcto de something y everything', videoId: 'uodG62FdIk0',
    lessonQuote: 'Aterrizamos en Ciudad del Cabo dominando pronombres indefinidos: something y everything (siempre con verbo singular).',
    topics: [
      ['Something = algo', 'There is something special about this city.'],
      ['Everything = todo', 'Siempre lleva verbo en SINGULAR: Everything is ready!'],
      ['Familia completa', 'something / anything / nothing / everything.'],
    ],
    ref: 'someAny',
    p1Place: 'Fachada turquesa', p1Title: 'Something vs. Everything', p1Npc: 'Zuri', p1Role: 'Artista de Bo-Kaap',
    p1Greeting: 'Recuerda: everything suena a «muchas cosas», pero su verbo es siempre singular (is).',
    p1Questions: [
      { kind: 'choice', prompt: 'Everything ___ so colorful in Bo-Kaap!', options: ['are', 'is', 'be'], answers: ['is'], explanation: 'Everything siempre concuerda con verbo en tercera persona singular (is).' },
      { kind: 'choice', prompt: 'I want to show you ___ amazing near the mountain.', options: ['anything', 'something', 'nothing'], answers: ['something'], explanation: 'En afirmativo usamos something («algo»).' },
    ],
    p2Place: 'Esquina de especias', p2Title: 'Pronombres indefinidos', p2Npc: 'Thabo', p2Role: 'Guía local',
    p2Greeting: 'Los adjetivos van DESPUÉS de something (something new).',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Quiero aprender algo nuevo».', options: ['new', 'I want', 'something', 'to learn'], answers: ['I want to learn something new'], explanation: 'Con something/anything el adjetivo va después: something new.' },
      { kind: 'input', prompt: 'Completa el verbo to be: Everything ___ going to be fine!', placeholder: 'is', answers: ['is'], explanation: 'Everything siempre lleva is.' },
    ],
    portalId: 'ct-to-signal', portalKind: 'Etapa 2 · Café', portalName: 'Signal Hill Café', portalAction: 'Ir a Signal Hill',
    portalTitle: 'Sube a Signal Hill Café', portalDetail: 'Aprende las mejores frases para ir de compras en inglés con la Clase 68.', nextStageId: 'capetown-signal',
  },
  {
    id: 'capetown-signal', cityId: 'capetown', cityName: 'Ciudad del Cabo', cityOrder: 2, cityTotal: 5,
    environment: 'interior', environmentLabel: 'Interior · Café y Tiendas', name: 'Mirador Signal Hill', shortLabel: 'Signal Hill',
    subtitle: 'Domina frases reales para ir de compras, tallas y precios en la Clase 68.',
    themeAccent: '#ffd47c', ambience: 'cafe', backdrop: 'nyc-cafe', x: 26.5, y: 46,
    lessonId: 'class-68', lessonNumber: 68, lessonBadge: 'Clase 68', lessonPlace: 'Terraza Mirador',
    lessonTitle: 'Frases esenciales para ir de compras en inglés', videoId: 'S1yxl2MRZD0',
    lessonQuote: 'Con la Clase 68 sabrás preguntar precios, probar ropa y responder en cualquier tienda del mundo.',
    topics: [
      ['Solo estoy mirando', 'I’m just looking, thank you.'],
      ['Precios y tallas', 'How much is this? · Can I try it on? · Do you have a larger size?'],
      ['Pagar', 'Can I pay by card? · Could I get a receipt?'],
    ],
    ref: 'questions',
    p1Place: 'Tienda del mirador', p1Title: 'Diálogo de compras', p1Npc: 'Naledi', p1Role: 'Vendedora local',
    p1Greeting: 'Hi there, can I help you find anything? ¡Responde con naturalidad!',
    p1Questions: [
      { kind: 'choice', prompt: 'Can I ___ this jacket on?', options: ['try', 'wear', 'take'], answers: ['try'], explanation: 'Try on es el phrasal verb para «probarse» ropa.' },
      { kind: 'choice', prompt: 'How ___ are these handcrafted earrings?', options: ['many', 'much', 'cost'], answers: ['much'], explanation: 'Para preguntar precios siempre usamos How much is/are...?' },
    ],
    p2Place: 'Caja registradora', p2Title: 'Pagar y agradecer', p2Npc: 'Kofi', p2Role: 'Artesano',
    p2Greeting: 'Practica las frases que cierran cualquier compra.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Solo estoy mirando, gracias».', options: ['looking,', "I'm", 'thank you', 'just'], answers: ["I'm just looking, thank you"], explanation: 'I’m just looking es la frase universal en tiendas.' },
      { kind: 'input', prompt: 'Completa: Can I pay by ___ (tarjeta)?', placeholder: 'card', answers: ['card', 'credit card'], explanation: 'Pay by card = pagar con tarjeta.' },
    ],
    portalId: 'ct-to-plaza', portalKind: 'Etapa 3 · Plaza', portalName: 'Plaza de la Fuente', portalAction: 'Ir a la Plaza Central',
    portalTitle: 'Camina a la Plaza Central', portalDetail: 'Domina this, that, these y those (Clase 69) + sesión musical con Taylor Swift.', nextStageId: 'capetown-plaza',
  },
  {
    id: 'capetown-plaza', cityId: 'capetown', cityName: 'Ciudad del Cabo', cityOrder: 3, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Plaza Nocturna', name: 'Plaza de la Fuente', shortLabel: 'Plaza Central',
    subtitle: 'Domina los demostrativos this, that, these y those (Clase 69) + Canción con Taylor Swift.',
    themeAccent: '#9bf4e1', ambience: 'park', backdrop: 'nyc-midtown', x: 45.5, y: 48,
    lessonId: 'class-69', lessonNumber: 69, lessonBadge: 'Clase 69', lessonPlace: 'Fuente Central',
    lessonTitle: 'Uso exacto de this, that, these y those', videoId: 'FcVDeq5Mj4w',
    lessonQuote: 'Cerca o lejos, singular o plural: en la Clase 69 dominas los 4 demostrativos sin titubear.',
    topics: [
      ['Cerca', 'This (este/esta · singular) · These (estos/estas · plural).'],
      ['Lejos', 'That (ese/aquel · singular) · Those (esos/aquellos · plural).'],
      ['Bonus musical incluido', 'Practica listening con el video de Miguel analizando a Taylor Swift.'],
    ],
    ref: 'demonstratives',
    p1Place: 'Banca de la fuente', p1Title: 'Cerca vs. Lejos', p1Npc: 'Maya', p1Role: 'Guía de la plaza',
    p1Greeting: 'Fíjate en la distancia (here / over there) y en si es singular o plural.',
    p1Questions: [
      { kind: 'choice', prompt: 'Look at ___ mountain far away! It’s Table Mountain.', options: ['this', 'that', 'those'], answers: ['that'], explanation: 'Singular y lejos → that mountain.' },
      { kind: 'choice', prompt: '___ flowers right here smell wonderful.', options: ['This', 'These', 'Those'], answers: ['These'], explanation: 'Plural y cerca (right here) → These flowers.' },
    ],
    p2Place: 'Kiosco musical', p2Title: 'Singular vs. Plural', p2Npc: 'Liam', p2Role: 'Músico callejero',
    p2Greeting: 'Combina demostrativos con is y are.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Aquellos barcos son muy grandes».', options: ['boats', 'are', 'Those', 'very big'], answers: ['Those boats are very big'], explanation: 'Plural y lejos → Those + are.' },
      { kind: 'input', prompt: 'Completa (plural cercano): ___ are my favorite songs.', placeholder: 'These', answers: ['These'], explanation: 'Plural cercano → These.' },
    ],
    extraVideo: {
      id: 'song-taylor-swift', kind: '🎵 Música · Taylor Swift', badgeLabel: '🎵 Canción · Listening', format: 'class',
      placeName: 'Escenario de la Plaza', title: 'Aprende inglés con Taylor Swift',
      videoId: 'WBc7hPR6aBE',
      greeting: 'Entrena tu comprensión auditiva y pronunciación con la clase especial de Miguel sobre Taylor Swift.',
      topics: [
        ['Vocabulario cotidiano', 'Expresiones reales muy presentes en música pop actual.'],
        ['Ritmo y enlace', 'Practica cómo se unen las palabras al cantar o hablar con fluidez.'],
      ],
      ref: 'pronouns',
    },
    portalId: 'ct-to-gardens', portalKind: 'Etapa 4 · Jardines', portalName: 'Jardines Kirstenbosch', portalAction: 'Entrar a Kirstenbosch',
    portalTitle: 'Entra al Invernadero de Kirstenbosch', portalDetail: 'Aclara la diferencia entre that y what en la Clase 70.', nextStageId: 'capetown-gardens',
  },
  {
    id: 'capetown-gardens', cityId: 'capetown', cityName: 'Ciudad del Cabo', cityOrder: 4, cityTotal: 5,
    environment: 'interior', environmentLabel: 'Interior · Jardín Botánico', name: 'Invernadero Kirstenbosch', shortLabel: 'Kirstenbosch',
    subtitle: 'Resuelve una duda clásica del español al inglés: ¿cuándo uso that y cuándo what? (Clase 70).',
    themeAccent: '#7fe8da', ambience: 'park', backdrop: 'nyc-park', x: 66, y: 75,
    lessonId: 'class-70', lessonNumber: 70, lessonBadge: 'Clase 70', lessonPlace: 'Jardín de Cristal',
    lessonTitle: 'Diferencia entre that y what', videoId: 's3Qgmd1E0g8',
    lessonQuote: 'En español decimos «que» para ambos, pero en inglés that y what tienen funciones distintas. ¡Domínalas aquí!',
    topics: [
      ['That = que (conector)', 'I know that you can do it · The book that I read.'],
      ['What = lo que', 'I understand what you mean (entiendo LO QUE dices).'],
      ['Regla de oro', 'Si puedes traducirlo como «lo que», usa what. Si solo conecta, usa that.'],
    ],
    ref: 'questions',
    p1Place: 'Sendero de helechos', p1Title: 'That vs. What', p1Npc: 'Amara', p1Role: 'Botánica sudafricana',
    p1Greeting: 'Haz la prueba mental: ¿significa «lo que»? Entonces es what.',
    p1Questions: [
      { kind: 'choice', prompt: 'I love ___ you said about learning languages!', options: ['that', 'what', 'who'], answers: ['what'], explanation: 'Equivale a «lo que dijiste» → what.' },
      { kind: 'choice', prompt: 'She told me ___ the garden closes at nine.', options: ['what', 'that', 'which'], answers: ['that'], explanation: 'Conecta la oración («me dijo que...») → that.' },
    ],
    p2Place: 'Puente botánico', p2Title: 'Aplicar la regla de oro', p2Npc: 'Devon', p2Role: 'Guía del jardín',
    p2Greeting: 'Distingue ambos usos en frases cotidianas.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Sé lo que quieres decir».', options: ['mean', 'what', 'I know', 'you'], answers: ['I know what you mean'], explanation: 'What = «lo que».' },
      { kind: 'input', prompt: 'Completa con that o what: That is ___ I need!', placeholder: 'what', answers: ['what'], explanation: '«Eso es lo que necesito» → what.' },
    ],
    portalId: 'ct-to-waterfront', portalKind: 'Etapa 5 · Final África', portalName: 'V&A Waterfront', portalAction: 'Ir a V&A Waterfront',
    portalTitle: 'Llega al puerto V&A Waterfront', portalDetail: 'Domina los múltiples usos del verbo get (Clase 71) y cruza el Índico hacia Australia.', nextStageId: 'capetown-waterfront',
  },
  {
    id: 'capetown-waterfront', cityId: 'capetown', cityName: 'Ciudad del Cabo', cityOrder: 5, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Puerto · Cierre África', name: 'V&A Waterfront & Teleférico', shortLabel: 'Waterfront',
    subtitle: 'Cierre de Ciudad del Cabo: domina el verbo camaleón get (Clase 71) y vuela a Sídney.',
    themeAccent: '#ffd47c', ambience: 'bay', backdrop: 'sf-bay', x: 87, y: 74, isBoss: true,
    lessonId: 'class-71', lessonNumber: 71, lessonBadge: 'Clase 71', lessonPlace: 'Torre del Reloj del Puerto',
    lessonTitle: 'Todos los usos esenciales del verbo get', videoId: 'ynJkCCT3HOI',
    lessonQuote: 'Get es uno de los verbos más versátiles del inglés: obtener, llegar, ponerse, entender y más.',
    topics: [
      ['Get + sustantivo = obtener/recibir', 'get a ticket, get a message, get coffee.'],
      ['Get + adjetivo = volverse/ponerse', 'get tired, get dark, get better.'],
      ['Get to + lugar = llegar', 'How do I get to Table Mountain?'],
    ],
    ref: 'verbs',
    p1Place: 'Muelle de yates', p1Title: 'Reconocer los usos de get', p1Npc: 'Thabo', p1Role: 'Capitán del puerto',
    p1Greeting: 'Observa qué palabra sigue a get para descubrir su significado exacto.',
    p1Questions: [
      { kind: 'choice', prompt: 'How do I ___ to the cable car station?', options: ['get', 'arrive to', 'reach to'], answers: ['get'], explanation: 'Get to + lugar significa «llegar a».' },
      { kind: 'choice', prompt: 'Your English is ___ better every day!', options: ['getting', 'making', 'having'], answers: ['getting'], explanation: 'Get + adjetivo comparativo (getting better) indica cambio gradual.' },
    ],
    p2Place: 'Estación del teleférico', p2Title: 'Vuelo final a Australia', p2Npc: 'Miguel', p2Role: 'Cierre de Ciudad del Cabo',
    p2Greeting: '¡Solo queda una ciudad del Curso Básico: Sídney, Australia!',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Ya entendí el punto (I get it)».', options: ['it', 'now!', 'I', 'get'], answers: ['I get it now!'], explanation: 'Get también significa «entender» (I get it!).' },
      { kind: 'input', prompt: 'Completa con get: Let’s ___ some rest before the flight to Sydney.', placeholder: 'get', answers: ['get'], explanation: 'Get some rest = descansar un poco.' },
    ],
    portalId: 'depart-to-sydney', portalKind: 'Viajar · Ciudad 12', portalName: 'Vuelo a Sídney', portalAction: 'Viajar a Sídney',
    portalTitle: '¡Ciudad del Cabo completada! Viaja a Sídney', portalDetail: 'Cruza el océano Índico hacia la gran recta final del Curso Básico en Australia.', nextStageId: 'sydney-rocks',
  },

  // ===================== CIUDAD 12 · SÍDNEY (CLASES 72–75 + SPEAKING + GRAN FINAL) =====================
  {
    id: 'sydney-rocks', cityId: 'sydney', cityName: 'Sídney', cityOrder: 1, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Barrio Histórico', name: 'Callejones de The Rocks', shortLabel: 'The Rocks',
    subtitle: '¡Llegaste a Australia! Aprende a leer literatura inglesa (Clase 72) + sesión guiada de Speaking.',
    themeAccent: '#ffad7c', ambience: 'london', backdrop: 'london-lane', x: 15, y: 38,
    lessonId: 'class-72', lessonNumber: 72, lessonBadge: 'Clase 72', lessonPlace: 'Pub de Faroles',
    lessonTitle: 'Aprende a leer literatura en inglés', videoId: 'HvziBvxyHC4',
    lessonQuote: 'En los adoquines de The Rocks descubres técnicas para leer libros en inglés sin frustrarte.',
    topics: [
      ['Leer por contexto', 'No busques cada palabra: deduce significados por la escena completa.'],
      ['Empieza graduado', 'Historias cortas y lecturas A2–B1 construyen vocabulario sin agobio.'],
      ['Bonus Speaking incluido', 'Practica cómo hablar inglés más rápido y claro con Miguel.'],
    ],
    ref: 'verbs',
    p1Place: 'Librería de The Rocks', p1Title: 'Estrategias de lectura', p1Npc: 'Liam', p1Role: 'Librero en Sídney',
    p1Greeting: 'Leer en inglés multiplica tu vocabulario sin memorizar listas aburridas.',
    p1Questions: [
      { kind: 'choice', prompt: 'When you see one unknown word in a story, you should first ___.', options: ['stop reading', 'guess from context', 'translate every letter'], answers: ['guess from context'], explanation: 'Deducir por contexto entrena tu cerebro a pensar directamente en inglés.' },
      { kind: 'choice', prompt: 'Reading aloud helps improve your ___.', options: ['pronunciation and rhythm', 'only spelling', 'nothing'], answers: ['pronunciation and rhythm'], explanation: 'Leer en voz alta conecta vista, oído y pronunciación.' },
    ],
    p2Place: 'Esquina de piedra', p2Title: 'Vocabulario narrativo', p2Npc: 'Chloe', p2Role: 'Escritora australiana',
    p2Greeting: 'Completa estas dos frases sobre tu hábito de lectura.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Leo diez páginas cada noche».', options: ['ten pages', 'I', 'every night', 'read'], answers: ['I read ten pages every night'], explanation: 'Presente simple para hábitos diarios.' },
      { kind: 'input', prompt: 'Completa en pasado: Yesterday I ___ (leí -> read) a short story.', placeholder: 'read', answers: ['read'], explanation: 'Read se escribe igual en pasado (se pronuncia /red/).' },
    ],
    extraVideo: {
      id: 'speaking-sydney', kind: '🗣️ Speaking · Video', badgeLabel: '🗣️ Speaking', format: 'class',
      placeName: 'Club de Conversación', title: 'Práctica de Speaking en Inglés con Miguel',
      videoId: 'tMX2Dlwd0xc',
      greeting: 'Entrena tu pronunciación y fluidez hablada repitiendo en voz alta con la sesión de Speaking de Miguel.',
      topics: [
        ['Soltar la lengua', 'Habla en voz alta aunque estés solo; el músculo vocal se entrena hablando.'],
        ['Entonación natural', 'Imita las pausas y énfasis de Miguel en cada frase.'],
      ],
      ref: 'presentSimple',
    },
    portalId: 'syd-to-bondi', portalKind: 'Etapa 2 · Playa', portalName: 'Bondi Beach', portalAction: 'Ir a Bondi Beach',
    portalTitle: 'Camina al malecón de Bondi Beach', portalDetail: 'Domina what vs. which (Clase 73) y evita los errores básicos más comunes.', nextStageId: 'sydney-bondi',
  },
  {
    id: 'sydney-bondi', cityId: 'sydney', cityName: 'Sídney', cityOrder: 2, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Paseo Costero', name: 'Malecón de Bondi Beach', shortLabel: 'Bondi Beach',
    subtitle: 'Distingue what de which sin dudar (Clase 73) + errores básicos que debes evitar.',
    themeAccent: '#7fe8da', ambience: 'bay', backdrop: 'sf-bay', x: 31, y: 71,
    lessonId: 'class-73', lessonNumber: 73, lessonBadge: 'Clase 73', lessonPlace: 'Paseo del Surf',
    lessonTitle: 'Diferencia entre what y which', videoId: '7OXk4cov7Mc',
    lessonQuote: 'Frente a las olas de Bondi aclaras cuándo preguntar con what (opciones abiertas) y cuándo con which (opciones limitadas).',
    topics: [
      ['What = opciones abiertas', 'What is your favorite beach? · What music do you like?'],
      ['Which = elegir de un grupo', 'Which surfboard is yours — the blue one or the red one?'],
      ['Bonus Errores Básicos', 'Corrige los errores más frecuentes de hispanohablantes en inglés.'],
    ],
    ref: 'questions',
    p1Place: 'Tienda de surf', p1Title: 'What vs. Which', p1Npc: 'Jack', p1Role: 'Instructor de surf',
    p1Greeting: 'Si estás eligiendo entre 2 o 3 opciones concretas, usa which.',
    p1Questions: [
      { kind: 'choice', prompt: '___ ferry goes to Manly — Pier 3 or Pier 5?', options: ['What', 'Which', 'Who'], answers: ['Which'], explanation: 'Opciones limitadas (Pier 3 o Pier 5) → Which.' },
      { kind: 'choice', prompt: '___ is your favorite city in the world?', options: ['Which', 'What', 'Where'], answers: ['What'], explanation: 'Pregunta abierta entre miles de ciudades → What.' },
    ],
    p2Place: 'Mirador de la arena', p2Title: 'Evitar errores clásicos', p2Npc: 'Mia', p2Role: 'Salvavidas',
    p2Greeting: 'Asegura dos detalles que diferencian un inglés básico de uno pulido.',
    p2Questions: [
      { kind: 'choice', prompt: 'Which sentence is correct?', options: ['I have 24 years', 'I am 24 years old', 'I have 24 years old'], answers: ['I am 24 years old'], explanation: 'La edad en inglés siempre se dice con to be (am/is/are).' },
      { kind: 'input', prompt: 'Completa (elección entre dos): ___ beach do you prefer, Bondi or Manly?', placeholder: 'Which', answers: ['Which'], explanation: 'Dos opciones claras → Which.' },
    ],
    extraVideo: {
      id: 'errores-basicos-video', kind: '⚠️ Errores Básicos', badgeLabel: '⚠️ Errores', format: 'class',
      placeName: 'Pizarra de Bondi', title: 'Errores básicos que debes evitar en inglés',
      videoId: 'jmX-KjECfqA',
      greeting: 'Repasa con Miguel los errores más típicos que cometen los estudiantes de español al hablar inglés.',
      topics: [
        ['Trampas del español', 'Edad con to be, sujetos obligatorios y pronunciación clave.'],
        ['Pulido inmediato', 'Corregir 5 hábitos frecuentes eleva tu nivel al instante.'],
      ],
      ref: 'toBe',
    },
    portalId: 'syd-to-quay', portalKind: 'Etapa 3 · Ferries', portalName: 'Circular Quay', portalAction: 'Ir a Circular Quay',
    portalTitle: 'Llega a los muelles de Circular Quay', portalDetail: 'Domina one / ones (Clase 74) y everyday vs. every day.', nextStageId: 'sydney-quay',
  },
  {
    id: 'sydney-quay', cityId: 'sydney', cityName: 'Sídney', cityOrder: 3, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Muelles del Puerto', name: 'Muelles de Circular Quay', shortLabel: 'Circular Quay',
    subtitle: 'Evita repetir sustantivos usando one y ones (Clase 74) + diferencia entre everyday y every day.',
    themeAccent: '#9bf4e1', ambience: 'bay', backdrop: 'nyc-midtown', x: 47, y: 46,
    lessonId: 'class-74', lessonNumber: 74, lessonBadge: 'Clase 74', lessonPlace: 'Muelle de Ferries',
    lessonTitle: 'Cómo usar one y ones para no repetir palabras', videoId: 'dwcR-OHxwP8',
    lessonQuote: 'En Circular Quay aprendes el truco favorito de los nativos para sonar ágil: the blue one / the big ones.',
    topics: [
      ['One (singular)', 'Reemplaza un sustantivo singular contable: I want the green one.'],
      ['Ones (plural)', 'Reemplaza un sustantivo plural: Those boats are the fastest ones.'],
      ['Bonus incluido', 'Descubre cuándo se escribe everyday junto y cuándo every day separado.'],
    ],
    ref: 'pronouns',
    p1Place: 'Taquilla del ferry', p1Title: 'Usar one y ones', p1Npc: 'Olivia', p1Role: 'Agente del ferry',
    p1Greeting: 'En vez de repetir «ferry» o «tickets» dos veces, usa one o ones.',
    p1Questions: [
      { kind: 'choice', prompt: 'Which ferry is ours? — The green ___ on the left.', options: ['one', 'ones', 'it'], answers: ['one'], explanation: 'Ferry es singular → the green one.' },
      { kind: 'choice', prompt: 'I like these seats better than the back ___.', options: ['one', 'ones', 'them'], answers: ['ones'], explanation: 'Seats es plural → the back ones.' },
    ],
    p2Place: 'Pasarela del muelle', p2Title: 'Everyday vs. Every day', p2Npc: 'Noah', p2Role: 'Capitán',
    p2Greeting: 'Every day (separado) = todos los días. Everyday (junto) = cotidiano.',
    p2Questions: [
      { kind: 'choice', prompt: 'I practice English ___ for 20 minutes.', options: ['everyday', 'every day', 'everydays'], answers: ['every day'], explanation: '«Todos los días» (frecuencia) se escribe separado: every day.' },
      { kind: 'input', prompt: 'Completa sustituyendo "shirt": This shirt is nice, but I prefer the blue ___.', placeholder: 'one', answers: ['one'], explanation: 'Shirt es singular contable → one.' },
    ],
    extraVideo: {
      id: 'everyday-video', kind: '✨ Everyday vs. Every day', badgeLabel: '✨ Detalle Clave', format: 'class',
      placeName: 'Café del Muelle', title: 'Diferencia entre Everyday y Every day',
      videoId: 'nukSNFV4YxU',
      greeting: 'Un detalle pequeño que incluso confunde a avanzados: Miguel te lo aclara en minutos.',
      topics: [
        ['Every day (2 palabras)', 'Expresión de tiempo: «todos los días» (I study every day).'],
        ['Everyday (1 palabra)', 'Adjetivo antes de sustantivo: «cotidiano» (everyday English).'],
      ],
      ref: 'adverbs',
    },
    portalId: 'syd-to-bridge', portalKind: 'Etapa 4 · Puente', portalName: 'Harbour Bridge', portalAction: 'Subir a Harbour Bridge',
    portalTitle: 'Asciende al Sydney Harbour Bridge', portalDetail: 'Domina Phrasal Verbs de nivel intermedio en la Clase 75.', nextStageId: 'sydney-bridge',
  },
  {
    id: 'sydney-bridge', cityId: 'sydney', cityName: 'Sídney', cityOrder: 4, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Mirador del Arco', name: 'Sydney Harbour Bridge', shortLabel: 'Harbour Bridge',
    subtitle: '¡Clase 75! Phrasal verbs clave del inglés diario + inglés real con telenovelas.',
    themeAccent: '#ff9ec2', ambience: 'rooftop', backdrop: 'nyc-rooftop', x: 68.5, y: 23,
    lessonId: 'class-75', lessonNumber: 75, lessonBadge: 'Clase 75', lessonPlace: 'Arco de Acero',
    lessonTitle: 'Phrasal Verbs avanzados para sonar natural', videoId: 'ENWkUo3Qi4Q',
    lessonQuote: '¡Llegaste a la Clase 75 del Curso Básico! Desde lo alto del Harbour Bridge consolidamos phrasal verbs indispensables.',
    topics: [
      ['Phrasal verbs reales', 'pick up, figure out, carry on, come back, hang out.'],
      ['Separables', 'Puedes decir pick up the phone o pick it up (pronombre siempre en medio).'],
      ['Bonus entretenido', 'Practica listening con escenas y expresiones en telenovelas.'],
    ],
    ref: 'phrasal',
    p1Place: 'Torre del puente', p1Title: 'Phrasal verbs en conversación', p1Npc: 'Emma', p1Role: 'Guía del puente',
    p1Greeting: 'Figure out significa «descifrar / resolver». ¡Usemos varios en contexto!',
    p1Questions: [
      { kind: 'choice', prompt: 'Don’t worry, we will ___ how to get to the Opera House.', options: ['figure out', 'look up to', 'turn off'], answers: ['figure out'], explanation: 'Figure out significa encontrar la solución o entender algo.' },
      { kind: 'choice', prompt: 'Let’s ___ with our friends after the concert.', options: ['hang out', 'give up', 'break down'], answers: ['hang out'], explanation: 'Hang out significa pasar el rato con amigos.' },
    ],
    p2Place: 'Pasarela del arco', p2Title: 'Pronombre en medio', p2Npc: 'Lucas', p2Role: 'Fotógrafo aéreo',
    p2Greeting: 'Cuando usas it/them con un phrasal verb separable, colócalo en el centro.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Puedo recogerte en el puerto (pick you up)».', options: ['pick', 'I can', 'at the pier', 'you up'], answers: ['I can pick you up at the pier'], explanation: 'El pronombre you va en medio de pick ... up.' },
      { kind: 'input', prompt: 'Completa «seguir adelante» (carry ___): Keep calm and carry ___!', placeholder: 'on', answers: ['on'], explanation: 'Carry on significa continuar.' },
    ],
    extraVideo: {
      id: 'telenovelas-video', kind: '🎬 Escenas · Video', badgeLabel: '🎬 Escenas', format: 'class',
      placeName: 'Mirador Sur', title: 'Aprende inglés real con escenas y telenovelas',
      videoId: 'hp_gLpsHJHk',
      greeting: 'Diviértete entrenando tu oído con diálogos expresivos y cotidianos junto a Miguel.',
      topics: [
        ['Entonación emocional', 'Escucha cómo cambia el tono al sorprenderse, enojarse o bromear.'],
        ['Expresiones naturales', 'Frases cortas que sí dicen los hablantes reales.'],
      ],
      ref: 'phrasal',
    },
    portalId: 'syd-to-opera', portalKind: 'Etapa 5 · Gran Final', portalName: 'Ópera de Sídney', portalAction: 'Entrar a la Ópera de Sídney',
    portalTitle: 'Llega a la Ópera de Sídney', portalDetail: 'Tu gran final del Curso Básico: Inglés Real en 10 minutos + Graduación Global.', nextStageId: 'sydney-opera',
  },
  {
    id: 'sydney-opera', cityId: 'sydney', cityName: 'Sídney', cityOrder: 5, cityTotal: 5,
    environment: 'exterior', environmentLabel: 'Gran Final · Curso Básico', name: 'Ópera de Sídney', shortLabel: 'Gran Final',
    subtitle: '¡Gran Final del Curso Básico! 12 ciudades, 75 clases completadas y reto final de Inglés Real.',
    themeAccent: '#ffd47c', ambience: 'rooftop', backdrop: 'nyc-grand-hall', x: 86.5, y: 43, isBoss: true,
    lessonId: 'sydney-real-english', lessonNumber: 75, lessonBadge: '🏆 Gran Final', lessonPlace: 'Velas de la Ópera',
    lessonTitle: 'Inglés real en 10 minutos · Cierre del Curso Básico', videoId: 'u4Lfg5uk9pE',
    lessonQuote: '¡Felicidades! Recorriste 12 ciudades y las 75 clases del Curso Básico. Cierra con broche de oro en la Ópera de Sídney.',
    topics: [
      ['De cero a conversación real', 'Dominas tiempos verbales, modales, preposiciones, pasiva y phrasal verbs.'],
      ['Inglés real', 'Aplica contracciones, ritmo natural y comprensión sin traducir.'],
      ['Próxima aventura', 'Prepárate para el futuro Curso Avanzado en Auckland y Singapur.'],
    ],
    ref: 'presentPerfect',
    p1Place: 'Explanada iluminada', p1Title: 'Desafío Global · Parte 1', p1Npc: 'Miguel', p1Role: 'Tu guía en la Gran Final',
    p1Greeting: 'Un repaso digno de graduación combinando tus 12 ciudades.',
    p1Questions: [
      { kind: 'choice', prompt: 'I have ___ finished all 75 basic English classes!', options: ['yet', 'already', 'since'], answers: ['already'], explanation: 'Already en presente perfecto afirmativo celebra algo ya logrado.' },
      { kind: 'choice', prompt: 'This amazing journey was ___ step by step.', options: ['complete', 'completed', 'completing'], answers: ['completed'], explanation: 'Voz pasiva en pasado: was + participio completed.' },
    ],
    p2Place: 'Escenario de la Ópera', p2Title: 'Desafío Global · Parte 2', p2Npc: 'Miguel', p2Role: 'Graduación Curso Básico',
    p2Greeting: 'Últimas dos preguntas para coronar tu vuelta al mundo en inglés.',
    p2Questions: [
      { kind: 'order', prompt: 'Ordena «Ahora puedo hablar inglés con confianza».', options: ['with confidence', 'speak English', 'Now', 'I can'], answers: ['Now I can speak English with confidence'], explanation: 'Modal can + verbo base speak.' },
      { kind: 'input', prompt: 'Completa la frase final: I am proud of ___ (mí mismo/a)!', placeholder: 'myself', answers: ['myself'], explanation: 'Pronombre reflexivo de I → myself.' },
    ],
    portalId: 'sydney-finale', portalKind: 'Vuelo Pacífico', portalName: 'Vuelo a Auckland (Avanzado)', portalAction: 'Volar a Auckland',
    portalTitle: '¡Curso Básico Completado · Rumbo a Auckland!', portalDetail: 'Conquistaste las 12 ciudades del Curso Básico. Despega hacia Nueva Zelanda para iniciar el Curso de Inglés Avanzado.', nextStageId: 'auckland-ponsonby',
  },
]

// Build normalized arrays & maps for Cities 2–12 cleanly from stageSpecs
export const expansionStages: StoryStage[] = []
export const expansionStops: StoryStop[] = []
export const expansionLessons: Record<string, LessonMeta> = {}
export const expansionQuestions: Record<string, StoryQuestion[]> = {}
export const expansionStageBackdrops: Record<string, BackdropKey> = {}

let globalOrder = 8 // NYC occupies orders 1..8

for (const spec of stageSpecs) {
  globalOrder += 1
  const p1Id = `${spec.id}-p1`
  const p2Id = `${spec.id}-p2`

  const stageStopIds: string[] = [spec.lessonId, p1Id, p2Id]
  if (spec.extraVideo) {
    if (spec.extraVideo.required) {
      // Required exams appear right after the class lesson and before the exam practice
      stageStopIds.splice(1, 0, spec.extraVideo.id)
    } else {
      // Bonus practices/songs/audiobooks appear right before the portal
      stageStopIds.push(spec.extraVideo.id)
    }
  }
  stageStopIds.push(spec.portalId)

  expansionStages.push({
    id: spec.id,
    cityId: spec.cityId,
    order: globalOrder,
    cityOrder: spec.cityOrder,
    environment: spec.environment,
    environmentLabel: spec.environmentLabel,
    kicker: `${spec.cityName} · Etapa ${spec.cityOrder} de ${spec.cityTotal} · ${spec.lessonBadge}`,
    name: spec.name,
    shortLabel: spec.shortLabel,
    subtitle: spec.subtitle,
    avatarBottom: spec.environment === 'interior' ? 16.5 : 17,
    themeAccent: spec.themeAccent,
    ambience: spec.ambience,
    overworldX: spec.x,
    overworldY: spec.y,
    isBoss: spec.isBoss,
    stops: stageStopIds,
  })

  const regionalExteriorBackdrop: Partial<Record<CityId, BackdropKey>> = {
    miami: 'miami-ocean',
    la: 'la-boulevard',
    capetown: 'capetown-bokaap',
    sydney: 'sydney-harbour',
    toronto: 'toronto-kensington',
    chicago: 'chicago-loop',
    vancouver: 'vancouver-gastown',
    dublin: 'dublin-temple',
    edinburgh: 'edinburgh-mile',
  }

  // Stage-specific architectural overrides so cities mix iconic landmarks,
  // urban street-art alleys, cozy neighborhood squares, and waterfronts
  const stageSpecificBackdrop: Partial<Record<string, BackdropKey>> = {
    'miami-wynwood': 'urban-murals',
    'miami-bayside': 'tropical-waterfront',
    'toronto-distillery': 'cozy-town',
    'toronto-downtown': 'northern-skyline',
    'toronto-niagara': 'northern-skyline',
    'chicago-riverwalk': 'northern-skyline',
    'la-venice': 'urban-murals',
    'la-melrose': 'urban-murals',
    'sf-painted': 'cozy-town',
    'sf-chinatown': 'urban-murals',
    'vancouver-granville': 'cozy-town',
    'vancouver-waterfront': 'northern-skyline',
    'vancouver-lodge': 'northern-skyline',
    'dublin-grafton': 'cozy-town',
    'dublin-liffey': 'celtic-oldtown',
    'dublin-castle': 'celtic-oldtown',
    'london-baker': 'cozy-town',
    'london-soho': 'urban-murals',
    'edinburgh-victoria': 'cozy-town',
    'edinburgh-castle': 'celtic-oldtown',
    'capetown-waterfront': 'tropical-waterfront',
    'sydney-rocks': 'cozy-town',
    'sydney-bondi': 'tropical-waterfront',
  }

  const resolvedBackdrop =
    stageSpecificBackdrop[spec.id] ??
    (spec.environment === 'exterior' && regionalExteriorBackdrop[spec.cityId]
      ? regionalExteriorBackdrop[spec.cityId]!
      : spec.backdrop)

  expansionStageBackdrops[spec.id] = resolvedBackdrop

  const pinY = spec.environment === 'interior' ? 37 : 31
  const has5 = stageStopIds.length === 5
  const xs = has5 ? [14, 34, 54, 73, 91] : [16, 40, 64, 88]

  const xOf = (id: string) => xs[stageStopIds.indexOf(id)] ?? 50

  // 1. Primary Class Lesson Stop & LessonMeta
  expansionStops.push({
    id: spec.lessonId,
    stageId: spec.id,
    activity: 'lesson',
    interaction: spec.environment === 'interior' ? 'talk' : 'building',
    kind: spec.lessonBadge,
    name: spec.lessonPlace,
    actionLabel: `Ver ${spec.lessonBadge}`,
    title: spec.lessonTitle,
    detail: `Mira el video oficial de ${spec.lessonBadge} con Miguel dentro de GramLab.`,
    x: xOf(spec.lessonId),
    pinBottom: pinY,
    npcName: 'Miguel',
    npcRole: `${spec.cityName} · ${spec.lessonBadge}`,
    npcGreeting: spec.lessonQuote,
  })

  expansionLessons[spec.lessonId] = {
    id: spec.lessonId,
    number: spec.lessonNumber,
    badgeLabel: spec.lessonBadge,
    format: 'class',
    cityName: spec.cityName,
    placeName: spec.lessonPlace,
    title: spec.lessonTitle,
    videoId: spec.videoId,
    playlistUrl: PLAYLIST_URL,
    introQuote: spec.lessonQuote,
    topics: spec.topics,
    reference: refs[spec.ref],
    nextStopId: spec.extraVideo?.required ? spec.extraVideo.id : p1Id,
  }

  // 2. Optional Extra Video (Exam / Practice / Song / Audiobook)
  if (spec.extraVideo) {
    const ex = spec.extraVideo
    expansionStops.push({
      id: ex.id,
      stageId: spec.id,
      activity: 'lesson',
      interaction: 'building',
      kind: ex.kind,
      name: ex.placeName,
      actionLabel: ex.format === 'audiobook' ? 'Escuchar Audiolibro' : `Ver ${ex.badgeLabel}`,
      title: ex.title,
      detail: ex.greeting,
      x: xOf(ex.id),
      pinBottom: pinY,
      bonus: !ex.required,
      npcName: 'Miguel',
      npcRole: ex.durationLabel ? `${ex.badgeLabel} · ${ex.durationLabel}` : ex.badgeLabel,
      npcGreeting: ex.greeting,
    })

    expansionLessons[ex.id] = {
      id: ex.id,
      number: spec.lessonNumber,
      badgeLabel: ex.badgeLabel,
      format: ex.format ?? 'class',
      durationLabel: ex.durationLabel,
      cityName: spec.cityName,
      placeName: ex.placeName,
      title: ex.title,
      videoId: ex.videoId,
      playlistUrl: ex.playlistUrl ?? PLAYLIST_URL,
      introQuote: ex.greeting,
      topics: ex.topics,
      reference: refs[ex.ref],
      nextStopId: ex.required ? p1Id : spec.portalId,
    }
  }

  // 3. Practice 1 Stop & Questions
  expansionStops.push({
    id: p1Id,
    stageId: spec.id,
    activity: 'practice',
    interaction: 'talk',
    kind: 'Conversación',
    name: spec.p1Place,
    actionLabel: `Practicar en ${spec.p1Place}`,
    title: spec.p1Title,
    detail: spec.p1Greeting,
    x: xOf(p1Id),
    pinBottom: pinY,
    npcName: spec.p1Npc,
    npcRole: spec.p1Role,
    npcGreeting: spec.p1Greeting,
  })

  expansionQuestions[p1Id] = spec.p1Questions.map((q, idx): StoryQuestion => {
    const base = {
      id: `${p1Id}-q${idx + 1}`,
      classId: spec.lessonId,
      objective: spec.ref,
      speaker: spec.p1Npc,
      contextLine: spec.p1Place,
      prompt: q.prompt,
      answers: q.answers,
      explanation: q.explanation,
      reference: refs[q.ref ?? spec.ref],
    }
    if (q.kind === 'input') {
      return { ...base, kind: 'input', placeholder: q.placeholder }
    }
    return { ...base, kind: q.kind, options: q.options ?? [] }
  })

  // 4. Practice 2 Stop & Questions
  expansionStops.push({
    id: p2Id,
    stageId: spec.id,
    activity: 'practice',
    interaction: 'shop',
    kind: spec.isBoss ? 'Prueba de Ciudad' : 'Práctica',
    name: spec.p2Place,
    actionLabel: `Entrar a ${spec.p2Place}`,
    title: spec.p2Title,
    detail: spec.p2Greeting,
    x: xOf(p2Id),
    pinBottom: pinY,
    npcName: spec.p2Npc,
    npcRole: spec.p2Role,
    npcGreeting: spec.p2Greeting,
  })

  expansionQuestions[p2Id] = spec.p2Questions.map((q, idx): StoryQuestion => {
    const base = {
      id: `${p2Id}-q${idx + 1}`,
      classId: spec.extraVideo?.required ? spec.extraVideo.id : spec.lessonId,
      objective: spec.ref,
      speaker: spec.p2Npc,
      contextLine: spec.p2Place,
      prompt: q.prompt,
      answers: q.answers,
      explanation: q.explanation,
      reference: refs[q.ref ?? spec.ref],
    }
    if (q.kind === 'input') {
      return { ...base, kind: 'input', placeholder: q.placeholder }
    }
    return { ...base, kind: q.kind, options: q.options ?? [] }
  })

  // 5. Portal Stop
  expansionStops.push({
    id: spec.portalId,
    stageId: spec.id,
    activity: 'portal',
    interaction: 'portal',
    kind: spec.portalKind,
    name: spec.portalName,
    actionLabel: spec.portalAction,
    title: spec.portalTitle,
    detail: spec.portalDetail,
    x: xOf(spec.portalId),
    pinBottom: pinY,
    targetStageId: spec.nextStageId,
  })
}
