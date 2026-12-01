import { useEffect, useRef, useState } from 'react'
import { avatarSprites, cityOverworldImages } from '../data/story-assets'
import {
  cityCompletion,
  findCity,
  findStage,
  getStageLockReason,
  highestUnlockedStage,
  isCityUnlocked,
  isStageCompleted,
  isStageUnlocked,
  stageCompletion,
  stagesForCity,
  storyCities,
} from '../data/story-logic'
import type { CityId, CourseProgress, StageId, StoryStage } from '../data/story-logic'

type CityOverworldMapProps = {
  cityId: CityId
  progress: CourseProgress
  currentStageId: StageId
  onSelectStage: (stageId: StageId) => void
  onSelectCity: (cityId: CityId) => void
}

function buildSmoothRoadPath(stages: StoryStage[]): string {
  if (stages.length === 0) return ''
  if (stages.length === 1) return `M ${stages[0].overworldX} ${stages[0].overworldY}`
  let d = `M ${stages[0].overworldX} ${stages[0].overworldY}`
  for (let i = 0; i < stages.length - 1; i += 1) {
    const curr = stages[i]
    const next = stages[i + 1]
    const midX = (curr.overworldX + next.overworldX) / 2
    d += ` C ${midX} ${curr.overworldY}, ${midX} ${next.overworldY}, ${next.overworldX} ${next.overworldY}`
  }
  return d
}

function PixelLockIcon() {
  return (
    <svg className="ow-lock-svg" viewBox="0 0 12 14" aria-hidden="true">
      <rect x="3" y="1" width="6" height="2" fill="#ffd977" />
      <rect x="2" y="3" width="2" height="3" fill="#ffd977" />
      <rect x="8" y="3" width="2" height="3" fill="#ffd977" />
      <rect x="1" y="6" width="10" height="7" fill="#f0a830" stroke="#140d2b" strokeWidth="1" />
      <rect x="5" y="8" width="2" height="3" fill="#140d2b" />
    </svg>
  )
}

function PixelCastleIcon() {
  return (
    <svg className="ow-castle-svg" viewBox="0 0 18 16" aria-hidden="true">
      <path
        d="M1 3h3v3h2V3h2v3h2V3h2v3h2V3h3v12H1V3zm6 12v-4h4v4H7z"
        fill="#f0ecff"
        stroke="#120b28"
        strokeWidth="1.2"
      />
    </svg>
  )
}

function PixelFlagIcon() {
  return (
    <svg className="ow-flag-svg" viewBox="0 0 14 18" aria-hidden="true">
      <rect x="2" y="1" width="2" height="16" fill="#d8ffe6" />
      <path d="M4 2h9l-2 3.5L13 9H4V2z" fill="#46e59a" stroke="#101828" strokeWidth="1" />
    </svg>
  )
}

const skyStars = [
  [7, 6], [19, 10], [34, 5], [49, 8], [66, 6], [79, 9], [92, 6],
]
const citySkyDestellos: ReadonlyArray<readonly [number, number, number, 'gold' | 'aqua']> = [
  [14, 16, -0.3, 'gold'],
  [38, 12, -1.9, 'aqua'],
  [64, 15, -1.1, 'gold'],
  [86, 19, -2.6, 'aqua'],
]

// Calibrated to the real Manhattan skyline, buildings, avenues & East River in map_nyc_city_district
const nycSkylineBeacons = [
  { left: 58.5, top: 6.4, color: 'red', delay: 0 },      // Empire State spire
  { left: 28.4, top: 11.4, color: 'cyan', delay: -1.1 }, // One World Trade spire
  { left: 82.3, top: 11.8, color: 'gold', delay: -0.6 }, // Chrysler spire
]

const nycWindowLights: ReadonlyArray<readonly [number, number, number, 'warm' | 'aqua']> = [
  [11.2, 22.0, -0.4, 'warm'],
  [18.8, 25.4, -1.8, 'warm'],
  [38.2, 27.6, -2.5, 'aqua'],
  [45.1, 21.8, -0.9, 'warm'],
  [52.4, 29.2, -3.1, 'warm'],
  [61.6, 28.0, -1.5, 'warm'],
  [70.2, 25.0, -2.2, 'aqua'],
  [77.8, 21.5, -0.7, 'warm'],
  [21.4, 39.8, -2.9, 'warm'],
  [54.2, 57.5, -1.2, 'warm'],
  [24.5, 76.2, -3.5, 'warm'],
  [63.5, 78.8, -0.5, 'aqua'],
  [88.6, 54.0, -2.1, 'warm'],
  [95.6, 65.2, -1.7, 'warm'],
]

