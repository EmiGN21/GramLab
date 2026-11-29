import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import street from './assets/course-night/nyc-night.webp'
import skyline from './assets/course-night/nyc-study.webp'
import avatar1 from './assets/course-night/avatar-1.png'
import avatar2 from './assets/course-night/avatar-2.png'
import avatar3 from './assets/course-night/avatar-3.png'
import avatar4 from './assets/course-night/avatar-4.png'
import miguel from './assets/course-night/miguel.png'
import lessonArt from './assets/course-pilot/lesson-1.png'
import { avatarIds, courseQuestions, courseStops, isCourseAnswerCorrect, isCourseStopAvailable, isPracticeId, nextCourseStop } from './data/course-pilot'
import type { CourseProgress, CourseStop, PracticeId, PracticeProgress } from './data/course-pilot'
import { playCourseSound, setCourseAmbience } from './course-audio'

type CourseActions = {
  progress: CourseProgress
  updateCourse: (update: (current: CourseProgress) => CourseProgress) => void
  go: (route: string) => void
  sound: boolean
}

const avatars = [avatar1, avatar2, avatar3, avatar4]
const avatarNames = ['Leo', 'Álex', 'Maya', 'Nora']
const courseRoute = (stop: CourseStop) => `#/course/${stop}`
const cityRoute = '#/course/city'
const atlasRoute = '#/course/atlas'
const avatarRoute = '#/course/avatars'
const statusText = { current: 'Próxima parada', available: 'Disponible', done: 'Completada', skipped: 'Omitida', locked: 'Bloqueada' }

const lessons = {
  'class-1': {
    number: 1, videoId: 'l0Xtt9WpHVY', name: 'Instituto', title: 'Tu primera conversación',
    topics: [['Pronombres de sujeto', 'I, you, he, she, it, we, they'], ['Posesivos', 'My name is Leo.'], ['Verbo to be', 'I am, she is, they are.']],
  },
  'class-2': {
    number: 2, videoId: 'vIz-e45XBxU', name: 'Cafetería', title: 'Oraciones negativas con to be',
    topics: [['Negación con to be', 'Añade not después de am, is o are.'], ['Contracciones', 'She is not → She isn’t.'], ['Primer vistazo al presente continuo', 'Escucha cómo se usa to be con un verbo que acaba en -ing.']],
  },
} as const

const cities = [
  { id: 'nyc', name: 'Nueva York', country: 'Estados Unidos' },
  { id: 'sf', name: 'San Francisco', country: 'Estados Unidos' },
  { id: 'la', name: 'Los Ángeles', country: 'Estados Unidos' },
  { id: 'london', name: 'Londres', country: 'Reino Unido' },
  { id: 'sydney', name: 'Sídney', country: 'Australia' },
] as const

const skyLights = [[7, 22], [16, 15], [22, 31], [36, 19], [49, 10], [58, 28], [68, 16], [80, 8], [87, 29], [93, 19]]
const streetWindows = [[18, 47], [23, 50], [39, 47], [54, 47], [60, 45], [78, 47], [83, 49], [90, 47]]
const skylineWindows = [[9, 65], [13, 61], [29, 64], [38, 69], [50, 64], [65, 65], [69, 66], [80, 62]]
const stopIcons: Record<CourseStop, string> = { 'class-1': 'video', 'practice-a': 'coin', 'practice-b': 'book', 'class-2': 'next' }

function stopState(progress: CourseProgress, id: CourseStop) {
  if (id === 'class-1' && progress.watched) return 'done'
  if (isPracticeId(id)) {
    if (progress.practices[id]?.last) return 'done'
    if (progress.practices[id]?.skipped) return 'skipped'
  }
  if (id === 'class-2' && nextCourseStop(progress) !== id) return 'locked'
  if (id === nextCourseStop(progress)) return 'current'
  return isCourseStopAvailable(progress, id) ? 'available' : 'locked'
}

