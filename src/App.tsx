import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { allItems, findItem, searchCatalog } from './data/catalog'
import { contentIssues } from './data/integrity'
import { irregularVerbs } from './data/verbs'
import { emptyCourse, isCityId, isCourseStop, isStageId } from './data/course-pilot'
import { useProgress } from './hooks/useProgress'
import { AdventureHome, ReviewPage, VerbPractice, WorldChallenge, WorldFieldMission, WorldReview } from './AdventureMap'
import { CoursePilot } from './CoursePilot'
import type { DemoModalRequest } from './CoursePilot'
import { DemoShowcaseBar } from './components/DemoShowcaseBar'
import { NotesLibrary, TenseMatrix } from './components/NotesLibrary'
import { FlashcardsPage } from './components/FlashcardsPage'
import { TopicDetailPage } from './components/TopicDetailPage'
import { VerbDictionaryPage } from './components/VerbDictionaryPage'
import { createDemoProfileProgress, DEMO_STEPS, isDemoLaunchRequested } from './data/demo-showcase'
import { builtInFlashcards } from './data/flashcards'
import type { CourseProgress } from './data/story-logic'
import { findWorld, worlds } from './data/worlds'
import type { SearchResult } from './types'

type Go = (route: string) => void

function SpanishHint({ children, className = '' }: { children: string; className?: string }) {
  return <span className={`es-subtitle ${className}`.trim()} lang="es">{children}</span>
}

const readRoute = () => {
  const raw = (window.location.hash || '#/').slice(1)
  const [path, query = ''] = raw.split('?')
  return { hash: `#${raw}`, path, params: new URLSearchParams(query) }
}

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



function DataPage({ completed, attempts, noteCount, customFlashcards, masteredFlashcards, exportProgress, importProgress, resetProgress }: { completed: number; attempts: number; noteCount: number; customFlashcards: number; masteredFlashcards: number; exportProgress: () => void; importProgress: (file: File) => Promise<void>; resetProgress: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')
  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (!file) return; try { await importProgress(file); setMessage('Respaldo importado correctamente.') } catch (error) { setMessage(error instanceof Error ? error.message : 'No se pudo importar el respaldo.') } event.target.value = '' }
  return <main className="page-shell"><section className="page-intro"><p className="eyebrow">Datos locales</p><h1>Tu progreso vive en este navegador</h1><p>Sin cuenta, nube ni servicios externos. Tu avance del curso, prácticas, tareas, notas y flashcards viajan en un archivo JSON.</p></section><section className="stats-grid"><div><strong>{allItems.length}</strong><span>apuntes disponibles</span></div><div><strong>{completed}</strong><span>paradas practicadas</span></div><div><strong>{attempts}</strong><span>intentos</span></div><div><strong>{noteCount}</strong><span>notas personales</span></div><div><strong>{masteredFlashcards}</strong><span>flashcards dominadas</span></div><div><strong>{customFlashcards}</strong><span>palabras propias</span></div></section><section className="panel backup-panel"><div><p className="eyebrow">Respaldo GramLab</p><h2>Exporta o restaura tu avance</h2><p>Descarga una copia de seguridad o importa un respaldo previo para continuar en otro navegador.</p></div><div><button className="primary-button" onClick={exportProgress}>Exportar respaldo</button><button className="secondary-button" onClick={() => fileRef.current?.click()}>Importar respaldo</button><input hidden ref={fileRef} type="file" accept=".json,application/json" onChange={handleImport} />{message && <p role="status" className="import-message">{message}</p>}</div></section><section className="panel integrity-panel"><div><p className="eyebrow">Integridad del contenido</p><h2>{contentIssues.length ? `${contentIssues.length} avisos por revisar` : 'Índice verificado'}</h2><p>{contentIssues.length ? 'Se encontraron referencias editoriales pendientes.' : 'Sin IDs duplicados, enlaces rotos ni verbos faltantes.'}</p></div><span className={contentIssues.length ? 'status-warn' : 'status-ok'}>{contentIssues.length ? 'REVISAR' : 'OK'}</span>{contentIssues.length > 0 && <ul>{contentIssues.map((issue) => <li key={`${issue.type}-${issue.detail}`}>{issue.detail}</li>)}</ul>}</section><section className="danger-zone"><h2>Reiniciar datos locales</h2><p>Borra el avance del curso, las prácticas, tareas entregadas, notas y flashcards en este navegador.</p><button onClick={() => { if (window.confirm('¿Borrar todo el avance del curso, prácticas, notas y flashcards locales?')) resetProgress() }}>Borrar progreso local</button></section></main>
}

