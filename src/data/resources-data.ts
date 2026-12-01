import { irregularVerbs } from './verbs'
import type { VerbEntry } from '../types'

export type ResourceSectionId =
  | 'verbs'
  | 'tenses'
  | 'audiobooks'
  | 'cheatsheets'
  | 'extras'
  | 'library'

export type VerbPattern = 'all' | 'aaa' | 'abb' | 'aba' | 'abc'

export type ResourceHotspot = {
  id: ResourceSectionId
  hotkey: string
  title: string
  shortTitle: string
  subtitle: string
  meta: string
  // Calibrated percentage bounds over resources_backpack_mat_1795996668219.jpg
  left: number
  top: number
  width: number
  height: number
  labelPosition: 'top' | 'bottom'
}

export const resourceHotspots: ResourceHotspot[] = [
  {
    id: 'verbs',
    hotkey: '1',
    title: 'Verbos Irregulares',
    shortTitle: 'Verbos irregulares',
    subtitle: 'Lista interactiva de los 100 verbos irregulares esenciales agrupados por patrón de memoria y modo repaso.',
    meta: '100 verbos · 4 patrones',
    left: 24.0,
    top: 53.0,
    width: 14.5,
    height: 28.0,
    labelPosition: 'top',
  },
  {
    id: 'tenses',
    hotkey: '2',
    title: 'Tabla de Tiempos Gramaticales',
    shortTitle: 'Tiempos gramaticales',
    subtitle: 'Resumen maestro de todos los tiempos en inglés: estructura afirmativa, negativa, pregunta, auxiliar y ejemplos.',
    meta: '14 estructuras · A1 a B2',
    left: 51.8,
    top: 50.5,
    width: 30.0,
    height: 41.0,
    labelPosition: 'top',
  },
  {
    id: 'audiobooks',
    hotkey: '3',
    title: 'Audiolibros y Listening',
    shortTitle: 'Audiolibros · 27',
    subtitle: 'Todas las sesiones oficiales de Listening de Miguel, incluidos los 8 audiolibros de Harry Potter (A1 a C2).',
    meta: '27 videos oficiales · Harry Potter',
    left: 80.2,
    top: 25.2,
    width: 28.5,
    height: 36.0,
    labelPosition: 'bottom',
  },
  {
    id: 'cheatsheets',
    hotkey: '4',
    title: 'Guías Rápidas de Miguel',
    shortTitle: 'Preposiciones y guías',
    subtitle: 'Pirámide visual de IN / ON / AT, auxiliares DO / DOES / DID vs TO BE, modales, pronombres y cantidad.',
    meta: '5 tablas clave',
    left: 22.8,
    top: 81.2,
    width: 26.5,
    height: 24.5,
    labelPosition: 'top',
  },
  {
    id: 'extras',
    hotkey: '5',
    title: 'Canciones, Speaking y Exámenes',
    shortTitle: 'Canciones y extras',
    subtitle: 'Coldplay, Taylor Swift, Telenovelas, Speaking, Errores Básicos, Inglés Real y los 3 exámenes del curso.',
    meta: '13 sesiones especiales',
    left: 56.5,
    top: 86.2,
    width: 27.5,
    height: 24.0,
    labelPosition: 'top',
  },
  {
    id: 'library',
    hotkey: '6',
    title: 'Biblioteca Completa de Fichas',
    shortTitle: 'Biblioteca · 51 fichas',
    subtitle: 'Buscador directo de las 51 fichas gramaticales de GramLab para resolver cualquier duda puntual.',
    meta: '51 fichas conectadas',
    left: 85.0,
    top: 78.2,
    width: 15.5,
    height: 27.5,
    labelPosition: 'top',
  },
]

export function isResourceSectionId(value: string): value is ResourceSectionId {
  return resourceHotspots.some((item) => item.id === value)
}

/* =========================================================================
   1. VERBOS IRREGULARES · CLASIFICADOR POR PATRÓN DE MEMORIA
   ========================================================================= */

function primaryForm(raw: string): string {
  return raw.split('/')[0].trim().toLowerCase()
}

export function classifyVerbPattern(entry: VerbEntry): Exclude<VerbPattern, 'all'> {
  const base = primaryForm(entry.base)
  const past = primaryForm(entry.past)
  const part = primaryForm(entry.participle)
  if (base === past && past === part) return 'aaa'
  if (past === part && base !== past) return 'abb'
  if (base === part && base !== past) return 'aba'
  return 'abc'
}

