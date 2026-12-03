import { useEffect, useRef, useState } from 'react'
import { avatarSprites } from './data/story-assets'
import {
  avatarIds,
  findCity,
  findStage,
  findStop,
  getPendingMistakes,
  highestUnlockedStage,
  isCourseStopAvailable,
  isFreeExploreEnabled,
  isLessonStopId,
  isPracticeId,
  isStageUnlocked,
  markStageVisited,
  resolveMistake,
} from './data/course-pilot'
import type { CityId, CourseProgress, CourseStop, StageId } from './data/course-pilot'
import { playCourseSound, setCourseAmbience } from './course-audio'
import { SceneBackdrop } from './components/SceneBackdrop'
import { StoryStageMap } from './components/StoryStageMap'
import { CityOverworldMap } from './components/CityOverworldMap'
import { WorldTravelMap } from './components/WorldTravelMap'
import { LessonEncounter, PracticeEncounter } from './components/StoryEncounter'
import { TravelerPackModal } from './components/TravelerPackModal'
import { GraduationModal } from './components/GraduationModal'
import { MiguelCoach } from './components/MiguelCoach'
import { DemoShowcaseBar } from './components/DemoShowcaseBar'
import { createDemoProfileProgress, DEMO_STEPS } from './data/demo-showcase'

type CourseScene = 'avatars' | 'city' | 'atlas' | 'world'

type CoursePilotProps = {
  stop?: CourseStop
  stageId?: StageId
  cityMapId?: CityId
  scene?: CourseScene
  progress: CourseProgress
  updateCourse: (update: (current: CourseProgress) => CourseProgress) => void
  go: (route: string) => void
  storageWarning?: string
  exportProgress: () => void
}

const stageRoute = (stageId: StageId) => `#/course/stage/${stageId}`
const stopRoute = (stop: CourseStop) => `#/course/${stop}`
const cityMapRoute = (cityId?: CityId) => (cityId ? `#/course/city-map/${cityId}` : '#/course/atlas')
const worldMapRoute = '#/course/world'
const avatarRoute = '#/course/avatars'
const soundStorageKey = 'gramlab-course-sound'
const videoMuteStorageKey = 'gramlab-video-muted'

function readSoundPreference() {
  try { return window.localStorage.getItem(soundStorageKey) !== 'off' } catch { return true }
}

function readVideoMutedPreference() {
  try { return window.localStorage.getItem(videoMuteStorageKey) === 'on' } catch { return false }
}

