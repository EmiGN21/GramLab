import { useEffect, useMemo, useState } from 'react'
import { allItems, categoryMeta, findItem, tenseColumns, tenseGrid, tenseRows } from '../data/catalog'
import {
  filterLibraryItems,
  getLessonsForTopic,
  getLibraryStats,
  getSpanishCategoryLabel,
  type LibraryLevelFilter,
  type LibraryStatusFilter,
} from '../data/notes-helpers'
import type { GrammarTopic, LearningItem, ProgressRecord } from '../types'

type Go = (route: string) => void

const isTopic = (item: LearningItem): item is GrammarTopic => 'structures' in item
const levels: LibraryLevelFilter[] = ['All', 'A1', 'A2', 'B1', 'B2']

export function TenseMatrix({ go }: { go: Go }) {
  return (
    <section className="panel tense-panel" aria-labelledby="tense-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Mapa de tiempos verbales</p>
          <h2 id="tense-title">12 tiempos en una sola vista</h2>
        </div>
        <p>Toca cualquier tiempo para abrir su ficha completa con fórmulas y ejemplos.</p>
      </div>
      <div className="table-scroll">
        <div className="tense-matrix" role="table" aria-label="Matriz de tiempos verbales">
          <div className="matrix-corner" role="columnheader">
            Forma →<br />
            Tiempo ↓
          </div>
          {tenseColumns.map((column) => (
            <div role="columnheader" className={`matrix-time ${column.toLowerCase()}`} key={column}>
              {column}
            </div>
          ))}
          {tenseRows.flatMap((row) => [
            <div className="matrix-form" role="rowheader" key={`${row}-head`}>
              {row}
            </div>,
            ...tenseColumns.map((column) => {
              const item = findItem(tenseGrid[`${column}-${row}`])!
              return (
                <button
                  type="button"
                  key={`${column}-${row}`}
                  className="tense-cell"
                  onClick={() => go(`#/topic/${item.id}`)}
                >
                  <span>{isTopic(item) ? item.shortTitle : item.title}</span>
                  <small>{item.level} · abrir</small>
                </button>
              )
            }),
          ])}
        </div>
      </div>
    </section>
  )
}

export function TopicCard({
  item,
  go,
  completed = false,
  hasNote = false,
}: {
  item: LearningItem
  go: Go
  completed?: boolean
  hasNote?: boolean
}) {
  const lessons = useMemo(() => getLessonsForTopic(item.id, 3), [item.id])
  const spanishCat = getSpanishCategoryLabel(item.category)

  return (
    <button
      type="button"
      className={`topic-card${completed ? ' is-completed' : ''}`}
      onClick={() => go(`#/topic/${item.id}`)}
    >
      <div className="topic-card-meta">
        <span className="topic-meta-line">
          <strong className="topic-level-code">{item.level}</strong>
          <span aria-hidden="true">·</span>
          <span>{spanishCat}</span>
        </span>
        {(completed || hasNote) && (
          <span className="topic-status-marks">
            {completed && <span className="status-mark is-done">✓ Dominado</span>}
            {hasNote && <span className="status-mark is-note">✎ Nota</span>}
          </span>
        )}
      </div>
      <h3>{item.title}</h3>
      <p className="topic-card-es" lang="es">
        {item.spanishOverview}
      </p>
      <div className="topic-card-footer">
        <span className="card-classes-hint">
          {lessons.length > 0
            ? `${lessons[0].badgeLabel}${lessons.length > 1 ? ` +${lessons.length - 1}` : ''}`
            : 'Referencia rápida'}
        </span>
        <span className="card-arrow">Abrir apunte ↗</span>
      </div>
    </button>
  )
}