const nycHorizontalTraffic = [
  { id: 'cab-top-r', top: 35.8, dir: 'right', kind: 'cab', duration: 18, delay: -3 },
  { id: 'car-top-l', top: 37.0, dir: 'left', kind: 'sedan', duration: 22, delay: -11 },
  { id: 'cab-mid-r', top: 62.6, dir: 'right', kind: 'cab', duration: 15, delay: -6 },
  { id: 'cab-mid-l', top: 64.2, dir: 'left', kind: 'cab', duration: 19, delay: -14 },
  { id: 'cab-bot-r', top: 88.2, dir: 'right', kind: 'cab', duration: 16, delay: -2 },
  { id: 'car-bot-l', top: 89.6, dir: 'left', kind: 'teal', duration: 21, delay: -9 },
] as const

const nycVerticalTraffic = [
  { id: 'cab-v1', left: 15.1, dir: 'down', kind: 'cab', duration: 14, delay: -4 },
  { id: 'car-v2', left: 33.7, dir: 'up', kind: 'sedan', duration: 17, delay: -9 },
  { id: 'cab-v3', left: 57.8, dir: 'down', kind: 'cab', duration: 16, delay: -12 },
  { id: 'cab-v4', left: 76.5, dir: 'up', kind: 'cab', duration: 15, delay: -2 },
] as const

const nycRiverGlints: ReadonlyArray<readonly [number, number, number]> = [
  [96.2, 29.5, 0],
  [98.0, 33.5, -1.1],
  [95.8, 38.2, -2.0],
  [97.8, 43.0, -0.6],
  [96.6, 48.0, -1.7],
]

