import { useRef, useState } from 'react'
import { avatarSprites, worldTravelMapImage } from '../data/story-assets'
import {
  cityCompletion,
  findCity,
  findStage,
  getCityLockReason,
  highestUnlockedStage,
  isCityCompleted,
  isCityUnlocked,
  storyCities,
  upcomingWorldCities,
} from '../data/story-logic'
import type { CityId, CourseProgress, StageId } from '../data/story-logic'

type WorldTravelMapProps = {
  progress: CourseProgress
  currentStageId: StageId
  onOpenCityMap: (cityId: CityId) => void
  onEnterStage: (stageId: StageId) => void
}

type WorldSelection = { kind: 'playable'; cityId: CityId } | { kind: 'upcoming'; id: string } | null

function PixelLockBadge() {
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

const globalCitySparks: ReadonlyArray<readonly [number, number, number, 'gold' | 'aqua']> = [
  // North America
  [16.5, 38.2, -0.2, 'gold'], [21.5, 42.0, -1.6, 'gold'], [17.8, 48.2, -2.8, 'gold'],
  // South America
  [28.5, 62.0, -0.9, 'gold'], [34.2, 71.0, -2.1, 'gold'], [31.0, 81.5, -3.4, 'aqua'],
  // Europe
  [49.8, 29.0, -0.5, 'gold'], [52.6, 33.4, -1.9, 'gold'], [57.2, 26.8, -2.7, 'aqua'],
  [48.0, 35.8, -1.2, 'gold'],
  // Africa & Middle East
  [58.0, 44.5, -0.7, 'gold'], [62.2, 46.8, -2.3, 'gold'], [50.2, 57.0, -3.1, 'aqua'],
  [57.0, 74.0, -1.5, 'gold'],
  // Asia
  [71.8, 47.0, -0.4, 'gold'], [75.0, 52.8, -2.0, 'gold'], [81.2, 42.5, -1.1, 'gold'],
  [85.2, 43.8, -2.6, 'gold'], [90.2, 39.2, -0.8, 'aqua'], [80.8, 63.0, -3.0, 'gold'],
  // Oceania
  [93.2, 79.0, -1.7, 'gold'], [85.8, 80.0, -2.9, 'aqua'],
]

const oceanGlints: ReadonlyArray<readonly [number, number, number]> = [
  [34, 42, 0], [39, 56, -1.4], [41, 74, -2.6],
  [8, 56, -0.9], [16, 71, -2.2], [7, 81, -3.1],
  [66, 66, -1.1], [74, 73, -2.8], [94, 58, -0.5],
]
const worldDestellos: ReadonlyArray<readonly [number, number, number, 'gold' | 'aqua']> = [
  [21, 34, -0.4, 'gold'],
  [48, 25, -1.6, 'aqua'],
  [54, 72, -2.3, 'gold'],
  [87, 74, -0.9, 'aqua'],
  [79, 58, -2.8, 'gold'],
]

export function WorldTravelMap({
  progress,
  currentStageId,
  onOpenCityMap,
  onEnterStage,
}: WorldTravelMapProps) {
  const avatar = avatarSprites[progress.avatar]
  const activeStage = findStage(currentStageId)
  const latestUnlocked = findStage(highestUnlockedStage(progress))
  const viewportRef = useRef<HTMLDivElement>(null)

  // Clean by default: only glowing circles show until the user clicks one!
  const [selection, setSelection] = useState<WorldSelection>(null)

  const sydney = findCity('sydney')

  // Build smooth curved arcs connecting each consecutive pair of the 12 geographically ordered cities
  const routeSegments = storyCities.slice(0, -1).map((from, index) => {
    const to = storyCities[index + 1]
    const midX = (from.worldX + to.worldX) / 2
    const midY = (from.worldY + to.worldY) / 2
    const dx = to.worldX - from.worldX
    const dy = to.worldY - from.worldY
    const dist = Math.hypot(dx, dy)
    // Gentle northward arc on long ocean crossings, soft subtle bend on short hops
    const lift = dist > 20 ? -Math.min(12, dist * 0.28) : -Math.min(3.5, dist * 0.25)
    const cx = midX
    const cy = Math.max(6, Math.min(94, midY + lift))
    return {
      id: `${from.id}-${to.id}`,
      d: `M ${from.worldX} ${from.worldY} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.worldX} ${to.worldY}`,
      unlocked: isCityUnlocked(progress, to.id),
    }
  })

  function resolveEntryStage(cityId: CityId): StageId {
    const city = findCity(cityId)
    if (latestUnlocked.cityId === cityId) return latestUnlocked.id
    return city.stages[0]
  }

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

  return (
    <section className="course-stage course-worldmap" aria-labelledby="world-map-title">
      {/* Minimal clean title floating over the full-screen world map */}
      <header className="map-float-header map-float-header--world">
        <h1 id="world-map-title">Mapa mundial</h1>
      </header>

      {/* 100% Full-Bleed World Canvas with 2.5D Pointer Parallax & Mobile Pan */}
      <div
        ref={viewportRef}
        className="wm-viewport"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={(event) => {
          if ((event.target as Element).closest('.wm-pin-wrap')) return
          setSelection(null)
        }}
      >
        <div className="wm-map-canvas">
          <div className="map-parallax-bg">
            <img
              className="wm-bg-art"
              src={worldTravelMapImage}
              alt="Mapa mundial nocturno en pixel art"
              referrerPolicy="no-referrer"
            />

            {/* Living Nocturnal World Layer: Twinkling Cities, Destellos, Ocean Glints, Sailing Pixel Ships & Compass */}
            <div className="wm-living-layer" aria-hidden="true">
              {/* Twinkling City Lights Across Continents */}
              {globalCitySparks.map(([left, top, delay, tone]) => (
                <span
                  key={`wspark-${left}-${top}`}
                  className={`wm-city-spark wm-city-spark--${tone}`}
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}

              {/* 4-Point Sparkling Destellos & Nocturnal Shooting Star */}
              {worldDestellos.map(([left, top, delay, tone]) => (
                <i
                  key={`wdestello-${left}`}
                  className={`ow-destello-cross ow-destello-cross--${tone}`}
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}
              <i className="ow-shooting-star" />

              {/* Shimmering Ocean Wave Glints */}
              {oceanGlints.map(([left, top, delay]) => (
                <span
                  key={`wglint-${left}-${top}`}
                  className="wm-ocean-glint"
                  style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
                />
              ))}

            {/* Animated Pixel Ships Sailing Across Atlantic, South Pacific & Indian Oceans */}
            <span className="wm-pixel-ship wm-ship--atlantic" />
            <span className="wm-pixel-ship wm-ship--pacific" />
            <span className="wm-pixel-ship wm-ship--indian" />

            {/* Subtle Transatlantic Pixel Plane Cruising Between NYC and London */}
            <span className="wm-pixel-plane" />

            {/* Nautical Pixel Compass Rose in the Open South Pacific */}
            <svg className="wm-compass" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="18" fill="none" stroke="#8de0d355" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="24" cy="24" r="12" fill="none" stroke="#ffd47c44" strokeWidth="1" />
              <path d="M24 4 L27 21 L44 24 L27 27 L24 44 L21 27 L4 24 L21 21 Z" fill="#8de0d333" stroke="#8de0d388" strokeWidth="1" />
              <polygon className="wm-compass-needle" points="24,8 26.5,24 24,21 21.5,24" fill="#ffd47ccc" />
              <circle cx="24" cy="24" r="2.2" fill="#ffd47c" />
            </svg>
          </div>
        </div>

        <div className="map-parallax-fg">
          {/* Continuous Geographic Proximity Route Connecting All 12 Playable Cities */}
          <svg className="wm-routes-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {routeSegments.map((seg) => (
              <path
                key={seg.id}
                d={seg.d}
                className={`wm-route-line${seg.unlocked ? ' is-unlocked' : ''}`}
              />
            ))}
            {upcomingWorldCities.map((future) => (
              <path
                key={`future-${future.id}`}
                d={`M ${sydney.worldX} ${sydney.worldY} Q ${((sydney.worldX + future.worldX) / 2).toFixed(1)} ${((sydney.worldY + future.worldY) / 2 - 4).toFixed(1)} ${future.worldX} ${future.worldY}`}
                className="wm-route-line is-future"
              />
            ))}
          </svg>

          {/* Playable Cities: Circle-Only by Default, Translucent Popover on Click, Direct Enter on Double-Click */}
          {storyCities.map((city) => {
            const unlocked = isCityUnlocked(progress, city.id)
            const completed = isCityCompleted(progress, city.id)
            const comp = cityCompletion(progress, city.id)
            const isHere = activeStage.cityId === city.id
            const isSelected = selection?.kind === 'playable' && selection.cityId === city.id
            const alignX = city.worldX > 72 ? 'left' : city.worldX < 22 ? 'right' : 'center'
            const alignY = city.worldY > 64 ? 'top' : 'bottom'

            return (
              <div
                key={city.id}
                className="wm-pin-wrap"
                data-open={isSelected || undefined}
                style={{ left: `${city.worldX}%`, top: `${city.worldY}%` }}
              >
                <button
                  type="button"
                  className="wm-city-pin"
                  data-city={city.id}
                  data-state={completed ? 'done' : unlocked ? 'unlocked' : 'locked'}
                  data-selected={isSelected || undefined}
                  aria-label={`${city.name}, ${city.country}. ${unlocked ? `${comp.done} de ${comp.total} etapas.` : 'Bloqueada.'}`}
                  aria-expanded={isSelected}
                  onClick={() => {
                    if (isSelected && unlocked) onOpenCityMap(city.id)
                    else setSelection({ kind: 'playable', cityId: city.id })
                  }}
                  onDoubleClick={() => {
                    if (unlocked) onOpenCityMap(city.id)
                  }}
                >
                  <span className="wm-pin-anchor">
                    {isHere && (
                      <img
                        className="wm-pin-avatar"
                        src={avatar.src}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    {!unlocked && (
                      <span className="wm-pin-lock" aria-hidden="true">
                        <PixelLockBadge />
                      </span>
                    )}
                    <span className="wm-pin-dot" aria-hidden="true" />
                  </span>
                  <span className="wm-hover-pill" aria-hidden="true">{city.name}</span>
                </button>

                {isSelected && (
                  <div
                    className="map-popover"
                    data-align-x={alignX}
                    data-align-y={alignY}
                    role="dialog"
                    aria-label={city.name}
                  >
                    <p className="map-popover-kicker">
                      {city.country} · {comp.done}/{comp.total} etapas
                    </p>
                    <strong>{city.name}</strong>
                    <p className="map-popover-desc">
                      {unlocked
                        ? city.tagline
                        : getCityLockReason(progress, city.id) ?? 'Completa la ciudad anterior para desbloquearla.'}
                    </p>
                    <div className="map-popover-actions">
                      {unlocked ? (
                        <>
                          <button
                            type="button"
                            className="course-primary map-popover-btn"
                            onClick={() => onOpenCityMap(city.id)}
                          >
                            Ver ciudad <span aria-hidden="true">→</span>
                          </button>
                          <button
                            type="button"
                            className="course-secondary map-popover-btn"
                            onClick={() => onEnterStage(resolveEntryStage(city.id))}
                          >
                            Entrar
                          </button>
                        </>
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

          {/* Upcoming Future Destinations: Circle-Only, Translucent Popover on Click */}
          {upcomingWorldCities.map((future) => {
            const isSelected = selection?.kind === 'upcoming' && selection.id === future.id
            const alignX = future.worldX > 72 ? 'left' : future.worldX < 22 ? 'right' : 'center'
            const alignY = future.worldY > 64 ? 'top' : 'bottom'

            return (
              <div
                key={future.id}
                className="wm-pin-wrap"
                data-open={isSelected || undefined}
                style={{ left: `${future.worldX}%`, top: `${future.worldY}%` }}
              >
                <button
                  type="button"
                  className="wm-city-pin wm-pin-future"
                  data-selected={isSelected || undefined}
                  aria-label={`${future.name}, ${future.country}. Próximamente.`}
                  aria-expanded={isSelected}
                  onClick={() => setSelection(isSelected ? null : { kind: 'upcoming', id: future.id })}
                >
                  <span className="wm-pin-anchor">
                    <span className="wm-pin-dot" aria-hidden="true" />
                  </span>
                  <span className="wm-hover-pill" aria-hidden="true">{future.name}</span>
                </button>

                {isSelected && (
                  <div
                    className="map-popover"
                    data-align-x={alignX}
                    data-align-y={alignY}
                    role="dialog"
                    aria-label={future.name}
                  >
                    <p className="map-popover-kicker">{future.country} · {future.blockLabel}</p>
                    <strong>{future.name}</strong>
                    <p className="map-popover-desc">{future.tagline}</p>
                  </div>
                )}
              </div>
            )
          })}
          </div>
        </div>
      </div>

      {/* Subtle swipe hint on narrow vertical phones */}
      {!selection && (
        <p className="map-mobile-hint" aria-hidden="true">
          Desliza el mapa mundial ↔ · Toca una ciudad
        </p>
      )}

      {/* Mobile-Only Thumb-Zone Bottom Sheet */}
      {selection && selection.kind === 'playable' && (() => {
        const city = findCity(selection.cityId)
        const unlocked = isCityUnlocked(progress, city.id)
        const comp = cityCompletion(progress, city.id)
        return (
          <div className="map-mobile-sheet" role="dialog" aria-label={city.name}>
            <div className="map-mobile-sheet-head">
              <div>
                <p className="map-popover-kicker">
                  {city.country} · {comp.done}/{comp.total} etapas
                </p>
                <strong>{city.name}</strong>
              </div>
              <button
                type="button"
                className="map-mobile-sheet-close"
                aria-label="Cerrar tarjeta"
                onClick={() => setSelection(null)}
              >
                ×
              </button>
            </div>
            <p className="map-popover-desc">
              {unlocked
                ? city.tagline
                : getCityLockReason(progress, city.id) ?? 'Completa la ciudad anterior para desbloquearla.'}
            </p>
            <div className="map-popover-actions">
              {unlocked ? (
                <>
                  <button
                    type="button"
                    className="course-primary map-popover-btn"
                    onClick={() => onOpenCityMap(city.id)}
                  >
                    Ver ciudad <span aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className="course-secondary map-popover-btn"
                    onClick={() => onEnterStage(resolveEntryStage(city.id))}
                  >
                    Entrar
                  </button>
                </>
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