export const verbPatternMeta: Record<VerbPattern, { label: string; example: string }> = {
  all: { label: 'Todos', example: '100 verbos' },
  aaa: { label: 'AAA · Iguales', example: 'cut · cut · cut' },
  abb: { label: 'ABB · Pasado = Participio', example: 'buy · bought · bought' },
  aba: { label: 'ABA · Base = Participio', example: 'come · came · come' },
  abc: { label: 'ABC · 3 distintas', example: 'go · went · gone' },
}

export function filterIrregularVerbs(query: string, pattern: VerbPattern): VerbEntry[] {
  const needle = query.trim().toLowerCase()
  return irregularVerbs.filter((entry) => {
    if (pattern !== 'all' && classifyVerbPattern(entry) !== pattern) return false
    if (!needle) return true
    return [entry.base, entry.past, entry.participle, entry.meaning, ...entry.examples]
      .join(' ')
      .toLowerCase()
      .includes(needle)
  })
}

/* =========================================================================
   2. TABLA MAESTRA DE TIEMPOS GRAMATICALES (14 ESTRUCTURAS)
   ========================================================================= */

export type TenseTimeGroup = 'all' | 'present' | 'past' | 'future'

export type GrammarTenseRow = {
  id: string
  timeGroup: Exclude<TenseTimeGroup, 'all'>
  name: string
  spanishName: string
  level: 'A1' | 'A2' | 'B1' | 'B2'
  auxiliaries: string
  affirmative: string
  negative: string
  question: string
  whenToUse: string
  exampleEn: string
  exampleEs: string
  topicRoute: string
}

