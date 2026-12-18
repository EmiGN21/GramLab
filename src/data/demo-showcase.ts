import { courseQuestions, emptyCourse, findCity, stagesForCity, stopsForStage, storyLessons } from './story-logic'
import type { CourseProgress, LessonStopId, PracticeStopId, StageId } from './story-logic'

export type DemoActionKind = 'route' | 'open-pack' | 'open-diploma'

export type DemoStep = {
  id: string
  shortLabel: string
  title: string
  pitch: string
  action: DemoActionKind
  route?: string
}

export const DEMO_STEPS: ReadonlyArray<DemoStep> = [
  {
    id: 'nyc-street',
    shortLabel: '1. Escenario NYC',
    title: 'Escenario Interactivo · Calle de Nueva York',
    pitch: 'Escena nocturna 16-bit con edificios interactivos, más de 5 animaciones en primer plano, clima urbano y avatar recorriendo la calle.',
    action: 'route',
    route: '#/course/stage/nyc-street',
  },
  {
    id: 'lesson-homework',
    shortLabel: '2. Clase + Tarea',
    title: 'Clase 01 + Tarea Oficial al Final del Video',
    pitch: 'Video oficial de YouTube, Profe Miguel libre en la guía lateral y el módulo de tarea real del final del video con diapositiva verificada y corrección instantánea (75 clases auditadas).',
    action: 'route',
    route: '#/course/class-1',
  },
  {
    id: 'practice-coach',
    shortLabel: '3. Práctica',
    title: 'Ejercicios con Profe Miguel en Vivo',
    pitch: 'Escena de práctica con personaje local y Miguel reaccionando al instante con destellos al acertar o pistas al fallar.',
    action: 'route',
    route: '#/course/practice-a',
  },
  {
    id: 'notes-guide',
    shortLabel: '4. Apuntes',
    title: 'Apuntes Rediseñados · Estética GramLab',
    pitch: 'Fichas de gramática integradas a la estética pixel-art nocturna: tablas claras, código de colores, ejercicios rápidos y nota personal guardada.',
    action: 'route',
    route: '#/topic/pronouns?course=class-1',
  },
  {
    id: 'flashcards',
    shortLabel: '5. Flashcards',
    title: 'Flashcards · Curso, Frecuentes y Propias',
    pitch: 'Tarjetas interactivas con audio en inglés: vocabulario de las clases de Miguel, palabras de uso frecuente y creador para guardar tus propias palabras.',
    action: 'route',
    route: '#/flashcards',
  },
  {
    id: 'backpack',
    shortLabel: '6. Mochila',
    title: 'Mochila de Viaje · Cuadernos y Audiolibros',
    pitch: 'Pañuelo pixel art que se llena al avanzar: 5 audiolibros de Harry Potter, 100 verbos irregulares, tiempos y cuaderno de repaso.',
    action: 'open-pack',
  },
  {
    id: 'world-map',
    shortLabel: '7. 16 Ciudades',
    title: 'Mapa Mundial · Arco I, II y III',
    pitch: 'Ruta geográfica completa: 12 ciudades de Arco I (Básico a Sídney), 2 de Arco II (Avanzado hasta Singapur) y 2 de Arco III (Inmersión en Malta y Hong Kong).',
    action: 'route',
    route: '#/course/world',
  },
  {
    id: 'diploma',
    shortLabel: '8. Diploma',
    title: 'Certificado Descargable (.png)',
    pitch: 'Diploma personalizable del curso con medallas de Arco I y Arco II listo para descargar como imagen.',
    action: 'open-diploma',
  },
]

/**
 * Checks whether the current URL requests launching directly into the
 * Profesor Miguel guided demo tour (`?demo=1` or `#/...?...demo=1`).
 */
