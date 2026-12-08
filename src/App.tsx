import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { allItems, categoryMeta, findItem, relatedBacklinks, roleMeta, searchCatalog, tenseColumns, tenseGrid, tenseRows } from './data/catalog'
import { contentIssues } from './data/integrity'
import { irregularVerbs } from './data/verbs'
import { emptyCourse, isCityId, isCourseStop, isStageId } from './data/course-pilot'
import { isLessonStopId } from './data/story-logic'
import { useProgress } from './hooks/useProgress'
import { AdventureHome, ReviewPage, VerbPractice, WorldChallenge, WorldFieldMission, WorldReview } from './AdventureMap'
import { CoursePilot } from './CoursePilot'
import type { DemoModalRequest } from './CoursePilot'
import { DemoShowcaseBar } from './components/DemoShowcaseBar'
import { createDemoProfileProgress, DEMO_STEPS, isDemoLaunchRequested } from './data/demo-showcase'
import type { CourseProgress } from './data/story-logic'
import { findWorld, worlds, type LearningWorld } from './data/worlds'
import presentSimpleVisual from './assets/retro/lesson-study.webp'
import prepositionsVisual from './assets/retro/lesson-location.webp'
import countableVisual from './assets/retro/lesson-quantity.webp'
import type { ContentToken, Exercise, GrammarCategory, GrammarTable, GrammarTopic, LearningItem, ReferenceSection, SearchResult, TermLink } from './types'

type Go = (route: string) => void
type Feedback = { correct: boolean; message: string } | null

const isTopic = (item: LearningItem): item is GrammarTopic => 'structures' in item
const normalizeAnswer = (value: string) => value.trim().toLowerCase().replace(/[.!?]/g, '').replace(/\s+/g, ' ')

function SpanishHint({ children, className = '' }: { children: string; className?: string }) {
  return <span className={`es-subtitle ${className}`.trim()} lang="es">{children}</span>
}

const readRoute = () => {
  const raw = (window.location.hash || '#/').slice(1)
  const [path, query = ''] = raw.split('?')
  return { hash: `#${raw}`, path, params: new URLSearchParams(query) }
}

const routeForTerm = (term: TermLink) => term.kind === 'verb'
  ? `#/verbs?verb=${encodeURIComponent(term.targetId)}`
  : `#/topic/${term.targetId}${term.sectionId ? `?section=${encodeURIComponent(term.sectionId)}` : ''}`

function SearchBox({ go, compact = false }: { go: Go; compact?: boolean }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const results = useMemo(() => searchCatalog(query), [query])
  const choose = (result: SearchResult) => { setQuery(''); setOpen(false); go(result.route) }
  const submit = (event: FormEvent) => { event.preventDefault(); if (results[0]) choose(results[0]) }

  return <div className={`search-wrap ${compact ? 'compact' : ''}`}>
    <form className="global-search" role="search" onSubmit={submit}>
      <span aria-hidden="true">⌕</span>
      <label className="sr-only" htmlFor={compact ? 'header-search' : 'hero-search'}>Buscar en GramLab</label>
      <input id={compact ? 'header-search' : 'hero-search'} value={query} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setOpen(true) }} placeholder={compact ? 'Buscar apunte, verbo o ejemplo…' : 'Busca at, written, some…'} autoComplete="off" />
      {query && <button type="button" className="clear-search" onClick={() => setQuery('')} aria-label="Limpiar búsqueda">×</button>}
    </form>
    {open && query && <div className="search-results" role="listbox">
      {results.length ? results.map((result) => <button type="button" key={result.id} onClick={() => choose(result)} role="option">
        <span className={`result-kind ${result.kind}`}>{result.kind === 'verb' ? 'verbo' : result.kind === 'section' ? 'sección' : 'apunte'}</span>
        <span><strong>{result.title}</strong><small>{result.subtitle}</small></span>
        <b aria-hidden="true">↗</b>
      </button>) : <p>Sin resultados. <SpanishHint>Prueba otra forma o significado.</SpanishHint></p>}
    </div>}
  </div>
}

function RoleLegend() {
  return <div className="role-legend" aria-label="Grammar category legend">
    {roleMeta.map((role) => <span className={`role-chip role-${role.id}`} key={role.id}><i aria-hidden="true" /><span>{role.label}<small>{role.spanishLabel}</small></span><small>{role.example}</small></span>)}
  </div>
}

function RichSentence({ tokens, go }: { tokens: ContentToken[]; go: Go }) {
  return <span className="rich-sentence">{tokens.map((entry, index) => {
    const roleLabel = entry.role ? roleMeta.find((role) => role.id === entry.role)?.label : undefined
    return entry.link
      ? <button className={entry.role ? `word-token role-${entry.role}` : 'term-link'} title={roleLabel} aria-label={roleLabel ? `${entry.text}, ${roleLabel}; open reference` : `Open ${entry.text}`} key={`${entry.text}-${index}`} onClick={() => go(routeForTerm(entry.link!))}>{entry.text}</button>
      : <span className={entry.role ? `word-token role-${entry.role}` : undefined} title={roleLabel} aria-label={roleLabel ? `${entry.text}, ${roleLabel}` : undefined} key={`${entry.text}-${index}`}>{entry.text}</span>
  })}</span>
}