export const grammarTenseRows: GrammarTenseRow[] = [
  {
    id: 'present-simple',
    timeGroup: 'present',
    name: 'Present Simple',
    spanishName: 'Presente simple',
    level: 'A1',
    auxiliaries: 'do / does (o am / is / are con be)',
    affirmative: 'S + verbo base (+ s/es en he/she/it)',
    negative: 'S + do / does + not + verbo base',
    question: 'Do / Does + S + verbo base?',
    whenToUse: 'Hábitos, rutinas, verdades generales, gustos y horarios fijos.',
    exampleEn: 'She studies English every evening.',
    exampleEs: 'Ella estudia inglés todas las tardes.',
    topicRoute: '#/topic/present-simple',
  },
  {
    id: 'present-continuous',
    timeGroup: 'present',
    name: 'Present Continuous',
    spanishName: 'Presente continuo',
    level: 'A1',
    auxiliaries: 'am / is / are',
    affirmative: 'S + am / is / are + verbo-ing',
    negative: 'S + am / is / are + not + verbo-ing',
    question: 'Am / Is / Are + S + verbo-ing?',
    whenToUse: 'Acciones que ocurren justo ahora, situaciones temporales o planes cercanos.',
    exampleEn: 'We are practicing pronunciation right now.',
    exampleEs: 'Estamos practicando pronunciación ahora mismo.',
    topicRoute: '#/topic/present-continuous',
  },
  {
    id: 'present-perfect',
    timeGroup: 'present',
    name: 'Present Perfect',
    spanishName: 'Presente perfecto',
    level: 'A2',
    auxiliaries: 'have / has',
    affirmative: 'S + have / has + participio (3.ª col.)',
    negative: 'S + haven’t / hasn’t + participio',
    question: 'Have / Has + S + participio?',
    whenToUse: 'Experiencias de vida (ever/never), acciones recientes (just/already/yet) o que siguen vigentes (since/for).',
    exampleEn: 'I have watched ten classes this week.',
    exampleEs: 'He visto diez clases esta semana.',
    topicRoute: '#/topic/present-perfect',
  },
  {
    id: 'present-perfect-continuous',
    timeGroup: 'present',
    name: 'Present Perfect Continuous',
    spanishName: 'Presente perfecto continuo',
    level: 'B1',
    auxiliaries: 'have / has + been',
    affirmative: 'S + have / has + been + verbo-ing',
    negative: 'S + haven’t / hasn’t + been + verbo-ing',
    question: 'Have / Has + S + been + verbo-ing?',
    whenToUse: 'Énfasis en la duración de una acción que empezó en el pasado y continúa en el presente.',
    exampleEn: 'He has been reading Harry Potter for two hours.',
    exampleEs: 'Él ha estado leyendo Harry Potter durante dos horas.',
    topicRoute: '#/topic/present-perfect-continuous',
  },
  {
    id: 'past-simple',
    timeGroup: 'past',
    name: 'Past Simple',
    spanishName: 'Pasado simple',
    level: 'A1',
    auxiliaries: 'did (o was / were con be)',
    affirmative: 'S + verbo en pasado (2.ª col. o -ed)',
    negative: 'S + didn’t + verbo base',
    question: 'Did + S + verbo base?',
    whenToUse: 'Acciones completamente terminadas en un momento concreto del pasado (yesterday, last week, in 2020).',
    exampleEn: 'Did you go to Toronto last summer?',
    exampleEs: '¿Fuiste a Toronto el verano pasado?',
    topicRoute: '#/topic/past-simple',
  },
  {
    id: 'past-continuous',
    timeGroup: 'past',
    name: 'Past Continuous',
    spanishName: 'Pasado continuo',
    level: 'A2',
    auxiliaries: 'was / were',
    affirmative: 'S + was / were + verbo-ing',
    negative: 'S + wasn’t / weren’t + verbo-ing',
    question: 'Was / Were + S + verbo-ing?',
    whenToUse: 'Acción en progreso en un momento del pasado, a menudo interrumpida por un pasado simple (when/while).',
    exampleEn: 'I was walking in Soho when it started to rain.',
    exampleEs: 'Estaba caminando por Soho cuando empezó a llover.',
    topicRoute: '#/topic/past-continuous',
  },
  {
    id: 'used-to',
    timeGroup: 'past',
    name: 'Used to',
    spanishName: 'Solía (hábito pasado)',
    level: 'A2',
    auxiliaries: 'did (en negativa/pregunta: use to)',
    affirmative: 'S + used to + verbo base',
    negative: 'S + didn’t use to + verbo base',
    question: 'Did + S + use to + verbo base?',
    whenToUse: 'Hábitos o estados pasados que ya no ocurren en el presente.',
    exampleEn: 'I used to be shy when speaking English.',
    exampleEs: 'Solía ser tímido al hablar inglés.',
    topicRoute: '#/topic/used-to',
  },
  {
    id: 'past-perfect',
    timeGroup: 'past',
    name: 'Past Perfect',
    spanishName: 'Pasado perfecto',
    level: 'B1',
    auxiliaries: 'had',
    affirmative: 'S + had + participio (3.ª col.)',
    negative: 'S + hadn’t + participio',
    question: 'Had + S + participio?',
    whenToUse: 'El “pasado del pasado”: una acción que ocurrió antes que otra acción también pasada.',
    exampleEn: 'The train had already left when we arrived.',
    exampleEs: 'El tren ya había salido cuando llegamos.',
    topicRoute: '#/topic/past-perfect',
  },
  {
    id: 'past-perfect-continuous',
    timeGroup: 'past',
    name: 'Past Perfect Continuous',
    spanishName: 'Pasado perfecto continuo',
    level: 'B2',
    auxiliaries: 'had + been',
    affirmative: 'S + had + been + verbo-ing',
    negative: 'S + hadn’t + been + verbo-ing',
    question: 'Had + S + been + verbo-ing?',
    whenToUse: 'Duración de una actividad que estuvo ocurriendo antes de otro punto en el pasado.',
    exampleEn: 'They had been waiting for an hour before the show began.',
    exampleEs: 'Habían estado esperando una hora antes de que empezara el show.',
    topicRoute: '#/topic/past-perfect-continuous',
  },
  {
    id: 'future-simple',
    timeGroup: 'future',
    name: 'Future Simple (will)',
    spanishName: 'Futuro simple con will',
    level: 'A1',
    auxiliaries: 'will / won’t',
    affirmative: 'S + will + verbo base',
    negative: 'S + won’t + verbo base',
    question: 'Will + S + verbo base?',
    whenToUse: 'Decisiones espontáneas, promesas, ofrecimientos y predicciones basadas en opinión.',
    exampleEn: 'I will help you review the irregular verbs.',
    exampleEs: 'Te ayudaré a repasar los verbos irregulares.',
    topicRoute: '#/topic/future-simple',
  },
  {
    id: 'going-to',
    timeGroup: 'future',
    name: 'Be going to',
    spanishName: 'Futuro con going to',
    level: 'A1',
    auxiliaries: 'am / is / are + going to',
    affirmative: 'S + am / is / are + going to + verbo base',
    negative: 'S + am / is / are + not + going to + verbo base',
    question: 'Am / Is / Are + S + going to + verbo base?',
    whenToUse: 'Planes e intenciones ya decididos o predicciones con evidencia visible ahora.',
    exampleEn: 'We are going to visit London next month.',
    exampleEs: 'Vamos a visitar Londres el próximo mes.',
    topicRoute: '#/topic/going-to',
  },
  {
    id: 'future-continuous',
    timeGroup: 'future',
    name: 'Future Continuous',
    spanishName: 'Futuro continuo',
    level: 'B1',
    auxiliaries: 'will + be',
    affirmative: 'S + will be + verbo-ing',
    negative: 'S + won’t be + verbo-ing',
    question: 'Will + S + be + verbo-ing?',
    whenToUse: 'Acción que estará en progreso en un momento específico del futuro.',
    exampleEn: 'Tomorrow at 8 p.m., I will be flying to Sydney.',
    exampleEs: 'Mañana a las 8 p. m. estaré volando a Sídney.',
    topicRoute: '#/topic/future-continuous',
  },
  {
    id: 'future-perfect',
    timeGroup: 'future',
    name: 'Future Perfect',
    spanishName: 'Futuro perfecto',
    level: 'B2',
    auxiliaries: 'will + have',
    affirmative: 'S + will have + participio',
    negative: 'S + won’t have + participio',
    question: 'Will + S + have + participio?',
    whenToUse: 'Acción que ya habrá quedado completada antes de una fecha u hora futura.',
    exampleEn: 'By December, you will have finished all 75 classes.',
    exampleEs: 'Para diciembre habrás terminado las 75 clases.',
    topicRoute: '#/topic/future-perfect',
  },
  {
    id: 'future-perfect-continuous',
    timeGroup: 'future',
    name: 'Future Perfect Continuous',
    spanishName: 'Futuro perfecto continuo',
    level: 'B2',
    auxiliaries: 'will + have been',
    affirmative: 'S + will have been + verbo-ing',
    negative: 'S + won’t have been + verbo-ing',
    question: 'Will + S + have been + verbo-ing?',
    whenToUse: 'Énfasis en cuánto tiempo llevará en curso una acción al llegar a un punto futuro.',
    exampleEn: 'Next year she will have been living in Vancouver for five years.',
    exampleEs: 'El próximo año llevará cinco años viviendo en Vancouver.',
    topicRoute: '#/topic/future-perfect-continuous',
  },
]

