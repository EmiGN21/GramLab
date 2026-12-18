import type { CityId } from '../data/story-logic'

export type NpcMood = 'neutral' | 'happy' | 'hint'

export type NpcProfile = {
  name: string
  role: string
  greeting: string
  archetype: 'barista' | 'librarian' | 'musician' | 'chef' | 'agent' | 'guide'
  skin: string
  hair: string
  outfit: string
  accent: string
}

const CITY_LOCAL_NPCS: Record<CityId, Omit<NpcProfile, 'greeting'>> = {
  nyc: { name: 'Claire', role: 'Vecina de Manhattan', archetype: 'barista', skin: '#f1c29b', hair: '#3b2416', outfit: '#2d7a6e', accent: '#ffd166' },
  miami: { name: 'Mateo', role: 'Guía de Ocean Drive', archetype: 'guide', skin: '#d89b6e', hair: '#1d1822', outfit: '#0ea5e9', accent: '#f472b6' },
  toronto: { name: 'Hannah', role: 'Librera en Kensington', archetype: 'librarian', skin: '#f5ccb0', hair: '#7c3f1d', outfit: '#7c3aed', accent: '#fbbf24' },
  chicago: { name: 'Miles', role: 'Músico de Jazz del Loop', archetype: 'musician', skin: '#8d5524', hair: '#18141e', outfit: '#334155', accent: '#f59e0b' },
  la: { name: 'Chloe', role: 'Productora en Hollywood', archetype: 'guide', skin: '#ecc09f', hair: '#d4a353', outfit: '#db2777', accent: '#38bdf8' },
  sf: { name: 'Sam', role: 'Panadero de Fisherman’s Wharf', archetype: 'chef', skin: '#e8b691', hair: '#2a1d17', outfit: '#e2e8f0', accent: '#ef4444' },
  vancouver: { name: 'Liam', role: 'Barista de Gastown', archetype: 'barista', skin: '#f2c6a0', hair: '#4a2e1b', outfit: '#166534', accent: '#fde047' },
  dublin: { name: 'Siobhán', role: 'Bibliotecaria de Trinity', archetype: 'librarian', skin: '#f7d3ba', hair: '#b45309', outfit: '#047857', accent: '#fcd34d' },
  london: { name: 'Oliver', role: 'Anfitrión en Baker Street', archetype: 'agent', skin: '#f0c4a1', hair: '#3d2817', outfit: '#1e3a8a', accent: '#f87171' },
  edinburgh: { name: 'Callum', role: 'Anfitrión de Royal Mile', archetype: 'musician', skin: '#f4ccb0', hair: '#9a3412', outfit: '#7f1d1d', accent: '#fbbf24' },
  capetown: { name: 'Zuri', role: 'Artista de Bo-Kaap', archetype: 'guide', skin: '#7c4824', hair: '#16111c', outfit: '#0d9488', accent: '#fb923c' },
  sydney: { name: 'Noah', role: 'Capitán de ferry en Circular Quay', archetype: 'agent', skin: '#e6b48c', hair: '#6b4423', outfit: '#0369a1', accent: '#fde047' },
  auckland: { name: 'Aroha', role: 'Barista en Ponsonby', archetype: 'barista', skin: '#c68658', hair: '#1a1520', outfit: '#0f766e', accent: '#7ef2d2' },
  singapore: { name: 'Wei', role: 'Curador en Marina Bay', archetype: 'librarian', skin: '#ecc19c', hair: '#181826', outfit: '#4338ca', accent: '#fcd34d' },
  malta: { name: 'Luca', role: 'Guía del Gran Puerto', archetype: 'guide', skin: '#e8b691', hair: '#2a1d17', outfit: '#b45309', accent: '#38bdf8' },
  hongkong: { name: 'Mei', role: 'Librera en Tsim Sha Tsui', archetype: 'librarian', skin: '#efd2b5', hair: '#18141e', outfit: '#9d174d', accent: '#fbbf24' },
}

