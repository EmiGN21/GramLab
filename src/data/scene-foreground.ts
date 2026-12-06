import type { StageAmbience } from './story-logic'

export type ForegroundAmbienceKey = StageAmbience | 'study'

export type ForegroundPropKind =
  | 'window-life'
  | 'neon-sign'
  | 'streetlamp-cone'
  | 'passing-taxi'
  | 'manhole-steam'
  | 'chimney-smoke'
  | 'espresso-steam'
  | 'hanging-pendant'
  | 'string-lights'
  | 'vinyl-pulse'
  | 'window-rain-glint'
  | 'fountain-jet'
  | 'water-ripple'
  | 'park-lantern'
  | 'swaying-foliage'
  | 'floating-leaves'
  | 'firefly-cluster'
  | 'passing-train'
  | 'signal-light'
  | 'fluorescent-tube'
  | 'departure-board'
  | 'rail-spark'
  | 'vent-steam'
  | 'mural-shimmer'
  | 'awning-sway'
  | 'hanging-sign'
  | 'passing-bike'
  | 'chandelier-twinkle'
  | 'clock-pendulum'
  | 'gallery-spotlight'
  | 'sunbeam-dust'
  | 'display-gleam'
  | 'banner-sway'
  | 'flag-wave'
  | 'radio-beacon'
  | 'skyline-sweep'
  | 'bobbing-boat'
  | 'ocean-waves'
  | 'lighthouse-beam'
  | 'pier-lantern'
  | 'swaying-palm'
  | 'oven-glow'
  | 'aroma-curl'
  | 'showcase-glint'
  | 'phone-beacon'
  | 'pub-sign'
  | 'gas-lamp'
  | 'puddle-ripple'
  | 'passing-bus'

export type ForegroundProp = {
  id: string
  kind: ForegroundPropKind
  left: number // percentage 0..100
  top: number // percentage 30..96 (midground & foreground architectural/street plane)
  delaySec: number
  scale?: number
  label?: string
  tone?: 'gold' | 'aqua' | 'pink' | 'ruby' | 'emerald'
}

export const ALL_FOREGROUND_AMBIENCES: readonly ForegroundAmbienceKey[] = [
  'street',
  'cafe',
  'park',
  'subway',
  'soho',
  'hall',
  'rooftop',
  'bay',
  'bakery',
  'london',
  'study',
] as const