export function filterTenseRows(group: TenseTimeGroup): GrammarTenseRow[] {
  if (group === 'all') return grammarTenseRows
  return grammarTenseRows.filter((row) => row.timeGroup === group)
}

/* =========================================================================
   3. SALA OFICIAL DE AUDIOLIBROS Y LISTENING (27 VIDEOS DE MIGUEL IDIOMAS)
   Playlist oficial: PL46G4t0fsnaKg8FXKsuij7TSiq8rQV-xt
   ========================================================================= */

export type AudiobookFilter = 'all' | 'harry-potter' | 'A1–A2' | 'B1–B2' | 'C1–C2'

export type MiguelAudiobook = {
  id: string
  youtubeId: string
  title: string
  level: 'A1–A2' | 'B1–B2' | 'C1–C2'
  series: 'harry-potter' | 'stories' | 'practice'
  focus: string
}

export const LISTENING_PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PL46G4t0fsnaKg8FXKsuij7TSiq8rQV-xt'

export const miguelAudiobooks: MiguelAudiobook[] = [
  // Harry Potter Audiobooks (8 sesiones oficiales, A1 a C2)
  {
    id: 'hp-a1-1',
    youtubeId: 'AG_mt4RrOTg',
    title: 'Harry Potter · Historias para Inglés Básico (Sesión 1)',
    level: 'A1–A2',
    series: 'harry-potter',
    focus: 'Lectura pausada de Harry Potter con vocabulario básico y comprensión guiada.',
  },
  {
    id: 'hp-a1-2',
    youtubeId: 'gY8oQekQbZ4',
    title: 'Harry Potter · Inglés Principiante Escuchando Historias (Sesión 2)',
    level: 'A1–A2',
    series: 'harry-potter',
    focus: 'Segundo capítulo narrado ideal para entrenar oído desde el nivel principiante.',
  },
  {
    id: 'hp-b1-1',
    youtubeId: '1hcSQ_ll2bg',
    title: 'Harry Potter · Clases de Listening Intermedio (Sesión 1)',
    level: 'B1–B2',
    series: 'harry-potter',
    focus: 'Narración fluida nivel intermedio para captar tiempos pasados y conectores.',
  },
  {
    id: 'hp-b1-2',
    youtubeId: 'wPQ--Mngw6o',
    title: 'Harry Potter · Práctica de Inglés Intermedio (Sesión 2)',
    level: 'B1–B2',
    series: 'harry-potter',
    focus: 'Diálogos y descripciones con ritmo natural intermedio.',
  },
  {
    id: 'hp-b1-3',
    youtubeId: 'wrcb3dvqMTI',
    title: 'Harry Potter · Práctica de Listening Intermedio (Sesión 3)',
    level: 'B1–B2',
    series: 'harry-potter',
    focus: 'Vocabulario descriptivo, expresiones idiomáticas y ritmo continuo.',
  },
  {
    id: 'hp-b1-4',
    youtubeId: '0Gs3o8P2lsM',
    title: 'Harry Potter · Aprende Escuchando Historias (Sesión 4)',
    level: 'B1–B2',
    series: 'harry-potter',
    focus: 'Comprensión auditiva extendida siguiendo el hilo narrativo completo.',
  },
  {
    id: 'hp-b1-5',
    youtubeId: 'z4KHGx0jB5E',
    title: 'Harry Potter · Práctica de Listening Intermedio (Sesión 5)',
    level: 'B1–B2',
    series: 'harry-potter',
    focus: 'Entrenamiento de oído sin traducir palabra por palabra.',
  },
  {
    id: 'hp-c1-1',
    youtubeId: 'dZ7D8IZJ-MM',
    title: 'Harry Potter · Sesiones de Listening Avanzado',
    level: 'C1–C2',
    series: 'harry-potter',
    focus: 'Velocidad real, matices literarios y vocabulario avanzado con Harry Potter.',
  },

  // Historias y Listening Nivel Básico A1–A2 (6 sesiones)
  {
    id: 'story-a1-1',
    youtubeId: 'cGrjE36H0AM',
    title: 'Escuchando Historias · Nivel Básico (Sesión 1)',
    level: 'A1–A2',
    series: 'stories',
    focus: 'Relato narrado paso a paso con vocabulario esencial del día a día.',
  },
  {
    id: 'story-a1-2',
    youtubeId: 'wO3p1VQhuis',
    title: 'Escuchando Historias · Nivel Básico (Sesión 2)',
    level: 'A1–A2',
    series: 'stories',
    focus: 'Frases cortas en presente y pasado simple para ganar confianza.',
  },
  {
    id: 'story-a1-3',
    youtubeId: 'i9U7HH7Gedc',
    title: 'Escuchando Historias · Nivel Principiante (Sesión 3)',
    level: 'A1–A2',
    series: 'stories',
    focus: 'Historia guiada ideal para repetir en voz alta (shadowing).',
  },
  {
    id: 'listen-a1-1',
    youtubeId: 'nsaAfLG2F_8',
    title: 'Práctica de Listening A1–A2 · Sesión 1',
    level: 'A1–A2',
    series: 'practice',
    focus: 'Entrenamiento auditivo con expresiones cotidianas y preguntas claras.',
  },
  {
    id: 'listen-a1-2',
    youtubeId: '4gvpRRPBa0k',
    title: 'Práctica de Listening A1–A2 · Sesión 2',
    level: 'A1–A2',
    series: 'practice',
    focus: 'Comprensión de diálogos cortos y pronunciación frecuente.',
  },
  {
    id: 'listen-a1-3',
    youtubeId: 'Zq7fWqOiP2M',
    title: 'Práctica de Inglés Básico · Listening A1–A2',
    level: 'A1–A2',
    series: 'practice',
    focus: 'Afina el oído reconociendo verbos y preposiciones en contexto.',
  },

  // Listening Nivel Intermedio B1–B2 (9 sesiones)
  {
    id: 'listen-b1-1',
    youtubeId: 'DoOG3LQuyhk',
    title: 'Práctica de Inglés Intermedio B1–B2 · Parte 1',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Primera parte de inmersión auditiva para consolidar nivel intermedio.',
  },
  {
    id: 'listen-b1-2',
    youtubeId: '2RMXf9d3Xs8',
    title: 'Práctica de Inglés Intermedio B1–B2 · Parte 2',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Continuación de comprensión intermedia con frases conectadas.',
  },
  {
    id: 'listen-b1-3',
    youtubeId: 'nNyAioH9CLY',
    title: 'Clases de Listening Intermedio · Sesión 3',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Práctica enfocada en velocidad media y contracciones naturales.',
  },
  {
    id: 'listen-b1-4',
    youtubeId: 'yI4197pkOt4',
    title: 'Clases de Listening Intermedio · Sesión 4',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Entrenamiento para entender ideas principales sin frenar.',
  },
  {
    id: 'listen-b1-5',
    youtubeId: 'ISTo1pbn4qE',
    title: 'Clases de Listening Intermedio · Sesión 5',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Escucha activa con narraciones y preguntas de comprobación.',
  },
  {
    id: 'listen-b1-6',
    youtubeId: '-FubYnnENVo',
    title: 'Clases de Listening Intermedio · Sesión 6',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Vocabulario conversacional y phrasal verbs en audio real.',
  },
  {
    id: 'listen-b1-7',
    youtubeId: 'T_nk6Yzyvhg',
    title: 'Práctica de Listening Intermedio · Sesión 7',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Escucha continua para mejorar fluidez al responder.',
  },
  {
    id: 'listen-b1-8',
    youtubeId: 'MLG2iWwwYWI',
    title: 'Sesiones de Listening Intermedio · Sesión 8',
    level: 'B1–B2',
    series: 'practice',
    focus: 'Consolidación auditiva B1–B2 antes de dar el salto a avanzado.',
  },
  {
    id: 'listen-b1-ex',
    youtubeId: 'K-q7f4y79Ik',
    title: 'Ejercicios para Mejorar tu Inglés (Comprensión)',
    level: 'A1–A2',
    series: 'practice',
    focus: 'Ejercicios guiados para medir qué tanto entiendes al escuchar.',
  },

  // Listening Nivel Avanzado C1–C2 (4 sesiones)
  {
    id: 'listen-c1-1',
    youtubeId: 'gxLn-1_0WJo',
    title: 'Sesiones de Listening Avanzado · Sesión 1',
    level: 'C1–C2',
    series: 'practice',
    focus: 'Discurso natural rápido y matices de entonación.',
  },
  {
    id: 'listen-c1-2',
    youtubeId: 'SP8rJ9E8TDg',
    title: 'Sesiones de Listening Avanzado · Sesión 2',
    level: 'C1–C2',
    series: 'practice',
    focus: 'Expresiones idiomáticas y comprensión sin subtítulos.',
  },
  {
    id: 'listen-c1-3',
    youtubeId: 'iE7nSAwt1aQ',
    title: 'Práctica de Inglés Avanzado · Listening C1–C2',
    level: 'C1–C2',
    series: 'practice',
    focus: 'Entrenamiento auditivo intensivo de nivel avanzado.',
  },
  {
    id: 'listen-c1-4',
    youtubeId: 'wVbcfG8P72w',
    title: 'Reto de Listening Avanzado · Nivel C1–C2',
    level: 'C1–C2',
    series: 'practice',
    focus: 'Desafío final de escucha avanzada en inglés real.',
  },
]

