import type {
  FlashcardItem,
  FlashcardProgressEntry,
  FlashcardSource,
  Level,
} from '../types'

export type FlashcardDeckFilter = 'all' | FlashcardSource
export type FlashcardStatusFilter = 'all' | 'pending' | 'mastered'

export type CustomFlashcardInput = {
  english: string
  spanish: string
  category?: string
  level?: Level
  exampleEn?: string
  exampleEs?: string
  pronunciationHint?: string
}

export type CustomFlashcardValidationResult =
  | {
      valid: true
      value: {
        english: string
        spanish: string
        category: string
        level: Level
        exampleEn?: string
        exampleEs?: string
        pronunciationHint?: string
      }
    }
  | {
      valid: false
      errors: {
        english?: string
        spanish?: string
        duplicate?: string
      }
    }

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en')
    .trim()

const validLevels: readonly Level[] = ['A1', 'A2', 'B1', 'B2']

export function isFlashcardItem(value: unknown): value is FlashcardItem {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const record = value as Record<string, unknown>
  return (
    typeof record.id === 'string' &&
    record.id.trim().length > 0 &&
    typeof record.english === 'string' &&
    record.english.trim().length > 0 &&
    typeof record.spanish === 'string' &&
    record.spanish.trim().length > 0 &&
    typeof record.category === 'string' &&
    record.category.trim().length > 0 &&
    typeof record.level === 'string' &&
    (validLevels as readonly string[]).includes(record.level) &&
    record.source === 'custom' &&
    (record.exampleEn === undefined || typeof record.exampleEn === 'string') &&
    (record.exampleEs === undefined || typeof record.exampleEs === 'string') &&
    (record.pronunciationHint === undefined || typeof record.pronunciationHint === 'string') &&
    (record.createdAt === undefined || typeof record.createdAt === 'string')
  )
}

export function isFlashcardProgressEntry(value: unknown): value is FlashcardProgressEntry {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const record = value as Record<string, unknown>
  return (
    (record.status === 'learning' || record.status === 'mastered') &&
    typeof record.reviews === 'number' &&
    Number.isInteger(record.reviews) &&
    record.reviews >= 0 &&
    (record.lastReviewedAt === undefined || typeof record.lastReviewedAt === 'string')
  )
}

export function mergeFlashcards(
  builtIn: readonly FlashcardItem[],
  customCards: readonly FlashcardItem[] = [],
): FlashcardItem[] {
  return [...customCards, ...builtIn]
}

export function getFlashcardCategories(cards: readonly FlashcardItem[]): string[] {
  const seen = new Set<string>()
  for (const card of cards) {
    if (card.category.trim()) seen.add(card.category.trim())
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b, 'es'))
}

export function filterFlashcards(
  cards: readonly FlashcardItem[],
  options: {
    source?: FlashcardDeckFilter
    category?: string
    status?: FlashcardStatusFilter
    query?: string
    progress?: Record<string, FlashcardProgressEntry>
  } = {},
): FlashcardItem[] {
  const source = options.source ?? 'all'
  const category = options.category ?? 'All'
  const status = options.status ?? 'all'
  const needle = normalizeText(options.query ?? '')
  const words = needle ? needle.split(/\s+/) : []
  const progress = options.progress ?? {}

  return cards.filter((card) => {
    if (source !== 'all' && card.source !== source) return false
    if (category !== 'All' && card.category !== category) return false
    const entry = progress[card.id]
    const isMastered = entry?.status === 'mastered'
    if (status === 'mastered' && !isMastered) return false
    if (status === 'pending' && isMastered) return false

    if (!words.length) return true
    const haystack = normalizeText(
      [
        card.english,
        card.spanish,
        card.category,
        card.exampleEn ?? '',
        card.exampleEs ?? '',
        card.lessonLabel ?? '',
      ].join(' '),
    )
    return words.every((word) => haystack.includes(word))
  })
}

export function orderStudyQueue(
  cards: readonly FlashcardItem[],
  progress: Record<string, FlashcardProgressEntry> = {},
): FlashcardItem[] {
  const learning: FlashcardItem[] = []
  const fresh: FlashcardItem[] = []
  const mastered: FlashcardItem[] = []

  for (const card of cards) {
    const entry = progress[card.id]
    if (entry?.status === 'mastered') mastered.push(card)
    else if (entry?.status === 'learning') learning.push(card)
    else fresh.push(card)
  }

  return [...learning, ...fresh, ...mastered]
}

export function shuffleFlashcards<T>(
  cards: readonly T[],
  randomFn: () => number = Math.random,
): T[] {
  const copy = [...cards]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(randomFn() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function getFlashcardStats(
  cards: readonly FlashcardItem[],
  progress: Record<string, FlashcardProgressEntry> = {},
) {
  let courseCount = 0
  let commonCount = 0
  let customCount = 0
  let masteredCount = 0
  let learningCount = 0

  for (const card of cards) {
    if (card.source === 'course') courseCount += 1
    else if (card.source === 'common') commonCount += 1
    else if (card.source === 'custom') customCount += 1

    const status = progress[card.id]?.status
    if (status === 'mastered') masteredCount += 1
    else if (status === 'learning') learningCount += 1
  }

  const total = cards.length
  const pendingCount = total - masteredCount
  const masteredPercent = total ? Math.round((masteredCount / total) * 100) : 0

  return {
    total,
    courseCount,
    commonCount,
    customCount,
    masteredCount,
    learningCount,
    pendingCount,
    masteredPercent,
  }
}

export function validateCustomFlashcardInput(
  input: CustomFlashcardInput,
  existingCards: readonly FlashcardItem[],
  editingId?: string,
): CustomFlashcardValidationResult {
  const english = input.english.trim()
  const spanish = input.spanish.trim()
  const category = (input.category ?? '').trim() || 'Mi vocabulario'
  const level: Level = validLevels.includes(input.level ?? 'A1') ? (input.level ?? 'A1') : 'A1'
  const exampleEn = input.exampleEn?.trim() || undefined
  const exampleEs = input.exampleEs?.trim() || undefined
  const pronunciationHint = input.pronunciationHint?.trim() || undefined

  const errors: { english?: string; spanish?: string; duplicate?: string } = {}

  if (!english) {
    errors.english = 'Escribe la palabra o frase en inglés.'
  } else if (english.length > 90) {
    errors.english = 'La palabra o frase en inglés no debe superar 90 caracteres.'
  }

  if (!spanish) {
    errors.spanish = 'Escribe su significado en español.'
  } else if (spanish.length > 140) {
    errors.spanish = 'El significado en español no debe superar 140 caracteres.'
  }

  if (english) {
    const normalizedEn = normalizeText(english)
    const duplicate = existingCards.find(
      (card) => card.id !== editingId && normalizeText(card.english) === normalizedEn,
    )
    if (duplicate) {
      errors.duplicate = `Ya existe una tarjeta para «${duplicate.english}» (${duplicate.spanish}).`
    }
  }

  if (errors.english || errors.spanish || errors.duplicate) {
    return { valid: false, errors }
  }

  return {
    valid: true,
    value: {
      english,
      spanish,
      category,
      level,
      exampleEn,
      exampleEs,
      pronunciationHint,
    },
  }
}
