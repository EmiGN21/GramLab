import { useEffect, useState } from 'react'
import { isSpeechSupported, speakEnglish } from '../utils/speech'

function SpeakerIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <path d="M2 6H5L9 2.5V13.5L5 10H2V6Z" fill="currentColor" />
      <path
        d="M11 5.5C11.8 6.2 12.2 7.1 12.2 8C12.2 8.9 11.8 9.8 11 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {active && (
        <path
          d="M13 3.5C14.3 4.7 15 6.3 15 8C15 9.7 14.3 11.3 13 12.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      )}
    </svg>
  )
}

export function SpeakButton({
  text,
  label = 'Escuchar pronunciación',
  compact = false,
}: {
  text: string
  label?: string
  compact?: boolean
}) {
  const [speaking, setSpeaking] = useState(false)
  const [supported] = useState(() => isSpeechSupported())

  useEffect(() => {
    setSpeaking(false)
  }, [text])

  if (!supported || !text.trim()) return null

  return (
    <button
      type="button"
      className={`notes-speak-btn${compact ? ' is-compact' : ''}${speaking ? ' is-speaking' : ''}`}
      aria-label={`${label}: ${text}`}
      title="Escuchar pronunciación en inglés"
      onClick={(event) => {
        event.stopPropagation()
        speakEnglish(text, {
          onStart: () => setSpeaking(true),
          onEnd: () => setSpeaking(false),
        })
      }}
    >
      <SpeakerIcon active={speaking} />
      {!compact && <span>{speaking ? 'Sonando' : 'Escuchar'}</span>}
    </button>
  )
}