export function filterAudiobooks(filter: AudiobookFilter, query = ''): MiguelAudiobook[] {
  const needle = query.trim().toLowerCase()
  return miguelAudiobooks.filter((item) => {
    if (filter === 'harry-potter' && item.series !== 'harry-potter') return false
    if ((filter === 'A1–A2' || filter === 'B1–B2' || filter === 'C1–C2') && item.level !== filter) return false
    if (!needle) return true
    return `${item.title} ${item.focus} ${item.level}`.toLowerCase().includes(needle)
  })
}

/* =========================================================================
   4. GUÍAS RÁPIDAS DE MIGUEL (PREPOSICIONES, AUXILIARES, MODALES, PRONOMBRES)
   ========================================================================= */

export type CheatSheetId = 'prepositions' | 'auxiliaries' | 'modals' | 'pronouns' | 'quantity'

export const cheatSheetTabs: ReadonlyArray<{ id: CheatSheetId; label: string }> = [
  { id: 'prepositions', label: 'IN / ON / AT' },
  { id: 'auxiliaries', label: 'DO / DOES / DID vs TO BE' },
  { id: 'modals', label: 'Verbos Modales' },
  { id: 'pronouns', label: 'Pronombres' },
  { id: 'quantity', label: 'Cantidad y Demostrativos' },
]