export function CityOverworldMap({
  cityId,
  progress,
  currentStageId,
  onSelectStage,
  onSelectCity,
}: CityOverworldMapProps) {
  const city = findCity(cityId)
  const stages = stagesForCity(cityId)
  const avatar = avatarSprites[progress.avatar]
  const cityProgress = cityCompletion(progress, cityId)
  const latestStageId = highestUnlockedStage(progress)
  const viewportRef = useRef<HTMLDivElement>(null)

  const avatarStageId: StageId = (() => {
    if (stages.some((s) => s.id === currentStageId) && isStageUnlocked(progress, currentStageId)) {
      return currentStageId
    }
    if (stages.some((s) => s.id === latestStageId)) return latestStageId
    const firstPending = stages.find(
      (s) => isStageUnlocked(progress, s.id) && !isStageCompleted(progress, s.id),
    )
    if (firstPending) return firstPending.id
    const lastUnlocked = [...stages].reverse().find((s) => isStageUnlocked(progress, s.id))
    return lastUnlocked?.id ?? stages[0].id
  })()

  // No giant popover open by default so the entire city map shines cleanly; opens on click!
  const [openStageId, setOpenStageId] = useState<StageId | null>(null)

  useEffect(() => {
    setOpenStageId(null)
  }, [cityId])

  const roadPath = buildSmoothRoadPath(stages)
  const unlockedSegments: StoryStage[] = stages.filter((s) => isStageUnlocked(progress, s.id))
  const unlockedRoadPath = buildSmoothRoadPath(unlockedSegments)

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!viewportRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = viewportRef.current.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    viewportRef.current.style.setProperty('--px', nx.toFixed(3))
    viewportRef.current.style.setProperty('--py', ny.toFixed(3))
  }

  function handlePointerLeave() {
    if (!viewportRef.current) return
    viewportRef.current.style.setProperty('--px', '0')
    viewportRef.current.style.setProperty('--py', '0')
  }

  const cityIndex = storyCities.findIndex((c) => c.id === cityId)
  const prevCity = cityIndex > 0 ? storyCities[cityIndex - 1] : undefined
  const nextCity = cityIndex < storyCities.length - 1 ? storyCities[cityIndex + 1] : undefined

  return (
    <section
      className="course-stage course-overworld"
      aria-labelledby="overworld-map-title"
      data-city={cityId}
    >
      {/* Floating Top-Left City Title directly over the sky */}
      <header className="map-float-header">
        <h1 id="overworld-map-title">{city.name}</h1>
        <p>{city.country} · {cityProgress.done} de {cityProgress.total} etapas</p>
      </header>

      {/* Sleek Compact 12-City Switcher Top-Right (Never crowds the skyline!) */}
      <nav className="map-float-cities" aria-label="Navegar entre ciudades">
        <button
          type="button"
          className="map-city-arrow"
          disabled={!prevCity}
          aria-label={prevCity ? `Ir a ${prevCity.name}` : 'Primera ciudad'}
          title={prevCity ? `Anterior: ${prevCity.name}` : 'Primera ciudad'}
          onClick={() => prevCity && onSelectCity(prevCity.id)}
        >
          ←
        </button>
        <label className="map-city-select-wrap">
          <span className="sr-only">Elegir ciudad del recorrido</span>
          <select
            className="map-city-select"
            value={cityId}
            onChange={(event) => onSelectCity(event.target.value as CityId)}
          >
            {storyCities.map((entry, idx) => {
              const unlocked = isCityUnlocked(progress, entry.id)
              const comp = cityCompletion(progress, entry.id)
              return (
                <option key={entry.id} value={entry.id}>
                  {`${String(idx + 1).padStart(2, '0')}. ${unlocked ? '' : '🔒 '}${entry.name} (${comp.done}/${comp.total})`}
                </option>
              )
            })}
          </select>
        </label>
        <button
          type="button"
          className="map-city-arrow"
          disabled={!nextCity}
          aria-label={nextCity ? `Ir a ${nextCity.name}` : 'Última ciudad'}
          title={nextCity ? `Siguiente: ${nextCity.name}` : 'Última ciudad'}
          onClick={() => nextCity && onSelectCity(nextCity.id)}
        >
          →
        </button>
      </nav>

      {/* 100% Full-Bleed Interactive Urban Map with 2.5D Pointer Parallax & Mobile Horizontal Pan */}
      <div
        ref={viewportRef}
        className="ow-viewport"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={(event) => {
          if ((event.target as Element).closest('.ow-node-wrap')) return
          setOpenStageId(null)
        }}
      >
        <div className="ow-map-canvas">
          <div className="map-parallax-bg">
            <img
              className="ow-bg-art"
              src={cityOverworldImages[cityId]}
              alt={`Mapa urbano en pixel art de ${city.name}`}
              referrerPolicy="no-referrer"
            />

            {/* Living Sky Stars, Twinkling Destellos, Shooting Star & Slow Drifting Night Clouds */}
            <div className="ow-sky-fx" aria-hidden="true">
              {skyStars.map(([left, top], idx) => (
                <i
                  key={`ow-star-${left}`}
                  className="course-spark"
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${idx * -0.65}s` }}
                />
              ))}
              {citySkyDestellos.map(([left, top, delay, tone]) => (
                <i
                  key={`ow-destello-${left}`}
                  className={`ow-destello-cross ow-destello-cross--${tone}`}
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}
              <i className="ow-shooting-star" />
              <span className="ow-drift-cloud ow-drift-cloud--a" />
              <span className="ow-drift-cloud ow-drift-cloud--b" />
            </div>

          {/* Living Urban World Layer: Moving Traffic, Blinking Towers, Windows & Water Shimmer */}
          {cityId === 'nyc' ? (
            <div className="ow-living-layer" aria-hidden="true">
              {nycSkylineBeacons.map((beacon) => (
                <span
                  key={`beacon-${beacon.left}`}
                  className={`ow-spire-beacon ow-spire-beacon--${beacon.color}`}
                  style={{ left: `${beacon.left}%`, top: `${beacon.top}%`, animationDelay: `${beacon.delay}s` }}
                />
              ))}

              {nycWindowLights.map(([left, top, delay, tone]) => (
                <span
                  key={`win-${left}-${top}`}
                  className={`ow-window-glow ow-window-glow--${tone}`}
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}

              <span className="ow-subway-halo" style={{ left: '61.5%', top: '40.5%' }} />
              <span className="ow-subway-halo" style={{ left: '71.4%', top: '40.5%', animationDelay: '-1.3s' }} />
              <span className="ow-fountain-shimmer" style={{ left: '46%', top: '45.2%' }} />

              {nycRiverGlints.map(([left, top, delay]) => (
                <span
                  key={`river-${left}-${top}`}
                  className="ow-water-glint"
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}

              <div className="ow-traffic-layer">
                {nycHorizontalTraffic.map((car) => (
                  <span
                    key={car.id}
                    className={`ow-pixel-car ow-pixel-car--${car.kind} ow-car-h-${car.dir}`}
                    style={{
                      top: `${car.top}%`,
                      animationDuration: `${car.duration}s`,
                      animationDelay: `${car.delay}s`,
                    }}
                  />
                ))}
                {nycVerticalTraffic.map((car) => (
                  <span
                    key={car.id}
                    className={`ow-pixel-car ow-pixel-car--${car.kind} ow-car-v-${car.dir}`}
                    style={{
                      left: `${car.left}%`,
                      animationDuration: `${car.duration}s`,
                      animationDelay: `${car.delay}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="ow-living-layer" aria-hidden="true">
              {/* Subtle Skyline & District Window Twinkles */}
              {nycWindowLights.slice(0, 8).map(([left, top, delay, tone]) => (
                <span
                  key={`cwin-${left}-${top}`}
                  className={`ow-window-glow ow-window-glow--${tone}`}
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}

              {/* Shimmering Bay, River or Harbour Water Glints */}
              <span className="ow-water-glint" style={{ left: '76%', top: '42%', animationDelay: '0s' }} />
              <span className="ow-water-glint" style={{ left: '84%', top: '54%', animationDelay: '-1.2s' }} />
              <span className="ow-water-glint" style={{ left: '66%', top: '61%', animationDelay: '-2.1s' }} />

              {/* Moving Nocturnal Avenue Traffic Across Every City Map */}
              <div className="ow-traffic-layer">
                <span className="ow-pixel-car ow-pixel-car--cab ow-car-h-right" style={{ top: '61.5%', animationDuration: '17s', animationDelay: '-4s' }} />
                <span className="ow-pixel-car ow-pixel-car--sedan ow-car-h-left" style={{ top: '63.0%', animationDuration: '21s', animationDelay: '-11s' }} />
                <span className="ow-pixel-car ow-pixel-car--teal ow-car-h-right" style={{ top: '88.5%', animationDuration: '19s', animationDelay: '-7s' }} />
                <span className="ow-pixel-car ow-pixel-car--cab ow-car-h-left" style={{ top: '89.8%', animationDuration: '23s', animationDelay: '-15s' }} />
              </div>
            </div>
          )}
        </div>

        {/* Interactive Route & Landmark Pins Layer (moves smoothly with subtle parallax) */}
        <div className="map-parallax-fg">
          {stages.length > 1 && (
            <svg
              className="ow-road-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d={roadPath} className="ow-road-border" />
              <path d={roadPath} className="ow-road-fill" />
              <path d={roadPath} className="ow-road-dashes" />
              {unlockedSegments.length > 1 && (
                <path d={unlockedRoadPath} className="ow-road-unlocked" />
              )}
            </svg>
          )}

          {stages.map((stage) => {
            const unlocked = isStageUnlocked(progress, stage.id)
            const completed = isStageCompleted(progress, stage.id)
            const comp = stageCompletion(progress, stage.id)
            const isOpen = openStageId === stage.id
            const showAvatarHere = unlocked && (isOpen || (openStageId === null && stage.id === avatarStageId))
            const lockReason = getStageLockReason(progress, stage.id)
            const alignX = stage.overworldX > 72 ? 'left' : stage.overworldX < 24 ? 'right' : 'center'
            const alignY = stage.overworldY > 64 ? 'top' : 'bottom'

            return (
              <div
                key={stage.id}
                className="ow-node-wrap"
                data-open={isOpen || undefined}
                style={{
                  left: `${stage.overworldX}%`,
                  top: `${stage.overworldY}%`,
                }}
              >
                <button
                  type="button"
                  className="ow-node"
                  data-stage={stage.id}
                  data-state={completed ? 'done' : unlocked ? 'unlocked' : 'locked'}
                  data-selected={isOpen || undefined}
                  data-boss={stage.isBoss || undefined}
                  aria-label={`Etapa ${stage.cityOrder}: ${stage.name}. ${completed ? 'Completada' : unlocked ? 'Disponible' : 'Bloqueada'}.`}
                  aria-expanded={isOpen}
                  onClick={() => {
                    if (isOpen && unlocked) {
                      onSelectStage(stage.id)
                    } else {
                      setOpenStageId(stage.id)
                    }
                  }}
                  onDoubleClick={() => {
                    if (unlocked) onSelectStage(stage.id)
                  }}
                >
                  <span className="ow-node-anchor">
                    {showAvatarHere && (
                      <img
                        className="ow-node-avatar"
                        src={avatar.src}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {completed && (
                      <span className="ow-node-flag" aria-hidden="true">
                        <PixelFlagIcon />
                      </span>
                    )}

                    {!unlocked && (
                      <span className="ow-node-lock" aria-hidden="true">
                        <PixelLockIcon />
                      </span>
                    )}

                    <span className="ow-node-circle" aria-hidden="true">
                      {stage.isBoss ? <PixelCastleIcon /> : stage.cityOrder}
                    </span>
                  </span>

                  {/* Subtle hover-only micro-label (hidden by default so buildings remain visible!) */}
                  <span className="ow-hover-pill" aria-hidden="true">{stage.shortLabel}</span>
                </button>

                {/* Compact Translucent Popover on Click */}
                {isOpen && (
                  <div
                    className="map-popover"
                    data-align-x={alignX}
                    data-align-y={alignY}
                    role="dialog"
                    aria-label={stage.name}
                  >
                    <p className="map-popover-kicker">
                      {stage.kicker.split(' · ').slice(-1)[0]} · {stage.environment === 'interior' ? 'Interior' : 'Exterior'} · {comp.done}/{comp.total}
                    </p>
                    <strong>{stage.name}</strong>
                    <p className="map-popover-desc">
                      {unlocked ? stage.subtitle : lockReason}
                    </p>
                    <div className="map-popover-actions">
                      {unlocked ? (
                        <button
                          type="button"
                          className="course-primary map-popover-btn"
                          onClick={() => onSelectStage(stage.id)}
                        >
                          Entrar <span aria-hidden="true">→</span>
                        </button>
                      ) : (
                        <button type="button" className="course-secondary map-popover-btn ow-btn-locked" disabled>
                          🔒 Bloqueada
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
          </div>
        </div>
      </div>

      {/* Subtle swipe hint on narrow vertical phones */}
      {!openStageId && (
        <p className="map-mobile-hint" aria-hidden="true">
          Desliza el mapa ↔ · Toca una etapa
        </p>
      )}

      {/* Mobile-Only Thumb-Zone Bottom Sheet (avoids popover clipping on vertical phones) */}
      {openStageId && (() => {
        const mobileStage = findStage(openStageId)
        const mobileUnlocked = isStageUnlocked(progress, mobileStage.id)
        const mobileComp = stageCompletion(progress, mobileStage.id)
        const mobileLockReason = getStageLockReason(progress, mobileStage.id)
        return (
          <div className="map-mobile-sheet" role="dialog" aria-label={mobileStage.name}>
            <div className="map-mobile-sheet-head">
              <div>
                <p className="map-popover-kicker">
                  {mobileStage.kicker.split(' · ').slice(-1)[0]} · {mobileStage.environment === 'interior' ? 'Interior' : 'Exterior'} · {mobileComp.done}/{mobileComp.total}
                </p>
                <strong>{mobileStage.name}</strong>
              </div>
              <button
                type="button"
                className="map-mobile-sheet-close"
                aria-label="Cerrar tarjeta"
                onClick={() => setOpenStageId(null)}
              >
                ×
              </button>
            </div>
            <p className="map-popover-desc">
              {mobileUnlocked ? mobileStage.subtitle : mobileLockReason}
            </p>
            <div className="map-popover-actions">
              {mobileUnlocked ? (
                <button
                  type="button"
                  className="course-primary map-popover-btn"
                  onClick={() => onSelectStage(mobileStage.id)}
                >
                  Entrar a la etapa <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button type="button" className="course-secondary map-popover-btn ow-btn-locked" disabled>
                  🔒 Bloqueada
                </button>
              )}
            </div>
          </div>
        )
      })()}
    </section>
  )
}
