import { useEffect, useMemo, useState } from 'react'
import { allItems, findItem, relatedBacklinks, roleMeta } from '../data/catalog'
import { irregularVerbs } from '../data/verbs'
import { isLessonStopId } from '../data/story-logic'
import {
  getLessonsForTopic,
  getSpanishCategoryLabel,
  hasColorCodedTokens,
} from '../data/notes-helpers'
import type { LearningWorld } from '../data/worlds'
import { SpeakButton } from './SpeakButton'
import presentSimpleVisual from '../assets/retro/lesson-study.webp'
import prepositionsVisual from '../assets/retro/lesson-location.webp'
import countableVisual from '../assets/retro/lesson-quantity.webp'
import type {
  ContentToken,
  Exercise,
  GrammarTable,
  GrammarTopic,
  LearningItem,
  ReferenceSection,
  TermLink,
} from '../types'

type Go = (route: string) => void
type Feedback = { correct: boolean; message: string } | null

const isTopic = (item: LearningItem): item is GrammarTopic => 'structures' in item
const normalizeAnswer = (value: string) =>
  value.trim().toLowerCase().replace(/[.!?]/g, '').replace(/\s+/g, ' ')

const routeForTerm = (term: TermLink) =>
  term.kind === 'verb'
    ? `#/verbs?verb=${encodeURIComponent(term.targetId)}`
    : `#/topic/${term.targetId}${term.sectionId ? `?section=${encodeURIComponent(term.sectionId)}` : ''}`

function SpanishHint({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`es-subtitle ${className}`.trim()} lang="es">
      {children}
    </span>
  )
}

export function RoleLegend() {
  return (
    <div className="role-legend" aria-label="Leyenda de categorías gramaticales">
      {roleMeta.map((role) => (
        <span className={`role-chip role-${role.id}`} key={role.id}>
          <i aria-hidden="true" />
          <span>
            {role.label}
            <small>{role.spanishLabel}</small>
          </span>
          <small>{role.example}</small>
        </span>
      ))}
    </div>
  )
}

function RichSentence({ tokens, go }: { tokens: ContentToken[]; go: Go }) {
  return (
    <span className="rich-sentence">
      {tokens.map((entry, index) => {
        const roleLabel = entry.role
          ? roleMeta.find((role) => role.id === entry.role)?.label
          : undefined
        return entry.link ? (
          <button
            type="button"
            className={entry.role ? `word-token role-${entry.role}` : 'term-link'}
            title={roleLabel}
            aria-label={
              roleLabel ? `${entry.text}, ${roleLabel}; abrir referencia` : `Abrir ${entry.text}`
            }
            key={`${entry.text}-${index}`}
            onClick={() => go(routeForTerm(entry.link!))}
          >
            {entry.text}
          </button>
        ) : (
          <span
            className={entry.role ? `word-token role-${entry.role}` : undefined}
            title={roleLabel}
            aria-label={roleLabel ? `${entry.text}, ${roleLabel}` : undefined}
            key={`${entry.text}-${index}`}
          >
            {entry.text}
          </span>
        )
      })}
    </span>
  )
}

const lessonVisuals: Record<
  string,
  { src: string; english: string; spanish: string; alt: string }
> = {
  'present-simple': {
    src: presentSimpleVisual,
    english: 'I study English every evening.',
    spanish: 'Estudio inglés cada tarde.',
    alt: 'Una estudiante leyendo en su escritorio al atardecer.',
  },
  prepositions: {
    src: prepositionsVisual,
    english: 'At the station · in the bag · on the table',
    spanish: 'En la estación · dentro de la bolsa · sobre la mesa',
    alt: 'Viajera en la estación, llaves dentro de una bolsa y libro sobre la mesa.',
  },
  'countable-quantifiers': {
    src: countableVisual,
    english: 'How many books? How much water?',
    spanish: '¿Cuántos libros? ¿Cuánta agua?',
    alt: 'Tres libros junto a una jarra y un vaso con agua.',
  },
}