function Backdrop({ study = false }: { study?: boolean }) {
  return <div className="course-backdrop" data-study={study || undefined} aria-hidden="true">
    <img className="course-scene" src={study ? skyline : street} alt="" />
    <div className="course-effects">
      <i className="course-cloud" /><i className="course-cloud" />
      {skyLights.map(([left, top], index) => <i key={left} className="course-spark" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.71}s` }} />)}
      {(study ? skylineWindows : streetWindows).map(([left, top], index) => <i key={left} className="course-window" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -1.25}s` }} />)}
      <i className="course-neon" style={{ left: '32%', top: '59%' }} /><i className="course-neon" style={{ left: '76%', top: '62%', animationDelay: '-3s' }} />
      <i className="course-headlight" />
    </div>
  </div>
}

function Welcome({ go }: Pick<CourseActions, 'go'>) {
  return <section className="course-stage course-welcome" aria-labelledby="course-welcome-title">
    <h1 id="course-welcome-title">Nueva York</h1>
    <div className="course-dialogue">
      <img className="course-portrait" src={miguel} alt="" />
      <div>
        <p className="course-kicker">Miguel · Tu guía</p>
        <h2>¡Bienvenido a Nueva York!</h2>
        <p>Soy Miguel. Te guiaré por la ciudad mientras aprendes inglés. Elige a tu personaje y nos vemos en el instituto.</p>
        <button className="course-primary" onClick={() => go(avatarRoute)}>Empezar aventura <span aria-hidden="true">→</span></button>
      </div>
    </div>
  </section>
}

function AvatarSelection({ progress, updateCourse, go }: CourseActions) {
  const [selected, setSelected] = useState(progress.avatar)
  function start() {
    updateCourse((current) => ({ ...current, avatar: selected, started: true }))
    go(cityRoute)
  }

  return <section className="course-stage course-profile" aria-labelledby="course-profile-title">
    <h1 id="course-profile-title">Elige tu personaje</h1>
    <div className="course-avatars">
      {avatarIds.map((id, index) => <button key={id} className="course-avatar" aria-pressed={id === selected} onClick={() => setSelected(id)}>
        <img className="course-avatar-art" src={avatars[index]} alt="" />
        <strong>{avatarNames[index]}</strong>
        {id === selected && <span className="course-avatar-selected" aria-hidden="true">✓</span>}
      </button>)}
    </div>
    <div className="course-actions">
      <button className="course-primary" onClick={start}>{progress.started ? 'Confirmar personaje' : 'Ir a Nueva York'} <span aria-hidden="true">→</span></button>
      <button className="course-secondary" onClick={() => go(progress.started ? cityRoute : '#/')}>Volver</button>
    </div>
  </section>
}

