export const courseStops = [
  { id: 'class-1', kind: 'Clase 01', name: 'Instituto', title: 'Pronombres y verbo to be', detail: 'Identifica quién habla y presenta a otras personas.' },
  { id: 'practice-a', kind: 'Práctica 01', name: 'Sala de práctica', title: 'Quién es y de quién es', detail: 'Reconoce pronombres de sujeto y posesivos en contexto.' },
  { id: 'practice-b', kind: 'Práctica 02', name: 'Biblioteca', title: 'Construye la frase', detail: 'Arma afirmaciones sobre familiares y amistades con am, is y are.' },
  { id: 'class-2', kind: 'Clase 02', name: 'Cafetería', title: 'Continúa en Nueva York', detail: 'Termina el recorrido de la primera clase para abrir esta parada.' },
] as const

export type CourseStop = (typeof courseStops)[number]['id']
export type PracticeId = 'practice-a' | 'practice-b'
export const avatarIds = ['avatar-1', 'avatar-2', 'avatar-3', 'avatar-4'] as const
export type AvatarId = (typeof avatarIds)[number]
export type CourseScore = { id: string; correct: number; at: string }
export type PracticeProgress = {
  skipped?: boolean
  last?: CourseScore
  best?: CourseScore
  draft?: { index: number; answers: string[] }
}
export type CourseProgress = {
  version: 1
  avatar: AvatarId
  started: boolean
  watched: boolean
  lastStop: CourseStop
  practices: Partial<Record<PracticeId, PracticeProgress>>
}

export const emptyCourse = (): CourseProgress => ({
  version: 1, avatar: 'avatar-1', started: false, watched: false, lastStop: 'class-1', practices: {},
})

const isObject = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const isScore = (score: unknown, total: number): score is CourseScore => isObject(score) && typeof score.id === 'string' && typeof score.at === 'string' && typeof score.correct === 'number' && Number.isInteger(score.correct) && score.correct >= 0 && score.correct <= total
export const isPracticeId = (value: string): value is PracticeId => value === 'practice-a' || value === 'practice-b'
export const isCourseStop = (value: string): value is CourseStop => courseStops.some((stop) => stop.id === value)

export function isCourseProgress(value: unknown): value is CourseProgress {
  if (!isObject(value) || value.version !== 1 || !avatarIds.some((id) => id === value.avatar) || typeof value.started !== 'boolean' || typeof value.watched !== 'boolean' || typeof value.lastStop !== 'string' || !isCourseStop(value.lastStop) || !isObject(value.practices)) return false
  return Object.entries(value.practices).every(([id, progress]) => {
    if (!isPracticeId(id) || !isObject(progress)) return false
    const total = courseQuestions[id].length
    const { skipped, last, best, draft } = progress
    return (skipped === undefined || typeof skipped === 'boolean') &&
      (last === undefined || isScore(last, total)) && (best === undefined || isScore(best, total)) &&
      (draft === undefined || (isObject(draft) && typeof draft.index === 'number' && Number.isInteger(draft.index) && draft.index >= 0 && draft.index < total && Array.isArray(draft.answers) && draft.answers.every((answer) => typeof answer === 'string') && (draft.answers.length === draft.index || draft.answers.length === draft.index + 1)))
  })
}

export function nextCourseStop(progress: CourseProgress): CourseStop {
  if (!progress.watched) return 'class-1'
  for (const id of ['practice-a', 'practice-b'] as const) {
    if (!progress.practices[id]?.last && !progress.practices[id]?.skipped) return id
  }
  return 'class-2'
}

export function isCourseStopAvailable(progress: CourseProgress, stop: CourseStop) {
  if (!progress.started) return false
  if (stop === 'class-1') return true
  if (stop === 'class-2') return nextCourseStop(progress) === 'class-2'
  return progress.watched
}

type Question = {
  id: string
  classId: 'class-1'
  objective: 'subject' | 'possessive' | 'to-be'
  prompt: string
  answers: string[]
  explanation: string
  reference: { route: string; label: string }
} & ({ kind: 'choice' | 'order'; options: string[] } | { kind: 'input' })

const pronouns = { route: '#/topic/pronouns', label: 'Consultar pronombres y posesivos' }
const toBe = { route: '#/topic/present-simple?section=to-be', label: 'Consultar las formas de to be' }
const classId = 'class-1'

export const courseQuestions: Record<PracticeId, Question[]> = {
  'practice-a': [
    { id: 'nyc-01-a1', classId, objective: 'subject', kind: 'choice', prompt: 'Ana is here. ___ is here.', options: ['Her', 'She', 'He'], answers: ['She'], explanation: 'She sustituye a Ana cuando ella es el sujeto. Her no funciona como sujeto.', reference: pronouns },
    { id: 'nyc-01-a2', classId, objective: 'possessive', kind: 'choice', prompt: 'I am Leo. ___ name is Leo.', options: ['My', 'I', 'He'], answers: ['My'], explanation: 'My va delante de name para decir «mi nombre». I significa «yo» y funciona como sujeto.', reference: pronouns },
    { id: 'nyc-01-a3', classId, objective: 'subject', kind: 'choice', prompt: 'Ana and Leo are friends. ___ are friends.', options: ['Their', 'She', 'They'], answers: ['They'], explanation: 'They sustituye a Ana y Leo juntos. Their va delante de un sustantivo para indicar posesión.', reference: pronouns },
    { id: 'nyc-01-a4', classId, objective: 'possessive', kind: 'choice', prompt: 'Leo has a sister. ___ sister is Ana.', options: ['He', 'Her', 'His'], answers: ['His'], explanation: 'His sister significa «su hermana» cuando el poseedor es Leo. He se usa como sujeto.', reference: pronouns },
  ],
  'practice-b': [
    { id: 'nyc-01-b1', classId, objective: 'to-be', kind: 'choice', prompt: 'My cousins ___ here.', options: ['is', 'are', 'am'], answers: ['are'], explanation: 'My cousins equivale a they. Con un sujeto plural usamos are.', reference: toBe },
    { id: 'nyc-01-b2', classId, objective: 'to-be', kind: 'order', prompt: 'Ordena las palabras para decir «Leo es mi hermano».', options: ['my', 'Leo', 'brother', 'is'], answers: ['Leo is my brother'], explanation: 'El sujeto Leo va primero, seguido por is y luego my brother.', reference: toBe },
    { id: 'nyc-01-b3', classId, objective: 'to-be', kind: 'input', prompt: 'Escribe en inglés «Nosotros somos estudiantes». Puedes usar una contracción.', answers: ['We are students', "We're students"], explanation: 'Con we usamos are. We’re es la contracción de we are.', reference: toBe },
    { id: 'nyc-01-b4', classId, objective: 'to-be', kind: 'input', prompt: 'Completa con una palabra. I ___ Ana’s friend.', answers: ['am'], explanation: 'Con I usamos am. La oración dice «Soy amigo o amiga de Ana».', reference: toBe },
  ],
}

const normalize = (answer: string) => answer.trim().toLowerCase().replace(/[’‘ʼ]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ')

export const isCourseAnswerCorrect = (question: Question, answer: string) => question.answers.some((accepted) => normalize(accepted) === normalize(answer))