function LessonVisual({ itemId }: { itemId: string }) {
  const visual = lessonVisuals[itemId]
  if (!visual) return null
  return (
    <figure className="lesson-visual">
      <img src={visual.src} alt={visual.alt} width={960} height={480} loading="lazy" />
      <figcaption>
        <div className="visual-caption-row">
          <div>
            <span>Ejemplo visual</span>
            <strong lang="en">{visual.english}</strong>
            <small lang="es">{visual.spanish}</small>
          </div>
          <SpeakButton text={visual.english.replace(/·/g, ', ')} />
        </div>
      </figcaption>
    </figure>
  )
}

function CopyFormulaButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      className={`notes-copy-btn${copied ? ' is-copied' : ''}`}
      aria-label={`Copiar fórmula: ${text}`}
      onClick={() => {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).catch(() => {})
        }
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      }}
    >
      {copied ? 'Copiada ✓' : 'Copiar'}
    </button>
  )
}

function RecallCover({
  id,
  label = 'Toca para revelar la respuesta en inglés',
  revealed,
  onReveal,
  children,
}: {
  id: string
  label?: string
  revealed: boolean
  onReveal: (id: string) => void
  children: React.ReactNode
}) {
  if (revealed) return <>{children}</>
  return (
    <button
      type="button"
      className="recall-mask-btn"
      onClick={() => onReveal(id)}
      aria-label={label}
    >
      <span>Modo repaso · Toca para revelar 👁</span>
    </button>
  )
}