export const FOREGROUND_PROPS_BY_AMBIENCE: Record<ForegroundAmbienceKey, readonly ForegroundProp[]> = {
  street: [
    { id: 'st-win-life-1', kind: 'window-life', left: 15.5, top: 51, delaySec: -0.6, tone: 'gold' },
    { id: 'st-win-life-2', kind: 'window-life', left: 61, top: 51, delaySec: -2.9, tone: 'pink' },
    { id: 'st-neon-open', kind: 'neon-sign', left: 22.8, top: 61.5, delaySec: -0.4, label: 'OPEN', tone: 'pink' },
    { id: 'st-lamp-left', kind: 'streetlamp-cone', left: 55.2, top: 70, delaySec: -1.1, tone: 'gold' },
    { id: 'st-lamp-right', kind: 'streetlamp-cone', left: 79.2, top: 71.5, delaySec: -2.4, tone: 'gold' },
    { id: 'st-taxi', kind: 'passing-taxi', left: 0, top: 84.5, delaySec: -3.2, tone: 'gold' },
    { id: 'st-manhole', kind: 'manhole-steam', left: 48.5, top: 83.5, delaySec: -0.8, tone: 'aqua' },
    { id: 'st-chimney', kind: 'chimney-smoke', left: 42.5, top: 37, delaySec: -1.7, tone: 'gold' },
    { id: 'st-shop-gleam', kind: 'showcase-glint', left: 86, top: 75, delaySec: -1.3, tone: 'gold' },
  ],

  cafe: [
    { id: 'cf-espresso-1', kind: 'espresso-steam', left: 16, top: 58, delaySec: -0.3, tone: 'gold' },
    { id: 'cf-espresso-2', kind: 'espresso-steam', left: 46, top: 64, delaySec: -1.9, tone: 'gold' },
    { id: 'cf-pendant-1', kind: 'hanging-pendant', left: 24, top: 34, delaySec: -0.5, tone: 'gold' },
    { id: 'cf-pendant-2', kind: 'hanging-pendant', left: 68, top: 35, delaySec: -2.1, tone: 'gold' },
    { id: 'cf-strings', kind: 'string-lights', left: 50, top: 38, delaySec: -0.8, tone: 'gold' },
    { id: 'cf-vinyl', kind: 'vinyl-pulse', left: 81, top: 65, delaySec: -1.2, tone: 'aqua' },
    { id: 'cf-neon', kind: 'neon-sign', left: 86, top: 47, delaySec: -2.5, label: 'CAFE', tone: 'pink' },
    { id: 'cf-rain-glint', kind: 'window-rain-glint', left: 34, top: 52, delaySec: -1.4, tone: 'aqua' },
  ],

  park: [
    { id: 'pk-fountain', kind: 'fountain-jet', left: 39.5, top: 48.5, delaySec: 0, tone: 'aqua' },
    { id: 'pk-ripple-1', kind: 'water-ripple', left: 35.5, top: 77.8, delaySec: -0.5, tone: 'aqua' },
    { id: 'pk-ripple-2', kind: 'water-ripple', left: 43.2, top: 78.6, delaySec: -1.9, tone: 'aqua' },
    { id: 'pk-lantern-1', kind: 'park-lantern', left: 6.1, top: 56.5, delaySec: -0.9, tone: 'gold' },
    { id: 'pk-lantern-2', kind: 'park-lantern', left: 80.5, top: 61.5, delaySec: -2.3, tone: 'gold' },
    { id: 'pk-foliage-1', kind: 'swaying-foliage', left: 16, top: 54, delaySec: -0.4, tone: 'emerald' },
    { id: 'pk-foliage-2', kind: 'swaying-foliage', left: 71, top: 51, delaySec: -1.9, tone: 'emerald' },
    { id: 'pk-leaves', kind: 'floating-leaves', left: 55, top: 52, delaySec: -1.1, tone: 'pink' },
    { id: 'pk-fireflies', kind: 'firefly-cluster', left: 66, top: 67, delaySec: -0.7, tone: 'gold' },
  ],

  subway: [
    { id: 'sb-train', kind: 'passing-train', left: 0, top: 66, delaySec: -2.4, tone: 'aqua' },
    { id: 'sb-signal-1', kind: 'signal-light', left: 12, top: 48, delaySec: -0.5, tone: 'emerald' },
    { id: 'sb-signal-2', kind: 'signal-light', left: 88, top: 48, delaySec: -2.1, tone: 'ruby' },
    { id: 'sb-tube-1', kind: 'fluorescent-tube', left: 26, top: 34, delaySec: -0.8, tone: 'aqua' },
    { id: 'sb-tube-2', kind: 'fluorescent-tube', left: 66, top: 34, delaySec: -2.9, tone: 'aqua' },
    { id: 'sb-board', kind: 'departure-board', left: 50, top: 40, delaySec: -0.2, label: 'NEXT 2 MIN', tone: 'gold' },
    { id: 'sb-spark', kind: 'rail-spark', left: 32, top: 79, delaySec: -1.6, tone: 'aqua' },
    { id: 'sb-vent', kind: 'vent-steam', left: 74, top: 77, delaySec: -0.9, tone: 'aqua' },
  ],

  soho: [
    { id: 'sh-mural-1', kind: 'mural-shimmer', left: 23, top: 55, delaySec: -0.5, tone: 'pink' },
    { id: 'sh-mural-2', kind: 'mural-shimmer', left: 71, top: 53, delaySec: -2.2, tone: 'aqua' },
    { id: 'sh-awning', kind: 'awning-sway', left: 38, top: 63, delaySec: -0.8, tone: 'pink' },
    { id: 'sh-neon', kind: 'neon-sign', left: 18, top: 59, delaySec: -1.1, label: 'ART', tone: 'aqua' },
    { id: 'sh-sign', kind: 'hanging-sign', left: 86, top: 58, delaySec: -1.6, tone: 'gold' },
    { id: 'sh-bike', kind: 'passing-bike', left: 0, top: 84.5, delaySec: -4.1, tone: 'aqua' },
    { id: 'sh-lamp', kind: 'streetlamp-cone', left: 91, top: 64, delaySec: -0.7, tone: 'gold' },
  ],

  hall: [
    { id: 'hl-chandelier-1', kind: 'chandelier-twinkle', left: 28, top: 34, delaySec: -0.4, tone: 'gold' },
    { id: 'hl-chandelier-2', kind: 'chandelier-twinkle', left: 72, top: 34, delaySec: -1.8, tone: 'gold' },
    { id: 'hl-clock', kind: 'clock-pendulum', left: 50, top: 43, delaySec: 0, tone: 'gold' },
    { id: 'hl-spotlight-1', kind: 'gallery-spotlight', left: 21, top: 48, delaySec: -0.9, tone: 'gold' },
    { id: 'hl-spotlight-2', kind: 'gallery-spotlight', left: 79, top: 48, delaySec: -2.6, tone: 'aqua' },
    { id: 'hl-dust', kind: 'sunbeam-dust', left: 48, top: 56, delaySec: -1.2, tone: 'gold' },
    { id: 'hl-gleam', kind: 'display-gleam', left: 64, top: 68, delaySec: -0.6, tone: 'aqua' },
    { id: 'hl-banner', kind: 'banner-sway', left: 9, top: 46, delaySec: -1.5, tone: 'ruby' },
  ],

  rooftop: [
    { id: 'rf-strings', kind: 'string-lights', left: 50, top: 44, delaySec: -0.5, tone: 'gold' },
    { id: 'rf-flag', kind: 'flag-wave', left: 11, top: 54, delaySec: -0.9, tone: 'pink' },
    { id: 'rf-beacon-1', kind: 'radio-beacon', left: 31, top: 36, delaySec: -0.2, tone: 'ruby' },
    { id: 'rf-beacon-2', kind: 'radio-beacon', left: 74, top: 34, delaySec: -1.6, tone: 'ruby' },
    { id: 'rf-chimney', kind: 'chimney-smoke', left: 82, top: 54, delaySec: -1.1, tone: 'aqua' },
    { id: 'rf-sweep', kind: 'skyline-sweep', left: 56, top: 48, delaySec: -2.3, tone: 'aqua' },
    { id: 'rf-win-life', kind: 'window-life', left: 42, top: 62, delaySec: -1.8, tone: 'gold' },
  ],

  bay: [
    { id: 'by-boat', kind: 'bobbing-boat', left: 0, top: 66, delaySec: -2.8, tone: 'gold' },
    { id: 'by-waves-1', kind: 'ocean-waves', left: 26, top: 72, delaySec: -0.5, tone: 'aqua' },
    { id: 'by-waves-2', kind: 'ocean-waves', left: 72, top: 74, delaySec: -2.0, tone: 'aqua' },
    { id: 'by-ripple', kind: 'water-ripple', left: 52, top: 70, delaySec: -1.1, tone: 'gold' },
    { id: 'by-lighthouse', kind: 'lighthouse-beam', left: 84, top: 48, delaySec: -0.4, tone: 'gold' },
    { id: 'by-lantern', kind: 'pier-lantern', left: 14, top: 61, delaySec: -1.4, tone: 'gold' },
    { id: 'by-palm', kind: 'swaying-palm', left: 91, top: 64, delaySec: -0.8, tone: 'emerald' },
  ],

  bakery: [
    { id: 'bk-oven', kind: 'oven-glow', left: 20, top: 62, delaySec: -0.4, tone: 'gold' },
    { id: 'bk-aroma-1', kind: 'aroma-curl', left: 33, top: 65, delaySec: -0.2, tone: 'gold' },
    { id: 'bk-aroma-2', kind: 'aroma-curl', left: 62, top: 64, delaySec: -1.7, tone: 'gold' },
    { id: 'bk-gleam-1', kind: 'showcase-glint', left: 44, top: 72, delaySec: -0.9, tone: 'aqua' },
    { id: 'bk-gleam-2', kind: 'showcase-glint', left: 68, top: 71, delaySec: -2.3, tone: 'gold' },
    { id: 'bk-pendant', kind: 'hanging-pendant', left: 52, top: 34, delaySec: -1.3, tone: 'gold' },
    { id: 'bk-sign', kind: 'hanging-sign', left: 87, top: 53, delaySec: -0.6, tone: 'gold' },
    { id: 'bk-strings', kind: 'string-lights', left: 49, top: 39, delaySec: -2.0, tone: 'gold' },
  ],

  london: [
    { id: 'ln-phone', kind: 'phone-beacon', left: 3.8, top: 65.5, delaySec: -0.3, tone: 'ruby' },
    { id: 'ln-pub-sign', kind: 'pub-sign', left: 48.6, top: 61.5, delaySec: -1.1, tone: 'gold' },
    { id: 'ln-gaslamp-1', kind: 'gas-lamp', left: 25.2, top: 69, delaySec: -0.7, tone: 'gold' },
    { id: 'ln-gaslamp-2', kind: 'gas-lamp', left: 51.6, top: 69, delaySec: -2.2, tone: 'gold' },
    { id: 'ln-puddle-1', kind: 'puddle-ripple', left: 37, top: 83.5, delaySec: -0.4, tone: 'aqua' },
    { id: 'ln-puddle-2', kind: 'puddle-ripple', left: 69, top: 84, delaySec: -1.8, tone: 'aqua' },
    { id: 'ln-bus', kind: 'passing-bus', left: 0, top: 84.5, delaySec: -5.2, tone: 'ruby' },
    { id: 'ln-win-life', kind: 'window-life', left: 32.5, top: 56.5, delaySec: -1.5, tone: 'gold' },
    { id: 'ln-win-life-2', kind: 'window-life', left: 86.5, top: 57, delaySec: -3.1, tone: 'gold' },
  ],

  study: [
    { id: 'sy-win-1', kind: 'window-life', left: 17, top: 62, delaySec: -0.5, tone: 'gold' },
    { id: 'sy-win-2', kind: 'window-life', left: 74, top: 60, delaySec: -2.1, tone: 'pink' },
    { id: 'sy-beacon-1', kind: 'radio-beacon', left: 26, top: 44, delaySec: -0.3, tone: 'ruby' },
    { id: 'sy-beacon-2', kind: 'radio-beacon', left: 82, top: 42, delaySec: -1.7, tone: 'ruby' },
    { id: 'sy-taxi', kind: 'passing-taxi', left: 0, top: 86, delaySec: -4.0, tone: 'gold' },
    { id: 'sy-sweep', kind: 'skyline-sweep', left: 48, top: 52, delaySec: -1.4, tone: 'aqua' },
    { id: 'sy-chimney', kind: 'chimney-smoke', left: 61, top: 54, delaySec: -0.9, tone: 'aqua' },
  ],
}

export function getForegroundPropsForAmbience(ambience: ForegroundAmbienceKey): readonly ForegroundProp[] {
  return FOREGROUND_PROPS_BY_AMBIENCE[ambience] ?? FOREGROUND_PROPS_BY_AMBIENCE.street
}

export function countDistinctForegroundAnimationKinds(ambience: ForegroundAmbienceKey): number {
  const props = getForegroundPropsForAmbience(ambience)
  return new Set(props.map((prop) => prop.kind)).size
}