export function isDemoLaunchRequested(search: string, hash: string): boolean {
  try {
    const searchParams = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
    if (searchParams.get('demo') === '1') return true
    const hashQueryIndex = hash.indexOf('?')
    if (hashQueryIndex >= 0) {
      const hashParams = new URLSearchParams(hash.slice(hashQueryIndex + 1))
      if (hashParams.get('demo') === '1') return true
    }
  } catch {
    return false
  }
  return false
}

/**
 * Builds the direct shareable URL that opens the guided demo automatically.
 */
export function buildDemoShareUrl(origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '')
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${cleanOrigin}${cleanPath}?demo=1`
}

function markStageCompleteForDemo(progress: CourseProgress, stageId: StageId): CourseProgress {
  const watched = new Set(progress.watchedLessons ?? [])
  const practices = { ...progress.practices }
  const visited = new Set(progress.visitedStages ?? [])
  visited.add(stageId)

  for (const stop of stopsForStage(stageId)) {
    if (stop.activity === 'lesson') {
      watched.add(stop.id as LessonStopId)
    } else if (stop.activity === 'practice') {
      const pid = stop.id as PracticeStopId
      const total = courseQuestions[pid]?.length ?? 3
      practices[pid] = {
        last: { id: `demo-${pid}`, correct: total, at: '2026-12-02T12:00:00.000Z' },
        best: { id: `demo-${pid}`, correct: total, at: '2026-12-02T12:00:00.000Z' },
      }
    }
  }

  return {
    ...progress,
    watched: true,
    watchedLessons: [...watched],
    visitedStages: [...visited],
    practices,
  }
}

/**
 * Builds a rich, curated showcase profile so Profesor Miguel can preview
 * unlocked notebooks, audiobooks, Cuaderno de Repaso, cities, homework stamps,
 * and a downloadable Basic Course Graduation Diploma in one click.
 */
export function createDemoProfileProgress(): CourseProgress {
  let progress: CourseProgress = {
    ...emptyCourse(),
    started: true,
    watched: true,
    freeExplore: true,
    studentName: 'Prof. Miguel (Demo)',
    currentStage: 'nyc-street',
    lastStop: 'class-1',
    homeworks: {
      'class-1': {
        answers: [
          "I'm with my mom.",
          "I'm with my sister.",
          "I'm with your dad.",
          "I'm with your friend.",
          "I'm with your friends.",
          "I'm with your brothers.",
        ],
        correct: 6,
        total: 6,
        submittedAt: '2026-12-02T12:00:00.000Z',
      },
      'class-69': {
        answers: [
          'This chair is big.',
          'That girl is my sister.',
          'These shoes are too big.',
          'Those books are red.',
          'This coat is too expensive.',
          'That dress is flawless.',
        ],
        correct: 6,
        total: 6,
        submittedAt: '2026-12-06T16:00:00.000Z',
      },
    },
  }

  // Unlock NYC, Miami, London, and Sydney final stage so notebooks, audiobooks, and Basic Diploma shine!
  for (const stage of stagesForCity('nyc')) {
    progress = markStageCompleteForDemo(progress, stage.id)
  }
  const londonStages = findCity('london').stages
  if (londonStages[0]) {
    progress = markStageCompleteForDemo(progress, londonStages[0])
  }
  const sydneyStages = findCity('sydney').stages
  const sydneyFinal = sydneyStages[sydneyStages.length - 1]
  if (sydneyFinal) {
    progress = markStageCompleteForDemo(progress, sydneyFinal)
  }

  // Ensure flagship audiobooks & key basic/advanced classes are marked watched for a filled Traveler Pack
  const bonusLessons: LessonStopId[] = [
    'listening-hp-1',
    'class-14',
    'class-21',
    'class-31',
    'adv-class-1',
  ].filter((id) => Boolean(storyLessons[id]))

  const watchedSet = new Set([...(progress.watchedLessons ?? []), ...bonusLessons])

  return {
    ...progress,
    watchedLessons: [...watchedSet],
    // Keep 1 realistic mistake so Profesor Miguel can test the Cuaderno de Repaso inside the Mochila!
    mistakes: ['nyc-02-b1'],
  }
}
