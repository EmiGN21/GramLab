import { useCallback, useEffect, useMemo, useState } from 'react'
import { emptyCourse, isCourseProgress } from '../data/course-pilot'
import type { CourseProgress } from '../data/course-pilot'
import { isFlashcardItem, isFlashcardProgressEntry } from '../data/flashcards-logic'
import type {
  FlashcardItem,
  LegacyProgressRecord,
  Level,
  ProgressRecord,
  TopicNote,
  TopicProgress,
} from '../types'

const STORAGE_KEY = 'gramlab-data-v2'
const LEGACY_KEY = 'grammar-canvas-progress-v1'

const emptyProgress = (): ProgressRecord => ({ version: 2, topics: {}, notes: {} })
const isObject = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0
const isTopic = (value: unknown): value is TopicProgress => isObject(value) && isCount(value.attempts) && isCount(value.correct) && value.correct <= value.attempts && typeof value.completed === 'boolean' && (value.lastPracticedAt === undefined || typeof value.lastPracticedAt === 'string')
const isNote = (value: unknown): value is TopicNote => isObject(value) && typeof value.text === 'string' && typeof value.updatedAt === 'string'
const isLegacy = (value: unknown): value is LegacyProgressRecord => isObject(value) && value.version === 1 && isObject(value.topics) && Object.values(value.topics).every(isTopic)
export const isCurrentProgressRecord = (value: unknown): value is ProgressRecord =>
  isObject(value) &&
  value.version === 2 &&
  isObject(value.topics) &&
  Object.values(value.topics).every(isTopic) &&
  isObject(value.notes) &&
  Object.values(value.notes).every(isNote) &&
  (value.course === undefined || isCourseProgress(value.course)) &&
  (value.customFlashcards === undefined ||
    (Array.isArray(value.customFlashcards) && value.customFlashcards.every(isFlashcardItem))) &&
  (value.flashcardProgress === undefined ||
    (isObject(value.flashcardProgress) &&
      Object.values(value.flashcardProgress).every(isFlashcardProgressEntry)))

const migrate = (value: LegacyProgressRecord): ProgressRecord => ({ version: 2, topics: value.topics, notes: {} })

const readProgress = () => {
  let badSave = false
  for (const key of [STORAGE_KEY, LEGACY_KEY]) {
    try {
      const saved = window.localStorage.getItem(key)
      if (saved === null) continue
      const parsed: unknown = JSON.parse(saved)
      if (isCurrentProgressRecord(parsed)) return parsed
      if (isLegacy(parsed)) return migrate(parsed)
      badSave = true
    } catch {
      badSave = true
    }
  }
  return badSave ? null : emptyProgress()
}

export type CustomFlashcardDraft = {
  english: string
  spanish: string
  category: string
  level: Level
  exampleEn?: string
  exampleEs?: string
  pronunciationHint?: string
}

