import type { CSSProperties } from 'react'
import { getForegroundPropsForAmbience } from '../data/scene-foreground'
import type { ForegroundAmbienceKey, ForegroundProp } from '../data/scene-foreground'

type SceneForegroundLayerProps = {
  ambience: ForegroundAmbienceKey
}

function propStyle(prop: ForegroundProp): CSSProperties {
  return {
    left: `${prop.left}%`,
    top: `${prop.top}%`,
    animationDelay: `${prop.delaySec}s`,
    '--fg-delay': `${prop.delaySec}s`,
  } as CSSProperties
}

function renderForegroundProp(prop: ForegroundProp) {
  const toneClass = prop.tone ? ` fg-tone-${prop.tone}` : ''
  const style = propStyle(prop)

  switch (prop.kind) {
    case 'window-life':
      return (
        <span key={prop.id} className={`fg-prop fg-window-life${toneClass}`} style={style}>
          <i className="fg-win-pane" />
          <i className="fg-win-pane" />
          <i className="fg-win-silhouette" />
        </span>
      )

    case 'neon-sign':
      return (
        <span key={prop.id} className={`fg-prop fg-neon-sign${toneClass}`} style={style}>
          <b className="fg-neon-frame">{prop.label ?? 'OPEN'}</b>
        </span>
      )

    case 'streetlamp-cone':
    case 'park-lantern':
    case 'pier-lantern':
    case 'gas-lamp':
      return (
        <span key={prop.id} className={`fg-prop fg-lamp fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-lamp-bulb" />
          <i className="fg-lamp-cone" />
          <i className="fg-lamp-moth fg-lamp-moth--a" />
          <i className="fg-lamp-moth fg-lamp-moth--b" />
        </span>
      )

    case 'passing-taxi':
      return (
        <span key={prop.id} className={`fg-prop fg-passing-taxi${toneClass}`} style={style}>
          <i className="fg-vehicle-beam" />
          <i className="fg-vehicle-body" />
          <i className="fg-vehicle-tail" />
        </span>
      )

    case 'passing-bus':
      return (
        <span key={prop.id} className={`fg-prop fg-passing-bus${toneClass}`} style={style}>
          <i className="fg-bus-beam" />
          <i className="fg-bus-body" />
        </span>
      )

    case 'passing-bike':
      return (
        <span key={prop.id} className={`fg-prop fg-passing-bike${toneClass}`} style={style}>
          <i className="fg-bike-lamp" />
          <i className="fg-bike-frame" />
        </span>
      )

    case 'passing-train':
      return (
        <span key={prop.id} className={`fg-prop fg-passing-train${toneClass}`} style={style}>
          <i className="fg-train-car" />
          <i className="fg-train-car" />
          <i className="fg-train-car" />
        </span>
      )

    case 'manhole-steam':
    case 'vent-steam':
    case 'chimney-smoke':
    case 'espresso-steam':
    case 'aroma-curl':
      return (
        <span key={prop.id} className={`fg-prop fg-plume fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-puff fg-puff--1" />
          <i className="fg-puff fg-puff--2" />
          <i className="fg-puff fg-puff--3" />
        </span>
      )

    case 'hanging-pendant':
      return (
        <span key={prop.id} className={`fg-prop fg-hanging-pendant${toneClass}`} style={style}>
          <i className="fg-pendant-cord" />
          <i className="fg-pendant-shade" />
          <i className="fg-pendant-glow" />
        </span>
      )

    case 'string-lights':
      return (
        <span key={prop.id} className={`fg-prop fg-string-lights${toneClass}`} style={style}>
          <i className="fg-bulb" />
          <i className="fg-bulb" />
          <i className="fg-bulb" />
          <i className="fg-bulb" />
          <i className="fg-bulb" />
          <i className="fg-bulb" />
        </span>
      )

    case 'vinyl-pulse':
      return (
        <span key={prop.id} className={`fg-prop fg-vinyl-pulse${toneClass}`} style={style}>
          <i className="fg-sound-ring fg-sound-ring--1" />
          <i className="fg-sound-ring fg-sound-ring--2" />
          <b className="fg-float-note">♪</b>
        </span>
      )

    case 'window-rain-glint':
    case 'showcase-glint':
    case 'display-gleam':
    case 'mural-shimmer':
      return (
        <span key={prop.id} className={`fg-prop fg-sheen fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-sheen-bar" />
          <i className="fg-sheen-star" />
        </span>
      )

    case 'fountain-jet':
      return (
        <span key={prop.id} className={`fg-prop fg-fountain-jet${toneClass}`} style={style}>
          <i className="fg-jet-arc fg-jet-arc--left" />
          <i className="fg-jet-arc fg-jet-arc--center" />
          <i className="fg-jet-arc fg-jet-arc--right" />
          <i className="fg-jet-spray" />
        </span>
      )

    case 'water-ripple':
    case 'puddle-ripple':
      return (
        <span key={prop.id} className={`fg-prop fg-ripple fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-ripple-ring fg-ripple-ring--1" />
          <i className="fg-ripple-ring fg-ripple-ring--2" />
        </span>
      )

    case 'swaying-foliage':
    case 'swaying-palm':
      return (
        <span key={prop.id} className={`fg-prop fg-foliage fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-leaf-cluster fg-leaf-cluster--1" />
          <i className="fg-leaf-cluster fg-leaf-cluster--2" />
        </span>
      )

    case 'floating-leaves':
      return (
        <span key={prop.id} className={`fg-prop fg-floating-leaves${toneClass}`} style={style}>
          <i className="fg-leaf fg-leaf--1" />
          <i className="fg-leaf fg-leaf--2" />
          <i className="fg-leaf fg-leaf--3" />
        </span>
      )

    case 'firefly-cluster':
      return (
        <span key={prop.id} className={`fg-prop fg-firefly-cluster${toneClass}`} style={style}>
          <i className="fg-ff fg-ff--1" />
          <i className="fg-ff fg-ff--2" />
          <i className="fg-ff fg-ff--3" />
        </span>
      )

    case 'signal-light':
    case 'radio-beacon':
    case 'phone-beacon':
      return (
        <span key={prop.id} className={`fg-prop fg-beacon fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-beacon-core" />
          <i className="fg-beacon-halo" />
        </span>
      )

    case 'fluorescent-tube':
      return (
        <span key={prop.id} className={`fg-prop fg-fluorescent-tube${toneClass}`} style={style}>
          <i className="fg-tube-bar" />
        </span>
      )

    case 'departure-board':
      return (
        <span key={prop.id} className={`fg-prop fg-departure-board${toneClass}`} style={style}>
          <b className="fg-board-dots">{prop.label ?? 'NEXT 2 MIN'}</b>
        </span>
      )

    case 'rail-spark':
      return (
        <span key={prop.id} className={`fg-prop fg-rail-spark${toneClass}`} style={style}>
          <i className="fg-spark-flash" />
          <i className="fg-spark-dot fg-spark-dot--a" />
          <i className="fg-spark-dot fg-spark-dot--b" />
        </span>
      )

    case 'awning-sway':
    case 'hanging-sign':
    case 'pub-sign':
    case 'banner-sway':
    case 'flag-wave':
      return (
        <span key={prop.id} className={`fg-prop fg-swing fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-swing-body" />
        </span>
      )

    case 'chandelier-twinkle':
      return (
        <span key={prop.id} className={`fg-prop fg-chandelier-twinkle${toneClass}`} style={style}>
          <i className="fg-crystal fg-crystal--1" />
          <i className="fg-crystal fg-crystal--2" />
          <i className="fg-crystal fg-crystal--3" />
        </span>
      )

    case 'clock-pendulum':
      return (
        <span key={prop.id} className={`fg-prop fg-clock-pendulum${toneClass}`} style={style}>
          <i className="fg-clock-face" />
          <i className="fg-clock-hand" />
          <i className="fg-clock-bob" />
        </span>
      )

    case 'gallery-spotlight':
    case 'skyline-sweep':
    case 'lighthouse-beam':
      return (
        <span key={prop.id} className={`fg-prop fg-beam fg-${prop.kind}${toneClass}`} style={style}>
          <i className="fg-beam-cone" />
        </span>
      )

    case 'sunbeam-dust':
      return (
        <span key={prop.id} className={`fg-prop fg-sunbeam-dust${toneClass}`} style={style}>
          <i className="fg-dust fg-dust--1" />
          <i className="fg-dust fg-dust--2" />
          <i className="fg-dust fg-dust--3" />
          <i className="fg-dust fg-dust--4" />
        </span>
      )

    case 'bobbing-boat':
      return (
        <span key={prop.id} className={`fg-prop fg-bobbing-boat${toneClass}`} style={style}>
          <i className="fg-boat-sail" />
          <i className="fg-boat-hull" />
          <i className="fg-boat-wake" />
        </span>
      )

    case 'ocean-waves':
      return (
        <span key={prop.id} className={`fg-prop fg-ocean-waves${toneClass}`} style={style}>
          <i className="fg-wave-crest fg-wave-crest--1" />
          <i className="fg-wave-crest fg-wave-crest--2" />
        </span>
      )

    case 'oven-glow':
      return (
        <span key={prop.id} className={`fg-prop fg-oven-glow${toneClass}`} style={style}>
          <i className="fg-oven-ember" />
          <i className="fg-oven-halo" />
        </span>
      )
  }
}

export function SceneForegroundLayer({ ambience }: SceneForegroundLayerProps) {
  const props = getForegroundPropsForAmbience(ambience)

  return (
    <div
      className={`course-fg-layer course-fg-layer--${ambience}`}
      data-fg-ambience={ambience}
      data-fg-count={props.length}
      aria-hidden="true"
    >
      {props.map(renderForegroundProp)}
    </div>
  )
}