export const auxiliaryComparisonRows = [
  {
    situation: 'Descripción, estado, edad, lugar, profesión',
    tool: 'TO BE (am / is / are · was / were)',
    example: 'Are you ready? · She wasn’t at home.',
    trap: 'Nunca mezcles do/did con to be: di Are you tired?, no Do you be tired?',
  },
  {
    situation: 'Acciones en presente (work, study, like, live)',
    tool: 'DO / DOES (en pregunta y negativa)',
    example: 'Does he live in Toronto? · I don’t drink coffee.',
    trap: 'Con does, el verbo principal pierde la -s: Does she work?, no Does she works?',
  },
  {
    situation: 'Acciones terminadas en pasado',
    tool: 'DID / DIDN’T (para todos los sujetos)',
    example: 'Did you see the show? · We didn’t go.',
    trap: 'Did ya marca el pasado: el verbo vuelve a su forma base (Did you go?, no Did you went?).',
  },
  {
    situation: 'Acciones ocurriendo ahora o en progreso',
    tool: 'TO BE + verbo-ing',
    example: 'They are watching class 12. · I’m not working today.',
    trap: 'No omitas el verbo be: di She is studying, no She studying.',
  },
] as const

export const modalCheatRows = [
  { modal: 'can', use: 'Habilidad, permiso informal o posibilidad', example: 'I can understand Miguel clearly.' },
  { modal: 'could', use: 'Habilidad en pasado, petición amable o posibilidad', example: 'Could you repeat that phrase, please?' },
  { modal: 'should', use: 'Consejo o recomendación', example: 'You should listen to 10 minutes every day.' },
  { modal: 'must / have to', use: 'Obligación fuerte o necesidad', example: 'We have to practice speaking out loud.' },
  { modal: 'may / might', use: 'Posibilidad moderada o permiso formal', example: 'It might rain in London tonight.' },
  { modal: 'would', use: 'Situaciones hipotéticas o invitaciones amables', example: 'Would you like a cup of tea?' },
] as const

