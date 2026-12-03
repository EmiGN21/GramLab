import { useEffect, useState } from 'react'
import { miguelPoses } from '../data/story-assets'
import {
  getMiguelTip,
  MIGUEL_SEQUENCES,
  resolveMiguelFrame,
} from '../data/miguel-coach-logic'
import type { MiguelMode } from '../data/miguel-coach-logic'
import { playCourseSound } from '../course-audio'

type MiguelCoachProps = {
  mode: MiguelMode
  message?: string
  variant?: 'welcome' | 'lesson' | 'practice'
  sound?: boolean
  seedIndex?: number
}

export function MiguelCoach({
  mode,
  message,
  variant = 'practice',
  sound = false,
  seedIndex = 0,
}: MiguelCoachProps) {
  const [tick, setTick] = useState(0)
  const [tipOffset, setTipOffset] = useState(0)
  const [popPulse, setPopPulse] = useState(false)

  const config = MIGUEL_SEQUENCES[mode]

  useEffect(() => {
    setTick(0)
    setTipOffset(0)
  }, [mode, seedIndex])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setTick((current) => current + 1)
    }, config.intervalMs)
    return () => window.clearInterval(timer)
  }, [config.intervalMs, mode])

  const poseId = resolveMiguelFrame(mode, tick)
  const spriteSrc = miguelPoses[poseId]
  const displayMessage =
    tipOffset > 0
      ? getMiguelTip(mode, seedIndex + tipOffset)
      : (message ?? getMiguelTip(mode, seedIndex))

  function handlePoke() {
    playCourseSound('tap', sound)
    setTick((current) => current + 1)
    setTipOffset((current) => current + 1)
    setPopPulse(true)
    window.setTimeout(() => setPopPulse(false), 260)
  }

  // Welcome variant renders just the interactive animated full sprite stage inside the welcome dialogue
  if (variant === 'welcome') {
    return (
      <button
        type="button"
        className={`miguel-stage miguel-stage--welcome is-${config.motion}${popPulse ? ' is-poked' : ''}`}
        onClick={handlePoke}
        title="Toca a Miguel para verlo cambiar de pose"
        aria-label={`Profesor Miguel (${config.poseLabel}). Toca para cambiar de pose.`}
      >
        <img
          className="miguel-sprite-img"
          src={spriteSrc}
          alt="Profesor Miguel saludando y explicando"
          referrerPolicy="no-referrer"
        />
        <span className="miguel-stage-spark miguel-stage-spark--a" aria-hidden="true" />
        <span className="miguel-stage-spark miguel-stage-spark--b" aria-hidden="true" />
      </button>
    )
  }

  // Lesson variant sets Profesor Miguel FREE inside "Qué vas a aprender" — no outer card box and no tight inner square border!
  if (variant === 'lesson') {
    return (
      <div
        className={`miguel-coach-free${config.sparkle ? ' is-celebrating' : ''}`}
        data-miguel-mode={mode}
        data-miguel-pose={poseId}
      >
        <button
          type="button"
          className={`miguel-stage-free is-${config.motion}${popPulse ? ' is-poked' : ''}`}
          onClick={handlePoke}
          title="Toca a Miguel para cambiar de pose o consejo"
          aria-label={`Profesor Miguel: ${config.poseLabel}. Toca para ver otra pose o consejo.`}
        >
          <img
            className="miguel-sprite-img miguel-sprite-img--free"
            src={spriteSrc}
            alt={`Profesor Miguel · ${config.poseLabel}`}
            referrerPolicy="no-referrer"
          />
          <span className="miguel-free-shadow" aria-hidden="true" />
          {config.sparkle && (
            <span className="miguel-star-burst" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
        </button>

        <div className="miguel-coach-body">
          <p className="miguel-coach-meta">
            <strong>Profe Miguel</strong> · {config.poseLabel}
          </p>
          <p className="miguel-coach-speech">{displayMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`miguel-coach miguel-coach--${variant}${config.sparkle ? ' is-celebrating' : ''}`}
      data-miguel-mode={mode}
      data-miguel-pose={poseId}
    >
      <button
        type="button"
        className={`miguel-stage is-${config.motion}${popPulse ? ' is-poked' : ''}`}
        onClick={handlePoke}
        title="Toca a Miguel para otro consejo"
        aria-label={`Profesor Miguel: ${config.poseLabel}. Toca para ver otra pose o consejo.`}
      >
        <img
          className="miguel-sprite-img"
          src={spriteSrc}
          alt={`Profesor Miguel · ${config.poseLabel}`}
          referrerPolicy="no-referrer"
        />
        {config.sparkle && (
          <span className="miguel-star-burst" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>

      <div className="miguel-coach-body">
        <p className="miguel-coach-meta">
          <strong>Profe Miguel</strong> · {config.poseLabel}
        </p>
        <p className="miguel-coach-speech">{displayMessage}</p>
      </div>
    </div>
  )
}