function NotFound({ go }: { go: Go }) { return <main className="page-shell empty-state"><p className="eyebrow">404</p><h1>Esa ficha no existe</h1><button className="primary-button" onClick={() => go('#/')}>Volver al mapa</button></main> }

function App() {
  const [route, setRoute] = useState(readRoute)
  const {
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
  } = useProgress()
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

  const latestCourseRef = useRef(course)
  latestCourseRef.current = course

  useEffect(() => {
    if (didAutoLaunchDemo.current) return
    if (!isDemoLaunchRequested(window.location.search, window.location.hash)) return
    didAutoLaunchDemo.current = true
    savedProgressBeforeDemo.current = latestCourseRef.current
    updateCourse(() => createDemoProfileProgress())
    setDemoProfileLoaded(true)
    setDemoActive(true)
    const currentHashPath = `#${route.path}`
    const matchedStep = DEMO_STEPS.findIndex((step) => step.route?.split('?')[0] === currentHashPath)
    setDemoStepIndex(matchedStep >= 0 ? matchedStep : 0)
    if (route.path === '/') {
      go(DEMO_STEPS[0].route ?? '#/course/stage/nyc-street')
    }
  }, [route.path, updateCourse])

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
  else if (route.path === '/library') content = <NotesLibrary go={go} selectedCategory={route.params.get('category') ?? undefined} progress={progress} />
  else if (route.path === '/tenses') content = <main className="page-shell tense-page"><button className="back-button" onClick={() => go('#/library')}>← Biblioteca de apuntes</button><TenseMatrix go={go} /></main>
  else if (route.path === '/verbs') content = <VerbDictionaryPage selectedId={route.params.get('verb') ?? undefined} go={go} />
  else if (route.path === '/flashcards') content = <FlashcardsPage progress={progress} go={go} onAddCustomCard={addCustomFlashcard} onUpdateCustomCard={updateCustomFlashcard} onDeleteCustomCard={deleteCustomFlashcard} onRecordReview={recordFlashcardReview} onResetProgress={resetFlashcardProgress} />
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
  else if (route.path === '/data') content = <DataPage completed={worlds.flatMap((world) => world.stops).filter((stop) => progress.topics[stop.id]?.completed).length} attempts={summary.attempts} noteCount={summary.notes} customFlashcards={summary.customFlashcards} masteredFlashcards={summary.masteredFlashcards} exportProgress={exportProgress} importProgress={importProgress} resetProgress={resetProgress} />
  else if (item) content = <TopicDetailPage item={item} sectionId={route.params.get('section') ?? undefined} go={go} note={progress.notes[item.id]?.text ?? ''} saveNote={saveNote} onAttempt={recordAttempt} missionWorld={missionWorld?.stops.some((stop) => stop.kind === 'lesson' && stop.id === item.id) ? missionWorld : undefined} courseReturn={isCourseStop(returnStop) ? `#/course/${returnStop}` : undefined} returnStopId={returnStop || undefined} completed={Boolean(progress.topics[item.id]?.completed)} />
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
            <button className={route.path === '/flashcards' ? 'active' : ''} onClick={() => go('#/flashcards')}>Flashcards</button>
            <button className={route.path === '/review' ? 'active' : ''} onClick={() => go('#/review')}>Repaso</button>
            <button className={route.path === '/data' ? 'active' : ''} onClick={() => go('#/data')}>Respaldo</button>
          </nav>
          <SearchBox go={go} compact />
        </header>
        {storageWarning && <p className="course-storage-warning" role="status" lang="es">{storageWarning} <button onClick={exportProgress}>Exportar respaldo</button></p>}
        {content}
        <footer><span><strong>GramLab</strong> · tu aventura de inglés, guardada en este navegador</span><span>{allItems.length} apuntes · {irregularVerbs.length} verbos · {builtInFlashcards.length + summary.customFlashcards} flashcards</span></footer>
      </div>
      {demoDock}
    </>
  )
}

export default App