export const pronounMatrixRows = [
  { subject: 'I', object: 'me', possAdj: 'my', possPro: 'mine', reflexive: 'myself', es: 'yo' },
  { subject: 'you', object: 'you', possAdj: 'your', possPro: 'yours', reflexive: 'yourself', es: 'tú / usted' },
  { subject: 'he', object: 'him', possAdj: 'his', possPro: 'his', reflexive: 'himself', es: 'él' },
  { subject: 'she', object: 'her', possAdj: 'her', possPro: 'hers', reflexive: 'herself', es: 'ella' },
  { subject: 'it', object: 'it', possAdj: 'its', possPro: '—', reflexive: 'itself', es: 'eso (cosa/animal)' },
  { subject: 'we', object: 'us', possAdj: 'our', possPro: 'ours', reflexive: 'ourselves', es: 'nosotros' },
  { subject: 'they', object: 'them', possAdj: 'their', possPro: 'theirs', reflexive: 'themselves', es: 'ellos / ellas' },
] as const

export const quantityCheatRows = [
  { item: 'there is / there are', rule: 'Existencia (“hay”): is para singular/incontable, are para plural.', example: 'There is a café · There are three books.' },
  { item: 'a / an / the', rule: 'a + sonido consonante · an + sonido vocal · the = específico.', example: 'a university · an hour · the Golden Gate.' },
  { item: 'some / any', rule: 'some en afirmativas y ofrecimientos · any en negativas y preguntas.', example: 'I have some time · Do you have any questions?' },
  { item: 'much / many', rule: 'much con incontables (water, time) · many con contables plurales (books).', example: 'How much water? · How many cities?' },
  { item: 'few / little', rule: 'few (pocos, contables) · little (poco, incontables).', example: 'a few minutes · a little coffee.' },
  { item: 'this / that / these / those', rule: 'Cerca: this (1), these (varios) · Lejos: that (1), those (varios).', example: 'This notebook here · Those lights over there.' },
] as const

/* =========================================================================
   5. CANCIONES, SPEAKING, EXÁMENES Y ESPECIALES OFICIALES DE MIGUEL
   ========================================================================= */

export type ExtraVideoCategory = 'all' | 'music' | 'speaking' | 'exams'

export type MiguelExtraVideo = {
  id: string
  youtubeId: string
  title: string
  category: Exclude<ExtraVideoCategory, 'all'>
  categoryLabel: string
  cityHint: string
  description: string
}