function CityMap({ progress, go, sound }: CourseActions) {
  const [position, setPosition] = useState(progress.lastStop)
  const [destination, setDestination] = useState<CourseStop>()
  const [selected, setSelected] = useState<CourseStop>(() => {
    return isPracticeId(progress.lastStop) && progress.practices[progress.lastStop]?.draft ? progress.lastStop : nextCourseStop(progress)
  })
  const walkTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(walkTimer.current), [])
  const sprite = avatars[avatarIds.indexOf(progress.avatar)]
  const currentStop = courseStops.find((stop) => stop.id === selected)!
  const selectedIndex = courseStops.findIndex((stop) => stop.id === selected)
  const completed = courseStops.filter((stop) => stopState(progress, stop.id) === 'done').length

  function travel(stop: CourseStop, enterAfter = false) {
    window.clearTimeout(walkTimer.current)
    setSelected(stop)
    if (!isCourseStopAvailable(progress, stop)) {
      setDestination(undefined)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || stop === position) {
      setPosition(stop)
      setDestination(undefined)
      if (enterAfter) go(courseRoute(stop))
      return
    }
    playCourseSound('travel', sound)
    setDestination(stop)
    setPosition(stop)
    walkTimer.current = window.setTimeout(() => {
      setDestination(undefined)
      if (enterAfter) go(courseRoute(stop))
    }, 480)
  }

  return <section className="course-stage course-city" aria-labelledby="course-city-title">
    <header className="course-city-header">
      <p className="course-kicker">Ciudad 01 · Estados Unidos</p>
      <h1 id="course-city-title">Nueva York</h1>
      <p>{completed} de {courseStops.length} paradas completadas</p>
    </header>
    <div className="course-map" aria-label="Calle del curso en Nueva York">
      <Backdrop />
      {courseStops.map((stop) => {
        const state = stopState(progress, stop.id)
        return <button key={stop.id} className="course-pin" type="button" data-stop={stop.id} data-state={state} aria-label={`${stop.kind}, ${stop.name}. ${statusText[state]}`} aria-pressed={selected === stop.id} onClick={() => travel(stop.id)}>
          <span className="course-stop-icon" data-icon={stopIcons[stop.id]} aria-hidden="true" />
          {state === 'done' && <span className="course-pin-check" aria-hidden="true">✓</span>}
        </button>
      })}
      <img className={`course-map-avatar${destination ? ' is-walking' : ''}`} src={sprite} data-stop={position} alt="" />
    </div>
    <div className="course-map-info">
      <div aria-live="polite">
        <p className="course-kicker">{currentStop.kind} · {currentStop.name}</p>
        <h2>{selected === 'class-2' ? lessons[selected].title : currentStop.title}</h2>
        <p>{selected === 'class-2' && isCourseStopAvailable(progress, selected) ? 'El siguiente video de Miguel está disponible.' : currentStop.detail}</p>
      </div>
      <div className="course-map-actions">
        <button className="course-secondary course-step-arrow" type="button" aria-label="Parada anterior" disabled={selectedIndex === 0} onClick={() => travel(courseStops[selectedIndex - 1].id)}>←</button>
        <button className="course-primary" onClick={() => travel(selected, true)} disabled={Boolean(destination) || !isCourseStopAvailable(progress, selected)}>{isCourseStopAvailable(progress, selected) ? 'Entrar' : 'Bloqueada'} <span aria-hidden="true">→</span></button>
        <button className="course-secondary course-step-arrow" type="button" aria-label="Parada siguiente" disabled={selectedIndex === courseStops.length - 1} onClick={() => travel(courseStops[selectedIndex + 1].id)}>→</button>
      </div>
    </div>
  </section>
}

function Atlas({ go, started }: Pick<CourseActions, 'go'> & { started: boolean }) {
  const [destination, setDestination] = useState<(typeof cities)[number]>()
  return <section className="course-stage course-atlas" aria-labelledby="course-atlas-title">
    <h1 id="course-atlas-title">{destination?.name ?? 'Mapa de ciudades'}</h1>
    {destination ? <div className="course-dialogue course-destination">
      <div><p className="course-kicker">{destination.country}</p><h2>Próximo destino</h2><p>Esta ciudad aún no tiene clases disponibles.</p></div>
      <button className="course-secondary" onClick={() => setDestination(undefined)}>Volver al mapa</button>
    </div> : <div className="course-city-grid">
      {cities.map((city) => {
        const origin = city.id === 'nyc'
        const info = <><span className="course-city-landmark" aria-hidden="true" /><span>{city.country}</span><strong>{city.name}</strong><small>{origin ? 'Disponible' : 'Próximamente'}</small></>
        return origin
          ? <button type="button" key={city.id} className="course-city-card" data-city={city.id} data-state="current" onClick={() => go(started ? cityRoute : '#/')}>{info}</button>
          : <button type="button" key={city.id} className="course-city-card" data-city={city.id} data-state="locked" onClick={() => setDestination(city)}>{info}</button>
      })}
    </div>}
  </section>
}

