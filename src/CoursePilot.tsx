import { useEffect, useRef, useState } from 'react'
import { avatarSprites, miguelSprite } from './data/story-assets'
import {
  avatarIds,
  findCity,
  findStage,
  findStop,
  highestUnlockedStage,
  isCourseStopAvailable,
  isFreeExploreEnabled,
  isLessonStopId,
  isPracticeId,
  isStageUnlocked,
  markStageVisited,
} from './data/course-pilot'
import type { CityId, CourseProgress, CourseStop, StageId } from './data/course-pilot'
import { playCourseSound, setCourseAmbience } from './course-audio'
import { SceneBackdrop } from './components/SceneBackdrop'
import { StoryStageMap } from './components/StoryStageMap'
import { CityOverworldMap } from './components/CityOverworldMap'
import { WorldTravelMap } from './components/WorldTravelMap'
import { LessonEncounter, PracticeEncounter } from './components/StoryEncounter'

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

function readSoundPreference() {
  try { return window.localStorage.getItem(soundStorageKey) !== 'off' } catch { return true }
}

function Welcome({ go, started, activeStageId, onQuickStart }: {
  go: (route: string) => void
  started: boolean
  activeStageId: StageId
  onQuickStart: () => void
}) {
  return (
    <section className="course-stage course-welcome" aria-labelledby="course-welcome-title">
      <h1 id="course-welcome-title">Nueva York</h1>
      <div className="course-dialogue">
        <img className="course-portrait" src={miguelSprite} alt="Miguel, tu guía" referrerPolicy="no-referrer" />
        <div>
          <p className="course-kicker">Miguel · Tu guía · Modo Historia</p>
          <h2>¡Bienvenido a GramLab!</h2>
          <p>
            Soy Miguel. Recorre 12 ciudades de habla inglesa viendo las 75 clases del curso básico aquí mismo, entra a edificios, conversa en tiendas y entrena tu oído con audiolibros.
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
  const root = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)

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

  const encounterProps = {
    progress,
    updateCourse,
    go,
    onTravelStage: travelToStage,
    sound,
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
        onQuickStart={() => updateCourse((current) => ({ ...current, started: true }))}
      />
    )
  }

  const showStudyBackdrop = screen === 'lesson' || screen === 'practice'

  return (
    <main
      ref={root}
      className="course-pilot course-v2"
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
              onClick={() => go(stageRoute(activeStage.id))}
            >
              ← <span>{activeStage.shortLabel}</span>
            </button>
          )}
          <button
            type="button"
            className="course-hud-atlas"
            aria-current={screen === 'atlas' ? 'page' : undefined}
            onClick={() => go(screen === 'atlas' ? (progress.started ? stageRoute(resolvedStageId) : '#/') : cityMapRoute(activeStage.cityId))}
          >
            {screen === 'atlas' ? 'Volver al escenario' : `Mapa de ${findCity(activeStage.cityId).name}`}
          </button>
          <button
            type="button"
            className="course-hud-atlas"
            aria-current={screen === 'world' ? 'page' : undefined}
            onClick={() => go(screen === 'world' ? (progress.started ? stageRoute(resolvedStageId) : '#/') : worldMapRoute)}
          >
            {screen === 'world' ? 'Volver al escenario' : 'Mapa mundial'}
          </button>
          <button
            type="button"
            className="course-menu-trigger"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <span aria-hidden="true">☰</span> Menú
          </button>
        </div>
      </header>

      {content}

      <dialog className="course-menu" ref={menu} aria-labelledby="course-menu-title">
        <div className="course-menu-heading">
          <h2 id="course-menu-title">Menú</h2>
          <form method="dialog">
            <button type="submit" aria-label="Cerrar menú">×</button>
          </form>
        </div>
        <div className="course-menu-grid">
          <button type="button" onClick={() => navigate(progress.started ? stageRoute(resolvedStageId) : '#/')}>
            {progress.started ? `Escenario actual · ${activeStage.name}` : 'Volver al inicio'}
          </button>
          <button type="button" onClick={() => navigate(cityMapRoute(activeStage.cityId))}>
            Mapa de ciudad ({findCity(activeStage.cityId).name})
          </button>
          <button type="button" onClick={() => navigate(worldMapRoute)}>
            Mapa mundial (ciudades y países)
          </button>
          <button type="button" onClick={() => navigate(avatarRoute)}>
            {progress.started ? 'Cambiar personaje' : 'Elegir personaje'}
          </button>
          <button type="button" onClick={() => navigate('#/library')}>
            Biblioteca de gramática
          </button>
          <button type="button" onClick={() => navigate('#/verbs')}>
            100 verbos irregulares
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
            Sonido {sound ? 'activado' : 'desactivado'}
          </button>
        </div>
        {storageWarning && (
          <p className="course-storage-warning" role="status">
            {storageWarning}{' '}
            <button type="button" onClick={exportProgress}>Exportar respaldo</button>
          </p>
        )}
      </dialog>
    </main>
  )
}