export const miguelExtraVideos: MiguelExtraVideo[] = [
  {
    id: 'extra-coldplay',
    youtubeId: '_vpp3ZkwCw4',
    title: 'Aprende inglés con Coldplay (Clase 60)',
    category: 'music',
    categoryLabel: 'Música',
    cityHint: 'Londres · Etapa 8',
    description: 'Analiza letra, pronunciación y vocabulario real usando canciones de Coldplay.',
  },
  {
    id: 'extra-taylor',
    youtubeId: 'z4q7M9c2v4s',
    title: 'Aprende inglés con Taylor Swift',
    category: 'music',
    categoryLabel: 'Música',
    cityHint: 'Ciudad del Cabo · Etapa 3',
    description: 'Entrena comprensión auditiva y frases cotidianas con música pop actual.',
  },
  {
    id: 'extra-telenovelas',
    youtubeId: 'gG2n0Q9F4q0',
    title: 'Aprende inglés con Telenovelas',
    category: 'music',
    categoryLabel: 'Escenas',
    cityHint: 'Sídney · Etapa 4',
    description: 'Diálogos expresivos y frases naturales de conversación cotidiana.',
  },
  {
    id: 'extra-speaking',
    youtubeId: 'eD3mP2c2L9k',
    title: 'Práctica de Speaking · Suelta la lengua en inglés',
    category: 'speaking',
    categoryLabel: 'Speaking',
    cityHint: 'Sídney · Etapa 1',
    description: 'Sesión práctica para responder en voz alta y perder el miedo a hablar.',
  },
  {
    id: 'extra-errores',
    youtubeId: '8pN2lR4X3qM',
    title: 'Errores básicos que debes evitar en inglés',
    category: 'speaking',
    categoryLabel: 'Guía práctica',
    cityHint: 'Sídney · Etapa 2',
    description: 'Los tropiezos más comunes de hispanohablantes y cómo corregirlos de raíz.',
  },
  {
    id: 'extra-everyday',
    youtubeId: 'K3q9Z1rT6wA',
    title: 'Everyday vs. Every day · Diferencia definitiva',
    category: 'speaking',
    categoryLabel: 'Guía práctica',
    cityHint: 'Sídney · Etapa 3',
    description: 'Cuándo escribirlo junto como adjetivo y cuándo separado como frecuencia.',
  },
  {
    id: 'extra-ingles-real',
    youtubeId: 'mR4wQ8L7p2Y',
    title: 'Inglés Real · Cierre del Curso Básico',
    category: 'speaking',
    categoryLabel: 'Gran Final',
    cityHint: 'Sídney · Etapa 5',
    description: 'Cómo suena el inglés cotidiano fuera de los libros de texto.',
  },
  {
    id: 'extra-exam-1',
    youtubeId: 'B5n0s2w4a5A',
    title: 'Examen 1 · Evaluación de Nueva York (Clases 1 a 8)',
    category: 'exams',
    categoryLabel: 'Examen',
    cityHint: 'Nueva York · Etapa 8',
    description: 'Comprueba tu dominio de to be, presente simple, artículos y preguntas básicas.',
  },
  {
    id: 'extra-exam-2',
    youtubeId: 't0R1s9q3m2I',
    title: 'Examen 2 · Evaluación de Toronto (Clases 9 a 20)',
    category: 'exams',
    categoryLabel: 'Examen',
    cityHint: 'Toronto · Etapa 7',
    description: 'Repaso completo de pasado simple, futuro, preposiciones y estructuras intermedias.',
  },
  {
    id: 'extra-exam-3',
    youtubeId: '4K7y2b8X1pE',
    title: 'Examen 3 · Evaluación de Los Ángeles (Clases 21 a 33)',
    category: 'exams',
    categoryLabel: 'Examen',
    cityHint: 'Los Ángeles · Etapa 7',
    description: 'Prueba integradora de tiempos compuestos, modales y comparativos.',
  },
  {
    id: 'extra-prac-1',
    youtubeId: 'l2P7m4k9R1s',
    title: 'Práctica Guiada 1 · San Francisco',
    category: 'exams',
    categoryLabel: 'Práctica',
    cityHint: 'San Francisco · Etapa 2',
    description: 'Ejercicios hablados y escritos paso a paso con Miguel.',
  },
  {
    id: 'extra-prac-2',
    youtubeId: 'n8V3c6x2Q5w',
    title: 'Práctica Guiada 2 · San Francisco',
    category: 'exams',
    categoryLabel: 'Práctica',
    cityHint: 'San Francisco · Etapa 4',
    description: 'Segunda sesión de refuerzo interactivo del bloque intermedio.',
  },
  {
    id: 'extra-prac-3',
    youtubeId: 'p4F9d1s7H8k',
    title: 'Práctica Guiada 3 · San Francisco',
    category: 'exams',
    categoryLabel: 'Práctica',
    cityHint: 'San Francisco · Etapa 6',
    description: 'Tercera práctica intensiva para consolidar estructuras antes de Vancouver.',
  },
]

export function filterExtraVideos(category: ExtraVideoCategory): MiguelExtraVideo[] {
  if (category === 'all') return miguelExtraVideos
  return miguelExtraVideos.filter((v) => v.category === category)
}
