import { useEffect, useMemo, useRef, useState } from 'react'
import { irregularVerbs } from '../data/verbs'
import {
  filterIrregularVerbs,
  getVerbPattern,
  verbPatternMeta,
  type VerbPatternFilter,
} from '../data/notes-helpers'
import { SpeakButton } from './SpeakButton'

type Go = (route: string) => void

export function VerbDictionaryPage({
  selectedId,
  go,
}: {
  selectedId?: string
  go: Go
}) {
  const [query, setQuery] = useState('')
  const [pattern, setPattern] = useState<VerbPatternFilter>('All')
  const [quizMode, setQuizMode] = useState(false)
  const [revealedVerbs, setRevealedVerbs] = useState<Record<string, boolean>>({})
  const selectedRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!selectedId) return
    window.setTimeout(() => {
      const target = selectedRef.current
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2,
          behavior: 'smooth',
        })
      }
    }, 80)
  }, [selectedId])

  const patternCounts = useMemo(() => {
    const counts: Record<VerbPatternFilter, number> = {
      All: irregularVerbs.length,
      AAA: 0,
      ABB: 0,
      ABA: 0,
      ABC: 0,
    }
    for (const entry of irregularVerbs) {
      counts[getVerbPattern(entry)] += 1
    }
    return counts
  }, [])

  const filtered = useMemo(
    () => filterIrregularVerbs(irregularVerbs, query, pattern),
    [query, pattern],
  )

  return (
    <main className="page-shell">
      <section className="page-intro verb-intro">
        <div className="verb-intro-top">
          <div>
            <p className="eyebrow">Diccionario conectado</p>
            <h1>100 verbos irregulares esenciales</h1>
            <p>
              Busca por infinitivo, pasado, participio o significado en español.{' '}
              <button
                type="button"
                className="inline-demo"
                onClick={() => go('#/verbs?verb=go')}
              >
                went
              </button>{' '}
              abre <strong>go</strong>;{' '}
              <button
                type="button"
                className="inline-demo"
                onClick={() => go('#/verbs?verb=write')}
              >
                written
              </button>{' '}
              abre <strong>write</strong>.
            </p>
          </div>
          <button
            type="button"
            className={`study-toggle-btn${quizMode ? ' is-active' : ''}`}
            aria-pressed={quizMode}
            onClick={() => {
              setQuizMode((prev) => !prev)
              setRevealedVerbs({})
            }}
          >
            <span>{quizMode ? '👁 Modo repaso activo' : '👁 Practicar pasado y participio'}</span>
            <small>
              {quizMode
                ? 'Toca cualquier verbo para comprobar su forma'
                : 'Oculta pasado y participio para memorizarlos'}
            </small>
          </button>
        </div>

        <div className="verb-search">
          <span aria-hidden="true">⌕</span>
          <label className="sr-only" htmlFor="verb-search-input">
            Buscar verbo irregular
          </label>
          <input
            id="verb-search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busca go, went, written, escribir…"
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

        <div className="filter-row verb-pattern-row" role="group" aria-label="Filtrar por patrón">
          {verbPatternMeta.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={pattern === tab.id ? 'active' : ''}
              title={tab.hint}
              onClick={() => setPattern(tab.id)}
            >
              {tab.label} <small>{patternCounts[tab.id]}</small>
            </button>
          ))}
        </div>
      </section>

      <div className="verb-count">
        Mostrando <strong>{filtered.length}</strong> de {irregularVerbs.length} verbos
      </div>

      <section className="verb-list">
        {filtered.map((entry) => {
          const isOpen = !quizMode || Boolean(revealedVerbs[entry.id])
          const entryPattern = getVerbPattern(entry)
          const speakPhrase = `${entry.base}, ${entry.past.split('/')[0].trim()}, ${entry.participle.split('/')[0].trim()}`
          return (
            <div
              className={`verb-row ${selectedId === entry.id ? 'selected-verb' : ''}`}
              ref={selectedId === entry.id ? selectedRef : undefined}
              key={entry.id}
              id={`verb-${entry.id}`}
            >
              <div className="verb-base">
                <span>BASE · {entryPattern}</span>
                <strong>{entry.base}</strong>
                <small lang="es">{entry.meaning}</small>
              </div>
              <div>
                <span>PASADO</span>
                {isOpen ? (
                  <strong>{entry.past}</strong>
                ) : (
                  <button
                    type="button"
                    className="verb-reveal-btn"
                    onClick={() =>
                      setRevealedVerbs((prev) => ({ ...prev, [entry.id]: true }))
                    }
                  >
                    Revelar
                  </button>
                )}
              </div>
              <div>
                <span>PARTICIPIO</span>
                {isOpen ? (
                  <strong>{entry.participle}</strong>
                ) : (
                  <button
                    type="button"
                    className="verb-reveal-btn"
                    onClick={() =>
                      setRevealedVerbs((prev) => ({ ...prev, [entry.id]: true }))
                    }
                  >
                    Revelar
                  </button>
                )}
              </div>
              <div className="verb-examples">
                <p lang="en">{entry.examples[0]}</p>
                <p lang="en">{entry.examples[1]}</p>
              </div>
              <div className="verb-row-actions">
                <SpeakButton
                  text={speakPhrase}
                  label={`Escuchar formas de ${entry.base}`}
                  compact
                />
                <button
                  type="button"
                  title="Enlace directo"
                  aria-label={`Enlace directo a ${entry.base}`}
                  onClick={() => go(`#/verbs?verb=${entry.id}`)}
                >
                  #
                </button>
              </div>
            </div>
          )
        })}
      </section>

      {!filtered.length && (
        <div className="empty-state panel">
          <p>No encontré esa forma verbal con los filtros actuales.</p>
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              setQuery('')
              setPattern('All')
            }}
          >
            Ver los 100 verbos
          </button>
        </div>
      )}
    </main>
  )
}
