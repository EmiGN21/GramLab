import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { SpeakButton } from './SpeakButton'
import { builtInFlashcards, customFlashcardCategories } from '../data/flashcards'
import {
  filterFlashcards,
  getFlashcardCategories,
  getFlashcardStats,
  mergeFlashcards,
  orderStudyQueue,
  shuffleFlashcards,
  validateCustomFlashcardInput,
  type FlashcardDeckFilter,
  type FlashcardStatusFilter,
} from '../data/flashcards-logic'
import type { CustomFlashcardDraft } from '../hooks/useProgress'
import type { FlashcardItem, Level, ProgressRecord } from '../types'

type Go = (route: string) => void
type StudyDirection = 'en-es' | 'es-en'
type ViewMode = 'study' | 'list'

const levels: readonly Level[] = ['A1', 'A2', 'B1', 'B2']

function sourceLabel(card: FlashcardItem): string {
  if (card.source === 'custom') return 'Tu palabra'
  if (card.source === 'course') return card.lessonLabel ? `Curso · ${card.lessonLabel}` : 'Del curso'
  return 'Uso frecuente'
}

export function FlashcardsPage({
  progress,
  go,
  onAddCustomCard,
  onUpdateCustomCard,
  onDeleteCustomCard,
  onRecordReview,
  onResetProgress,
}: {
  progress: ProgressRecord
  go: Go
  onAddCustomCard: (draft: CustomFlashcardDraft) => FlashcardItem
  onUpdateCustomCard: (id: string, draft: CustomFlashcardDraft) => void
  onDeleteCustomCard: (id: string) => void
  onRecordReview: (cardId: string, mastered: boolean) => void
  onResetProgress: (cardIds?: readonly string[]) => void
}) {
  const customCards = progress.customFlashcards ?? []
  const fcProgress = progress.flashcardProgress ?? {}
  const allCards = useMemo(() => mergeFlashcards(builtInFlashcards, customCards), [customCards])
  const stats = useMemo(() => getFlashcardStats(allCards, fcProgress), [allCards, fcProgress])
  const categories = useMemo(() => getFlashcardCategories(allCards), [allCards])

  const [viewMode, setViewMode] = useState<ViewMode>('study')
  const [sourceFilter, setSourceFilter] = useState<FlashcardDeckFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<FlashcardStatusFilter>('all')
  const [query, setQuery] = useState('')
  const [direction, setDirection] = useState<StudyDirection>('en-es')

  // Study queue state
  const [studyOrderSeed, setStudyOrderSeed] = useState<'ordered' | string[]>('ordered')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [sessionDone, setSessionDone] = useState(false)
  const [sessionReviewedCount, setSessionReviewedCount] = useState(0)

  // Custom flashcard creator / editor state
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [englishInput, setEnglishInput] = useState('')
  const [spanishInput, setSpanishInput] = useState('')
  const [categoryInput, setCategoryInput] = useState<string>('Mi vocabulario')
  const [levelInput, setLevelInput] = useState<Level>('A1')
  const [exampleEnInput, setExampleEnInput] = useState('')
  const [exampleEsInput, setExampleEsInput] = useState('')
  const [pronunciationInput, setPronunciationInput] = useState('')
  const [formErrors, setFormErrors] = useState<{ english?: string; spanish?: string; duplicate?: string }>({})
  const [statusMessage, setStatusMessage] = useState('')
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)

  const formRef = useRef<HTMLElement | null>(null)
  const englishFieldRef = useRef<HTMLInputElement | null>(null)

  const filteredCards = useMemo(
    () =>
      filterFlashcards(allCards, {
        source: sourceFilter,
        category: categoryFilter,
        status: statusFilter,
        query,
        progress: fcProgress,
      }),
    [allCards, sourceFilter, categoryFilter, statusFilter, query, fcProgress],
  )

  const orderedCards = useMemo(() => {
    const base = orderStudyQueue(filteredCards, fcProgress)
    if (studyOrderSeed === 'ordered') return base
    const byId = new Map(base.map((c) => [c.id, c]))
    const arranged: FlashcardItem[] = []
    for (const id of studyOrderSeed) {
      const hit = byId.get(id)
      if (hit) {
        arranged.push(hit)
        byId.delete(id)
      }
    }
    return [...arranged, ...byId.values()]
  }, [filteredCards, fcProgress, studyOrderSeed])

  const safeIndex = orderedCards.length ? Math.min(currentIndex, orderedCards.length - 1) : 0
  const activeCard = orderedCards[safeIndex]

  useEffect(() => {
    setFlipped(false)
    setSessionDone(false)
  }, [sourceFilter, categoryFilter, statusFilter, query])

  useEffect(() => {
    if (!statusMessage) return
    const timer = window.setTimeout(() => setStatusMessage(''), 4200)
    return () => window.clearTimeout(timer)
  }, [statusMessage])

  useEffect(() => {
    if (viewMode !== 'study' || !activeCard || sessionDone) return
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return
      if (event.code === 'Space') {
        event.preventDefault()
        setFlipped((prev) => !prev)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNextCard()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrevCard()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  function goPrevCard() {
    if (!orderedCards.length) return
    setSessionDone(false)
    setFlipped(false)
    setCurrentIndex((prev) => (prev - 1 + orderedCards.length) % orderedCards.length)
  }

  function goNextCard() {
    if (!orderedCards.length) return
    setFlipped(false)
    if (safeIndex + 1 >= orderedCards.length) {
      setSessionDone(true)
    } else {
      setCurrentIndex(safeIndex + 1)
    }
  }

  function handleGradeCard(mastered: boolean) {
    if (!activeCard) return
    onRecordReview(activeCard.id, mastered)
    setSessionReviewedCount((count) => count + 1)
    setFlipped(false)
    if (safeIndex + 1 >= orderedCards.length) {
      setSessionDone(true)
    } else {
      setCurrentIndex(safeIndex + 1)
    }
  }

  function handleShuffleDeck() {
    const shuffledIds = shuffleFlashcards(orderedCards).map((card) => card.id)
    setStudyOrderSeed(shuffledIds)
    setCurrentIndex(0)
    setFlipped(false)
    setSessionDone(false)
    setStatusMessage('Mazo barajado.')
  }

  function openCreateForm() {
    setEditingId(null)
    setEnglishInput('')
    setSpanishInput('')
    setCategoryInput('Mi vocabulario')
    setLevelInput('A1')
    setExampleEnInput('')
    setExampleEsInput('')
    setPronunciationInput('')
    setFormErrors({})
    setFormOpen(true)
    window.setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      englishFieldRef.current?.focus()
    }, 40)
  }

  function openEditForm(card: FlashcardItem) {
    setEditingId(card.id)
    setEnglishInput(card.english)
    setSpanishInput(card.spanish)
    setCategoryInput(card.category)
    setLevelInput(card.level)
    setExampleEnInput(card.exampleEn ?? '')
    setExampleEsInput(card.exampleEs ?? '')
    setPronunciationInput(card.pronunciationHint ?? '')
    setFormErrors({})
    setFormOpen(true)
    window.setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      englishFieldRef.current?.focus()
    }, 40)
  }

  function handleSaveCustomCard(event: FormEvent) {
    event.preventDefault()
    const check = validateCustomFlashcardInput(
      {
        english: englishInput,
        spanish: spanishInput,
        category: categoryInput,
        level: levelInput,
        exampleEn: exampleEnInput,
        exampleEs: exampleEsInput,
        pronunciationHint: pronunciationInput,
      },
      allCards,
      editingId ?? undefined,
    )

    if (!check.valid) {
      setFormErrors(check.errors)
      return
    }

    if (editingId) {
      onUpdateCustomCard(editingId, check.value)
      setStatusMessage(`✓ Tarjeta «${check.value.english}» actualizada.`)
      setFormOpen(false)
      setEditingId(null)
    } else {
      const created = onAddCustomCard(check.value)
      setStatusMessage(`✓ «${created.english}» agregada a Mis palabras.`)
      setEnglishInput('')
      setSpanishInput('')
      setExampleEnInput('')
      setExampleEsInput('')
      setPronunciationInput('')
      setFormErrors({})
      setFormOpen(false)
      setSourceFilter('custom')
      setCategoryFilter('All')
      setStatusFilter('all')
      setQuery('')
      setStudyOrderSeed('ordered')
      setCurrentIndex(0)
      setSessionDone(false)
    }
  }

  function handleStudySpecificCard(cardId: string) {
    setViewMode('study')
    setSessionDone(false)
    setFlipped(false)
    const idx = orderedCards.findIndex((card) => card.id === cardId)
    if (idx >= 0) {
      setCurrentIndex(idx)
    } else {
      setSourceFilter('all')
      setCategoryFilter('All')
      setStatusFilter('all')
      setQuery('')
      setStudyOrderSeed([cardId, ...allCards.filter((c) => c.id !== cardId).map((c) => c.id)])
      setCurrentIndex(0)
    }
  }

  const resetAllFilters = () => {
    setSourceFilter('all')
    setCategoryFilter('All')
    setStatusFilter('all')
    setQuery('')
    setStudyOrderSeed('ordered')
    setCurrentIndex(0)
    setSessionDone(false)
  }

  const activeStatus = activeCard ? fcProgress[activeCard.id]?.status : undefined
  const activeFrontText = activeCard
    ? direction === 'en-es'
      ? activeCard.english
      : activeCard.spanish
    : ''
  const activeBackText = activeCard
    ? direction === 'en-es'
      ? activeCard.spanish
      : activeCard.english
    : ''

  return (
    <main className="page-shell flashcards-page">
      <section className="page-intro flashcards-intro">
        <div className="flashcards-intro-main">
          <p className="eyebrow">Vocabulario · Estudio activo</p>
          <h1>Flashcards de inglés</h1>
          <p>
            Repasa las palabras clave de las clases del Profesor Miguel, domina el vocabulario más
            frecuente del inglés diario y crea tus propias tarjetas personalizadas.
          </p>
          <div className="flashcards-source-summary">
            <span>
              Curso: <strong>{stats.courseCount}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Uso frecuente: <strong>{stats.commonCount}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Mis palabras: <strong>{stats.customCount}</strong>
            </span>
          </div>
        </div>

        <div className="library-mastery-box flashcards-mastery-box" aria-label="Progreso en flashcards">
          <div className="mastery-numbers">
            <div>
              <strong>{stats.masteredCount}</strong>
              <span>de {stats.total} dominadas</span>
            </div>
            <div>
              <strong>{stats.customCount}</strong>
              <span>palabras propias</span>
            </div>
          </div>
          <div
            className="mastery-bar"
            role="progressbar"
            aria-valuenow={stats.masteredPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Porcentaje de flashcards dominadas"
          >
            <span style={{ width: `${stats.masteredPercent}%` }} />
          </div>
          <div className="library-quick-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => (formOpen && !editingId ? setFormOpen(false) : openCreateForm())}
            >
              {formOpen && !editingId ? 'Cerrar formulario' : '+ Crear palabra'}
            </button>
          </div>
        </div>
      </section>

      {statusMessage && (
        <p className="flashcard-toast panel" role="status">
          {statusMessage}
        </p>
      )}

      {formOpen && (
        <section
          ref={formRef}
          className="panel custom-card-form-panel"
          aria-labelledby="custom-card-form-title"
        >
          <div className="custom-card-form-head">
            <div>
              <p className="eyebrow">{editingId ? 'Editar tarjeta personal' : 'Nueva tarjeta personal'}</p>
              <h2 id="custom-card-form-title">
                {editingId ? 'Actualiza tu palabra' : 'Agrega tu propia palabra o frase'}
              </h2>
            </div>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setFormOpen(false)
                setEditingId(null)
              }}
            >
              Cancelar
            </button>
          </div>

          <form className="custom-card-form" onSubmit={handleSaveCustomCard} noValidate>
            <div className="custom-card-fields">
              <div className="form-field">
                <label htmlFor="fc-english">
                  Palabra o frase en inglés <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={englishFieldRef}
                  id="fc-english"
                  type="text"
                  required
                  value={englishInput}
                  onChange={(event) => {
                    setEnglishInput(event.target.value)
                    setFormErrors((prev) => ({ ...prev, english: undefined, duplicate: undefined }))
                  }}
                  placeholder="Ej: nevertheless / catch up"
                />
                {formErrors.english && (
                  <p className="field-error" role="alert">
                    {formErrors.english}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="fc-spanish">
                  Significado en español <span aria-hidden="true">*</span>
                </label>
                <input
                  id="fc-spanish"
                  type="text"
                  required
                  value={spanishInput}
                  onChange={(event) => {
                    setSpanishInput(event.target.value)
                    setFormErrors((prev) => ({ ...prev, spanish: undefined }))
                  }}
                  placeholder="Ej: sin embargo / ponerse al día"
                />
                {formErrors.spanish && (
                  <p className="field-error" role="alert">
                    {formErrors.spanish}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="fc-category">Categoría</label>
                <input
                  id="fc-category"
                  type="text"
                  list="fc-category-list"
                  value={categoryInput}
                  onChange={(event) => setCategoryInput(event.target.value)}
                  placeholder="Ej: Mi vocabulario"
                />
                <datalist id="fc-category-list">
                  {customFlashcardCategories.map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </div>

              <div className="form-field">
                <label htmlFor="fc-level">Nivel</label>
                <select
                  id="fc-level"
                  value={levelInput}
                  onChange={(event) => setLevelInput(event.target.value as Level)}
                >
                  {levels.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field form-field--wide">
                <label htmlFor="fc-example-en">Ejemplo en inglés (opcional)</label>
                <input
                  id="fc-example-en"
                  type="text"
                  value={exampleEnInput}
                  onChange={(event) => setExampleEnInput(event.target.value)}
                  placeholder="Ej: Let's catch up over coffee this Friday."
                />
              </div>

              <div className="form-field form-field--wide">
                <label htmlFor="fc-example-es">Traducción del ejemplo (opcional)</label>
                <input
                  id="fc-example-es"
                  type="text"
                  value={exampleEsInput}
                  onChange={(event) => setExampleEsInput(event.target.value)}
                  placeholder="Ej: Pongámonos al día tomando un café este viernes."
                />
              </div>

              <div className="form-field form-field--wide">
                <label htmlFor="fc-pronunciation">Nota de pronunciación o truco (opcional)</label>
                <input
                  id="fc-pronunciation"
                  type="text"
                  value={pronunciationInput}
                  onChange={(event) => setPronunciationInput(event.target.value)}
                  placeholder="Ej: kach ap"
                />
              </div>
            </div>

            {formErrors.duplicate && (
              <p className="field-error" role="alert">
                {formErrors.duplicate}
              </p>
            )}

            <div className="custom-card-form-actions">
              <button type="submit" className="primary-button">
                {editingId ? 'Actualizar tarjeta' : 'Guardar tarjeta'}
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setFormOpen(false)
                  setEditingId(null)
                }}
              >
                Cerrar
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="library-toolbar panel flashcards-toolbar" aria-label="Filtrar flashcards">
        <div className="flashcards-mode-row">
          <div className="filter-row" role="group" aria-label="Filtrar por origen del mazo">
            <button
              type="button"
              className={sourceFilter === 'all' ? 'active' : ''}
              onClick={() => {
                setSourceFilter('all')
                setCurrentIndex(0)
              }}
            >
              Todas <small>{stats.total}</small>
            </button>
            <button
              type="button"
              className={sourceFilter === 'course' ? 'active' : ''}
              onClick={() => {
                setSourceFilter('course')
                setCurrentIndex(0)
              }}
            >
              Del curso <small>{stats.courseCount}</small>
            </button>
            <button
              type="button"
              className={sourceFilter === 'common' ? 'active' : ''}
              onClick={() => {
                setSourceFilter('common')
                setCurrentIndex(0)
              }}
            >
              Uso frecuente <small>{stats.commonCount}</small>
            </button>
            <button
              type="button"
              className={sourceFilter === 'custom' ? 'active' : ''}
              onClick={() => {
                setSourceFilter('custom')
                setCurrentIndex(0)
              }}
            >
              Mis palabras <small>{stats.customCount}</small>
            </button>
          </div>

          <div className="flashcards-view-controls">
            <div className="segmented-tabs" role="group" aria-label="Modo de vista">
              <button
                type="button"
                className={viewMode === 'study' ? 'active' : ''}
                onClick={() => setViewMode('study')}
              >
                Estudiar
              </button>
              <button
                type="button"
                className={viewMode === 'list' ? 'active' : ''}
                onClick={() => setViewMode('list')}
              >
                Lista ({filteredCards.length})
              </button>
            </div>

            <div className="segmented-tabs" role="group" aria-label="Dirección de estudio">
              <button
                type="button"
                className={direction === 'en-es' ? 'active' : ''}
                onClick={() => {
                  setDirection('en-es')
                  setFlipped(false)
                }}
              >
                EN → ES
              </button>
              <button
                type="button"
                className={direction === 'es-en' ? 'active' : ''}
                onClick={() => {
                  setDirection('es-en')
                  setFlipped(false)
                }}
              >
                ES → EN
              </button>
            </div>
          </div>
        </div>

        <div className="flashcards-filters-row">
          <div className="library-filter-input">
            <span aria-hidden="true">⌕</span>
            <label className="sr-only" htmlFor="flashcard-search">
              Buscar flashcard
            </label>
            <input
              id="flashcard-search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setCurrentIndex(0)
              }}
              placeholder="Buscar palabra en inglés, español o ejemplo…"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="clear-search"
                aria-label="Limpiar búsqueda"
                onClick={() => setQuery('')}
              >
                ×
              </button>
            )}
          </div>

          <div className="library-subfilters">
            <label className="sr-only" htmlFor="flashcard-category-select">
              Categoría
            </label>
            <select
              id="flashcard-category-select"
              className="flashcard-select"
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value)
                setCurrentIndex(0)
              }}
            >
              <option value="All">Todas las categorías</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="segmented-tabs" role="group" aria-label="Filtrar por dominio">
              <button
                type="button"
                className={statusFilter === 'all' ? 'active' : ''}
                onClick={() => {
                  setStatusFilter('all')
                  setCurrentIndex(0)
                }}
              >
                Todas
              </button>
              <button
                type="button"
                className={statusFilter === 'pending' ? 'active' : ''}
                onClick={() => {
                  setStatusFilter('pending')
                  setCurrentIndex(0)
                }}
              >
                Pendientes
              </button>
              <button
                type="button"
                className={statusFilter === 'mastered' ? 'active' : ''}
                onClick={() => {
                  setStatusFilter('mastered')
                  setCurrentIndex(0)
                }}
              >
                Dominadas
              </button>
            </div>
          </div>
        </div>
      </section>

      {orderedCards.length === 0 ? (
        <section className="empty-state panel">
          <p className="eyebrow">
            {sourceFilter === 'custom' && customCards.length === 0
              ? 'Tu mazo personal'
              : 'Sin coincidencias'}
          </p>
          <h2>
            {sourceFilter === 'custom' && customCards.length === 0
              ? 'Aún no has creado palabras propias'
              : 'No encontramos flashcards con esos filtros'}
          </h2>
          <p>
            {sourceFilter === 'custom' && customCards.length === 0
              ? 'Guarda las palabras que escuches en videos, series o trabajo para repasarlas aquí con audio.'
              : 'Prueba limpiando la búsqueda o cambia el filtro de categoría o estado.'}
          </p>
          <div className="empty-state-actions">
            <button type="button" className="primary-button" onClick={openCreateForm}>
              + Crear mi primera palabra
            </button>
            {(sourceFilter !== 'all' || categoryFilter !== 'All' || statusFilter !== 'all' || query) && (
              <button type="button" className="secondary-button" onClick={resetAllFilters}>
                Ver todas las tarjetas
              </button>
            )}
          </div>
        </section>
      ) : viewMode === 'study' ? (
        <section className="flashcards-study-area" aria-label="Área de estudio">
          <div className="study-meta-strip">
            <span className="study-counter">
              Tarjeta <strong>{safeIndex + 1}</strong> de {orderedCards.length}
            </span>
            <div className="study-utility-buttons">
              <button type="button" className="secondary-button" onClick={handleShuffleDeck}>
                Barajar mazo
              </button>
              {stats.masteredCount > 0 && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    onResetProgress(filteredCards.map((c) => c.id))
                    setCurrentIndex(0)
                    setFlipped(false)
                    setSessionDone(false)
                    setStatusMessage('Progreso del mazo reiniciado para volver a repasar.')
                  }}
                >
                  Reiniciar dominio
                </button>
              )}
            </div>
          </div>

          {sessionDone ? (
            <div className="panel study-complete-panel">
              <p className="eyebrow">¡Sesión completada!</p>
              <h2>Terminaste las {orderedCards.length} tarjetas de este mazo</h2>
              <p>
                Revisaste {sessionReviewedCount || orderedCards.length} tarjetas y ya dominas{' '}
                <strong>{stats.masteredCount}</strong> de {stats.total} palabras en total.
              </p>
              <div className="study-complete-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    setStatusFilter('pending')
                    setCurrentIndex(0)
                    setFlipped(false)
                    setSessionDone(false)
                  }}
                >
                  Repasar solo pendientes
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setStatusFilter('all')
                    setCurrentIndex(0)
                    setFlipped(false)
                    setSessionDone(false)
                  }}
                >
                  Volver al inicio del mazo
                </button>
              </div>
            </div>
          ) : (
            activeCard && (
              <>
                <div
                  className={`flashcard-stage${flipped ? ' is-flipped' : ''}${activeStatus === 'mastered' ? ' is-mastered' : ''}`}
                  role="region"
                  aria-label="Tarjeta interactiva"
                >
                  <div
                    className="flashcard-card"
                    onClick={() => setFlipped((prev) => !prev)}
                  >
                    <div className="flashcard-card-header">
                      <span className="flashcard-meta-left">
                        <strong className="flashcard-source-tag">{sourceLabel(activeCard)}</strong>
                        <span aria-hidden="true">·</span>
                        <span>{activeCard.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="topic-level-code">{activeCard.level}</span>
                      </span>
                      <span
                        className={`flashcard-status-text${activeStatus === 'mastered' ? ' is-done' : ''}`}
                      >
                        {activeStatus === 'mastered'
                          ? '✓ Dominada'
                          : activeStatus === 'learning'
                            ? '↻ En repaso'
                            : 'Nueva'}
                      </span>
                    </div>

                    {!flipped ? (
                      <div className="flashcard-face flashcard-front">
                        <span className="flashcard-side-label">
                          {direction === 'en-es' ? 'INGLÉS' : 'ESPAÑOL'}
                        </span>
                        <h2 className="flashcard-main-word">{activeFrontText}</h2>

                        {direction === 'en-es' && activeCard.pronunciationHint && (
                          <p className="flashcard-pronunciation">
                            Pronunciación aprox.: <strong>{activeCard.pronunciationHint}</strong>
                          </p>
                        )}

                        {direction === 'en-es' && (
                          <div className="flashcard-audio-wrap">
                            <SpeakButton text={activeCard.english} label="Escuchar palabra" />
                          </div>
                        )}

                        <p className="flashcard-tap-hint">
                          Toca la tarjeta o pulsa <kbd>Espacio</kbd> para ver la respuesta
                        </p>
                      </div>
                    ) : (
                      <div className="flashcard-face flashcard-back">
                        <div className="flashcard-answer-header">
                          <div>
                            <span className="flashcard-side-label">
                              {direction === 'en-es' ? 'SIGNIFICADO EN ESPAÑOL' : 'EN INGLÉS'}
                            </span>
                            <h2 className="flashcard-main-word is-answer">{activeBackText}</h2>
                            <p className="flashcard-original-pair">
                              <strong>{activeCard.english}</strong> — {activeCard.spanish}
                            </p>
                          </div>
                          <SpeakButton text={activeCard.english} label="Escuchar en inglés" />
                        </div>

                        {activeCard.pronunciationHint && (
                          <p className="flashcard-pronunciation">
                            Guía: <strong>{activeCard.pronunciationHint}</strong>
                          </p>
                        )}

                        {activeCard.exampleEn && (
                          <div className="flashcard-example-box">
                            <div className="flashcard-example-top">
                              <span className="flashcard-example-en" lang="en">
                                “{activeCard.exampleEn}”
                              </span>
                              <SpeakButton
                                text={activeCard.exampleEn}
                                label="Escuchar oración"
                                compact
                              />
                            </div>
                            {activeCard.exampleEs && (
                              <p className="flashcard-example-es" lang="es">
                                {activeCard.exampleEs}
                              </p>
                            )}
                          </div>
                        )}

                        {(activeCard.lessonId || activeCard.topicId) && (
                          <div
                            className="flashcard-course-links"
                            onClick={(event) => event.stopPropagation()}
                          >
                            {activeCard.lessonId && (
                              <button
                                type="button"
                                className="secondary-button"
                                onClick={() => go(`#/course/${activeCard.lessonId}`)}
                              >
                                Ir a {activeCard.lessonLabel ?? 'la clase'} →
                              </button>
                            )}
                            {activeCard.topicId && (
                              <button
                                type="button"
                                className="secondary-button"
                                onClick={() => go(`#/topic/${activeCard.topicId}`)}
                              >
                                Ver apunte del tema →
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flashcard-controls">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={goPrevCard}
                    disabled={orderedCards.length <= 1}
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    aria-pressed={flipped}
                    onClick={() => setFlipped((prev) => !prev)}
                  >
                    {flipped ? 'Ver frente' : 'Voltear tarjeta'}
                  </button>
                  <button
                    type="button"
                    className="secondary-button fc-btn-learning"
                    onClick={() => handleGradeCard(false)}
                  >
                    Seguir repasando
                  </button>
                  <button
                    type="button"
                    className="primary-button fc-btn-mastered"
                    onClick={() => handleGradeCard(true)}
                  >
                    ✓ Ya la domino
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={goNextCard}
                  >
                    Siguiente →
                  </button>
                </div>
              </>
            )
          )}
        </section>
      ) : (
        <section className="vocab-list-section" aria-label="Lista de vocabulario">
          <div className="vocab-list-grid">
            {filteredCards.map((card) => {
              const status = fcProgress[card.id]?.status
              const confirmingDelete = pendingDeleteId === card.id
              return (
                <article
                  key={card.id}
                  className={`panel vocab-item-card${status === 'mastered' ? ' is-mastered' : ''}`}
                >
                  <div className="vocab-item-top">
                    <span className="topic-meta-line">
                      <strong className="topic-level-code">{card.level}</strong>
                      <span aria-hidden="true">·</span>
                      <span>{sourceLabel(card)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{card.category}</span>
                    </span>
                    <SpeakButton text={card.english} compact label={`Escuchar ${card.english}`} />
                  </div>

                  <div className="vocab-item-body">
                    <h3 lang="en">{card.english}</h3>
                    <p className="vocab-item-es" lang="es">
                      {card.spanish}
                    </p>
                    {card.exampleEn && (
                      <p className="vocab-item-example" lang="en">
                        “{card.exampleEn}”
                        {card.exampleEs && <span lang="es"> — {card.exampleEs}</span>}
                      </p>
                    )}
                  </div>

                  <div className="vocab-item-footer">
                    <span
                      className={`flashcard-status-text${status === 'mastered' ? ' is-done' : ''}`}
                    >
                      {status === 'mastered'
                        ? '✓ Dominada'
                        : status === 'learning'
                          ? '↻ En repaso'
                          : 'Nueva'}
                    </span>

                    <div className="vocab-item-actions">
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => handleStudySpecificCard(card.id)}
                      >
                        Estudiar
                      </button>

                      {card.source === 'custom' && !confirmingDelete && (
                        <>
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => openEditForm(card)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="secondary-button fc-btn-danger"
                            onClick={() => setPendingDeleteId(card.id)}
                          >
                            Eliminar
                          </button>
                        </>
                      )}

                      {card.source === 'custom' && confirmingDelete && (
                        <>
                          <button
                            type="button"
                            className="secondary-button fc-btn-danger"
                            onClick={() => {
                              onDeleteCustomCard(card.id)
                              setPendingDeleteId(null)
                              setStatusMessage(`Tarjeta «${card.english}» eliminada.`)
                            }}
                          >
                            Confirmar
                          </button>
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => setPendingDeleteId(null)}
                          >
                            Cancelar
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