export function resolveNpcProfile(params: {
  cityId: CityId
  placeName: string
  npcName?: string
  npcRole?: string
  npcGreeting?: string
}): NpcProfile {
  const base = CITY_LOCAL_NPCS[params.cityId] ?? CITY_LOCAL_NPCS.nyc
  const lower = `${params.placeName} ${params.npcRole ?? ''}`.toLowerCase()
  let archetype = base.archetype
  if (/caf[eé]|barista|t[eé]|tea/.test(lower)) archetype = 'barista'
  else if (/biblio|book|librer|college|academia|museo/.test(lower)) archetype = 'librarian'
  else if (/jazz|m[úu]sic|club|teatro|opera|ópera/.test(lower)) archetype = 'musician'
  else if (/panad|mercado|restaur|cocina|chef/.test(lower)) archetype = 'chef'
  else if (/metro|estaci|terminal|ferry|aeropuert|ticket/.test(lower)) archetype = 'agent'

  return {
    ...base,
    archetype,
    name: params.npcName ?? base.name,
    role: params.npcRole ?? `${base.role} · ${params.placeName}`,
    greeting:
      params.npcGreeting ??
      `Welcome to ${params.placeName}! Practiquemos juntos en inglés con esta conversación real.`,
  }
}

export function PixelNpcPortrait({
  profile,
  mood = 'neutral',
}: {
  profile: NpcProfile
  mood?: NpcMood
}) {
  const { skin, hair, outfit, accent, archetype } = profile
  return (
    <svg
      className="npc-pixel-portrait"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      role="img"
      aria-label={`Retrato pixel art de ${profile.name}`}
    >
      {/* Nocturnal backdrop frame */}
      <rect x="0" y="0" width="24" height="24" fill="#17112c" />
      <rect x="1" y="1" width="22" height="22" fill="#231a42" />
      <rect x="2" y="2" width="2" height="1" fill="#635399" />
      <rect x="20" y="3" width="1" height="1" fill="#ffd978" />

      {/* Shoulders & outfit */}
      <rect x="5" y="17" width="14" height="6" fill={outfit} />
      <rect x="9" y="17" width="6" height="6" fill={accent} />
      <rect x="10" y="16" width="4" height="2" fill={skin} />

      {/* Hair back */}
      <rect x="6" y="4" width="12" height="10" fill={hair} />

      {/* Head */}
      <rect x="7" y="6" width="10" height="10" fill={skin} />
      {/* Hair bangs */}
      <rect x="7" y="5" width="10" height="3" fill={hair} />
      <rect x="6" y="7" width="2" height="4" fill={hair} />
      <rect x="16" y="7" width="2" height="4" fill={hair} />

      {/* Role headwear / accessory */}
      {archetype === 'chef' && (
        <>
          <rect x="7" y="2" width="10" height="3" fill="#f8fafc" />
          <rect x="8" y="1" width="8" height="2" fill="#e2e8f0" />
        </>
      )}
      {archetype === 'agent' && (
        <>
          <rect x="6" y="4" width="12" height="2" fill="#1e293b" />
          <rect x="10" y="4" width="4" height="1" fill="#fbbf24" />
        </>
      )}
      {archetype === 'musician' && (
        <>
          <rect x="5" y="4" width="14" height="1" fill="#1e1b2e" />
          <rect x="7" y="2" width="10" height="2" fill="#312e81" />
          <rect x="7" y="3" width="10" height="1" fill={accent} />
        </>
      )}
      {archetype === 'librarian' && (
        <>
          <rect x="8" y="9" width="3" height="3" fill="none" stroke="#ffd978" strokeWidth="0.7" />
          <rect x="13" y="9" width="3" height="3" fill="none" stroke="#ffd978" strokeWidth="0.7" />
          <rect x="11" y="10" width="2" height="1" fill="#ffd978" />
        </>
      )}

      {/* Eyes */}
      {mood === 'happy' ? (
        <>
          <rect x="8" y="10" width="3" height="1" fill="#1a122e" />
          <rect x="13" y="10" width="3" height="1" fill="#1a122e" />
        </>
      ) : (
        <>
          <rect x="9" y="10" width="2" height="2" fill="#1a122e" />
          <rect x="13" y="10" width="2" height="2" fill="#1a122e" />
          <rect x="9" y="10" width="1" height="1" fill="#ffffff" />
          <rect x="13" y="10" width="1" height="1" fill="#ffffff" />
        </>
      )}

      {/* Blush */}
      <rect x="7" y="12" width="2" height="1" fill="#e98a8a" opacity="0.55" />
      <rect x="15" y="12" width="2" height="1" fill="#e98a8a" opacity="0.55" />

      {/* Mouth based on mood */}
      {mood === 'happy' ? (
        <>
          <rect x="10" y="13" width="4" height="2" fill="#991b1b" />
          <rect x="10" y="13" width="4" height="1" fill="#ffffff" />
        </>
      ) : mood === 'hint' ? (
        <rect x="11" y="13" width="2" height="2" fill="#7c2d12" />
      ) : (
        <rect x="10" y="13" width="4" height="1" fill="#7c2d12" />
      )}
    </svg>
  )
}
