import { categoryMeta } from './catalog'
import { courseQuestions, storyLessons } from './story-logic'
import type { GrammarCategory, LearningItem, Level, ProgressRecord, VerbEntry } from '../types'

export type VerbPattern = 'AAA' | 'ABB' | 'ABA' | 'ABC'
export type VerbPatternFilter = 'All' | VerbPattern
export type LibraryStatusFilter = 'all' | 'completed' | 'with-notes'
export type LibraryLevelFilter = 'All' | Level

export type TopicLessonLink = {
  id: string
  number: number
  badgeLabel: string
  title: string
  cityName: string
  route: string
  isPrimary: boolean
}

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en')
    .trim()

const splitVariants = (value: string) =>
  value
    .split(/\s*\/\s*/)
    .map((part) => part.trim().toLocaleLowerCase('en'))
    .filter(Boolean)

const sharesForm = (a: readonly string[], b: readonly string[]) =>
  a.some((form) => b.includes(form))

export function getVerbPattern(verb: VerbEntry): VerbPattern {
  const baseForms = splitVariants(verb.base)
  const pastForms = splitVariants(verb.past)
  const participleForms = splitVariants(verb.participle)

  if (
    baseForms.some((form) => pastForms.includes(form) && participleForms.includes(form))
  ) {
    return 'AAA'
  }
  if (sharesForm(baseForms, participleForms)) {
    return 'ABA'
  }
  if (sharesForm(pastForms, participleForms)) {
    return 'ABB'
  }
  return 'ABC'
}

export const verbPatternMeta: Array<{
  id: VerbPatternFilter
  label: string
  hint: string
}> = [
  { id: 'All', label: 'Todos', hint: 'Los 100 verbos esenciales' },
  { id: 'AAA', label: 'Iguales (A-A-A)', hint: 'cut · cut · cut' },
  { id: 'ABB', label: 'Pasado = Participio (A-B-B)', hint: 'buy · bought · bought' },
  { id: 'ABA', label: 'Base = Participio (A-B-A)', hint: 'come · came · come' },
  { id: 'ABC', label: '3 formas (A-B-C)', hint: 'go · went · gone' },
]

export function filterIrregularVerbs(
  verbs: readonly VerbEntry[],
  query: string,
  pattern: VerbPatternFilter = 'All',
): VerbEntry[] {
  const needle = normalizeText(query)
  const words = needle ? needle.split(/\s+/) : []

  return verbs.filter((entry) => {
    if (pattern !== 'All' && getVerbPattern(entry) !== pattern) return false
    if (!words.length) return true
    const haystack = normalizeText(
      [
        entry.base,
        entry.past,
        entry.participle,
        entry.meaning,
        ...(entry.aliases ?? []),
        ...entry.examples,
      ].join(' '),
    )
    return words.every((word) => haystack.includes(word))
  })
}

export function extractTopicIdFromRoute(route: string): string | null {
  const match = route.match(/^#\/topic\/([^?#]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export function getLessonsForTopic(topicId: string, limit = 8): TopicLessonLink[] {
  const links = new Map<string, TopicLessonLink>()

  for (const lesson of Object.values(storyLessons)) {
    if (lesson.format === 'audiobook') continue
    if (extractTopicIdFromRoute(lesson.reference.route) === topicId) {
      links.set(lesson.id, {
        id: lesson.id,
        number: lesson.number,
        badgeLabel: lesson.badgeLabel,
        title: lesson.title,
        cityName: lesson.cityName,
        route: `#/course/${lesson.id}`,
        isPrimary: true,
      })
    }
  }

  for (const questionGroup of Object.values(courseQuestions)) {
    for (const question of questionGroup) {
      if (extractTopicIdFromRoute(question.reference.route) !== topicId) continue
      const lesson = storyLessons[question.classId]
      if (!lesson || lesson.format === 'audiobook' || links.has(lesson.id)) continue
      links.set(lesson.id, {
        id: lesson.id,
        number: lesson.number,
        badgeLabel: lesson.badgeLabel,
        title: lesson.title,
        cityName: lesson.cityName,
        route: `#/course/${lesson.id}`,
        isPrimary: false,
      })
    }
  }

  return [...links.values()]
    .sort((a, b) => {
      if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1
      return a.number - b.number
    })
    .slice(0, limit)
}

export function hasColorCodedTokens(item: LearningItem): boolean {
  const inMain =
    'examples' in item &&
    item.examples.some((example) => Boolean(example.tokens?.some((entry) => Boolean(entry.role))))
  if (inMain) return true

  return (item.sections ?? []).some((section) =>
    (section.examples ?? []).some((example) =>
      Boolean(example.tokens?.some((entry) => Boolean(entry.role))),
    ),
  )
}

export function getSpanishCategoryLabel(category: string): string {
  return (
    categoryMeta.find((entry) => entry.id === (category as GrammarCategory))?.spanishLabel ??
    category
  )
}

export function filterLibraryItems(
  items: readonly LearningItem[],
  options: {
    query?: string
    category?: string
    level?: LibraryLevelFilter
    status?: LibraryStatusFilter
    progress: ProgressRecord
  },
): LearningItem[] {
  const {
    query = '',
    category = 'All',
    level = 'All',
    status = 'all',
    progress,
  } = options
  const needle = normalizeText(query)
  const words = needle ? needle.split(/\s+/) : []

  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) return false
    if (level !== 'All' && item.level !== level) return false
    if (status === 'completed' && !progress.topics[item.id]?.completed) return false
    if (status === 'with-notes' && !(progress.notes[item.id]?.text ?? '').trim()) return false

    if (!words.length) return true
    const haystack = normalizeText(
      [
        item.title,
        'subtitle' in item ? item.subtitle : item.shortTitle,
        item.spanishOverview,
        item.overview,
        getSpanishCategoryLabel(item.category),
        ...(item.aliases ?? []),
        ...(item.keywords ?? []),
        ...(item.sections ?? []).flatMap((section) => [
          section.title,
          section.spanishTitle ?? '',
          section.pattern ?? '',
        ]),
      ].join(' '),
    )
    return words.every((word) => haystack.includes(word))
  })
}

export function getLibraryStats(
  items: readonly LearningItem[],
  progress: ProgressRecord,
) {
  const total = items.length
  const completedCount = items.filter((item) => Boolean(progress.topics[item.id]?.completed)).length
  const withNotesCount = items.filter((item) => Boolean(progress.notes[item.id]?.text?.trim())).length
  const masteredPercent = total ? Math.round((completedCount / total) * 100) : 0

  return {
    total,
    completedCount,
    withNotesCount,
    masteredPercent,
  }
}