function ExercisePanel({
  exercise,
  topicId,
  onAttempt,
}: {
  exercise: Exercise
  topicId: string
  onAttempt: (id: string, correct: boolean) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [typed, setTyped] = useState('')
  const [wordOrder, setWordOrder] = useState<number[]>([])
  const [feedback, setFeedback] = useState<Feedback>(null)
  const reset = () => {
    setSelected(null)
    setTyped('')
    setWordOrder([])
    setFeedback(null)
  }
  useEffect(reset, [exercise.id])
  const submit = (correct: boolean) => {
    setFeedback({ correct, message: exercise.explanation })
    onAttempt(topicId, correct)
  }

  return (
    <section className="practice-card">
      <p className="eyebrow">Práctica rápida</p>
      <h3>{exercise.prompt}</h3>
      {exercise.type === 'choice' && (
        <div className="answer-stack">
          {exercise.options.map((option, index) => (
            <button
              type="button"
              key={option}
              disabled={Boolean(feedback)}
              className={selected === index ? 'selected' : ''}
              onClick={() => {
                setSelected(index)
                submit(index === exercise.correctIndex)
              }}
            >
              <span>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>
      )}
      {exercise.type === 'input' && (
        <form
          className="input-row"
          onSubmit={(event) => {
            event.preventDefault()
            if (typed.trim())
              submit(
                exercise.acceptedAnswers.some(
                  (answer) => normalizeAnswer(answer) === normalizeAnswer(typed),
                ),
              )
          }}
        >
          <input
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            placeholder={
              exercise.acceptedAnswers.some(
                (answer) => normalizeAnswer(answer) === normalizeAnswer(exercise.placeholder),
              )
                ? 'Escribe tu respuesta…'
                : exercise.placeholder
            }
            disabled={Boolean(feedback)}
          />
          <button type="submit" className="primary-button" disabled={!typed.trim() || Boolean(feedback)}>
            Comprobar
          </button>
        </form>
      )}
      {exercise.type === 'order' && (
        <div>
          <div className="order-answer">
            {wordOrder.length ? wordOrder.map((index) => exercise.words[index]).join(' ') : 'Arma la frase aquí.'}
          </div>
          <div className="word-bank">
            {exercise.words.map((word, index) => (
              <button
                type="button"
                key={`${word}-${index}`}
                disabled={wordOrder.includes(index) || Boolean(feedback)}
                onClick={() => setWordOrder((current) => [...current, index])}
              >
                {word}
              </button>
            ))}
          </div>
          <div className="practice-actions">
            <button
              type="button"
              onClick={() => setWordOrder([])}
              disabled={!wordOrder.length || Boolean(feedback)}
            >
              Limpiar
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={() =>
                submit(
                  normalizeAnswer(wordOrder.map((index) => exercise.words[index]).join(' ')) ===
                    normalizeAnswer(exercise.answer),
                )
              }
              disabled={!wordOrder.length || Boolean(feedback)}
            >
              Comprobar
            </button>
          </div>
        </div>
      )}
      {feedback && (
        <p className={`feedback ${feedback.correct ? 'correct' : 'incorrect'}`} role="status">
          <strong>{feedback.correct ? '¡Correcto!' : 'Casi.'}</strong> {feedback.message}
        </p>
      )}
      {feedback && !feedback.correct && (
        <button type="button" className="secondary-button" onClick={reset}>
          Intentar de nuevo
        </button>
      )}
    </section>
  )
}

function RelatedLinks({ item, go }: { item: LearningItem; go: Go }) {
  const related = item.relatedTopicIds
    .map(findItem)
    .filter((entry): entry is LearningItem => Boolean(entry))
  const backlinks = relatedBacklinks(item.id).filter(
    (entry) => entry.id !== item.id && !related.some((candidate) => candidate.id === entry.id),
  )
  if (!related.length && !backlinks.length) return null
  return (
    <section className="connections panel">
      <p className="eyebrow">Conexiones</p>
      <h2>Temas relacionados</h2>
      {related.length > 0 && (
        <div className="connection-row">
          {related.map((entry) => (
            <button type="button" key={entry.id} onClick={() => go(`#/topic/${entry.id}`)}>
              {entry.title}
              <span>→</span>
            </button>
          ))}
        </div>
      )}
      {backlinks.length > 0 && (
        <>
          <h3>También aparece en</h3>
          <div className="connection-row secondary">
            {backlinks.map((entry) => (
              <button type="button" key={entry.id} onClick={() => go(`#/topic/${entry.id}`)}>
                {entry.title}
                <span>↗</span>
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

function ReferenceSectionCard({
  entry,
  go,
  recallMode,
  revealed,
  onReveal,
}: {
  entry: ReferenceSection
  go: Go
  recallMode: boolean
  revealed: Record<string, boolean>
  onReveal: (id: string) => void
}) {
  return (
    <article className="reference-section" id={`section-${entry.id}`}>
      <div className="section-index">#{entry.id}</div>
      <h2>{entry.spanishTitle ?? entry.title}</h2>
      {entry.spanishTitle && <span className="section-en-sub" lang="en">{entry.title}</span>}

      <p className="quick-answer">
        <strong>Respuesta rápida</strong>
        <span>
          {entry.spanishQuickAnswer ?? entry.quickAnswer}
          {entry.spanishQuickAnswer && <SpanishHint>{entry.quickAnswer}</SpanishHint>}
        </span>
      </p>

      {entry.whenToUse?.length ? (
        <div className="mini-block">
          <h3>Cuándo se usa</h3>
          <ul>
            {entry.whenToUse.map((use, index) => (
              <li key={use}>
                {entry.spanishWhenToUse?.[index] ?? use}
                {entry.spanishWhenToUse?.[index] && <SpanishHint>{use}</SpanishHint>}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {entry.pattern && (
        <div className="pattern-box">
          <span>FÓRMULA</span>
          <code>{entry.pattern}</code>
          <CopyFormulaButton text={entry.pattern} />
        </div>
      )}

      {entry.rows?.length ? (
        <div className="reference-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Clave</th>
                <th>Uso</th>
                <th>Ejemplo</th>
              </tr>
            </thead>
            <tbody>
              {entry.rows.map((row, idx) => {
                const maskId = `sec-row-${entry.id}-${idx}`
                const isOpen = !recallMode || Boolean(revealed[maskId])
                return (
                  <tr key={`${row.key}-${row.example}`}>
                    <td>{row.key}</td>
                    <td>
                      {row.spanishMeaning ?? row.meaning}
                      {row.spanishMeaning && <SpanishHint>{row.meaning}</SpanishHint>}
                    </td>
                    <td>
                      <div className="table-example-cell">
                        <RecallCover id={maskId} revealed={isOpen} onReveal={onReveal}>
                          <span>
                            <span lang="en">{row.example}</span>
                            {row.spanishExample && <SpanishHint>{row.spanishExample}</SpanishHint>}
                          </span>
                        </RecallCover>
                        <SpeakButton text={row.example} compact />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : null}

      {entry.examples?.length ? (
        <div className="rich-examples">
          {entry.examples.map((example, index) => {
            const plainEn = example.tokens.map((t) => t.text).join('')
            const maskId = `sec-ex-${entry.id}-${index}`
            const isOpen = !recallMode || Boolean(revealed[maskId])
            return (
              <div key={`${entry.id}-${index}`} className="example-card-interactive">
                <div className="example-card-top">
                  <RecallCover id={maskId} revealed={isOpen} onReveal={onReveal}>
                    <RichSentence tokens={example.tokens} go={go} />
                  </RecallCover>
                  <SpeakButton text={plainEn} compact />
                </div>
                <small lang="es">{example.spanish}</small>
                {example.note && <em>{example.note}</em>}
              </div>
            )
          })}
        </div>
      ) : null}

      {(entry.contrasts?.length || entry.mistakes?.length) ? (
        <div className="contrast-grid">
          {entry.contrasts?.length ? (
            <div>
              <h3>Contrasta</h3>
              {entry.contrasts.map((copy, index) => (
                <p key={copy}>
                  {entry.spanishContrasts?.[index] ?? copy}
                  {entry.spanishContrasts?.[index] && <SpanishHint>{copy}</SpanishHint>}
                </p>
              ))}
            </div>
          ) : null}
          {entry.mistakes?.length ? (
            <div className="warning-box">
              <h3>Error común</h3>
              {entry.mistakes.map((copy, index) => (
                <p key={copy}>
                  {entry.spanishMistakes?.[index] ?? copy}
                  {entry.spanishMistakes?.[index] && <SpanishHint>{copy}</SpanishHint>}
                </p>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {entry.links?.length ? (
        <div className="inline-links">
          <span>Conectar con</span>
          {entry.links.map((term) => {
            const targetItem = term.kind === 'topic' ? findItem(term.targetId) : undefined
            const target =
              term.kind === 'verb'
                ? irregularVerbs.find((verb) => verb.id === term.targetId)?.base
                : term.sectionId
                  ? targetItem?.sections?.find((candidate) => candidate.id === term.sectionId)?.title
                  : targetItem?.title
            return (
              <button
                type="button"
                key={`${term.kind}-${term.targetId}-${term.sectionId ?? ''}`}
                onClick={() => go(routeForTerm(term))}
              >
                {target ?? term.targetId} ↗
              </button>
            )
          })}
        </div>
      ) : null}
    </article>
  )
}

export function TopicDetailPage({
  item,
  sectionId,
  go,
  note,
  saveNote,
  onAttempt,
  missionWorld,
  courseReturn,
  returnStopId,
  completed,
}: {
  item: LearningItem
  sectionId?: string
  go: Go
  note: string
  saveNote: (id: string, text: string) => void
  onAttempt: (id: string, correct: boolean) => void
  missionWorld?: LearningWorld
  courseReturn?: string
  returnStopId?: string
  completed: boolean
}) {
  const [showSpanish, setShowSpanish] = useState(true)
  const [recallMode, setRecallMode] = useState(false)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const [noteValue, setNoteValue] = useState(note)

  useEffect(() => {
    setNoteValue(note)
    setRevealed({})
    setRecallMode(false)
  }, [item.id, note])

  useEffect(() => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    window.setTimeout(() => {
      const target = document.getElementById(`section-${sectionId}`)
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 96,
          behavior: 'smooth',
        })
      }
    }, 60)
  }, [item.id, sectionId])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (noteValue !== note) saveNote(item.id, noteValue)
    }, 450)
    return () => window.clearTimeout(timeout)
  }, [item.id, note, noteValue, saveNote])

  const revealItem = (id: string) => setRevealed((prev) => ({ ...prev, [id]: true }))
  const toggleRecallMode = () => {
    setRecallMode((prev) => !prev)
    setRevealed({})
  }

  const topic = isTopic(item) ? item : null
  const table = !topic ? (item as GrammarTable) : null
  const exercises = topic?.exercises ?? (table?.exercise ? [table.exercise] : [])
  const showRoleLegend = useMemo(() => hasColorCodedTokens(item), [item])
  const relatedLessons = useMemo(() => getLessonsForTopic(item.id, 6), [item.id])
  const spanishCat = getSpanishCategoryLabel(item.category)
  const missionIndex =
    missionWorld?.stops.findIndex((stop) => stop.kind === 'lesson' && stop.id === item.id) ?? -1

  const backLabel = courseReturn
    ? returnStopId && isLessonStopId(returnStopId)
      ? '← Volver a la clase'
      : '← Volver a la práctica'
    : missionWorld
      ? '← Volver al mapa'
      : '← Biblioteca de apuntes'

  const jumpToId = (domId: string) => {
    const el = document.getElementById(domId)
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 92,
        behavior: 'smooth',
      })
    }
  }

  return (
    <main className={`page-shell topic-page ${showSpanish ? '' : 'hide-spanish'}`.trim()}>
      <div className="topic-top-actions">
        <button
          type="button"
          className="back-button"
          onClick={() =>
            go(courseReturn ?? (missionWorld ? `#/?world=${missionWorld.id}` : '#/library'))
          }
        >
          {backLabel}
        </button>

        <nav className="topic-jump-nav" aria-label="Secciones de este apunte">
          <button type="button" onClick={() => jumpToId('topic-reglas')}>
            Reglas y tabla
          </button>
          {exercises.length > 0 && (
            <button type="button" onClick={() => jumpToId('topic-practica')}>
              Práctica ({exercises.length})
            </button>
          )}
          {relatedLessons.length > 0 && (
            <button type="button" onClick={() => jumpToId('topic-clases')}>
              Clases de Miguel ({relatedLessons.length})
            </button>
          )}
          <button type="button" onClick={() => jumpToId('topic-nota')}>
            Mi nota
          </button>
        </nav>
      </div>

      <section className="topic-hero">
        <div>
          <div className="topic-meta">
            <span className="topic-meta-unboxed">
              Nivel {item.level} · {spanishCat}
              {relatedLessons.length > 0 && ` · ${relatedLessons[0].badgeLabel}`}
            </span>
            {completed && <span className="status-mark is-done">✓ Apunte dominado</span>}
          </div>
          <h1>{item.title}</h1>
          <p className="spanish-primary-overview" lang="es">
            {item.spanishOverview}
          </p>
          {showSpanish && (
            <p className="english-secondary-overview" lang="en">
              {item.overview}
            </p>
          )}
        </div>

        <div className="study-controls-deck">
          <button
            type="button"
            className={`study-toggle-btn${recallMode ? ' is-active' : ''}`}
            onClick={toggleRecallMode}
            aria-pressed={recallMode}
          >
            <span>{recallMode ? '👁 Modo repaso activo' : '👁 Activar modo repaso'}</span>
            <small>
              {recallMode
                ? 'Oculta respuestas en inglés para autoevaluarte'
                : 'Tapa ejemplos y pon a prueba tu memoria'}
            </small>
          </button>

          <button
            type="button"
            className={`language-toggle ${showSpanish ? 'active' : ''}`}
            onClick={() => setShowSpanish((value) => !value)}
            aria-pressed={showSpanish}
          >
            <span>ES · Guía bilingüe</span>
            {showSpanish ? 'Notas adicionales visibles' : 'Modo solo esencial'}
          </button>

          {!completed && (
            <button
              type="button"
              className="mark-studied-btn"
              onClick={() => onAttempt(item.id, true)}
            >
              ✓ Marcar apunte como dominado
            </button>
          )}
        </div>
      </section>

      {showRoleLegend && <RoleLegend />}
      <LessonVisual itemId={item.id} />

      <div id="topic-reglas">
        {topic && (
          <>
            <section className="panel">
              <p className="eyebrow">Cuándo se usa</p>
              <div className="use-grid">
                {topic.uses.map((use, index) => (
                  <div key={use}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{use}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="formula-grid">
              {topic.structures.map((structure) => {
                const maskId = `formula-${structure.label}`
                const isOpen = !recallMode || Boolean(revealed[maskId])
                return (
                  <article key={structure.label} className="formula-card">
                    <div className="formula-card-head">
                      <span>{structure.label}</span>
                      <CopyFormulaButton text={structure.formula} />
                    </div>
                    <code>{structure.formula}</code>
                    <p>{structure.translation}</p>
                    <div className="formula-example-row">
                      <RecallCover id={maskId} revealed={isOpen} onReveal={revealItem}>
                        <blockquote lang="en">{structure.example}</blockquote>
                      </RecallCover>
                      <SpeakButton text={structure.example} compact />
                    </div>
                  </article>
                )
              })}
            </section>

            <section className="panel">
              <div className="panel-header-inline">
                <div>
                  <p className="eyebrow">Ejemplos clave</p>
                  {recallMode && (
                    <small className="recall-hint">
                      Lee la frase en español e intenta decirla en inglés antes de revelarla.
                    </small>
                  )}
                </div>
              </div>
              <div className="example-grid">
                {topic.examples.map((example, idx) => {
                  const maskId = `ex-${idx}`
                  const isOpen = !recallMode || Boolean(revealed[maskId])
                  return (
                    <article key={example.english} className="example-card-interactive">
                      <div className="example-card-top">
                        <RecallCover id={maskId} revealed={isOpen} onReveal={revealItem}>
                          {example.tokens ? (
                            <RichSentence tokens={example.tokens} go={go} />
                          ) : (
                            <strong lang="en">{example.english}</strong>
                          )}
                        </RecallCover>
                        <SpeakButton text={example.english} compact />
                      </div>
                      {showSpanish && <small lang="es">{example.spanish}</small>}
                      {example.note && <em>{example.note}</em>}
                    </article>
                  )
                })}
              </div>
            </section>

            {topic.traps.length > 0 && (
              <section className="warning-panel">
                <p className="eyebrow">Errores comunes</p>
                {topic.traps.map((trap) => (
                  <p key={trap}>
                    <span>!</span>
                    {trap}
                  </p>
                ))}
              </section>
            )}
          </>
        )}

        {table && (
          <>
            <section className="panel">
              <div className="panel-header-inline">
                <div>
                  <p className="eyebrow">Tabla rápida</p>
                  <h2>{table.subtitle}</h2>
                </div>
                {recallMode && (
                  <small className="recall-hint">
                    Toca cada ejemplo en la columna derecha para comprobar tu respuesta.
                  </small>
                )}
              </div>
              <div className="reference-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Clave</th>
                      <th>Significado o forma</th>
                      <th>Ejemplo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, idx) => {
                      const maskId = `tbl-row-${idx}`
                      const isOpen = !recallMode || Boolean(revealed[maskId])
                      return (
                        <tr key={`${row.left}-${row.middle}`}>
                          <td>
                            {row.left}
                            {row.spanishLeft && <SpanishHint>{row.spanishLeft}</SpanishHint>}
                          </td>
                          <td>
                            {row.middle}
                            {row.spanishMiddle && <SpanishHint>{row.spanishMiddle}</SpanishHint>}
                          </td>
                          <td>
                            <div className="table-example-cell">
                              <RecallCover id={maskId} revealed={isOpen} onReveal={revealItem}>
                                <span>
                                  {row.right}
                                  {row.spanishRight && <SpanishHint>{row.spanishRight}</SpanishHint>}
                                </span>
                              </RecallCover>
                              {row.right && <SpeakButton text={row.right} compact />}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </section>
            {table.notes.length > 0 && (
              <section className="warning-panel">
                <p className="eyebrow">Recuerda</p>
                {table.notes.map((entry) => (
                  <p key={entry}>
                    <span>!</span>
                    {entry}
                  </p>
                ))}
              </section>
            )}
          </>
        )}

        {(item.sections ?? []).length > 0 && (
          <section className="deep-sections">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Secciones conectadas</p>
                <h2>Ve directo al detalle</h2>
              </div>
              <div className="anchor-list">
                {item.sections!.map((entry) => (
                  <button
                    type="button"
                    onClick={() =>
                      go(
                        `#/topic/${item.id}?section=${entry.id}${missionWorld ? `&world=${missionWorld.id}` : ''}${courseReturn ? `&course=${courseReturn.slice('#/course/'.length)}` : ''}`,
                      )
                    }
                    key={entry.id}
                  >
                    #{entry.id}
                  </button>
                ))}
              </div>
            </div>
            {item.sections!.map((entry) => (
              <ReferenceSectionCard
                entry={entry}
                go={go}
                key={entry.id}
                recallMode={recallMode}
                revealed={revealed}
                onReveal={revealItem}
              />
            ))}
          </section>
        )}
      </div>

      {exercises.length > 0 && (
        <div id="topic-practica" className="practice-grid">
          {exercises.map((exercise) => (
            <ExercisePanel
              key={exercise.id}
              exercise={exercise}
              topicId={item.id}
              onAttempt={onAttempt}
            />
          ))}
        </div>
      )}

      {missionWorld && (
        <section className="mission-finish panel" aria-label="Progreso de misión">
          <p role="status">
            {completed
              ? '¡Misión completada!'
              : exercises.length
                ? 'Responde bien una práctica rápida para completar esta misión.'
                : '¿Terminaste de leer? Marca esta misión como vista.'}
          </p>
          {completed && (
            <button
              type="button"
              className="quest-primary"
              onClick={() =>
                go(
                  missionWorld.stops[missionIndex + 1]?.route ??
                    `#/world/${missionWorld.id}/challenge`,
                )
              }
            >
              Siguiente misión →
            </button>
          )}
          {!completed && !exercises.length && (
            <button
              type="button"
              className="quest-primary"
              onClick={() => onAttempt(item.id, true)}
            >
              Marcar como leída ✓
            </button>
          )}
        </section>
      )}

      {relatedLessons.length > 0 && (
        <section id="topic-clases" className="panel course-classes-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Conectado con el curso de Miguel</p>
              <h2>Dónde ves este tema en video</h2>
            </div>
            <p>Abre la clase para ver la explicación en video y entregar su tarea oficial.</p>
          </div>
          <div className="course-classes-grid">
            {relatedLessons.map((lesson) => (
              <button
                type="button"
                key={lesson.id}
                className="course-class-card"
                onClick={() => go(lesson.route)}
              >
                <span className="course-class-kicker">
                  {lesson.badgeLabel} · {lesson.cityName}
                </span>
                <strong>{lesson.title}</strong>
                <span className="course-class-go">Ir a la clase →</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section id="topic-nota" className="note-panel panel">
        <div>
          <p className="eyebrow">Mi nota personal</p>
          <h2>Escribe lo que quieras recordar</h2>
          <p>Se guarda automáticamente sólo en este navegador y aparece en tu biblioteca.</p>
          <div className="note-quick-prompts">
            <button
              type="button"
              onClick={() =>
                setNoteValue((prev) =>
                  prev.trim() ? `${prev}\n• Truco: ` : '• Truco para recordar: ',
                )
              }
            >
              + Agregar truco
            </button>
            <button
              type="button"
              onClick={() =>
                setNoteValue((prev) =>
                  prev.trim() ? `${prev}\n• Mi ejemplo: ` : '• Mi ejemplo propio: ',
                )
              }
            >
              + Mi ejemplo
            </button>
          </div>
        </div>
        <div className="note-editor-wrap">
          <label className="sr-only" htmlFor="topic-note">
            Nota personal sobre {item.title}
          </label>
          <textarea
            id="topic-note"
            value={noteValue}
            onChange={(event) => setNoteValue(event.target.value)}
            placeholder="Ejemplo: I → me → my → mine; con he/she/it recuerda agregar -s en afirmativo…"
            rows={6}
          />
          <small className="note-save-status">
            {noteValue === note
              ? note.trim()
                ? '✓ Guardado en este navegador'
                : 'Listo para escribir'
              : 'Guardando…'}
          </small>
        </div>
      </section>

      <RelatedLinks item={item} go={go} />
    </main>
  )
}