function Lesson({ id, progress, updateCourse, go }: CourseActions & { id: keyof typeof lessons }) {
  const lesson = lessons[id]
  const youtube = `https://www.youtube.com/watch?v=${lesson.videoId}`
  function markWatched() {
    updateCourse((current) => ({ ...current, watched: true, lastStop: 'practice-a' }))
    go(courseRoute('practice-a'))
  }
  return <section className="course-panel course-lesson" aria-labelledby="course-lesson-title">
    <div className="course-lesson-header">
      <p className="course-kicker">Nueva York · {lesson.name} · Clase {lesson.number}</p>
      <h1 id="course-lesson-title">{lesson.title}</h1>
    </div>
    <div className="course-lesson-grid">
      <div className="course-video-column">
        <iframe className="course-video" title={`Clase ${lesson.number} de Soy Miguel Idiomas`} src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}?cc_load_policy=1&cc_lang_pref=es&hl=es`} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        <div className="course-actions course-lesson-actions">
          {id === 'class-1' && <button className="course-primary" onClick={markWatched}>{progress.watched ? 'Ir a las prácticas' : 'Marcar como vista y continuar'} <span aria-hidden="true">→</span></button>}
          <a className="course-secondary" href={youtube} target="_blank" rel="noreferrer">Abrir en YouTube ↗</a>
        </div>
      </div>
      <aside className="course-topics" aria-label="Temas de la clase">
        <h2>Qué vas a aprender</h2>
        <ul className="course-topic-list">{lesson.topics.map(([title, detail]) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}</ul>
        {id === 'class-1' && <img className="course-lesson-art" src={lessonArt} alt="Ana y Leo se encuentran en el instituto" />}
      </aside>
    </div>
  </section>
}

function Exercise({ question, answer, submit }: { question: (typeof courseQuestions)[PracticeId][number]; answer?: string; submit: (answer: string) => void }) {
  const [input, setInput] = useState('')
  const [ordered, setOrdered] = useState<string[]>([])
  const hasAnswer = answer !== undefined

  function check(event: FormEvent) {
    event.preventDefault()
    const response = question.kind === 'order' ? ordered.join(' ') : input.trim()
    if (response && !hasAnswer) submit(response)
  }

  if (question.kind === 'choice') return <div className="course-options">
    {question.options.map((option) => <button key={option} className="course-option" onClick={() => submit(option)} disabled={hasAnswer} data-answer={answer === option ? (isCourseAnswerCorrect(question, option) ? 'correct' : 'wrong') : undefined} lang="en">{option}</button>)}
  </div>

  if (hasAnswer) return <p className="course-answer" lang="en">{answer}</p>

  return <form onSubmit={check}>
    {question.kind === 'order' ? <>
      <p className="course-answer" aria-live="polite" lang={ordered.length ? 'en' : 'es'}>{ordered.join(' ') || 'Selecciona las palabras en orden.'}</p>
      <div className="course-options">
        {question.options.map((word) => <button key={word} type="button" className="course-option" lang="en" disabled={ordered.includes(word)} onClick={() => setOrdered((words) => [...words, word])}>{word}</button>)}
        <button type="button" className="course-secondary" disabled={!ordered.length} onClick={() => setOrdered((words) => words.slice(0, -1))}>Deshacer</button>
      </div>
    </> : <label className="course-answer-input">Tu respuesta <input name="answer" type="text" lang="en" autoComplete="off" value={input} onChange={(event) => setInput(event.target.value)} /></label>}
    <button className="course-primary" type="submit" disabled={question.kind === 'order' ? ordered.length !== question.options.length : !input.trim()}>Comprobar</button>
  </form>
}

function Practice({ id, progress, updateCourse, go, sound }: CourseActions & { id: PracticeId }) {
  const { title, detail, kind, name } = courseStops.find((stop) => stop.id === id)!
  const practice = progress.practices[id] ?? {}
  const questions = courseQuestions[id]
  const { draft, last, best, skipped } = practice
  const headingRef = useRef<HTMLHeadingElement>(null)
  const resultTitle = useRef<HTMLHeadingElement>(null)
  const advanceButton = useRef<HTMLButtonElement>(null)
  const answered = draft !== undefined && draft.answers.length > draft.index
  const index = draft?.index

  useEffect(() => { if (index !== undefined) headingRef.current?.focus() }, [index])
  useEffect(() => { if (answered) advanceButton.current?.focus() }, [answered])
  useEffect(() => { if (last && !draft) resultTitle.current?.focus() }, [draft, last])

  function updatePractice(update: (current: PracticeProgress) => PracticeProgress) {
    updateCourse((current) => ({ ...current, practices: { ...current.practices, [id]: update(current.practices[id] ?? {}) } }))
  }

  function skip() {
    const next = nextCourseStop({ ...progress, practices: { ...progress.practices, [id]: { ...practice, skipped: true } } })
    updatePractice((current) => ({ ...current, skipped: true, draft: undefined }))
    go(courseRoute(next))
  }

  const actions = <div className="course-actions"><button className="course-primary" onClick={() => updatePractice((current) => ({ ...current, draft: { index: 0, answers: [] } }))}>{last ? 'Reintentar' : 'Iniciar'}</button>{!last && <button className="course-secondary" onClick={skip}>Saltar</button>}</div>

  if (!draft) return <section className={`course-panel course-practice${last ? ' course-result' : ''}`}>
    <p className="course-kicker">{kind} · {name}</p>
    <h1 ref={resultTitle} tabIndex={-1}>{title}</h1>
    {last ? <>
      <p className="course-status" role="status">{last.correct}/{questions.length} aciertos · Mejor resultado {best?.correct ?? last.correct}/{questions.length}</p>
      <p>{last.correct === questions.length ? 'Respondiste bien todos los ejercicios.' : 'Puedes reintentar y aplicar las correcciones.'} Tu ruta continúa.</p>
      <button className="course-primary" onClick={() => go(courseRoute(nextCourseStop(progress)))}>Continuar <span aria-hidden="true">→</span></button>
    </> : <p>{detail} {skipped ? 'La omitiste. Puedes hacerla ahora.' : `${questions.length} ejercicios · Opcional`}</p>}
    {actions}
  </section>

  const question = questions[draft.index]
  const answer = draft.answers[draft.index]
  const correct = answered && isCourseAnswerCorrect(question, answer)

  function advance() {
    if (!draft || !answered) return
    if (draft.index + 1 < questions.length) {
      updatePractice((current) => ({ ...current, draft: { ...draft, index: draft.index + 1 } }))
      return
    }
    const result = {
      id: globalThis.crypto?.randomUUID?.() ?? `${id}-${Date.now()}`,
      at: new Date().toISOString(),
      correct: questions.filter((item, offset) => isCourseAnswerCorrect(item, draft.answers[offset])).length,
    }
    updatePractice((current) => ({ ...current, draft: undefined, last: result, best: !current.best || result.correct > current.best.correct ? result : current.best }))
  }

  return <section className="course-panel course-practice">
    <p className="course-kicker">{kind} · {draft.index + 1} de {questions.length}</p>
    <h1>{title}</h1>
    <h2 ref={headingRef} tabIndex={-1} lang={question.kind === 'choice' ? 'en' : 'es'}>{question.prompt}</h2>
    <Exercise key={question.id} question={question} answer={answer} submit={(response) => {
      if (answered) return
      playCourseSound(isCourseAnswerCorrect(question, response) ? 'correct' : 'wrong', sound)
      updatePractice((current) => {
        if (!current.draft || current.draft.index !== draft.index || current.draft.answers.length > draft.index) return current
        return { ...current, draft: { ...current.draft, answers: [...current.draft.answers, response] } }
      })
    }} />
    {answered && <div className="course-feedback" data-correct={correct} role="status">
      <strong>{correct ? 'Correcto' : 'Revisa la respuesta'}</strong>
      <p>{question.explanation}</p>
      {!correct && <p>Respuesta <strong lang="en">{question.answers[0]}</strong></p>}
    </div>}
    <div className="course-actions">
      {answered && <button ref={advanceButton} className="course-primary" onClick={advance}>{draft.index + 1 === questions.length ? 'Ver resultado' : 'Siguiente ejercicio'}</button>}
      {!last && <button className="course-secondary" onClick={skip}>Saltar práctica</button>}
    </div>
  </section>
}

type CourseScene = 'avatars' | 'city' | 'atlas'

type CoursePilotProps = Omit<CourseActions, 'sound'> & {
  stop?: CourseStop
  scene?: CourseScene
  storageWarning?: string
  exportProgress: () => void
}

const soundStorageKey = 'gramlab-course-sound'

function readSoundPreference() {
  try { return window.localStorage.getItem(soundStorageKey) !== 'off' } catch { return true }
}

export function CoursePilot({ stop, scene, progress, updateCourse, go, storageWarning, exportProgress }: CoursePilotProps) {
  const [sound, setSound] = useState(readSoundPreference)
  const root = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const screen = stop ? (isPracticeId(stop) ? 'practice' : 'lesson') : scene === 'avatars' || scene === 'atlas' ? scene : progress.started ? 'city' : 'welcome'
  const available = stop !== undefined && isCourseStopAvailable(progress, stop)
  const actions = { progress, updateCourse, go, sound }
  const ambientScreen = screen !== 'lesson'

  useEffect(() => {
    setCourseAmbience(sound && ambientScreen)
    return () => setCourseAmbience(false)
  }, [sound, ambientScreen])

  useEffect(() => {
    if (stop && available) updateCourse((current) => current.lastStop === stop ? current : { ...current, lastStop: stop })
  }, [available, stop, updateCourse])
  useEffect(() => {
    const heading = root.current?.querySelector('h1')
    if (!heading || (screen === 'practice' && root.current?.contains(document.activeElement))) return
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }, [screen, stop])

  function toggleSound() {
    const next = !sound
    setSound(next)
    try { window.localStorage.setItem(soundStorageKey, next ? 'on' : 'off') } catch { /* Preference lives for this session. */ }
    if (next) playCourseSound('tap', true)
  }

  function navigate(route: string) {
    menu.current?.close()
    go(route)
  }

  let content
  if (stop && !available) content = <section className="course-panel"><h1>Parada bloqueada</h1><p>Sigue la ruta de Nueva York para llegar aquí.</p><button className="course-primary" onClick={() => go(progress.started ? cityRoute : '#/')}>Volver</button></section>
  else if (stop && isPracticeId(stop)) content = <Practice key={stop} id={stop} {...actions} />
  else if (stop) content = <Lesson key={stop} id={stop} {...actions} />
  else if (screen === 'atlas') content = <Atlas go={go} started={progress.started} />
  else if (screen === 'avatars') content = <AvatarSelection {...actions} />
  else if (screen === 'city' && progress.started) content = <CityMap {...actions} />
  else content = <Welcome go={go} />

  return <main ref={root} className="course-pilot course-v2" data-screen={screen} lang="es" onClickCapture={(event) => {
    const button = (event.target as Element).closest('button, a')
    if (button && !button.matches('.course-option, [data-sound-toggle]')) playCourseSound('tap', sound)
    if (button && sound && ambientScreen && !button.hasAttribute('data-sound-toggle')) setCourseAmbience(true)
  }}>
    {screen !== 'city' && <Backdrop study={screen === 'lesson' || screen === 'practice'} />}
    <header className="course-hud">
      <button type="button" className="course-hud-brand" onClick={() => go(progress.started ? cityRoute : '#/')}>GramLab</button>
      <div className="course-hud-actions">
        {stop && <button type="button" className="course-back" onClick={() => go(progress.started ? cityRoute : '#/')}>← <span>Nueva York</span></button>}
        {(progress.started || screen === 'atlas') && <button type="button" className="course-hud-atlas" aria-current={screen === 'atlas' ? 'page' : undefined} onClick={() => go(screen === 'atlas' ? (progress.started ? cityRoute : '#/') : atlasRoute)}>{screen === 'atlas' ? 'Volver' : 'Mapa'}</button>}
        <button type="button" className="course-menu-trigger" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><span aria-hidden="true">☰</span> Menú</button>
      </div>
    </header>
    {content}
    <dialog className="course-menu" ref={menu} aria-labelledby="course-menu-title">
      <div className="course-menu-heading"><h2 id="course-menu-title">Menú</h2><form method="dialog"><button type="submit" aria-label="Cerrar menú">×</button></form></div>
      <button type="button" onClick={() => navigate(progress.started ? cityRoute : '#/')}>{progress.started ? 'Volver a Nueva York' : 'Volver al inicio'}</button>
      <button type="button" onClick={() => navigate(atlasRoute)}>Mapa de ciudades</button>
      <button type="button" onClick={() => navigate(avatarRoute)}>{progress.started ? 'Cambiar personaje' : 'Elegir personaje'}</button>
      <button type="button" data-sound-toggle aria-pressed={sound} onClick={toggleSound}>Sonido {sound ? 'activado' : 'desactivado'}</button>
      {storageWarning && <p className="course-storage-warning" role="status">{storageWarning} <button onClick={exportProgress}>Exportar respaldo</button></p>}
    </dialog>
  </main>
}
