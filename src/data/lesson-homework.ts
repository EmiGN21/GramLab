import { normalizeCourseAnswer } from './story-logic'
import type { LessonStopId } from './story-logic'
import { homeworkBasicPart1 } from './homework-basic-part1'
import { homeworkBasicPart2 } from './homework-basic-part2'

export type HomeworkCategory =
  | 'homework'
  | 'oral'
  | 'review'
  | 'listening'
  | 'participation'
  | 'external'

export type HomeworkVerificationMode = 'exact' | 'keyword' | 'self-check'

export type HomeworkSlideRef = {
  src: string
  caption: string
}

export type HomeworkReferenceItem = {
  label: string
  detail: string
}

export type HomeworkTask = {
  id: string
  promptEs: string
  hint?: string
  placeholder: string
  /** 'exact' compares against acceptedAnswers; 'keyword' checks requiredAnyKeywords + minWords; 'self-check' is a checkbox/oral confirmation */
  verificationMode?: HomeworkVerificationMode
  /** Target language for input field ('en' default, 'es' for EN->ES translations or Spanish explanations) */
  inputLang?: 'en' | 'es'
  /** Accepted canonical answers for 'exact' mode */
  acceptedAnswers: string[]
  /** For 'keyword' mode: every inner group must have at least one match in the canonicalized answer */
  requiredAnyKeywords?: ReadonlyArray<readonly string[]>
  /** For 'keyword' mode: minimum number of words for a full credit response */
  minWords?: number
  modelAnswer: string
  explanation: string
}

export type LessonHomework = {
  lessonId: LessonStopId
  category: HomeworkCategory
  videoTimestamp?: string
  videoMomentUrl?: string
  videoMomentLabel?: string
  title: string
  instructions: string
  videoTip: string
  auditNote?: string
  slideImages?: ReadonlyArray<HomeworkSlideRef>
  referenceList?: ReadonlyArray<HomeworkReferenceItem>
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

export const HOMEWORK_CATEGORY_LABELS: Record<HomeworkCategory, string> = {
  homework: 'Tarea oficial del video',
  oral: 'Tarea oral del video',
  review: 'Repaso sugerido',
  listening: 'Escucha complementaria',
  participation: 'Consigna de participación',
  external: 'Práctica externa mencionada',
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
  [/\bcannot\b/g, 'can not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bshouldn't\b/g, 'should not'],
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
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will'],
  [/\bi'd\b/g, 'i would'],
  [/\byou'd\b/g, 'you would'],
  [/\bhe'd\b/g, 'he would'],
  [/\bshe'd\b/g, 'she would'],
  [/\bwe'd\b/g, 'we would'],
  [/\bthey'd\b/g, 'they would'],
]

const NUMBER_EQUIVALENTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b92\b/g, 'ninety two'],
  [/\b72\b/g, 'seventy two'],
  [/\b45\b/g, 'forty five'],
  [/\b31\b/g, 'thirty one'],
  [/\b24\b/g, 'twenty four'],
  [/\b20\b/g, 'twenty'],
  [/\b16\b/g, 'sixteen'],
  [/\b6\b/g, 'six'],
  [/\b5\b/g, 'five'],
  [/\b3\b/g, 'three'],
  [/\b2\b/g, 'two'],
  [/\b1\b/g, 'one'],
]

function stripDiacritics(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export function canonicalizeHomeworkAnswer(raw: string): string {
  let clean = stripDiacritics(normalizeCourseAnswer(raw))
    .replace(/[-–—]/g, ' ')
    .replace(/[,;:¿¡"“”().!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  for (const [pattern, expanded] of CONTRACTION_EXPANSIONS) {
    clean = clean.replace(pattern, expanded)
  }

  for (const [pattern, word] of NUMBER_EQUIVALENTS) {
    clean = clean.replace(pattern, word)
  }

  // Normalize "p m" / "pm" / "a m" / "am" spacing
  clean = clean
    .replace(/\bp\s+m\b/g, 'pm')
    .replace(/\ba\s+m\b/g, 'am')
    .replace(/\s+/g, ' ')
    .trim()

  return clean
}

function tokenOverlapRatio(a: string, b: string): number {
  const tokensA = a.split(' ').filter(Boolean)
  const tokensB = b.split(' ').filter(Boolean)
  if (!tokensA.length || !tokensB.length) return 0
  const setB = new Set(tokensB)
  const shared = tokensA.filter((token) => setB.has(token)).length
  return shared / Math.max(tokensA.length, tokensB.length)
}

function containsKeyword(normalizedText: string, keyword: string): boolean {
  const normalizedKeyword = canonicalizeHomeworkAnswer(keyword)
  if (!normalizedKeyword) return false
  const escaped = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${escaped}\\b`, 'i').test(normalizedText)
}

export function evaluateHomeworkTask(task: HomeworkTask, userAnswer: string): HomeworkTaskResult {
  const mode = task.verificationMode ?? 'exact'
  const trimmed = userAnswer.trim()

  if (mode === 'self-check') {
    const checked = trimmed === 'done' || trimmed === 'true' || trimmed.length >= 2
    return {
      taskId: task.id,
      status: checked ? 'correct' : 'wrong',
      userAnswer: checked ? 'Completado' : '',
      modelAnswer: task.modelAnswer,
      explanation: task.explanation,
    }
  }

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

  if (mode === 'keyword') {
    const words = normalizedInput.split(' ').filter(Boolean)
    const minWords = task.minWords ?? 3
    const groups = task.requiredAnyKeywords ?? []
    const matchedGroups = groups.filter((group) =>
      group.some((kw) => containsKeyword(normalizedInput, kw)),
    ).length

    const hasAllGroups = groups.length === 0 || matchedGroups === groups.length
    const hasEnoughWords = words.length >= minWords

    let status: HomeworkTaskStatus = 'wrong'
    if (hasAllGroups && hasEnoughWords) {
      status = 'correct'
    } else if ((groups.length > 0 && matchedGroups > 0) || words.length >= Math.max(2, minWords - 1)) {
      status = 'almost'
    }

    return {
      taskId: task.id,
      status,
      userAnswer: trimmed,
      modelAnswer: task.modelAnswer,
      explanation: task.explanation,
    }
  }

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

  const bestOverlap = normalizedTargets.length
    ? Math.max(...normalizedTargets.map((target) => tokenOverlapRatio(normalizedInput, target)))
    : 0
  const status: HomeworkTaskStatus = bestOverlap >= 0.7 ? 'almost' : 'wrong'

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
 * Official end-of-video homeworks & verified consignas for Profesor Miguel's Basic Course (Clases 1–75).
 * Classes marked "Sin tarea detectada" in the official audit are intentionally omitted (never invented).
 */
export const officialVideoHomeworks: Partial<Record<LessonStopId, LessonHomework>> = {
  ...homeworkBasicPart1,
  ...homeworkBasicPart2,
}

/**
 * Returns the verified official video homework / consigna for a lesson,
 * or null if the class has no detected homework.
 */
export function getHomeworkForLesson(lessonId: LessonStopId): LessonHomework | null {
  return officialVideoHomeworks[lessonId] ?? null
}

export function getOfficialHomeworkSummary() {
  const entries = Object.values(officialVideoHomeworks).filter((item): item is LessonHomework => Boolean(item))
  return {
    totalConfigured: entries.length,
    explicitHomework: entries.filter((e) => e.category === 'homework' || e.category === 'oral').length,
    nonQuizConsignas: entries.filter((e) => e.category !== 'homework' && e.category !== 'oral').length,
  }
}
