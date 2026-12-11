let activeUtterance: SpeechSynthesisUtterance | null = null

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  )
}

export function stopEnglishSpeech(): void {
  if (!isSpeechSupported()) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // Ignore browser speech synthesis cancellation errors
  }
  activeUtterance = null
}

export function speakEnglish(
  text: string,
  options?: { rate?: number; onStart?: () => void; onEnd?: () => void },
): boolean {
  const clean = text.trim()
  if (!clean || !isSpeechSupported()) return false

  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = 'en-US'
    utterance.rate = options?.rate ?? 0.92
    utterance.pitch = 1

    const voices = window.speechSynthesis.getVoices()
    const preferredVoice =
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en-us')) ??
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en'))
    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    utterance.onstart = () => options?.onStart?.()
    utterance.onend = () => {
      if (activeUtterance === utterance) activeUtterance = null
      options?.onEnd?.()
    }
    utterance.onerror = () => {
      if (activeUtterance === utterance) activeUtterance = null
      options?.onEnd?.()
    }

    activeUtterance = utterance
    options?.onStart?.()
    window.speechSynthesis.speak(utterance)
    return true
  } catch {
    options?.onEnd?.()
    return false
  }
}