export function NotesLibrary({
  go,
  selectedCategory,
  progress,
}: {
  go: Go
  selectedCategory?: string
  progress: ProgressRecord
}) {
  const [categoryFilter, setCategoryFilter] = useState(selectedCategory ?? 'All')
  const [levelFilter, setLevelFilter] = useState<LibraryLevelFilter>('All')
  const [statusFilter, setStatusFilter] = useState<LibraryStatusFilter>('all')
  const [query, setQuery] = useState('')
  const [showTenseMap, setShowTenseMap] = useState(false)

  useEffect(() => setCategoryFilter(selectedCategory ?? 'All'), [selectedCategory])

  const stats = useMemo(() => getLibraryStats(allItems, progress), [progress])
  const visible = useMemo(
    () =>
      filterLibraryItems(allItems, {
        query,
        category: categoryFilter,
        level: levelFilter,
        status: statusFilter,
        progress,
      }),
    [query, categoryFilter, levelFilter, statusFilter, progress],
  )

  const hasActiveFilters =
    categoryFilter !== 'All' || levelFilter !== 'All' || statusFilter !== 'all' || query.trim() !== ''

  const resetFilters = () => {
    setCategoryFilter('All')
    setLevelFilter('All')
    setStatusFilter('all')
    setQuery('')
  }

  return (
    <main className="page-shell library-page">
      <section className="page-intro library-intro">
        <div className="library-intro-main">
          <p className="eyebrow">Biblioteca de apuntes</p>
          <h1>Todos tus apuntes de GramLab</h1>
          <p>
            Encuentra reglas claras en español, escucha ejemplos en inglés y repasa cada tema conectado
            con las clases del Profesor Miguel.
          </p>
        </div>

        <div className="library-mastery-box" aria-label="Progreso en apuntes">
          <div className="mastery-numbers">
            <div>
              <strong>{stats.completedCount}</strong>
              <span>de {stats.total} dominados</span>
            </div>
            <div>
              <strong>{stats.withNotesCount}</strong>
              <span>con nota personal</span>
            </div>
          </div>
          <div
            className="mastery-bar"
            role="progressbar"
            aria-valuenow={stats.masteredPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Porcentaje de apuntes dominados"
          >
            <span style={{ width: `${stats.masteredPercent}%` }} />
          </div>
          <div className="library-quick-actions">
            <button
              type="button"
              className={`secondary-button${showTenseMap ? ' is-active' : ''}`}
              aria-expanded={showTenseMap}
              onClick={() => setShowTenseMap((prev) => !prev)}
            >
              {showTenseMap ? 'Ocultar 12 tiempos' : 'Ver mapa de 12 tiempos'}
            </button>
            <button type="button" className="secondary-button" onClick={() => go('#/verbs')}>
              100 verbos irregulares →
            </button>
            <button type="button" className="secondary-button" onClick={() => go('#/flashcards')}>
              Flashcards de vocabulario →
            </button>
          </div>
        </div>
      </section>

      {showTenseMap && <TenseMatrix go={go} />}

      <section className="library-toolbar panel" aria-label="Filtrar apuntes">
        <div className="library-search-row">
          <div className="library-filter-input">
            <span aria-hidden="true">⌕</span>
            <label className="sr-only" htmlFor="library-filter-search">
              Filtrar apuntes por tema o palabra clave
            </label>
            <input
              id="library-filter-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filtrar por tema, palabra o regla…"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="clear-search"
                aria-label="Limpiar filtro"
                onClick={() => setQuery('')}
              >
                ×
              </button>
            )}
          </div>

          <div className="library-subfilters">
            <div className="segmented-tabs" role="group" aria-label="Filtrar por nivel">
              {levels.map((lvl) => (
                <button
                  type="button"
                  key={lvl}
                  className={levelFilter === lvl ? 'active' : ''}
                  onClick={() => setLevelFilter(lvl)}
                >
                  {lvl === 'All' ? 'Todos los niveles' : lvl}
                </button>
              ))}
            </div>

            <div className="segmented-tabs" role="group" aria-label="Filtrar por estado">
              <button
                type="button"
                className={statusFilter === 'all' ? 'active' : ''}
                onClick={() => setStatusFilter('all')}
              >
                Todos
              </button>
              <button
                type="button"
                className={statusFilter === 'completed' ? 'active' : ''}
                onClick={() => setStatusFilter('completed')}
              >
                Dominados
              </button>
              <button
                type="button"
                className={statusFilter === 'with-notes' ? 'active' : ''}
                onClick={() => setStatusFilter('with-notes')}
              >
                Con nota
              </button>
            </div>
          </div>
        </div>

        <div className="filter-row" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            className={categoryFilter === 'All' ? 'active' : ''}
            onClick={() => setCategoryFilter('All')}
          >
            Todas las áreas <small>{allItems.length}</small>
          </button>
          {categoryMeta.map((category) => (
            <button
              type="button"
              className={categoryFilter === category.id ? 'active' : ''}
              onClick={() => setCategoryFilter(category.id)}
              key={category.id}
            >
              {category.spanishLabel}{' '}
              <small>{allItems.filter((item) => item.category === category.id).length}</small>
            </button>
          ))}
        </div>

        <div className="library-results-bar">
          <span>
            Mostrando <strong>{visible.length}</strong> de {allItems.length} apuntes
          </span>
          {hasActiveFilters && (
            <button type="button" className="text-link" onClick={resetFilters}>
              Restablecer filtros
            </button>
          )}
        </div>
      </section>

      {visible.length > 0 ? (
        <div className="topic-grid library-grid">
          {visible.map((item) => (
            <TopicCard
              item={item}
              go={go}
              key={item.id}
              completed={Boolean(progress.topics[item.id]?.completed)}
              hasNote={Boolean(progress.notes[item.id]?.text?.trim())}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state panel">
          <p className="eyebrow">Sin coincidencias</p>
          <h2>No encontramos apuntes con esos filtros</h2>
          <p>Prueba otra palabra o limpia los filtros activos para ver los {allItems.length} temas.</p>
          <button type="button" className="primary-button" onClick={resetFilters}>
            Ver todos los apuntes
          </button>
        </div>
      )}
    </main>
  )
}