export const useProgress = () => {
  const [initial] = useState(() => {
    const progress = readProgress()
    return { damaged: progress === null, progress: progress ?? emptyProgress() }
  })
  const [progress, setProgress] = useState(initial.progress)
  const [storageWarning, setStorageWarning] = useState(initial.damaged ? 'No se pudo leer el guardado anterior. Puedes seguir jugando y exportar un respaldo.' : '')

  useEffect(() => {
    if (initial.damaged && progress === initial.progress) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
      setStorageWarning('')
    } catch {
      setStorageWarning('No se pudo guardar en este navegador. Exporta un respaldo para conservar tu avance.')
    }
  }, [initial, progress])

  const updateCourse = useCallback((update: (current: CourseProgress) => CourseProgress) => {
    setProgress((current) => {
      const currentCourse = current.course ?? emptyCourse()
      const course = update(currentCourse)
      return course === currentCourse ? current : { ...current, course }
    })
  }, [])

  const recordAttempt = (topicId: string, correct: boolean) => {
    setProgress((current) => {
      const previous = current.topics[topicId] ?? { attempts: 0, correct: 0, completed: false }
      return {
        ...current,
        topics: {
          ...current.topics,
          [topicId]: {
            attempts: previous.attempts + 1,
            correct: previous.correct + (correct ? 1 : 0),
            completed: previous.completed || correct,
            lastPracticedAt: new Date().toISOString(),
          },
        },
      }
    })
  }

  const saveNote = (topicId: string, text: string) => {
    setProgress((current) => ({ ...current, notes: { ...current.notes, [topicId]: { text, updatedAt: new Date().toISOString() } } }))
  }

  const addCustomFlashcard = useCallback((draft: CustomFlashcardDraft): FlashcardItem => {
    const newCard: FlashcardItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      english: draft.english.trim(),
      spanish: draft.spanish.trim(),
      category: draft.category.trim() || 'Mi vocabulario',
      level: draft.level,
      source: 'custom',
      ...(draft.exampleEn?.trim() ? { exampleEn: draft.exampleEn.trim() } : {}),
      ...(draft.exampleEs?.trim() ? { exampleEs: draft.exampleEs.trim() } : {}),
      ...(draft.pronunciationHint?.trim() ? { pronunciationHint: draft.pronunciationHint.trim() } : {}),
      createdAt: new Date().toISOString(),
    }
    setProgress((current) => ({
      ...current,
      customFlashcards: [newCard, ...(current.customFlashcards ?? [])],
    }))
    return newCard
  }, [])

  const updateCustomFlashcard = useCallback((id: string, draft: CustomFlashcardDraft) => {
    setProgress((current) => ({
      ...current,
      customFlashcards: (current.customFlashcards ?? []).map((card) =>
        card.id === id
          ? {
              ...card,
              english: draft.english.trim(),
              spanish: draft.spanish.trim(),
              category: draft.category.trim() || 'Mi vocabulario',
              level: draft.level,
              exampleEn: draft.exampleEn?.trim() || undefined,
              exampleEs: draft.exampleEs?.trim() || undefined,
              pronunciationHint: draft.pronunciationHint?.trim() || undefined,
            }
          : card,
      ),
    }))
  }, [])

  const deleteCustomFlashcard = useCallback((id: string) => {
    setProgress((current) => {
      const nextFlashcards = (current.customFlashcards ?? []).filter((card) => card.id !== id)
      const nextProgress = { ...(current.flashcardProgress ?? {}) }
      delete nextProgress[id]
      return {
        ...current,
        customFlashcards: nextFlashcards,
        flashcardProgress: nextProgress,
      }
    })
  }, [])

  const recordFlashcardReview = useCallback((cardId: string, mastered: boolean) => {
    setProgress((current) => {
      const prev = current.flashcardProgress?.[cardId]
      return {
        ...current,
        flashcardProgress: {
          ...(current.flashcardProgress ?? {}),
          [cardId]: {
            status: mastered ? 'mastered' : 'learning',
            reviews: (prev?.reviews ?? 0) + 1,
            lastReviewedAt: new Date().toISOString(),
          },
        },
      }
    })
  }, [])

  const resetFlashcardProgress = useCallback((cardIds?: readonly string[]) => {
    setProgress((current) => {
      if (!cardIds) return { ...current, flashcardProgress: {} }
      const next = { ...(current.flashcardProgress ?? {}) }
      for (const id of cardIds) delete next[id]
      return { ...current, flashcardProgress: next }
    })
  }, [])

  const resetProgress = () => setProgress(emptyProgress())

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'gramlab-backup.json'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const importProgress = async (file: File) => {
    const raw = await file.text()
    let parsed: unknown
    try { parsed = JSON.parse(raw) } catch { throw new Error('El respaldo no contiene JSON válido.') }
    if (isCurrentProgressRecord(parsed)) setProgress(parsed)
    else if (isLegacy(parsed)) setProgress(migrate(parsed))
    else throw new Error('Este archivo no es un respaldo válido de GramLab o Grammar Canvas.')
  }

  const summary = useMemo(() => ({
    completed: Object.values(progress.topics).filter((topic) => topic.completed).length,
    attempts: Object.values(progress.topics).reduce((total, topic) => total + topic.attempts, 0),
    notes: Object.values(progress.notes).filter((note) => note.text.trim()).length,
    customFlashcards: (progress.customFlashcards ?? []).length,
    masteredFlashcards: Object.values(progress.flashcardProgress ?? {}).filter(
      (entry) => entry.status === 'mastered',
    ).length,
  }), [progress])

  return {
    progress,
    updateCourse,
    storageWarning,
    recordAttempt,
    saveNote,
    addCustomFlashcard,
    updateCustomFlashcard,
    deleteCustomFlashcard,
    recordFlashcardReview,
    resetFlashcardProgress,
    resetProgress,
    exportProgress,
    importProgress,
    summary,
  }
}