const lessonVisuals: Record<string, { src: string; english: string; spanish: string; alt: string }> = {
  'present-simple': { src: presentSimpleVisual, english: 'I study English every evening.', spanish: 'Estudio inglés cada tarde.', alt: 'A student reads at a desk as the sun sets.' },
  prepositions: { src: prepositionsVisual, english: 'At the station · in the bag · on the table', spanish: 'En la estación · dentro de la bolsa · sobre la mesa', alt: 'A traveler at a station, keys inside a bag, and a book on a table.' },
  'countable-quantifiers': { src: countableVisual, english: 'How many books? How much water?', spanish: '¿Cuántos libros? ¿Cuánta agua?', alt: 'Three books sit beside a jug and a glass of water.' },
}

function LessonVisual({ itemId }: { itemId: string }) {
  const visual = lessonVisuals[itemId]
  if (!visual) return null
  return <figure className="lesson-visual">
    <img src={visual.src} alt={visual.alt} width={960} height={480} loading="lazy" />
    <figcaption><span>Ejemplo visual</span><strong lang="en">{visual.english}</strong><small lang="es">{visual.spanish}</small></figcaption>
  </figure>
}

function ExercisePanel({ exercise, topicId, onAttempt }: { exercise: Exercise; topicId: string; onAttempt: (id: string, correct: boolean) => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [typed, setTyped] = useState('')
  const [wordOrder, setWordOrder] = useState<number[]>([])
  const [feedback, setFeedback] = useState<Feedback>(null)
  const reset = () => { setSelected(null); setTyped(''); setWordOrder([]); setFeedback(null) }
  useEffect(reset, [exercise.id])
  const submit = (correct: boolean) => { setFeedback({ correct, message: exercise.explanation }); onAttempt(topicId, correct) }

  return <section className="practice-card">
    <p className="eyebrow">Práctica rápida</p><h3>{exercise.prompt}</h3>
    {exercise.type === 'choice' && <div className="answer-stack">{exercise.options.map((option, index) => <button key={option} disabled={Boolean(feedback)} className={selected === index ? 'selected' : ''} onClick={() => { setSelected(index); submit(index === exercise.correctIndex) }}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>}
    {exercise.type === 'input' && <form className="input-row" onSubmit={(event) => { event.preventDefault(); if (typed.trim()) submit(exercise.acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalizeAnswer(typed))) }}><input value={typed} onChange={(event) => setTyped(event.target.value)} placeholder={exercise.placeholder} disabled={Boolean(feedback)} /><button className="primary-button" disabled={!typed.trim() || Boolean(feedback)}>Comprobar</button></form>}
    {exercise.type === 'order' && <div><div className="order-answer">{wordOrder.length ? wordOrder.map((index) => exercise.words[index]).join(' ') : 'Arma la frase aquí.'}</div><div className="word-bank">{exercise.words.map((word, index) => <button key={`${word}-${index}`} disabled={wordOrder.includes(index) || Boolean(feedback)} onClick={() => setWordOrder((current) => [...current, index])}>{word}</button>)}</div><div className="practice-actions"><button onClick={() => setWordOrder([])} disabled={!wordOrder.length || Boolean(feedback)}>Limpiar</button><button className="primary-button" onClick={() => submit(normalizeAnswer(wordOrder.map((index) => exercise.words[index]).join(' ')) === normalizeAnswer(exercise.answer))} disabled={!wordOrder.length || Boolean(feedback)}>Comprobar</button></div></div>}
    {feedback && <p className={`feedback ${feedback.correct ? 'correct' : 'incorrect'}`} role="status"><strong>{feedback.correct ? '¡Correcto!' : 'Casi.'}</strong> {feedback.message}</p>}
    {feedback && !feedback.correct && <button className="secondary-button" onClick={reset}>Intentar de nuevo</button>}
  </section>
}

function TenseMatrix({ go }: { go: Go }) {
  return <section className="panel tense-panel" aria-labelledby="tense-title">
    <div className="section-heading"><div><p className="eyebrow">Mapa de tiempos verbales</p><h2 id="tense-title">12 tiempos en una sola vista</h2></div><p>Los niveles orientan; nunca bloquean contenido.</p></div>
    <div className="table-scroll"><div className="tense-matrix" role="table" aria-label="Matriz de tiempos verbales">
      <div className="matrix-corner" role="columnheader">Forma →<br />Tiempo ↓</div>
      {tenseColumns.map((column) => <div role="columnheader" className={`matrix-time ${column.toLowerCase()}`} key={column}>{column}</div>)}
      {tenseRows.flatMap((row) => [<div className="matrix-form" role="rowheader" key={`${row}-head`}>{row}</div>, ...tenseColumns.map((column) => {
        const item = findItem(tenseGrid[`${column}-${row}`])!
        return <button key={`${column}-${row}`} className="tense-cell" onClick={() => go(`#/topic/${item.id}`)}><span>{isTopic(item) ? item.shortTitle : item.title}</span><small>{item.level} · abrir</small></button>
      })])}
    </div></div>
  </section>
}

function Home({ go }: { go: Go }) {
  const featured = ['prepositions', 'pronouns', 'verbs', 'present-perfect'].map(findItem).filter((item): item is LearningItem => Boolean(item))
  const quick = [
    { label: 'When do I use at?', route: '#/topic/prepositions?section=at' }, { label: 'went → go', route: '#/verbs?verb=go' },
    { label: 'to or for', route: '#/topic/to-for' }, { label: 'present continuous', route: '#/topic/present-continuous' },
  ]
  return <main className="editorial-home">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">A visual grammar atlas</p>
        <h1>English,<br /><em>mapped.</em></h1>
        <SpanishHint>El inglés, trazado como un mapa.</SpanishHint>
        <p>Find the rule you need, then follow its connections through the language.<SpanishHint>Encuentra la regla que necesitas y sigue sus conexiones a través del idioma.</SpanishHint></p>
        <SearchBox go={go} />
        <div className="quick-queries">{quick.map((item) => <button key={item.label} onClick={() => go(item.route)}>{item.label}<span>↗</span></button>)}</div>
      </div>
      <aside className="atlas-specimen" aria-label="Preposition reference specimen">
        <div className="specimen-meta"><span>REFERENCE / PREPOSITION</span><span>A1</span></div>
        <button className="specimen-word" onClick={() => go('#/topic/prepositions?section=at')}>at</button>
        <p>A precise point in time or place.</p>
        <SpanishHint>Un punto preciso en el tiempo o el espacio.</SpanishHint>
        <div className="specimen-links"><button onClick={() => go('#/topic/prepositions?section=in')}>in <span>inside</span></button><button onClick={() => go('#/topic/prepositions?section=on')}>on <span>surface</span></button></div>
        <small>Each term is an entrance to a connected note.</small>
      </aside>
    </section>
    <RoleLegend />
    <section className="category-section"><div className="section-heading"><div><p className="eyebrow">Concept index</p><h2>Enter through the question you have.</h2><SpanishHint>Entra por la duda que tienes.</SpanishHint></div><button className="text-link" onClick={() => go('#/library')}>View every note →</button></div><div className="category-grid">{categoryMeta.map((category, index) => <button key={category.id} onClick={() => go(`#/library?category=${encodeURIComponent(category.id)}`)}><span className="category-mark">{category.mark}</span><div><small>{String(index + 1).padStart(2, '0')} / {allItems.filter((item) => item.category === category.id).length} notes</small><h3>{category.label}</h3><SpanishHint>{category.spanishLabel}</SpanishHint><p>{category.description}<SpanishHint>{category.spanishDescription}</SpanishHint></p></div></button>)}</div></section>
    <TenseMatrix go={go} />
    <section className="featured-section"><div className="section-heading"><div><p className="eyebrow">Lab shortcuts</p><h2>Reference notes worth keeping close</h2><SpanishHint>Tablas que conviene tener a mano</SpanishHint></div></div><div className="topic-grid">{featured.map((item) => <TopicCard item={item} go={go} key={item.id} />)}</div></section>
  </main>
}

function TopicCard({ item, go }: { item: LearningItem; go: Go }) {
  return <button className="topic-card" onClick={() => go(`#/topic/${item.id}`)}><div><span className="level-tag">{item.level}</span><span className="category-label">{item.category}</span></div><h3>{item.title}</h3><p>{item.spanishOverview}<SpanishHint>{item.overview}</SpanishHint></p><span className="card-arrow">Abrir apunte ↗</span></button>
}

function Library({ go, selectedCategory }: { go: Go; selectedCategory?: string }) {
  const [filter, setFilter] = useState(selectedCategory ?? 'All')
  useEffect(() => setFilter(selectedCategory ?? 'All'), [selectedCategory])
  const visible = filter === 'All' ? allItems : allItems.filter((item) => item.category === filter)
  return <main className="page-shell"><section className="page-intro"><p className="eyebrow">Biblioteca de apuntes</p><h1>Todos tus apuntes de GramLab</h1><p>Las etiquetas A1–B2 sólo orientan el nivel aproximado. Puedes abrir cualquier ficha y volver a tu clase cuando quieras.</p></section><div className="filter-row"><button className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>Todos <small>{allItems.length}</small></button>{categoryMeta.map((category) => <button className={filter === category.id ? 'active' : ''} onClick={() => setFilter(category.id)} key={category.id}>{category.spanishLabel}<small>{allItems.filter((item) => item.category === category.id).length}</small></button>)}</div><div className="topic-grid library-grid">{visible.map((item) => <TopicCard item={item} go={go} key={item.id} />)}</div></main>
}

function RelatedLinks({ item, go }: { item: LearningItem; go: Go }) {
  const related = item.relatedTopicIds.map(findItem).filter((entry): entry is LearningItem => Boolean(entry))
  const backlinks = relatedBacklinks(item.id).filter((entry) => entry.id !== item.id && !related.some((candidate) => candidate.id === entry.id))
  if (!related.length && !backlinks.length) return null
  return <section className="connections panel"><p className="eyebrow">Conexiones</p><h2>Temas relacionados</h2>{related.length > 0 && <div className="connection-row">{related.map((entry) => <button key={entry.id} onClick={() => go(`#/topic/${entry.id}`)}>{entry.title}<span>→</span></button>)}</div>}{backlinks.length > 0 && <><h3>También aparece en</h3><div className="connection-row secondary">{backlinks.map((entry) => <button key={entry.id} onClick={() => go(`#/topic/${entry.id}`)}>{entry.title}<span>↗</span></button>)}</div></>}</section>
}

function ReferenceSectionCard({ entry, go }: { entry: ReferenceSection; go: Go }) {
  return <article className="reference-section" id={`section-${entry.id}`}>
    <div className="section-index">#{entry.id}</div><h2>{entry.title}</h2>{entry.spanishTitle && <SpanishHint>{entry.spanishTitle}</SpanishHint>}<p className="quick-answer"><strong>Respuesta rápida</strong><span>{entry.quickAnswer}{entry.spanishQuickAnswer && <SpanishHint>{entry.spanishQuickAnswer}</SpanishHint>}</span></p>
    {entry.whenToUse?.length ? <div className="mini-block"><h3>Cuándo se usa</h3><ul>{entry.whenToUse.map((use, index) => <li key={use}>{use}{entry.spanishWhenToUse?.[index] && <SpanishHint>{entry.spanishWhenToUse[index]}</SpanishHint>}</li>)}</ul></div> : null}
    {entry.pattern && <div className="pattern-box"><span>FÓRMULA</span><code>{entry.pattern}</code></div>}
    {entry.rows?.length ? <div className="reference-table-wrap"><table><thead><tr><th>Clave</th><th>Uso</th><th>Ejemplo</th></tr></thead><tbody>{entry.rows.map((row) => <tr key={`${row.key}-${row.example}`}><td>{row.key}</td><td>{row.meaning}{row.spanishMeaning && <SpanishHint>{row.spanishMeaning}</SpanishHint>}</td><td>{row.example}{row.spanishExample && <SpanishHint>{row.spanishExample}</SpanishHint>}</td></tr>)}</tbody></table></div> : null}
    {entry.examples?.length ? <div className="rich-examples">{entry.examples.map((example, index) => <div key={`${entry.id}-${index}`}><RichSentence tokens={example.tokens} go={go} /><small lang="es">{example.spanish}</small>{example.note && <em>{example.note}</em>}</div>)}</div> : null}
    {(entry.contrasts?.length || entry.mistakes?.length) ? <div className="contrast-grid">{entry.contrasts?.length ? <div><h3>Contrasta</h3>{entry.contrasts.map((copy, index) => <p key={copy}>{copy}{entry.spanishContrasts?.[index] && <SpanishHint>{entry.spanishContrasts[index]}</SpanishHint>}</p>)}</div> : null}{entry.mistakes?.length ? <div className="warning-box"><h3>Error común</h3>{entry.mistakes.map((copy, index) => <p key={copy}>{copy}{entry.spanishMistakes?.[index] && <SpanishHint>{entry.spanishMistakes[index]}</SpanishHint>}</p>)}</div> : null}</div> : null}
    {entry.links?.length ? <div className="inline-links"><span>Conectar con</span>{entry.links.map((term) => {
      const targetItem = term.kind === 'topic' ? findItem(term.targetId) : undefined
      const target = term.kind === 'verb'
        ? irregularVerbs.find((verb) => verb.id === term.targetId)?.base
        : term.sectionId
          ? targetItem?.sections?.find((candidate) => candidate.id === term.sectionId)?.title
          : targetItem?.title
      return <button key={`${term.kind}-${term.targetId}-${term.sectionId ?? ''}`} onClick={() => go(routeForTerm(term))}>{target ?? term.targetId} ↗</button>
    })}</div> : null}
  </article>
}

function TopicPage({ item, sectionId, go, note, saveNote, onAttempt, missionWorld, courseReturn, returnStopId, completed }: {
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
  const [noteValue, setNoteValue] = useState(note)
  useEffect(() => setNoteValue(note), [item.id, note])
  useEffect(() => {
    if (!sectionId) { window.scrollTo({ top: 0, behavior: 'auto' }); return }
    window.setTimeout(() => {
      const target = document.getElementById(`section-${sectionId}`)
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' })
    }, 60)
  }, [item.id, sectionId])
  useEffect(() => { const timeout = window.setTimeout(() => { if (noteValue !== note) saveNote(item.id, noteValue) }, 450); return () => window.clearTimeout(timeout) }, [item.id, note, noteValue, saveNote])

  const topic = isTopic(item) ? item : null
  const table = !topic ? item as GrammarTable : null
  const exercises = topic?.exercises ?? (table?.exercise ? [table.exercise] : [])
  const missionIndex = missionWorld?.stops.findIndex((stop) => stop.kind === 'lesson' && stop.id === item.id) ?? -1
  const backLabel = courseReturn
    ? (returnStopId && isLessonStopId(returnStopId) ? '← Volver a la clase' : '← Volver a la práctica')
    : missionWorld
      ? '← Volver al mapa'
      : '← Biblioteca de apuntes'

  return <main className={`page-shell topic-page ${showSpanish ? '' : 'hide-spanish'}`.trim()}>
    <button className="back-button" onClick={() => go(courseReturn ?? (missionWorld ? `#/?world=${missionWorld.id}` : '#/library'))}>{backLabel}</button>
    <section className="topic-hero"><div><div className="topic-meta"><span className="level-tag">{item.level}</span><span>{item.category}</span></div><h1>{item.title}</h1><p lang="en">{item.overview}</p>{showSpanish && <p className="spanish-overview" lang="es">{item.spanishOverview}</p>}</div><button className={`language-toggle ${showSpanish ? 'active' : ''}`} onClick={() => setShowSpanish((value) => !value)} aria-pressed={showSpanish}><span>ES · Español</span> Apoyo en español {showSpanish ? 'visible' : 'oculto'}</button></section>
    <RoleLegend />
    <LessonVisual itemId={item.id} />
    {topic && <>
      <section className="panel"><p className="eyebrow">Cuándo se usa</p><div className="use-grid">{topic.uses.map((use, index) => <div key={use}><span>{String(index + 1).padStart(2, '0')}</span><p>{use}</p></div>)}</div></section>
      <section className="formula-grid">{topic.structures.map((structure) => <article key={structure.label} className="formula-card"><span>{structure.label}</span><code>{structure.formula}</code><p>{structure.translation}</p><blockquote lang="en">{structure.example}</blockquote></article>)}</section>
      <section className="panel"><p className="eyebrow">Ejemplos clave</p><div className="example-grid">{topic.examples.map((example) => <article key={example.english}>{example.tokens ? <RichSentence tokens={example.tokens} go={go} /> : <strong lang="en">{example.english}</strong>}{showSpanish && <small lang="es">{example.spanish}</small>}{example.note && <em>{example.note}</em>}</article>)}</div></section>
      {topic.traps.length > 0 && <section className="warning-panel"><p className="eyebrow">Errores comunes</p>{topic.traps.map((trap) => <p key={trap}><span>!</span>{trap}</p>)}</section>}
    </>}
    {table && <><section className="panel"><p className="eyebrow">Tabla rápida</p><h2>{table.subtitle}</h2><div className="reference-table-wrap"><table><thead><tr><th>Clave</th><th>Significado o forma</th><th>Ejemplo</th></tr></thead><tbody>{table.rows.map((row) => <tr key={`${row.left}-${row.middle}`}><td>{row.left}{row.spanishLeft && <SpanishHint>{row.spanishLeft}</SpanishHint>}</td><td>{row.middle}{row.spanishMiddle && <SpanishHint>{row.spanishMiddle}</SpanishHint>}</td><td>{row.right}{row.spanishRight && <SpanishHint>{row.spanishRight}</SpanishHint>}</td></tr>)}</tbody></table></div></section>{table.notes.length > 0 && <section className="warning-panel"><p className="eyebrow">Recuerda</p>{table.notes.map((entry) => <p key={entry}><span>!</span>{entry}</p>)}</section>}</>}
    {(item.sections ?? []).length > 0 && <section className="deep-sections"><div className="section-heading"><div><p className="eyebrow">Secciones conectadas</p><h2>Ve directo al detalle</h2></div><div className="anchor-list">{item.sections!.map((entry) => <button onClick={() => go(`#/topic/${item.id}?section=${entry.id}${missionWorld ? `&world=${missionWorld.id}` : ''}${courseReturn ? `&course=${courseReturn.slice('#/course/'.length)}` : ''}`)} key={entry.id}>#{entry.id}</button>)}</div></div>{item.sections!.map((entry) => <ReferenceSectionCard entry={entry} go={go} key={entry.id} />)}</section>}
    {exercises.length > 0 && <div className="practice-grid">{exercises.map((exercise) => <ExercisePanel key={exercise.id} exercise={exercise} topicId={item.id} onAttempt={onAttempt} />)}</div>}
    {missionWorld && <section className="mission-finish panel" aria-label="Progreso de misión">
      <p role="status">{completed ? '¡Misión completada!' : exercises.length ? 'Responde bien una práctica rápida para completar esta misión.' : '¿Terminaste de leer? Marca esta misión como vista.'}</p>
      {completed && <button className="quest-primary" onClick={() => go(missionWorld.stops[missionIndex + 1]?.route ?? `#/world/${missionWorld.id}/challenge`)}>Siguiente misión →</button>}
      {!completed && !exercises.length && <button className="quest-primary" onClick={() => onAttempt(item.id, true)}>Marcar como leída ✓</button>}
    </section>}
    <section className="note-panel panel"><div><p className="eyebrow">Mi nota personal</p><h2>Escribe lo que quieras recordar</h2><p>Se guarda automáticamente sólo en este navegador.</p></div><label className="sr-only" htmlFor="topic-note">Nota personal sobre {item.title}</label><textarea id="topic-note" value={noteValue} onChange={(event) => setNoteValue(event.target.value)} placeholder="Ejemplo: at = punto exacto; in = dentro de algo…" rows={6} /><small>{noteValue === note ? 'Guardado en este navegador' : 'Guardando…'}</small></section>
    <RelatedLinks item={item} go={go} />
  </main>
}

function VerbDictionary({ selectedId, go }: { selectedId?: string; go: Go }) {
  const [query, setQuery] = useState('')
  const selectedRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!selectedId) return
    window.setTimeout(() => {
      const target = selectedRef.current
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - (window.innerHeight / 2), behavior: 'smooth' })
    }, 80)
  }, [selectedId])
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return irregularVerbs
    return irregularVerbs.filter((entry) => [entry.base, entry.past, entry.participle, entry.meaning, ...entry.examples].join(' ').toLowerCase().includes(needle))
  }, [query])
  return <main className="page-shell"><section className="page-intro verb-intro"><p className="eyebrow">Diccionario conectado</p><h1>100 verbos irregulares esenciales</h1><p>Busca por infinitivo, pasado, participio o significado en español. <button className="inline-demo" onClick={() => go('#/verbs?verb=go')}>went</button> abre <strong>go</strong>; <button className="inline-demo" onClick={() => go('#/verbs?verb=write')}>written</button> abre <strong>write</strong>.</p><div className="verb-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busca go, went, written, escribir…" /></div></section><div className="verb-count">{filtered.length} de {irregularVerbs.length} verbos</div><section className="verb-list">{filtered.map((entry) => <div className={`verb-row ${selectedId === entry.id ? 'selected-verb' : ''}`} ref={selectedId === entry.id ? selectedRef : undefined} key={entry.id} id={`verb-${entry.id}`}><div className="verb-base"><span>BASE</span><strong>{entry.base}</strong><small lang="es">{entry.meaning}</small></div><div><span>PASADO</span><strong>{entry.past}</strong></div><div><span>PARTICIPIO</span><strong>{entry.participle}</strong></div><div className="verb-examples"><p lang="en">{entry.examples[0]}</p><p lang="en">{entry.examples[1]}</p></div><button title="Enlace directo" aria-label={`Enlace directo a ${entry.base}`} onClick={() => go(`#/verbs?verb=${entry.id}`)}>#</button></div>)}</section>{!filtered.length && <div className="empty-state">No encontré esa forma verbal.</div>}</main>
}

function DataPage({ completed, attempts, noteCount, exportProgress, importProgress, resetProgress }: { completed: number; attempts: number; noteCount: number; exportProgress: () => void; importProgress: (file: File) => Promise<void>; resetProgress: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')
  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (!file) return; try { await importProgress(file); setMessage('Respaldo importado correctamente.') } catch (error) { setMessage(error instanceof Error ? error.message : 'No se pudo importar el respaldo.') } event.target.value = '' }
  return <main className="page-shell"><section className="page-intro"><p className="eyebrow">Datos locales</p><h1>Tu progreso vive en este navegador</h1><p>Sin cuenta, nube ni servicios externos. Tu avance del curso, prácticas, tareas y notas personales viajan en un archivo JSON.</p></section><section className="stats-grid"><div><strong>{allItems.length}</strong><span>apuntes disponibles</span></div><div><strong>{completed}</strong><span>paradas practicadas</span></div><div><strong>{attempts}</strong><span>intentos</span></div><div><strong>{noteCount}</strong><span>notas personales</span></div></section><section className="panel backup-panel"><div><p className="eyebrow">Respaldo GramLab</p><h2>Exporta o restaura tu avance</h2><p>Descarga una copia de seguridad o importa un respaldo previo para continuar en otro navegador.</p></div><div><button className="primary-button" onClick={exportProgress}>Exportar respaldo</button><button className="secondary-button" onClick={() => fileRef.current?.click()}>Importar respaldo</button><input hidden ref={fileRef} type="file" accept=".json,application/json" onChange={handleImport} />{message && <p role="status" className="import-message">{message}</p>}</div></section><section className="panel integrity-panel"><div><p className="eyebrow">Integridad del contenido</p><h2>{contentIssues.length ? `${contentIssues.length} avisos por revisar` : 'Índice verificado'}</h2><p>{contentIssues.length ? 'Se encontraron referencias editoriales pendientes.' : 'Sin IDs duplicados, enlaces rotos ni verbos faltantes.'}</p></div><span className={contentIssues.length ? 'status-warn' : 'status-ok'}>{contentIssues.length ? 'REVISAR' : 'OK'}</span>{contentIssues.length > 0 && <ul>{contentIssues.map((issue) => <li key={`${issue.type}-${issue.detail}`}>{issue.detail}</li>)}</ul>}</section><section className="danger-zone"><h2>Reiniciar datos locales</h2><p>Borra el avance del curso, las prácticas, tareas entregadas y notas en este navegador.</p><button onClick={() => { if (window.confirm('¿Borrar todo el avance del curso, prácticas y notas locales?')) resetProgress() }}>Borrar progreso local</button></section></main>
}

function NotFound({ go }: { go: Go }) { return <main className="page-shell empty-state"><p className="eyebrow">404</p><h1>Esa ficha no existe</h1><button className="primary-button" onClick={() => go('#/')}>Volver al mapa</button></main> }

function App() {
  const [route, setRoute] = useState(readRoute)
  const { progress, updateCourse, storageWarning, recordAttempt, saveNote, resetProgress, exportProgress, importProgress, summary } = useProgress()
  const [demoActive, setDemoActive] = useState(false)
  const [demoStepIndex, setDemoStepIndex] = useState(0)
  const [demoProfileLoaded, setDemoProfileLoaded] = useState(false)
  const [demoModalRequest, setDemoModalRequest] = useState<DemoModalRequest | null>(null)
  const savedProgressBeforeDemo = useRef<CourseProgress | null>(null)
  const didAutoLaunchDemo = useRef(false)
  const demoModalSeq = useRef(0)

  useEffect(() => { const update = () => setRoute(readRoute()); window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update) }, [])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }) }, [route.path])
  const go: Go = (next) => { if (window.location.hash === next) setRoute(readRoute()); else window.location.hash = next }
  const topicId = route.path.startsWith('/topic/') ? decodeURIComponent(route.path.replace('/topic/', '')) : undefined
  const item = topicId ? findItem(topicId) : undefined
  const missionWorld = route.params.get('world') ? findWorld(route.params.get('world')!) : undefined
  const worldReviewMatch = route.path.match(/^\/world\/([^/]+)\/review\/([^/]+)$/)
  const fieldMatch = route.path.match(/^\/world\/([^/]+)\/field$/)
  const courseStop = route.path.match(/^\/course\/([^/]+)$/)?.[1] ?? ''
  const courseStageMatch = route.path.match(/^\/course\/stage\/([^/]+)$/)?.[1] ?? ''
  const courseCityMapMatch = route.path.match(/^\/course\/city-map\/([^/]+)$/)?.[1] ?? ''
  const returnStop = route.params.get('course') ?? ''
  const isLegacyMap = route.path === '/map' || (route.path === '/' && route.params.has('world'))
  const isCourseMap = route.path === '/' && !isLegacyMap
  const course = progress.course ?? emptyCourse()
  const courseScene =
    courseStop === 'avatars' || courseStop === 'city' || courseStop === 'atlas' || courseStop === 'world'
      ? courseStop
      : undefined
  const activeStage = isStageId(courseStageMatch) ? courseStageMatch : undefined
  const activeCityMap = isCityId(courseCityMapMatch) ? courseCityMapMatch : undefined
  const isCourseView = Boolean(isCourseMap || isCourseStop(courseStop) || courseScene || activeStage || activeCityMap)

  function ensureDemoProfileLoaded() {
    if (demoProfileLoaded) return
    savedProgressBeforeDemo.current = course
    updateCourse(() => createDemoProfileProgress())
    setDemoProfileLoaded(true)
  }

  function applyDemoStep(index: number) {
    const clamped = Math.max(0, Math.min(DEMO_STEPS.length - 1, index))
    const step = DEMO_STEPS[clamped]
    setDemoStepIndex(clamped)
    demoModalSeq.current += 1
    const seq = demoModalSeq.current

    if (step.action === 'open-pack') {
      setDemoModalRequest({ kind: 'pack', seq })
      if (!isCourseView) go('#/course/stage/nyc-street')
      return
    }
    if (step.action === 'open-diploma') {
      setDemoModalRequest({ kind: 'diploma', seq })
      if (!isCourseView) go('#/course/stage/nyc-street')
      return
    }
    setDemoModalRequest({ kind: 'none', seq })
    if (step.route) {
      if (step.route !== '#/') {
        updateCourse((current) => (current.started ? current : { ...current, started: true }))
      }
      go(step.route)
    }
  }

  function startDemoTour(startIndex = 0) {
    ensureDemoProfileLoaded()
    setDemoActive(true)
    applyDemoStep(startIndex)
  }

  function toggleDemoProfile() {
    if (demoProfileLoaded) {
      const original = savedProgressBeforeDemo.current
      if (original) {
        updateCourse(() => original)
      }
      setDemoProfileLoaded(false)
      return
    }
    savedProgressBeforeDemo.current = course
    updateCourse(() => createDemoProfileProgress())
    setDemoProfileLoaded(true)
  }

  useEffect(() => {
    if (didAutoLaunchDemo.current) return
    if (!isDemoLaunchRequested(window.location.search, window.location.hash)) return
    didAutoLaunchDemo.current = true
    savedProgressBeforeDemo.current = course
    updateCourse(() => createDemoProfileProgress())
    setDemoProfileLoaded(true)
    setDemoActive(true)
    setDemoStepIndex(0)
    if (route.path === '/') {
      go(DEMO_STEPS[0].route ?? '#/course/stage/nyc-street')
    }
  }, [course, route.path, updateCourse])

  const demoDock = (
    <DemoShowcaseBar
      active={demoActive}
      stepIndex={demoStepIndex}
      demoProfileLoaded={demoProfileLoaded}
      onSelectStep={applyDemoStep}
      onToggleDemoProfile={toggleDemoProfile}
      onClose={() => setDemoActive(false)}
    />
  )

  if (isCourseView) {
    return (
      <>
        <CoursePilot
          stop={isCourseStop(courseStop) ? courseStop : undefined}
          stageId={activeStage}
          cityMapId={activeCityMap}
          scene={courseScene}
          progress={course}
          updateCourse={updateCourse}
          go={go}
          storageWarning={storageWarning}
          exportProgress={exportProgress}
          demoActive={demoActive}
          demoModalRequest={demoModalRequest}
          onClearDemoModal={() => setDemoModalRequest(null)}
          onStartDemo={startDemoTour}
        />
        {demoDock}
      </>
    )
  }

  let content
  if (isLegacyMap) content = <AdventureHome selectedWorld={route.params.get('world') ?? undefined} showField={route.params.get('view') === 'field'} progress={progress} go={go} />
  else if (route.path === '/library') content = <Library go={go} selectedCategory={route.params.get('category') ?? undefined} />
  else if (route.path === '/tenses') content = <main className="page-shell tense-page"><button className="back-button" onClick={() => go('#/?world=viaje-en-el-tiempo')}>← Time Dunes</button><TenseMatrix go={go} /></main>
  else if (route.path === '/verbs') content = <VerbDictionary selectedId={route.params.get('verb') ?? undefined} go={go} />
  else if (route.path === '/review') content = <ReviewPage progress={progress} go={go} />
  else if (route.path.startsWith('/practice/verb/')) { const verbId = decodeURIComponent(route.path.replace('/practice/verb/', '')); content = worlds.some((world) => world.stops.some((stop) => stop.id === `verb:${verbId}`)) ? <VerbPractice key={verbId} verbId={verbId} progress={progress} onAttempt={recordAttempt} go={go} /> : <NotFound go={go} /> }
  else if (worldReviewMatch) { const worldId = decodeURIComponent(worldReviewMatch[1]); const reviewId = decodeURIComponent(worldReviewMatch[2]); content = findWorld(worldId)?.stops.some((stop) => stop.id === `review:${worldId}:${reviewId}`) ? <WorldReview key={`${worldId}:${reviewId}`} worldId={worldId} topicId={reviewId} progress={progress} onAttempt={recordAttempt} go={go} /> : <NotFound go={go} /> }
  else if (fieldMatch) {
    const world = findWorld(fieldMatch[1])
    content = world
      ? <WorldFieldMission key={world.id} world={world} progress={progress} onAttempt={recordAttempt} go={go} />
      : <NotFound go={go} />
  }
  else if (route.path.startsWith('/world/') && route.path.endsWith('/challenge')) { const worldId = decodeURIComponent(route.path.slice('/world/'.length, -'/challenge'.length)); content = findWorld(worldId) ? <WorldChallenge key={worldId} worldId={worldId} progress={progress} onAttempt={recordAttempt} go={go} /> : <NotFound go={go} /> }
  else if (route.path === '/data') content = <DataPage completed={worlds.flatMap((world) => world.stops).filter((stop) => progress.topics[stop.id]?.completed).length} attempts={summary.attempts} noteCount={summary.notes} exportProgress={exportProgress} importProgress={importProgress} resetProgress={resetProgress} />
  else if (item) content = <TopicPage item={item} sectionId={route.params.get('section') ?? undefined} go={go} note={progress.notes[item.id]?.text ?? ''} saveNote={saveNote} onAttempt={recordAttempt} missionWorld={missionWorld?.stops.some((stop) => stop.kind === 'lesson' && stop.id === item.id) ? missionWorld : undefined} courseReturn={isCourseStop(returnStop) ? `#/course/${returnStop}` : undefined} returnStopId={returnStop || undefined} completed={Boolean(progress.topics[item.id]?.completed)} />
  else content = <NotFound go={go} />

  return (
    <>
      <div className={`app-shell${demoActive ? ' has-demo-dock' : ''}`}>
        <header className="site-header game-hud">
          <button className="brand game-brand" onClick={() => go('#/')} aria-label="Ir al curso GramLab">
            <span className="game-brand__tile" aria-hidden="true">GL</span>
            <span><strong>GramLab</strong><small>APUNTES DEL CURSO</small></span>
          </button>
          <nav aria-label="Navegación principal">
            <button className={isCourseMap || isCourseStop(courseStop) || isLegacyMap ? 'active' : ''} onClick={() => go('#/')}>Mapa</button>
            <button className={route.path === '/library' || Boolean(item) ? 'active' : ''} onClick={() => go('#/library')}>Apuntes</button>
            <button className={route.path === '/verbs' || route.path.startsWith('/practice/verb/') ? 'active' : ''} onClick={() => go('#/verbs')}>Verbos</button>
            <button className={route.path === '/review' ? 'active' : ''} onClick={() => go('#/review')}>Repaso</button>
            <button className={route.path === '/data' ? 'active' : ''} onClick={() => go('#/data')}>Respaldo</button>
          </nav>
          <SearchBox go={go} compact />
        </header>
        {storageWarning && <p className="course-storage-warning" role="status" lang="es">{storageWarning} <button onClick={exportProgress}>Exportar respaldo</button></p>}
        {content}
        <footer><span><strong>GramLab</strong> · tu aventura de inglés, guardada en este navegador</span><span>{allItems.length} apuntes · {irregularVerbs.length} verbos</span></footer>
      </div>
      {demoDock}
    </>
  )
}

export default App
