import { useCallback, useEffect, useRef, useState } from 'react'
import { avatarSprites } from '../data/story-assets'
import {
  findCity,
  findStage,
  findStop,
  getStageLockReason,
  getStopLockReason,
  isStageCompleted,
  isStageUnlocked,
  isStopUnlocked,
  nextStopInStage,
  stageCompletion,
  stagesForCity,
  stopsForStage,
  stopStateInStage,
} from '../data/story-logic'
import type { CourseProgress, StageId, StopVisualState, StoryStopId } from '../data/story-logic'
import { playCourseSound } from '../course-audio'
import { SceneBackdrop } from './SceneBackdrop'

type StoryStageMapProps = {
  stageId: StageId
  progress: CourseProgress
  sound: boolean
  onEnterStop: (stopId: StoryStopId) => void
  onTravelStage: (stageId: StageId) => void
  onOpenWorldMap: () => void
}

const statusLabels: Record<StopVisualState, string> = {
  locked: 'Bloqueada',
  current: 'Próxima parada',
  available: 'Disponible',
  done: 'Completada',
  skipped: 'Omitida',
  portal: 'Cruzar puerta',
}

export function StoryStageMap({
  stageId,
  progress,
  sound,
  onEnterStop,
  onTravelStage,
  onOpenWorldMap,
}: StoryStageMapProps) {
  const stage = findStage(stageId)
  const city = findCity(stage.cityId)
  const cityStages = stagesForCity(stage.cityId)
  const stops = stopsForStage(stageId)
  const stageIndexInCity = cityStages.findIndex((item) => item.id === stageId)
  const prevStage = stageIndexInCity > 0 ? cityStages[stageIndexInCity - 1] : undefined
  const nextStage = stageIndexInCity < cityStages.length - 1 ? cityStages[stageIndexInCity + 1] : undefined
  const nextStageUnlocked = nextStage ? isStageUnlocked(progress, nextStage.id) : false

  const initialStopId = (() => {
    const last = findStop(progress.lastStop)
    if (last.stageId === stageId && isStopUnlocked(progress, last.id)) return last.id
    return nextStopInStage(progress, stageId)
  })()

  const [positionStopId, setPositionStopId] = useState<StoryStopId>(initialStopId)
  const [selectedStopId, setSelectedStopId] = useState<StoryStopId>(initialStopId)
  const [walking, setWalking] = useState(false)
  const [facing, setFacing] = useState<'left' | 'right'>('right')
  const [entering, setEntering] = useState(false)
  const [arrivalBanner, setArrivalBanner] = useState(true)

  const mapRef = useRef<HTMLDivElement>(null)
  const walkTimerRef = useRef<number | undefined>(undefined)
  const enterTimerRef = useRef<number | undefined>(undefined)
  const bannerTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const target = (() => {
      const last = findStop(progress.lastStop)
      if (last.stageId === stageId && isStopUnlocked(progress, last.id)) return last.id
      return nextStopInStage(progress, stageId)
    })()
    setPositionStopId(target)
    setSelectedStopId(target)
    setWalking(false)
    setEntering(false)
    setArrivalBanner(true)
    window.clearTimeout(bannerTimerRef.current)
    bannerTimerRef.current = window.setTimeout(() => setArrivalBanner(false), 2400)
    return () => {
      window.clearTimeout(walkTimerRef.current)
      window.clearTimeout(enterTimerRef.current)
      window.clearTimeout(bannerTimerRef.current)
    }
  }, [stageId])

  const selectedStop = stops.find((item) => item.id === selectedStopId) ?? stops[0]
  const positionStop = stops.find((item) => item.id === positionStopId) ?? stops[0]
  const selectedIndex = stops.findIndex((item) => item.id === selectedStop.id)
  const selectedUnlocked = isStopUnlocked(progress, selectedStop.id)
  const selectedLockReason = getStopLockReason(progress, selectedStop.id)
  const completion = stageCompletion(progress, stageId)
  const avatar = avatarSprites[progress.avatar]

  const triggerStopEntry = useCallback((stopId: StoryStopId) => {
    if (!isStopUnlocked(progress, stopId)) return
    const stop = findStop(stopId)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      if (stop.activity === 'portal' && stop.targetStageId) {
        if (stop.id === 'singapore-finale') onOpenWorldMap()
        else onTravelStage(stop.targetStageId)
      } else {
        onEnterStop(stop.id)
      }
      return
    }
    setEntering(true)
    playCourseSound(stop.activity === 'portal' ? 'portal' : 'travel', sound)
    enterTimerRef.current = window.setTimeout(() => {
      setEntering(false)
      if (stop.activity === 'portal' && stop.targetStageId) {
        if (stop.id === 'singapore-finale') onOpenWorldMap()
        else onTravelStage(stop.targetStageId)
      } else {
        onEnterStop(stop.id)
      }
    }, 380)
  }, [onEnterStop, onOpenWorldMap, onTravelStage, progress, sound])

  const travelToStop = useCallback((targetId: StoryStopId, enterAfter = false) => {
    if (entering) return
    window.clearTimeout(walkTimerRef.current)
    window.clearTimeout(enterTimerRef.current)

    const unlocked = isStopUnlocked(progress, targetId)
    setSelectedStopId(targetId)

    // Allow previewing locked stops in the dock without walking into or entering them
    if (!unlocked) return

    const target = findStop(targetId)
    const current = findStop(positionStopId)

    if (target.x < current.x) setFacing('left')
    else if (target.x > current.x) setFacing('right')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || targetId === positionStopId) {
      setPositionStopId(targetId)
      setWalking(false)
      if (enterAfter) triggerStopEntry(targetId)
      return
    }

    const distance = Math.abs(target.x - current.x)
    const duration = Math.round(Math.min(720, Math.max(360, distance * 9)))
    playCourseSound('travel', sound)
    setWalking(true)
    setPositionStopId(targetId)

    walkTimerRef.current = window.setTimeout(() => {
      setWalking(false)
      if (enterAfter) triggerStopEntry(targetId)
    }, duration)
  }, [entering, positionStopId, progress, sound, triggerStopEntry])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || document.querySelector('dialog[open]')) return

      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
        if (selectedIndex > 0) {
          event.preventDefault()
          travelToStop(stops[selectedIndex - 1].id)
        }
      } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
        if (selectedIndex < stops.length - 1) {
          event.preventDefault()
          travelToStop(stops[selectedIndex + 1].id)
        }
      } else if (event.key === 'Enter' && activeTag !== 'BUTTON' && activeTag !== 'A') {
        if (isStopUnlocked(progress, selectedStop.id)) {
          event.preventDefault()
          travelToStop(selectedStop.id, true)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [progress, selectedIndex, selectedStop.id, stops, travelToStop])

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!mapRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = mapRef.current.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    mapRef.current.style.setProperty('--px', nx.toFixed(3))
    mapRef.current.style.setProperty('--py', ny.toFixed(3))
  }

  function handlePointerLeave() {
    if (!mapRef.current) return
    mapRef.current.style.setProperty('--px', '0')
    mapRef.current.style.setProperty('--py', '0')
  }

  return (
    <section className="course-stage course-city" aria-labelledby="course-city-title" data-stage-id={stageId}>
      <header className="course-city-header">
        <p className="course-kicker">{stage.kicker} · {stage.environmentLabel}</p>
        <h1 id="course-city-title">{stage.name}</h1>
        <p>{city.name} · {completion.done} de {completion.total} actividades completadas</p>
      </header>

      {/* Current City Stage Trail (strictly respects unlock order!) */}
      <nav className="course-stage-trail" aria-label={`Etapas de ${city.name}`}>
        {prevStage && (
          <button
            type="button"
            className="course-trail-step"
            aria-label={`Volver a ${prevStage.name}`}
            title={prevStage.name}
            onClick={() => onTravelStage(prevStage.id)}
          >
            ←
          </button>
        )}
        {cityStages.map((item) => {
          const unlocked = isStageUnlocked(progress, item.id)
          const done = isStageCompleted(progress, item.id)
          const lockTitle = getStageLockReason(progress, item.id)
          return (
            <button
              key={item.id}
              type="button"
              className="course-trail-dot"
              disabled={!unlocked}
              aria-current={item.id === stageId ? 'step' : undefined}
              aria-label={`Etapa ${item.cityOrder}: ${item.name}${unlocked ? '' : ' (bloqueada)'}`}
              title={unlocked ? `${item.cityOrder}. ${item.name}` : lockTitle ?? 'Etapa bloqueada'}
              data-active={item.id === stageId || undefined}
              data-done={done || undefined}
              data-locked={!unlocked || undefined}
              data-interior={item.environment === 'interior' || undefined}
              onClick={() => { if (unlocked && item.id !== stageId) onTravelStage(item.id) }}
            >
              {unlocked ? (done ? '✓' : item.cityOrder) : '🔒'}
            </button>
          )
        })}
        {nextStage && (
          <button
            type="button"
            className="course-trail-step"
            disabled={!nextStageUnlocked}
            aria-label={nextStageUnlocked ? `Ir a ${nextStage.name}` : `${nextStage.name} bloqueada`}
            title={nextStageUnlocked ? nextStage.name : getStageLockReason(progress, nextStage.id) ?? 'Bloqueada'}
            onClick={() => { if (nextStageUnlocked) onTravelStage(nextStage.id) }}
          >
            →
          </button>
        )}
      </nav>

      {/* Atmospheric arrival banner */}
      {arrivalBanner && (
        <div className="course-arrival-banner" role="status" aria-live="polite">
          <span>{stage.environment === 'interior' ? 'Entrando al interior' : city.name}</span>
          <strong>{stage.name}</strong>
        </div>
      )}

      <div
        ref={mapRef}
        className={`course-map${entering ? ' is-entering' : ''}`}
        aria-label={`Escenario interactivo: ${stage.name}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <SceneBackdrop stageId={stageId} zoomOriginX={selectedStop.x} zooming={entering} />

        {/* Interactive landmark & NPC pins */}
        {stops.map((stop) => {
          const state = stopStateInStage(progress, stop.id)
          const isSelected = selectedStop.id === stop.id
          const unlocked = state !== 'locked'
          return (
            <button
              key={stop.id}
              type="button"
              className="course-pin"
              data-stop={stop.id}
              data-interaction={stop.interaction}
              data-state={state}
              style={{
                '--stop-x': `${stop.x}%`,
                '--pin-bottom': `${stop.pinBottom}%`,
              } as React.CSSProperties}
              aria-label={`${stop.kind}, ${stop.name}. ${statusLabels[state]}`}
              aria-pressed={isSelected}
              onClick={() => {
                if (unlocked && isSelected && positionStopId === stop.id) travelToStop(stop.id, true)
                else travelToStop(stop.id, false)
              }}
            >
              <span className="course-pin-tag" aria-hidden="true">{stop.name}</span>
              <span className="course-stop-icon" data-icon={state === 'locked' ? 'locked' : stop.interaction} aria-hidden="true" />
              {state === 'done' && <span className="course-pin-check" aria-hidden="true">✓</span>}
              {state === 'locked' && <span className="course-pin-lock" aria-hidden="true">🔒</span>}
            </button>
          )
        })}

        {/* Animated Pixel-Art Player Avatar */}
        <div
          className={`course-map-avatar-wrap${walking ? ' is-walking' : ''}${entering ? ' is-entering-door' : ''}`}
          data-facing={facing}
          style={{
            '--stop-x': `${positionStop.x}%`,
            '--avatar-bottom': `${stage.avatarBottom}%`,
          } as React.CSSProperties}
          aria-hidden="true"
        >
          <span className="course-avatar-shadow" />
          <span className="course-avatar-dust" />
          <img
            className="course-map-avatar-img"
            src={avatar.src}
            alt=""
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Bottom Interactive Stage Dock */}
      <div className="course-map-info">
        <div className="course-map-copy" aria-live="polite">
          <p className="course-kicker">
            {selectedStop.kind} · {selectedStop.name}
            {selectedStop.npcName ? ` · ${selectedStop.npcName}` : ''}
          </p>
          <h2>{selectedStop.title}</h2>
          <p>{selectedUnlocked ? (selectedStop.npcGreeting ?? selectedStop.detail) : selectedLockReason}</p>
        </div>

        <div className="course-map-actions">
          <button
            className="course-secondary course-step-arrow"
            type="button"
            aria-label="Parada anterior"
            disabled={selectedIndex === 0 || entering}
            onClick={() => travelToStop(stops[selectedIndex - 1].id)}
          >
            ←
          </button>
          {selectedUnlocked ? (
            <button
              className="course-primary"
              type="button"
              disabled={entering}
              onClick={() => travelToStop(selectedStop.id, true)}
            >
              {selectedStop.actionLabel} <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button className="course-secondary ow-btn-locked" type="button" disabled>
              🔒 Bloqueada
            </button>
          )}
          <button
            className="course-secondary course-step-arrow"
            type="button"
            aria-label="Parada siguiente"
            disabled={selectedIndex === stops.length - 1 || entering}
            onClick={() => travelToStop(stops[selectedIndex + 1].id)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
