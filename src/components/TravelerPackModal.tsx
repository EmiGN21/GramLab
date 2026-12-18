import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { findItem } from '../data/catalog'
import { irregularVerbs } from '../data/verbs'
import { miguelPoses } from '../data/story-assets'
import {
  getGraduationStatus,
  getPendingMistakes,
  isCourseAnswerCorrect,
  isFreeExploreEnabled,
} from '../data/story-logic'
import type { CourseProgress, LessonStopId, MistakeEntry } from '../data/story-logic'
import {
  getPackStats,
  isPackItemEarned,
  masterTensesRows,
  packItems,
  packZoneMeta,
} from '../data/pack-inventory'
import type { PackIconKind, PackItem } from '../data/pack-inventory'
import { playCourseSound } from '../course-audio'

type TravelerPackModalProps = {
  open: boolean
  progress: CourseProgress
  sound: boolean
  onClose: () => void
  onOpenAudioLesson: (stopId: LessonStopId) => void
  onOpenTopicRoute: (route: string) => void
  onResolveMistake: (questionId: string) => void
  onOpenDiploma: () => void
}

function PixelPackIcon({ kind, accent }: { kind: PackIconKind; accent: string }) {
  if (kind === 'book-guide') {
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" fill="#1b1433" />
        <rect x="5" y="4" width="13" height="16" fill={accent} />
        <rect x="5" y="4" width="3" height="16" fill="#9a5c12" />
        <rect x="17" y="5" width="2" height="14" fill="#f7eed7" />
        <rect x="10" y="7" width="5" height="2" fill="#231642" />
        <rect x="10" y="11" width="5" height="1" fill="#231642" />
        <rect x="12" y="15" width="3" height="4" fill="#ef4444" />
      </svg>
    )
  }

  if (kind === 'book-audio-a1' || kind === 'book-audio-b1' || kind === 'book-audio-c1') {
    const spine = kind === 'book-audio-c1' ? '#9a5c12' : kind === 'book-audio-b1' ? '#5b21b6' : '#0f766e'
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        {/* Book cover */}
        <rect x="3" y="5" width="14" height="16" fill="#140f29" />
        <rect x="4" y="6" width="12" height="14" fill={accent} />
        <rect x="4" y="6" width="3" height="14" fill={spine} />
        <rect x="15" y="7" width="1" height="12" fill="#fff7e6" />
        <rect x="9" y="9" width="4" height="2" fill="#171130" />
        <rect x="9" y="13" width="4" height="1" fill="#171130" />
        {/* Pixel headphones badge on top-right */}
        <rect x="14" y="2" width="6" height="2" fill="#f8fafc" />
        <rect x="13" y="4" width="2" height="5" fill="#f8fafc" />
        <rect x="19" y="4" width="2" height="5" fill="#f8fafc" />
        <rect x="12" y="6" width="3" height="4" fill="#ffd166" />
        <rect x="19" y="6" width="3" height="4" fill="#ffd166" />
      </svg>
    )
  }

  if (kind === 'notebook-pencil') {
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        {/* Spiral notebook */}
        <rect x="3" y="3" width="14" height="18" fill="#140f29" />
        <rect x="4" y="4" width="12" height="16" fill="#f4ecd8" />
        <rect x="4" y="4" width="12" height="4" fill={accent} />
        {/* Spiral rings */}
        <rect x="2" y="6" width="2" height="2" fill="#cbd5e1" />
        <rect x="2" y="10" width="2" height="2" fill="#cbd5e1" />
        <rect x="2" y="14" width="2" height="2" fill="#cbd5e1" />
        <rect x="2" y="18" width="2" height="2" fill="#cbd5e1" />
        {/* Notebook text lines */}
        <rect x="6" y="10" width="8" height="1" fill="#6b5e85" />
        <rect x="6" y="13" width="7" height="1" fill="#6b5e85" />
        <rect x="6" y="16" width="6" height="1" fill="#6b5e85" />
        {/* Diagonal yellow pixel pencil */}
        <rect x="18" y="4" width="3" height="3" fill="#f472b6" />
        <rect x="17" y="7" width="3" height="2" fill="#cbd5e1" />
        <rect x="16" y="9" width="3" height="7" fill="#facc15" />
        <rect x="16" y="16" width="2" height="2" fill="#f5d0a9" />
        <rect x="16" y="18" width="1" height="2" fill="#1e1b2e" />
      </svg>
    )
  }

  if (kind === 'verb-ledger') {
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" fill="#140f29" />
        <rect x="4" y="4" width="16" height="16" fill="#7c3f1d" />
        <rect x="4" y="4" width="4" height="16" fill="#522610" />
        <rect x="10" y="6" width="8" height="4" fill={accent} />
        <rect x="11" y="7" width="6" height="2" fill="#1b122f" />
        <rect x="10" y="12" width="8" height="1" fill="#f4d7a1" />
        <rect x="10" y="15" width="6" height="1" fill="#f4d7a1" />
        {/* Red ribbon bookmark */}
        <rect x="14" y="18" width="3" height="5" fill="#ef4444" />
      </svg>
    )
  }

  if (kind === 'tenses-scroll') {
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="3" y="3" width="18" height="4" fill="#c0843c" />
        <rect x="5" y="6" width="14" height="12" fill="#f6ecd2" />
        <rect x="3" y="17" width="18" height="4" fill="#c0843c" />
        <rect x="7" y="8" width="10" height="2" fill={accent} />
        <rect x="7" y="11" width="4" height="1" fill="#2e2348" />
        <rect x="12" y="11" width="5" height="1" fill="#2e2348" />
        <rect x="7" y="14" width="4" height="1" fill="#2e2348" />
        <rect x="12" y="14" width="5" height="1" fill="#2e2348" />
      </svg>
    )
  }

  if (kind === 'review-notebook') {
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" fill="#140f29" />
        <rect x="5" y="4" width="14" height="16" fill="#3a192e" />
        <rect x="5" y="4" width="14" height="4" fill={accent} />
        <rect x="7" y="10" width="10" height="2" fill="#ffe4e6" />
        <rect x="7" y="14" width="7" height="2" fill="#fda4af" />
        <rect x="15" y="13" width="4" height="6" fill="#facc15" />
        <rect x="16" y="14" width="2" height="3" fill="#140f29" />
      </svg>
    )
  }

  if (kind === 'diploma-seal') {
    return (
      <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="8" y="15" width="3" height="7" fill="#dc2626" />
        <rect x="13" y="15" width="3" height="7" fill="#dc2626" />
        <rect x="5" y="3" width="14" height="14" fill="#92400e" />
        <rect x="6" y="4" width="12" height="12" fill={accent} />
        <rect x="8" y="6" width="8" height="8" fill="#fef08a" />
        <rect x="11" y="7" width="2" height="6" fill="#92400e" />
        <rect x="9" y="9" width="6" height="2" fill="#92400e" />
      </svg>
    )
  }

  // pinned-note
  return (
    <svg className="pack-pixel-svg" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="4" y="4" width="16" height="17" fill="#140f29" />
      <rect x="5" y="5" width="14" height="15" fill={accent} />
      <rect x="15" y="16" width="4" height="4" fill="#d4b84e" />
      {/* Red pushpin */}
      <rect x="10" y="2" width="4" height="3" fill="#ef4444" />
      <rect x="11" y="5" width="2" height="2" fill="#991b1b" />
      {/* Note lines */}
      <rect x="7" y="9" width="10" height="1" fill="#2d2040" />
      <rect x="7" y="12" width="9" height="1" fill="#2d2040" />
      <rect x="7" y="15" width="6" height="1" fill="#2d2040" />
    </svg>
  )
}

