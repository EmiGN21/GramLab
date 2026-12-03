import { normalizeCourseAnswer } from './story-logic'
import type { LessonStopId } from './story-logic'

export type HomeworkTask = {
  id: string
  promptEs: string
  hint?: string
  placeholder: string
  acceptedAnswers: string[]
  modelAnswer: string
  explanation: string
}

export type LessonHomework = {
  lessonId: LessonStopId
  title: string
  instructions: string
  videoTip: string
  tasks: HomeworkTask[]
}

export type HomeworkSubmission = {
  answers: string[]
  correct: number
  total: number
  submittedAt: string
}

export type HomeworkTaskStatus = 'correct' | 'almost' | 'wrong'

export type HomeworkTaskResult = {
  taskId: string
  status: HomeworkTaskStatus
  userAnswer: string
  modelAnswer: string
  explanation: string
}

export type HomeworkEvaluation = {
  results: HomeworkTaskResult[]
  correct: number
  almost: number
  total: number
  perfect: boolean
}

const CONTRACTION_EXPANSIONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bwhat's\b/g, 'what is'],
  [/\bwhere's\b/g, 'where is'],
  [/\bwho's\b/g, 'who is'],
  [/\bthat's\b/g, 'that is'],
  [/\bthere's\b/g, 'there is'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\bi'd\b/g, 'i would'],
]

export function canonicalizeHomeworkAnswer(raw: string): string {
  let clean = normalizeCourseAnswer(raw)
    .replace(/[,;:¿¡"“”()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  for (const [pattern, expanded] of CONTRACTION_EXPANSIONS) {
    clean = clean.replace(pattern, expanded)
  }
  return clean.replace(/\s+/g, ' ').trim()
}

function tokenOverlapRatio(a: string, b: string): number {
  const tokensA = a.split(' ').filter(Boolean)
  const tokensB = b.split(' ').filter(Boolean)
  if (!tokensA.length || !tokensB.length) return 0
  const setB = new Set(tokensB)
  const shared = tokensA.filter((token) => setB.has(token)).length
  return shared / Math.max(tokensA.length, tokensB.length)
}

export function evaluateHomeworkTask(task: HomeworkTask, userAnswer: string): HomeworkTaskResult {
  const trimmed = userAnswer.trim()
  if (!trimmed) {
    return {
      taskId: task.id,
      status: 'wrong',
      userAnswer: '',
      modelAnswer: task.modelAnswer,
      explanation: task.explanation,
    }
  }

  const normalizedInput = canonicalizeHomeworkAnswer(trimmed)
  const normalizedTargets = task.acceptedAnswers.map(canonicalizeHomeworkAnswer)

  if (normalizedTargets.includes(normalizedInput)) {
    return {
      taskId: task.id,
      status: 'correct',
      userAnswer: trimmed,
      modelAnswer: task.modelAnswer,
      explanation: task.explanation,
    }
  }

  const bestOverlap = Math.max(...normalizedTargets.map((target) => tokenOverlapRatio(normalizedInput, target)))
  const status: HomeworkTaskStatus = bestOverlap >= 0.72 ? 'almost' : 'wrong'

  return {
    taskId: task.id,
    status,
    userAnswer: trimmed,
    modelAnswer: task.modelAnswer,
    explanation: task.explanation,
  }
}

export function evaluateHomeworkSubmission(homework: LessonHomework, answers: string[]): HomeworkEvaluation {
  const results = homework.tasks.map((task, idx) => evaluateHomeworkTask(task, answers[idx] ?? ''))
  const correct = results.filter((r) => r.status === 'correct').length
  const almost = results.filter((r) => r.status === 'almost').length
  return {
    results,
    correct,
    almost,
    total: homework.tasks.length,
    perfect: correct === homework.tasks.length && homework.tasks.length > 0,
  }
}

/**
 * Official end-of-video homeworks taken directly from Profesor Miguel's YouTube classes.
 * Only verified tasks from the actual video slides are listed here (never invented).
 */
export const officialVideoHomeworks: Partial<Record<LessonStopId, LessonHomework>> = {
  'class-1': {
    lessonId: 'class-1',
    title: 'Tarea oficial de la Clase #1 · Yo estoy (I am / I’m)',
    instructions:
      'Esta es la tarea exacta que deja el Profe Miguel al final del video (minuto 28:21). Traduce las 6 frases al inglés usando «I am» o «I’m» + «with».',
    videoTip: 'Estructura del video: Yo estoy = I am / I’m · con = with · mi = my · tu / tus = your.',
    tasks: [
      {
        id: 'hw-c1-1',
        promptEs: '1. Estoy con mi mamá',
        hint: 'I am / I’m + with + my + mom (o mother)',
        placeholder: "Ej: I'm with my mom",
        acceptedAnswers: [
          'I am with my mom',
          "I'm with my mom",
          'I am with my mother',
          "I'm with my mother",
          'I am with my mum',
          "I'm with my mum",
        ],
        modelAnswer: "I'm with my mom. (o: I am with my mom.)",
        explanation: '«Estoy» = I am / I’m, «con» = with, «mi mamá» = my mom (o my mother).',
      },
      {
        id: 'hw-c1-2',
        promptEs: '2. Estoy con mi hermana',
        hint: 'I am / I’m + with + my + sister',
        placeholder: "Ej: I'm with my sister",
        acceptedAnswers: ['I am with my sister', "I'm with my sister"],
        modelAnswer: "I'm with my sister. (o: I am with my sister.)",
        explanation: 'Usamos «my» (mi) + «sister» (hermana): I’m with my sister.',
      },
      {
        id: 'hw-c1-3',
        promptEs: '3. Estoy con tu papá',
        hint: 'I am / I’m + with + your + dad (o father)',
        placeholder: "Ej: I'm with your dad",
        acceptedAnswers: [
          'I am with your dad',
          "I'm with your dad",
          'I am with your father',
          "I'm with your father",
        ],
        modelAnswer: "I'm with your dad. (o: I am with your dad.)",
        explanation: '«Tu» se traduce como «your» y «papá» como «dad» (o «father»).',
      },
      {
        id: 'hw-c1-4',
        promptEs: '4. Estoy con tu amiga',
        hint: 'I am / I’m + with + your + friend',
        placeholder: "Ej: I'm with your friend",
        acceptedAnswers: ['I am with your friend', "I'm with your friend"],
        modelAnswer: "I'm with your friend. (o: I am with your friend.)",
        explanation: 'En inglés «friend» sirve tanto para amigo como para amiga.',
      },
      {
        id: 'hw-c1-5',
        promptEs: '5. Estoy con tus amigos',
        hint: '«your» también significa «tus» (no cambia en plural) + friends',
        placeholder: "Ej: I'm with your friends",
        acceptedAnswers: ['I am with your friends', "I'm with your friends"],
        modelAnswer: "I'm with your friends. (o: I am with your friends.)",
        explanation: 'Los posesivos en inglés no llevan -s: «tus amigos» = your friends (nunca «yours friends»).',
      },
      {
        id: 'hw-c1-6',
        promptEs: '6. Estoy con tus hermanos',
        hint: 'I am / I’m + with + your + brothers (o siblings)',
        placeholder: "Ej: I'm with your brothers",
        acceptedAnswers: [
          'I am with your brothers',
          "I'm with your brothers",
          'I am with your siblings',
          "I'm with your siblings",
          'I am with your brothers and sisters',
          "I'm with your brothers and sisters",
        ],
        modelAnswer: "I'm with your brothers. (o: I am with your siblings.)",
        explanation: '«Tus hermanos» se traduce como «your brothers» (o «your siblings» si incluye hombres y mujeres).',
      },
    ],
  },
}

/**
 * Returns the verified official video homework for a lesson, or null if not yet transcribed.
 */
export function getHomeworkForLesson(lessonId: LessonStopId): LessonHomework | null {
  return officialVideoHomeworks[lessonId] ?? null
}
