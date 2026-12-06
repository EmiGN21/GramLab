import { stageSceneImages, studySkylineImage } from '../data/story-assets'
import { findStage } from '../data/story-logic'
import type { StageId } from '../data/story-logic'
import { SceneForegroundLayer } from './SceneForegroundLayer'

type SceneBackdropProps = {
  stageId?: StageId
  study?: boolean
  zoomOriginX?: number
  zooming?: boolean
}

const skyStars = [
  [7, 16], [15, 11], [23, 24], [34, 14], [47, 8],
  [56, 21], [67, 12], [79, 7], [86, 23], [93, 15],
]
const streetWindows = [
  [18, 47], [23, 50], [39, 47], [54, 47], [60, 45], [78, 47], [83, 49], [90, 47],
]
const skylineWindows = [
  [9, 65], [13, 61], [29, 64], [38, 69], [50, 64], [65, 65], [69, 66], [80, 62],
]
const fireflies = [
  [12, 54], [24, 48], [33, 62], [49, 46], [58, 56], [71, 49], [79, 61], [90, 52],
]
const petals = [
  [8, 34], [18, 40], [52, 36], [62, 42], [93, 35],
]
const fountainDrops = [
  [38.5, 58], [40.5, 51], [42.5, 58], [39.5, 63], [41.5, 64],
]
const musicNotes = [
  { left: 61, top: 61, glyph: '♪', delay: '0s' },
  { left: 65, top: 58, glyph: '♫', delay: '-1.4s' },
  { left: 63, top: 55, glyph: '♪', delay: '-2.8s' },
]
const sohoNotes = [
  { left: 14, top: 60, glyph: '♪', delay: '0s' },
  { left: 21, top: 57, glyph: '♫', delay: '-1.5s' },
]
const subwayGlobes = [54.4, 59.2, 70.1, 75.5]
const ceilingStars = [
  [28, 7], [35, 11], [43, 6], [51, 10], [58, 7], [66, 12], [73, 8],
]
const dustMotes = [
  [18, 35], [29, 48], [44, 32], [56, 44], [68, 36], [78, 50], [86, 38],
]
const bayShimmers = [
  [14, 58], [26, 61], [52, 56], [63, 60], [74, 57], [84, 62], [92, 59],
]
const londonDrizzle = [
  [10, 18], [22, 12], [35, 22], [48, 15], [61, 20], [74, 14], [88, 19],
]
const universalGlints: ReadonlyArray<readonly [number, number, number, 'gold' | 'aqua']> = [
  [12, 18, -0.4, 'gold'],
  [28, 28, -1.7, 'aqua'],
  [44, 15, -2.9, 'gold'],
  [63, 24, -1.1, 'aqua'],
  [78, 16, -2.3, 'gold'],
  [89, 31, -0.8, 'gold'],
]
const ambientDestellos: ReadonlyArray<readonly [number, number, number]> = [
  [16, 49, -0.5],
  [37, 54, -2.1],
  [58, 48, -1.3],
  [81, 52, -2.8],
]