function MistakeReviewDrill({
  mistakes,
  sound,
  onResolve,
}: {
  mistakes: MistakeEntry[]
  sound: boolean
  onResolve: (questionId: string) => void
}) {
  const [input, setInput] = useState('')
  const [ordered, setOrdered] = useState<number[]>([])
  const [feedback, setFeedback] = useState<{ questionId: string; correct: boolean; given: string } | null>(null)

  const current = mistakes[0]

  useEffect(() => {
    setInput('')
    setOrdered([])
    setFeedback(null)
  }, [current?.questionId])

  if (!current) {
    return (
      <div className="pack-review-empty">
        <strong>¡Cuaderno limpio! Sin errores pendientes.</strong>
        <p>
          Cuando falles algún ejercicio durante tus prácticas en cualquier ciudad, aparecerá aquí automáticamente para que lo domines.
        </p>
      </div>
    )
  }

  const q = current.question

  function checkAnswer(response: string) {
    const isRight = isCourseAnswerCorrect(q, response)
    playCourseSound(isRight ? 'correct' : 'wrong', sound)
    setFeedback({ questionId: current.questionId, correct: isRight, given: response })
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const response = q.kind === 'order' ? ordered.map((idx) => q.options[idx]).join(' ') : input.trim()
    if (response) checkAnswer(response)
  }

  return (
    <div className="pack-review-drill">
      <p className="pack-review-meta">
        {current.city.name} · {current.stage.shortLabel} · Pendientes: {mistakes.length}
      </p>
      <p className="pack-review-prompt" lang={q.kind === 'choice' ? 'en' : 'es'}>
        {q.prompt}
      </p>

      {q.kind === 'choice' ? (
        <div className="pack-review-options">
          {q.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="pack-review-opt"
              lang="en"
              disabled={Boolean(feedback?.correct)}
              onClick={() => checkAnswer(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <form className="pack-review-form" onSubmit={handleSubmit}>
          {q.kind === 'order' ? (
            <>
              <p className="pack-review-ordered" lang={ordered.length ? 'en' : 'es'}>
                {ordered.map((idx) => q.options[idx]).join(' ') || 'Toca las palabras en orden:'}
              </p>
              <div className="pack-review-options">
                {q.options.map((word, idx) => (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    className="pack-review-opt"
                    lang="en"
                    disabled={ordered.includes(idx)}
                    onClick={() => setOrdered((indices) => [...indices, idx])}
                  >
                    {word}
                  </button>
                ))}
                <button
                  type="button"
                  className="course-secondary"
                  disabled={!ordered.length}
                  onClick={() => setOrdered((indices) => indices.slice(0, -1))}
                >
                  Borrar
                </button>
              </div>
            </>
          ) : (
            <input
              type="text"
              className="pack-verb-search"
              lang="en"
              autoComplete="off"
              value={input}
              placeholder="Escribe la respuesta correcta en inglés..."
              aria-label="Respuesta de repaso"
              onChange={(event) => setInput(event.target.value)}
            />
          )}
          <button
            type="submit"
            className="course-primary"
            disabled={q.kind === 'order' ? ordered.length !== q.options.length : !input.trim()}
          >
            Comprobar repaso
          </button>
        </form>
      )}

      {feedback && feedback.questionId === current.questionId && (
        <div className={`pack-review-feedback${feedback.correct ? ' is-ok' : ' is-err'}`} role="status">
          <strong>{feedback.correct ? '✓ ¡Dominado!' : 'Intenta de nuevo'}</strong>
          <p>{q.explanation}</p>
          {!feedback.correct && (
            <p>
              Respuesta esperada: <strong lang="en">{q.answers[0]}</strong>
            </p>
          )}
          {feedback.correct && (
            <button
              type="button"
              className="course-primary"
              onClick={() => onResolve(current.questionId)}
            >
              Marcar dominado y siguiente →
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export function TravelerPackModal({
  open,
  progress,
  sound,
  onClose,
  onOpenAudioLesson,
  onOpenTopicRoute,
  onResolveMistake,
  onOpenDiploma,
}: TravelerPackModalProps) {
  const [selectedId, setSelectedId] = useState<string>('nb-present-simple')
  const [verbQuery, setVerbQuery] = useState('')
  const [onlyEarned, setOnlyEarned] = useState(false)
  const [mobileTab, setMobileTab] = useState<'blanket' | 'inspector'>('blanket')

  const freeExplore = isFreeExploreEnabled(progress)
  const stats = useMemo(() => getPackStats(progress), [progress])
  const pendingMistakes = useMemo(() => getPendingMistakes(progress), [progress])
  const gradStatus = useMemo(() => getGraduationStatus(progress), [progress])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const selectedItem: PackItem = packItems.find((i) => i.id === selectedId) ?? packItems[0]
  const selectedEarned = isPackItemEarned(progress, selectedItem)
  const selectedCanInspect = selectedEarned || freeExplore

  const catalogTopic = selectedItem.topicId ? findItem(selectedItem.topicId) : undefined

  const visibleVerbsLimit = freeExplore ? irregularVerbs.length : stats.unlockedVerbs
  const filteredVerbs = (() => {
    const pool = irregularVerbs.slice(0, visibleVerbsLimit)
    const q = verbQuery.trim().toLowerCase()
    if (!q) return pool
    return pool.filter(
      (v) =>
        v.base.toLowerCase().includes(q) ||
        v.past.toLowerCase().includes(q) ||
        v.participle.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q),
    )
  })()

  return (
    <div
      className="pack-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pack-cloth-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="pack-cloth-frame">
        {/* Leather straps corners like a classic RPG / Forest travel blanket */}
        <span className="pack-strap pack-strap--tl" aria-hidden="true" />
        <span className="pack-strap pack-strap--tr" aria-hidden="true" />
        <span className="pack-strap pack-strap--bl" aria-hidden="true" />
        <span className="pack-strap pack-strap--br" aria-hidden="true" />

        <header className="pack-cloth-header">
          <div className="pack-cloth-title-group">
            <p className="pack-kicker">Pañuelo de viaje · Inventario de estudio</p>
            <h1 id="pack-cloth-title">Mochila de GramLab</h1>
          </div>

          <div className="pack-cloth-controls">
            <div className="pack-progress-meter" aria-label="Progreso de colección">
              <span>
                {stats.earned}/{stats.total} obtenidos
              </span>
              <div className="pack-progress-bar">
                <span style={{ width: `${Math.round((stats.earned / stats.total) * 100)}%` }} />
              </div>
            </div>
            <button
              type="button"
              className="pack-filter-btn"
              aria-pressed={onlyEarned}
              onClick={() => setOnlyEarned((v) => !v)}
            >
              {onlyEarned ? 'Mostrar todos' : 'Solo obtenidos'}
            </button>
            <button
              type="button"
              className="pack-close-btn"
              onClick={onClose}
              aria-label="Cerrar mochila"
            >
              × Cerrar
            </button>
          </div>
        </header>

        {/* Mobile-Only Tab Bar (Pañuelo vs Detalle) for clean vertical phone navigation */}
        <div className="pack-mobile-tabs" role="tablist" aria-label="Vista de mochila en teléfono">
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'blanket'}
            className="pack-mobile-tab"
            onClick={() => setMobileTab('blanket')}
          >
            🎒 Pañuelo ({stats.earned}/{stats.total})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'inspector'}
            className="pack-mobile-tab"
            onClick={() => setMobileTab('inspector')}
          >
            📖 {selectedItem.shortLabel}
          </button>
        </div>

        <div className="pack-cloth-layout" data-mobile-tab={mobileTab}>
          {/* LEFT: Unfolded Travel Blanket with physical pixel-art gear zones */}
          <div className="pack-blanket-surface">
            {packZoneMeta.map((zone) => {
              const itemsInZone = packItems.filter((item) => {
                if (item.zone !== zone.id) return false
                if (onlyEarned && !isPackItemEarned(progress, item)) return false
                return true
              })
              return (
                <section key={zone.id} className={`pack-zone pack-zone--${zone.id}`} aria-label={zone.title}>
                  <div className="pack-zone-head">
                    <h2>{zone.title}</h2>
                    <span>{zone.kicker}</span>
                  </div>
                  {itemsInZone.length === 0 ? (
                    <p className="pack-zone-empty">
                      Avanza en tus clases para ir llenando esta zona del pañuelo.
                    </p>
                  ) : (
                    <div className="pack-item-grid">
                      {itemsInZone.map((item) => {
                        const earned = isPackItemEarned(progress, item)
                        const active = item.id === selectedItem.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={`pack-slot${earned ? ' is-earned' : ' is-silhouette'}${active ? ' is-active' : ''}`}
                            onClick={() => {
                              setSelectedId(item.id)
                              setMobileTab('inspector')
                            }}
                            aria-pressed={active}
                            title={`${item.title} · ${earned ? 'Obtenido' : item.unlockLabel}`}
                          >
                            <span className="pack-slot-art">
                              <PixelPackIcon kind={item.icon} accent={item.accent} />
                              {item.isReviewNotebook && pendingMistakes.length > 0 ? (
                                <span className="pack-slot-badge pack-slot-badge--alert" aria-label={`${pendingMistakes.length} errores pendientes`}>
                                  {pendingMistakes.length}
                                </span>
                              ) : earned ? (
                                <span className="pack-slot-badge pack-slot-badge--ok" aria-hidden="true">
                                  ✓
                                </span>
                              ) : (
                                <span className="pack-slot-badge pack-slot-badge--lock" aria-hidden="true">
                                  {freeExplore ? '✦' : '🔒'}
                                </span>
                              )}
                            </span>
                            <span className="pack-slot-label">{item.shortLabel}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </section>
              )
            })}
          </div>

          {/* RIGHT: Open Pixel Notebook / Item Inspector */}
          <aside className="pack-inspector" aria-live="polite">
            <button
              type="button"
              className="pack-mobile-back"
              onClick={() => setMobileTab('blanket')}
            >
              ← Volver al pañuelo
            </button>
            <div className="pack-inspector-head">
              <div className="pack-inspector-icon">
                <PixelPackIcon kind={selectedItem.icon} accent={selectedItem.accent} />
              </div>
              <div>
                <p className="pack-inspector-status">
                  {selectedEarned
                    ? '✓ En tu pañuelo de viaje'
                    : freeExplore
                      ? `✦ Vista previa · ${selectedItem.unlockLabel}`
                      : `🔒 ${selectedItem.unlockLabel}`}
                </p>
                <h2>{selectedItem.title}</h2>
                <p className="pack-inspector-sub">{selectedItem.subtitle}</p>
              </div>
            </div>

            {!selectedCanInspect ? (
              <div className="pack-locked-sheet">
                <p>
                  Este objeto todavía está dibujado en silueta sobre tu pañuelo.{' '}
                  <strong>{selectedItem.unlockLabel}</strong> para añadirlo definitivamente a tu colección.
                </p>
              </div>
            ) : selectedItem.isVerbLedger ? (
              <div className="pack-sheet pack-verb-sheet">
                <div className="pack-verb-toolbar">
                  <input
                    type="search"
                    className="pack-verb-search"
                    value={verbQuery}
                    onChange={(event) => setVerbQuery(event.target.value)}
                    placeholder="Buscar verbo (go, went, hacer...)"
                    aria-label="Buscar verbo irregular"
                  />
                  <span className="pack-verb-count">
                    {visibleVerbsLimit}/{irregularVerbs.length} verbos
                  </span>
                </div>
                <div className="pack-table-wrap">
                  <table className="pack-table">
                    <thead>
                      <tr>
                        <th>Base</th>
                        <th>Pasado</th>
                        <th>Participio</th>
                        <th>Español</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredVerbs.map((v) => (
                        <tr key={v.id}>
                          <td><strong>{v.base}</strong></td>
                          <td>{v.past}</td>
                          <td>{v.participle}</td>
                          <td>{v.meaning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : selectedItem.isTensesMatrix ? (
              <div className="pack-sheet">
                <div className="pack-table-wrap">
                  <table className="pack-table pack-tenses-table">
                    <thead>
                      <tr>
                        <th>Tiempo</th>
                        <th>Fórmula</th>
                        <th>Ejemplo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {masterTensesRows.map((row) => (
                        <tr key={row.tense}>
                          <td>
                            <strong>{row.spanish}</strong>
                            <small className="pack-sub-en">{row.tense}</small>
                          </td>
                          <td>{row.formula}</td>
                          <td>
                            {row.example}
                            <small className="pack-sub-en">{row.signal}</small>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : selectedItem.isReviewNotebook ? (
              <div className="pack-sheet">
                <MistakeReviewDrill
                  mistakes={pendingMistakes}
                  sound={sound}
                  onResolve={onResolveMistake}
                />
              </div>
            ) : selectedItem.isDiplomaSeal ? (
              <div className="pack-sheet pack-diploma-preview">
                <p className="pack-grammar-overview">
                  Llevas <strong>{gradStatus.stagesCompleted} de {gradStatus.totalStages}</strong> etapas completadas ({gradStatus.overallPercent}%) y <strong>{gradStatus.citiesCompleted}/{gradStatus.totalCities}</strong> ciudades terminadas.
                </p>
                <ul className="pack-note-list">
                  <li>
                    <strong>Arco I · Curso Básico (Sídney)</strong>
                    <p>{gradStatus.basicGraduated ? '✓ Sello conseguido — ¡Felicidades!' : 'Completa el examen final en la Ópera de Sídney para sellar tu diploma A1–A2.'}</p>
                  </li>
                  <li>
                    <strong>Arco II · Curso Avanzado (Singapur)</strong>
                    <p>{gradStatus.masterGraduated ? '✓ Sello Maestro A1–C2 conseguido.' : 'Completa Gardens by the Bay en Singapur para tu Diploma Maestro.'}</p>
                  </li>
                  <li>
                    <strong>Arco III · Inmersión Global (Hong Kong)</strong>
                    <p>{gradStatus.immersionGraduated ? '✓ Sello de Inmersión Global conseguido.' : 'Completa Victoria Peak en Hong Kong para sellar tu ruta completa de 16 ciudades.'}</p>
                  </li>
                </ul>
                <div className="pack-sheet-actions">
                  <button
                    type="button"
                    className="course-primary"
                    onClick={() => {
                      onClose()
                      onOpenDiploma()
                    }}
                  >
                    Abrir Diploma y Descargar (.png) →
                  </button>
                </div>
              </div>
            ) : selectedItem.audioStopId ? (
              <div className="pack-sheet pack-audio-sheet">
                <div className="pack-miguel-card">
                  <img
                    src={miguelPoses.headphones}
                    alt="Profesor Miguel con audífonos y libro"
                    className="pack-miguel-sprite pack-miguel-sprite--headphones"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="pack-audio-meta">
                      🎧 {selectedItem.audioLevel} · {selectedItem.audioDuration}
                    </p>
                    <p>
                      Escucha la narración guiada oficial de Soy Miguel Idiomas directamente dentro de GramLab para afinar tu oído real.
                    </p>
                  </div>
                </div>
                <div className="pack-sheet-actions">
                  <button
                    type="button"
                    className="course-primary"
                    onClick={() => {
                      onClose()
                      onOpenAudioLesson(selectedItem.audioStopId!)
                    }}
                  >
                    ▶ Escuchar audiolibro ahora →
                  </button>
                </div>
              </div>
            ) : selectedItem.noteBullets ? (
              <div className="pack-sheet pack-notes-sheet">
                <ul className="pack-note-list">
                  {selectedItem.noteBullets.map((note) => (
                    <li key={note.title}>
                      <strong>{note.title}</strong>
                      <p>{note.detail}</p>
                      {note.good && <span className="pack-example-good">✓ {note.good}</span>}
                      {note.bad && <span className="pack-example-bad">✗ {note.bad}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ) : catalogTopic ? (
              <div className="pack-sheet pack-grammar-sheet">
                <p className="pack-grammar-overview">{catalogTopic.spanishOverview}</p>

                {catalogTopic.sections && catalogTopic.sections.length > 0 && (
                  <div className="pack-grammar-sections">
                    {catalogTopic.sections.slice(0, 3).map((sec) => (
                      <div key={sec.id} className="pack-grammar-card">
                        <strong>{sec.spanishTitle ?? sec.title}</strong>
                        <p>{sec.spanishQuickAnswer ?? sec.quickAnswer}</p>
                        {sec.pattern && <code className="pack-pattern">{sec.pattern}</code>}
                      </div>
                    ))}
                  </div>
                )}

                {'rows' in catalogTopic && catalogTopic.rows.length > 0 && (
                  <div className="pack-table-wrap">
                    <table className="pack-table">
                      <thead>
                        <tr>
                          <th>Clave</th>
                          <th>Uso</th>
                          <th>Ejemplo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {catalogTopic.rows.slice(0, 6).map((row, idx) => (
                          <tr key={`${row.left}-${idx}`}>
                            <td><strong>{row.spanishLeft ?? row.left}</strong></td>
                            <td>{row.middle}</td>
                            <td>{row.right}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {'structures' in catalogTopic && catalogTopic.structures.length > 0 && (
                  <div className="pack-table-wrap">
                    <table className="pack-table">
                      <thead>
                        <tr>
                          <th>Forma</th>
                          <th>Estructura</th>
                          <th>Ejemplo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {catalogTopic.structures.map((item) => (
                          <tr key={item.label}>
                            <td><strong>{item.label}</strong></td>
                            <td>{item.formula}</td>
                            <td>
                              {item.example}
                              <small className="pack-sub-en">{item.translation}</small>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="pack-sheet-actions">
                  <button
                    type="button"
                    className="course-secondary"
                    onClick={() => {
                      onClose()
                      onOpenTopicRoute(`#/topic/${catalogTopic.id}`)
                    }}
                  >
                    Abrir ficha completa ↗
                  </button>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  )
}