function Welcome({ go, started, activeStageId, sound, onQuickStart, onStartDemo }: {
  go: (route: string) => void
  started: boolean
  activeStageId: StageId
  sound: boolean
  onQuickStart: () => void
  onStartDemo: () => void
}) {
  return (
    <section className="course-stage course-welcome" aria-labelledby="course-welcome-title">
      <h1 id="course-welcome-title">Nueva York</h1>
      <div className="course-dialogue">
        <MiguelCoach variant="welcome" mode="welcome" sound={sound} />
        <div>
          <p className="course-kicker">Miguel · Tu guía · Modo Historia</p>
          <h2>¡Bienvenido a GramLab!</h2>
          <p>
            Soy Miguel. Recorre 14 ciudades de habla inglesa con el curso básico y avanzado completos, tareas verificables al final de cada clase, audiolibros de Harry Potter y tu mochila de viaje.
          </p>
          <div className="course-actions">
            <button
              type="button"
              className="course-primary"
              data-start="true"
              onClick={() => started ? go(stageRoute(activeStageId)) : go(avatarRoute)}
            >
              {started ? 'Continuar recorrido' : 'Empezar aventura'} <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="course-secondary"
              onClick={() => {
                onQuickStart()
                go(cityMapRoute('nyc'))
              }}
            >
              Ver mapa de Nueva York
            </button>
            <button
              type="button"
              className="course-secondary course-demo-trigger"
              onClick={onStartDemo}
            >
              🎬 Demo Prof. Miguel
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function AvatarSelection({
  progress,
  updateCourse,
  go,
  activeStageId,
}: {
  progress: CourseProgress
  updateCourse: (update: (current: CourseProgress) => CourseProgress) => void
  go: (route: string) => void
  activeStageId: StageId
}) {
  const [selected, setSelected] = useState(progress.avatar)

  function handleConfirm() {
    updateCourse((current) => ({ ...current, avatar: selected, started: true }))
    go(stageRoute(activeStageId))
  }

  return (
    <section className="course-stage course-profile" aria-labelledby="course-profile-title">
      <h1 id="course-profile-title">Elige tu personaje</h1>
      <div className="course-avatars">
        {avatarIds.map((id) => {
          const sprite = avatarSprites[id]
          return (
            <button
              key={id}
              type="button"
              className="course-avatar"
              aria-pressed={id === selected}
              onClick={() => setSelected(id)}
            >
              <img className="course-avatar-art" src={sprite.src} alt={`Personaje ${sprite.name}`} referrerPolicy="no-referrer" />
              <strong>{sprite.name}</strong>
              {id === selected && <span className="course-avatar-selected" aria-hidden="true">✓</span>}
            </button>
          )
        })}
      </div>
      <div className="course-actions">
        <button type="button" className="course-primary" data-start="true" onClick={handleConfirm}>
          {progress.started ? 'Confirmar personaje' : 'Entrar a Nueva York'} <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="course-secondary" onClick={() => go(progress.started ? stageRoute(activeStageId) : '#/')}>
          Volver
        </button>
      </div>
    </section>
  )
}

export function CoursePilot({
  stop,
  stageId,
  cityMapId,
  scene,
  progress,
  updateCourse,
  go,
  storageWarning,
  exportProgress,
}: CoursePilotProps) {
  const [sound, setSound] = useState(readSoundPreference)
  const [videoMuted, setVideoMuted] = useState(readVideoMutedPreference)
  const [packOpen, setPackOpen] = useState(false)
  const [diplomaOpen, setDiplomaOpen] = useState(false)
  const [diplomaCelebration, setDiplomaCelebration] = useState<string | undefined>(undefined)
  const [demoActive, setDemoActive] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('demo') === '1'
    } catch {
      return false
    }
  })
  const [demoStepIndex, setDemoStepIndex] = useState(0)
  const [demoProfileLoaded, setDemoProfileLoaded] = useState(false)
  const savedProgressBeforeDemo = useRef<CourseProgress | null>(null)
  const root = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const pendingMistakeCount = getPendingMistakes(progress).length

  const latestStageId = highestUnlockedStage(progress)
  const requestedStageId: StageId =
    stageId ??
    (stop ? findStop(stop).stageId : undefined) ??
    progress.currentStage ??
    'nyc-street'

  // Never allow entering a locked stage directly via URL; clamp to latest unlocked stage
  const resolvedStageId: StageId = isStageUnlocked(progress, requestedStageId)
    ? requestedStageId
    : latestStageId

  const activeStage = findStage(resolvedStageId)
  const activeCityId: CityId = cityMapId ?? activeStage.cityId

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('autostart') === '1' && !progress.started) {
      updateCourse((current) => ({ ...current, started: true }))
    }
  }, [progress.started, updateCourse])

  const screen = stop
    ? isPracticeId(stop)
      ? 'practice'
      : 'lesson'
    : scene === 'avatars' || scene === 'atlas' || scene === 'world' || cityMapId
      ? (cityMapId ? 'atlas' : scene!)
      : stageId || scene === 'city' || progress.started
        ? 'city'
        : 'welcome'

  const available = stop !== undefined && isCourseStopAvailable(progress, stop)
  const ambientScreen = screen !== 'lesson'

  useEffect(() => {
    document.body.dataset.state = screen === 'welcome' ? 'title' : 'playing'
    return () => { delete document.body.dataset.state }
  }, [screen])

  useEffect(() => {
    setCourseAmbience(sound && ambientScreen)
    return () => setCourseAmbience(false)
  }, [sound, ambientScreen])

  useEffect(() => {
    if (stop && available) {
      const stopStage = findStop(stop).stageId
      updateCourse((current) => {
        const nextVisited = markStageVisited(current, stopStage)
        if (current.started && current.lastStop === stop && current.currentStage === stopStage) return current
        return { ...nextVisited, started: true, lastStop: stop }
      })
    }
  }, [available, stop, updateCourse])

  useEffect(() => {
    if (screen === 'city') {
      updateCourse((current) => {
        if (current.started && current.currentStage === resolvedStageId && current.visitedStages?.includes(resolvedStageId)) {
          return current
        }
        return { ...markStageVisited(current, resolvedStageId), started: true }
      })
    }
  }, [resolvedStageId, screen, updateCourse])

  useEffect(() => {
    setPackOpen(false)
    setDiplomaOpen(false)
    const heading = root.current?.querySelector('h1')
    if (!heading || (screen === 'practice' && root.current?.contains(document.activeElement))) return
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }, [screen, stop, resolvedStageId, activeCityId])

  function toggleSound() {
    const next = !sound
    setSound(next)
    try { window.localStorage.setItem(soundStorageKey, next ? 'on' : 'off') } catch { /* Session preference only */ }
    if (next) playCourseSound('tap', true)
  }

  function toggleVideoMuted() {
    const next = !videoMuted
    setVideoMuted(next)
    try { window.localStorage.setItem(videoMuteStorageKey, next ? 'on' : 'off') } catch { /* Session preference only */ }
  }

  function travelToStage(nextStageId: StageId) {
    if (!isStageUnlocked(progress, nextStageId)) {
      go(cityMapRoute(findStage(nextStageId).cityId))
      return
    }
    updateCourse((current) => ({ ...markStageVisited(current, nextStageId), started: true }))
    go(stageRoute(nextStageId))
  }

  function navigate(route: string) {
    menu.current?.close()
    go(route)
  }

  function applyDemoStep(index: number) {
    const clamped = Math.max(0, Math.min(DEMO_STEPS.length - 1, index))
    const step = DEMO_STEPS[clamped]
    setDemoStepIndex(clamped)
    if (step.action === 'open-pack') {
      setDiplomaOpen(false)
      setPackOpen(true)
      return
    }
    if (step.action === 'open-diploma') {
      setPackOpen(false)
      setDiplomaCelebration('Vista previa de Graduación · Demo Prof. Miguel')
      setDiplomaOpen(true)
      return
    }
    setPackOpen(false)
    setDiplomaOpen(false)
    if (step.route) {
      if (step.route !== '#/') {
        updateCourse((current) => (current.started ? current : { ...current, started: true }))
      }
      go(step.route)
    }
  }

  function startDemoTour() {
    menu.current?.close()
    setDemoActive(true)
    // Start straight on Step 2 (Class 01 + Homework) if already on Welcome so Miguel sees the wow factor immediately, or Step 1 from other screens
    applyDemoStep(screen === 'welcome' ? 1 : 0)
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
    savedProgressBeforeDemo.current = progress
    updateCourse(() => createDemoProfileProgress())
    setDemoProfileLoaded(true)
  }

  const encounterProps = {
    progress,
    updateCourse,
    go,
    onTravelStage: travelToStage,
    sound,
    videoMuted,
    onToggleVideoMuted: toggleVideoMuted,
    onCelebrateGraduation: (title: string) => {
      setDiplomaCelebration(title)
      setDiplomaOpen(true)
    },
  }

  let content
  if (stop && isPracticeId(stop)) {
    content = <PracticeEncounter key={stop} id={stop} {...encounterProps} />
  } else if (stop && isLessonStopId(stop)) {
    content = <LessonEncounter key={stop} id={stop} {...encounterProps} />
  } else if (screen === 'atlas') {
    content = (
      <CityOverworldMap
        cityId={activeCityId}
        progress={progress}
        currentStageId={resolvedStageId}
        onSelectStage={travelToStage}
        onSelectCity={(nextCityId) => go(cityMapRoute(nextCityId))}
      />
    )
  } else if (screen === 'world') {
    content = (
      <WorldTravelMap
        progress={progress}
        currentStageId={resolvedStageId}
        onOpenCityMap={(nextCityId) => go(cityMapRoute(nextCityId))}
        onEnterStage={travelToStage}
      />
    )
  } else if (screen === 'avatars') {
    content = (
      <AvatarSelection
        progress={progress}
        updateCourse={updateCourse}
        go={go}
        activeStageId={resolvedStageId}
      />
    )
  } else if (screen === 'city') {
    content = (
      <StoryStageMap
        key={resolvedStageId}
        stageId={resolvedStageId}
        progress={progress}
        sound={sound}
        onEnterStop={(stopId) => go(stopRoute(stopId))}
        onTravelStage={travelToStage}
        onOpenWorldMap={() => go(worldMapRoute)}
      />
    )
  } else {
    content = (
      <Welcome
        go={go}
        started={progress.started}
        activeStageId={resolvedStageId}
        sound={sound}
        onQuickStart={() => updateCourse((current) => ({ ...current, started: true }))}
        onStartDemo={startDemoTour}
      />
    )
  }

  const showStudyBackdrop = screen === 'lesson' || screen === 'practice'

  return (
    <main
      ref={root}
      className={`course-pilot course-v2${demoActive ? ' has-demo-dock' : ''}`}
      data-screen={screen}
      data-stage={resolvedStageId}
      lang="es"
      onClickCapture={(event) => {
        const button = (event.target as Element).closest('button, a')
        if (button && !button.matches('.course-option, [data-sound-toggle]')) playCourseSound('tap', sound)
        if (button && sound && ambientScreen && !button.hasAttribute('data-sound-toggle')) setCourseAmbience(true)
      }}
    >
      {screen !== 'city' && screen !== 'atlas' && screen !== 'world' && (
        <SceneBackdrop
          stageId={resolvedStageId}
          study={showStudyBackdrop}
        />
      )}

      <header className="course-hud">
        <button
          type="button"
          className="course-hud-brand"
          onClick={() => go(progress.started ? stageRoute(resolvedStageId) : '#/')}
        >
          GramLab
        </button>

        <div className="course-hud-actions">
          {stop && (
            <button
              type="button"
              className="course-back"
              aria-label={`Volver a ${activeStage.shortLabel}`}
              title={`Volver a ${activeStage.shortLabel}`}
              onClick={() => go(stageRoute(activeStage.id))}
            >
              ← <span>{activeStage.shortLabel}</span>
            </button>
          )}
          <button
            type="button"
            className="course-hud-atlas"
            aria-current={screen === 'atlas' ? 'page' : undefined}
            aria-label={screen === 'atlas' ? 'Volver al escenario' : `Mapa de ${findCity(activeStage.cityId).name}`}
            onClick={() => go(screen === 'atlas' ? (progress.started ? stageRoute(resolvedStageId) : '#/') : cityMapRoute(activeStage.cityId))}
          >
            <span className="hud-label-desktop">
              {screen === 'atlas' ? 'Volver al escenario' : `Mapa de ${findCity(activeStage.cityId).name}`}
            </span>
            <span className="hud-label-mobile">
              {screen === 'atlas' ? 'Escenario' : 'Ciudad'}
            </span>
          </button>
          <button
            type="button"
            className="course-hud-atlas"
            aria-current={screen === 'world' ? 'page' : undefined}
            aria-label={screen === 'world' ? 'Volver al escenario' : 'Mapa mundial'}
            onClick={() => go(screen === 'world' ? (progress.started ? stageRoute(resolvedStageId) : '#/') : worldMapRoute)}
          >
            <span className="hud-label-desktop">
              {screen === 'world' ? 'Volver al escenario' : 'Mapa mundial'}
            </span>
            <span className="hud-label-mobile">
              {screen === 'world' ? 'Escenario' : 'Mundo'}
            </span>
          </button>
          <button
            type="button"
            className="course-hud-pack"
            aria-haspopup="dialog"
            aria-expanded={packOpen}
            aria-label="Mochila"
            onClick={() => setPackOpen(true)}
          >
            <span aria-hidden="true">🎒</span> <span className="hud-label-desktop">Mochila</span>
            {pendingMistakeCount > 0 && (
              <span className="course-hud-alert" aria-label={`${pendingMistakeCount} errores para repasar`}>
                {pendingMistakeCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className="course-hud-sound"
            data-sound-toggle
            aria-pressed={!sound}
            aria-label={sound ? 'Apagar sonidos de videojuego' : 'Activar sonidos de videojuego'}
            title={sound ? 'Sonidos de videojuego: ON' : 'Sonidos de videojuego: OFF'}
            onClick={toggleSound}
          >
            <span aria-hidden="true">{sound ? '🔊' : '🔇'}</span>
          </button>
          <button
            type="button"
            className="course-menu-trigger"
            aria-haspopup="dialog"
            aria-label="Menú"
            onClick={() => menu.current?.showModal()}
          >
            <span aria-hidden="true">☰</span> <span className="hud-label-desktop">Menú</span>
          </button>
        </div>
      </header>

      {content}

      <TravelerPackModal
        open={packOpen}
        progress={progress}
        sound={sound}
        onClose={() => setPackOpen(false)}
        onOpenAudioLesson={(audioStopId) => {
          updateCourse((current) => ({ ...current, started: true }))
          go(stopRoute(audioStopId))
        }}
        onOpenTopicRoute={(route) => go(route)}
        onResolveMistake={(questionId) =>
          updateCourse((current) => resolveMistake(current, questionId))
        }
        onOpenDiploma={() => {
          setDiplomaCelebration(undefined)
          setDiplomaOpen(true)
        }}
      />

      <GraduationModal
        open={diplomaOpen}
        progress={progress}
        celebrationTitle={diplomaCelebration}
        onClose={() => {
          setDiplomaOpen(false)
          setDiplomaCelebration(undefined)
        }}
        onUpdateStudentName={(name) =>
          updateCourse((current) => ({ ...current, studentName: name }))
        }
      />

      <dialog className="course-menu" ref={menu} aria-labelledby="course-menu-title">
        <div className="course-menu-heading">
          <h2 id="course-menu-title">Menú</h2>
          <form method="dialog">
            <button type="submit" aria-label="Cerrar menú">×</button>
          </form>
        </div>
        <div className="course-menu-grid">
          <button type="button" onClick={startDemoTour}>
            🎬 Modo Demo para el Prof. Miguel
          </button>
          <button type="button" onClick={() => navigate(progress.started ? stageRoute(resolvedStageId) : '#/')}>
            {progress.started ? `Escenario actual · ${activeStage.name}` : 'Volver al inicio'}
          </button>
          <button type="button" onClick={() => navigate(avatarRoute)}>
            {progress.started ? 'Cambiar personaje' : 'Elegir personaje'}
          </button>
          <button
            type="button"
            onClick={() => {
              menu.current?.close()
              setDiplomaCelebration(undefined)
              setDiplomaOpen(true)
            }}
          >
            Certificado y logros del curso
          </button>
          <button type="button" onClick={() => navigate('#/data')}>
            Respaldos y progreso local
          </button>
          <button
            type="button"
            onClick={() => {
              updateCourse((current) => ({
                ...current,
                freeExplore: !isFreeExploreEnabled(current),
              }))
            }}
          >
            {isFreeExploreEnabled(progress)
              ? 'Modo prueba libre: activado'
              : 'Orden estricto por clase: activado'}
          </button>
          <button type="button" data-sound-toggle aria-pressed={sound} onClick={toggleSound}>
            Sonidos de videojuego: {sound ? 'activados' : 'apagados'}
          </button>
          <button type="button" data-sound-toggle aria-pressed={!videoMuted} onClick={toggleVideoMuted}>
            Audio de videos: {videoMuted ? 'silenciado' : 'activado'}
          </button>
        </div>
        {storageWarning && (
          <p className="course-storage-warning" role="status">
            {storageWarning}{' '}
            <button type="button" onClick={exportProgress}>Exportar respaldo</button>
          </p>
        )}
      </dialog>

      <DemoShowcaseBar
        active={demoActive}
        stepIndex={demoStepIndex}
        demoProfileLoaded={demoProfileLoaded}
        onSelectStep={applyDemoStep}
        onToggleDemoProfile={toggleDemoProfile}
        onClose={() => setDemoActive(false)}
      />
    </main>
  )
}