export function SceneBackdrop({ stageId = 'nyc-street', study = false, zoomOriginX = 50, zooming = false }: SceneBackdropProps) {
  const stage = findStage(stageId)
  const imageSrc = study ? studySkylineImage : (stageSceneImages[stageId] ?? stageSceneImages['nyc-street'])
  const isOutdoor = stage.environment === 'exterior'
  const ambience = stage.ambience

  return (
    <div
      className={`course-backdrop${zooming ? ' is-zooming' : ''}`}
      data-stage={study ? 'study' : stageId}
      data-study={study || undefined}
      style={{ '--zoom-x': `${zoomOriginX}%` } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="course-parallax-layer course-parallax-bg">
        <img
          className="course-scene"
          src={imageSrc}
          alt=""
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="course-effects course-parallax-layer course-parallax-fx">
        {/* Sky clouds, twinkling stars & shooting star for outdoor scenes & study skyline */}
        {(study || isOutdoor) && (
          <>
            <i className="course-cloud" />
            <i className="course-cloud" />
            <i className="course-shooting-star" />
            {skyStars.map(([left, top], index) => (
              <i
                key={`star-${left}-${top}`}
                className="course-spark"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.71}s` }}
              />
            ))}
          </>
        )}

        {/* Universal 4-point twinkling pixel destellos & storefront/lamp shimmer across ALL scenes */}
        {!study && (
          <>
            {universalGlints.map(([left, top, delay, tone]) => (
              <i
                key={`glint-${left}-${top}`}
                className={`course-glint-cross course-glint-cross--${tone}`}
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
              />
            ))}
            {ambientDestellos.map(([left, top, delay]) => (
              <i
                key={`destello-${left}-${top}`}
                className="course-destello"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
              />
            ))}
          </>
        )}

        {/* Study skyline glowing windows */}
        {study && skylineWindows.map(([left, top], index) => (
          <i
            key={`sky-win-${left}`}
            className="course-window"
            style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -1.25}s` }}
          />
        ))}

        {/* Street & East Village Windows + Headlights */}
        {!study && (stageId === 'nyc-street' || ambience === 'street') && stageId !== 'nyc-midtown' && (
          <>
            {streetWindows.map(([left, top], index) => (
              <i
                key={`st-win-${left}`}
                className="course-window"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -1.15}s` }}
              />
            ))}
            <i className="course-neon" style={{ left: '19%', top: '59%' }} />
            <i className="course-neon" style={{ left: '78%', top: '61%', animationDelay: '-3s' }} />
            <i className="course-headlight" />
            <i className="course-petal" style={{ left: '94%', top: '52%', animationDelay: '0s' }} />
            <i className="course-petal" style={{ left: '90%', top: '58%', animationDelay: '-2.6s' }} />
          </>
        )}

        {/* Cozy Interior Café & Club Ambience */}
        {!study && ambience === 'cafe' && (
          <>
            <i className="course-steam" style={{ left: '8%', top: '44%' }} />
            <i className="course-steam" style={{ left: '40%', top: '56%', animationDelay: '-1.3s' }} />
            <i className="course-steam" style={{ left: '44%', top: '56%', animationDelay: '-2.4s' }} />
            <i className="course-warm-glow" style={{ left: '17%', top: '38%' }} />
            <i className="course-warm-glow" style={{ left: '42%', top: '38%', animationDelay: '-1.8s' }} />
            <i className="course-warm-glow" style={{ left: '70%', top: '36%', animationDelay: '-0.9s' }} />
            {dustMotes.map(([left, top], index) => (
              <i
                key={`cafe-mote-${left}`}
                className="course-mote"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.9}s` }}
              />
            ))}
            <i className="course-spark" style={{ left: '21%', top: '26%', animationDelay: '-0.5s' }} />
            <i className="course-spark" style={{ left: '35%', top: '23%', animationDelay: '-1.7s' }} />
            <i className="course-spark" style={{ left: '90%', top: '16%', animationDelay: '-2.2s' }} />
          </>
        )}

        {/* Parks, Gardens & Canals Ambience */}
        {!study && ambience === 'park' && (
          <>
            {fireflies.map(([left, top], index) => (
              <i
                key={`ff-${left}`}
                className="course-firefly"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.85}s` }}
              />
            ))}
            {fountainDrops.map(([left, top], index) => (
              <i
                key={`drop-${left}-${top}`}
                className="course-fountain-drop"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.38}s` }}
              />
            ))}
            {musicNotes.map((note, index) => (
              <span
                key={`note-${index}`}
                className="course-music-note"
                style={{ left: `${note.left}%`, top: `${note.top}%`, animationDelay: note.delay }}
              >
                {note.glyph}
              </span>
            ))}
            {petals.map(([left, top], index) => (
              <i
                key={`petal-${left}`}
                className="course-petal"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -1.4}s` }}
              />
            ))}
          </>
        )}

        {/* Stage 4: Midtown Avenue */}
        {!study && stageId === 'nyc-midtown' && (
          <>
            <i className="course-steam" style={{ left: '15%', top: '53%' }} />
            <i className="course-steam" style={{ left: '18%', top: '54%', animationDelay: '-1.7s' }} />
            {subwayGlobes.map((left, index) => (
              <i
                key={`globe-${left}`}
                className="course-emerald-glow"
                style={{ left: `${left}%`, top: '55.5%', animationDelay: `${index * -0.6}s` }}
              />
            ))}
            <i className="course-warm-glow" style={{ left: '84%', top: '48%' }} />
            <i className="course-warm-glow" style={{ left: '95%', top: '48%', animationDelay: '-1.5s' }} />
            <i className="course-headlight" />
          </>
        )}

        {/* Subway, Loop, Tube & Studio Interior Ambience */}
        {!study && ambience === 'subway' && (
          <>
            <i className="course-subway-flicker" style={{ left: '14%', top: '14%' }} />
            <i className="course-subway-flicker" style={{ left: '42%', top: '14%', animationDelay: '-2.1s' }} />
            <i className="course-subway-flicker" style={{ left: '69%', top: '14%', animationDelay: '-4.2s' }} />
            <i className="course-steam" style={{ left: '37%', top: '61%' }} />
            <i className="course-steam" style={{ left: '46%', top: '61%', animationDelay: '-1.5s' }} />
            <i className="course-warm-glow" style={{ left: '68%', top: '46%' }} />
            <i className="course-spark" style={{ left: '90%', top: '26%', animationDelay: '-0.8s' }} />
            <i className="course-spark" style={{ left: '94%', top: '32%', animationDelay: '-1.9s' }} />
            {dustMotes.map(([left, top], index) => (
              <i
                key={`sub-mote-${left}`}
                className="course-mote"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -1.05}s` }}
              />
            ))}
          </>
        )}

        {/* SoHo, Wynwood, Gastown, Victoria Street & Boutiques */}
        {!study && ambience === 'soho' && (
          <>
            {sohoNotes.map((note, index) => (
              <span
                key={`soho-note-${index}`}
                className="course-music-note"
                style={{ left: `${note.left}%`, top: `${note.top}%`, animationDelay: note.delay }}
              >
                {note.glyph}
              </span>
            ))}
            <i className="course-neon" style={{ left: '17%', top: '57%' }} />
            <i className="course-warm-glow" style={{ left: '40%', top: '58%' }} />
            <i className="course-warm-glow" style={{ left: '60%', top: '56%', animationDelay: '-1.4s' }} />
            <i className="course-warm-glow" style={{ left: '75%', top: '62%', animationDelay: '-0.8s' }} />
            <i className="course-warm-glow" style={{ left: '95%', top: '62%', animationDelay: '-2.2s' }} />
            <i className="course-petal" style={{ left: '34%', top: '62%', animationDelay: '0s' }} />
            <i className="course-petal" style={{ left: '45%', top: '64%', animationDelay: '-2.1s' }} />
            <i className="course-headlight" />
          </>
        )}

        {/* Grand Halls, Libraries & Museums */}
        {!study && ambience === 'hall' && (
          <>
            <i className="course-sunbeam" style={{ left: '22%' }} />
            <i className="course-sunbeam" style={{ left: '46%', animationDelay: '-2.5s' }} />
            <i className="course-sunbeam" style={{ left: '66%', animationDelay: '-5s' }} />
            {ceilingStars.map(([left, top], index) => (
              <i
                key={`ceil-${left}`}
                className="course-spark"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.6}s` }}
              />
            ))}
            <i className="course-warm-glow" style={{ left: '37%', top: '44%' }} />
            <i className="course-portal-beacon" style={{ left: '91%', top: '54%' }} />
            {dustMotes.map(([left, top], index) => (
              <i
                key={`hall-mote-${left}`}
                className="course-mote"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -1.1}s` }}
              />
            ))}
          </>
        )}

        {/* Rooftops, Castles, Overlooks & Boss Finales */}
        {!study && ambience === 'rooftop' && (
          <>
            <i className="course-warm-glow" style={{ left: '16%', top: '45%' }} />
            <i className="course-warm-glow" style={{ left: '49%', top: '62%', animationDelay: '-1.3s' }} />
            <i className="course-portal-beacon" style={{ left: '91%', top: '52%' }} />
            {fireflies.slice(0, 5).map(([left, top], index) => (
              <i
                key={`roof-ff-${left}`}
                className="course-firefly"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.95}s` }}
              />
            ))}
            <i className="course-spark" style={{ left: '59.8%', top: '14%', animationDelay: '-0.4s' }} />
            <i className="course-spark" style={{ left: '91%', top: '38%', animationDelay: '-1.5s' }} />
          </>
        )}

        {/* Coastal Bays, Harbours, Piers & Waterfronts */}
        {!study && ambience === 'bay' && (
          <>
            {bayShimmers.map(([left, top], index) => (
              <i
                key={`bay-${left}`}
                className="course-water-shimmer"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.7}s` }}
              />
            ))}
            <i className="course-steam" style={{ left: '61%', top: '60%' }} />
            <i className="course-warm-glow" style={{ left: '38%', top: '65%' }} />
            <i className="course-warm-glow" style={{ left: '88%', top: '61%', animationDelay: '-1.6s' }} />
            <i className="course-headlight" />
          </>
        )}

        {/* Warm Bakeries & Indoor Markets */}
        {!study && ambience === 'bakery' && (
          <>
            <i className="course-steam" style={{ left: '12%', top: '52%' }} />
            <i className="course-steam" style={{ left: '36%', top: '62%', animationDelay: '-1.2s' }} />
            <i className="course-steam" style={{ left: '67%', top: '55%', animationDelay: '-2.3s' }} />
            <i className="course-warm-glow" style={{ left: '14%', top: '26%' }} />
            <i className="course-warm-glow" style={{ left: '38%', top: '32%', animationDelay: '-1.4s' }} />
            <i className="course-warm-glow" style={{ left: '67%', top: '25%', animationDelay: '-0.7s' }} />
            <i className="course-water-shimmer" style={{ left: '33%', top: '52%' }} />
            <i className="course-water-shimmer" style={{ left: '41%', top: '55%', animationDelay: '-1.1s' }} />
            {dustMotes.map(([left, top], index) => (
              <i
                key={`bak-mote-${left}`}
                className="course-mote"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.95}s` }}
              />
            ))}
          </>
        )}

        {/* London, Dublin, Edinburgh & Cobblestone Lanes */}
        {!study && ambience === 'london' && (
          <>
            {londonDrizzle.map(([left, top], index) => (
              <i
                key={`rain-${left}`}
                className="course-drizzle"
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.45}s` }}
              />
            ))}
            <i className="course-ruby-glow" style={{ left: '13.5%', top: '69%' }} />
            <i className="course-steam" style={{ left: '44.5%', top: '68%' }} />
            <i className="course-warm-glow" style={{ left: '24%', top: '21%' }} />
            <i className="course-warm-glow" style={{ left: '86.5%', top: '62%', animationDelay: '-1.3s' }} />
          </>
        )}

        {/* Foreground architectural & street-life animations (6+ distinct effects per environment) */}
        <SceneForegroundLayer ambience={study ? 'study' : ambience} />
      </div>

      {/* Doorway / Portal light bloom overlay when stepping into a building or new stage */}
      {zooming && <div className="course-portal-flash" />}
    </div>
  )
}
