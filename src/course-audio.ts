type CourseCue = 'tap' | 'travel' | 'portal' | 'correct' | 'wrong'

const melodies: Record<CourseCue, number[]> = {
  tap: [660],
  travel: [392, 587, 784],
  portal: [440, 554, 659, 880],
  correct: [523, 659, 880],
  wrong: [330, 247],
}

let context: AudioContext | undefined
let ambience: GainNode | undefined
let trafficTimer: ReturnType<typeof setTimeout> | undefined
let roadNoise: AudioBuffer | undefined

export function setCourseAmbience(enabled: boolean) {
  if (enabled && ambience) return
  clearTimeout(trafficTimer)
  ambience?.disconnect()
  ambience = undefined
  if (!enabled || !context) return
  const audio = context
  if (!roadNoise) {
    roadNoise = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate)
    const samples = roadNoise.getChannelData(0)
    let previous = 0
    for (let index = 0; index < samples.length; index++) {
      previous = (previous + (Math.random() * 2 - 1) * .09) / 1.09
      samples[index] = previous
    }
  }
  const output = audio.createGain()
  output.gain.value = .16
  output.connect(audio.destination)
  ambience = output

  function pass(delay = 0) {
    if (ambience !== output) return
    const start = audio.currentTime + delay
    const sound = audio.createBufferSource()
    const filter = audio.createBiquadFilter()
    const volume = audio.createGain()
    const pan = audio.createStereoPanner()
    sound.buffer = roadNoise!
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(250, start)
    filter.frequency.linearRampToValueAtTime(760, start + 1.7)
    filter.frequency.exponentialRampToValueAtTime(180, start + 4)
    volume.gain.setValueAtTime(0, start)
    volume.gain.linearRampToValueAtTime(.65, start + 1.65)
    volume.gain.linearRampToValueAtTime(0, start + 4)
    pan.pan.setValueAtTime(-.8, start)
    pan.pan.linearRampToValueAtTime(.8, start + 4)
    sound.connect(filter).connect(volume).connect(pan).connect(output)
    sound.onended = () => { sound.disconnect(); filter.disconnect(); volume.disconnect(); pan.disconnect() }
    sound.start(start)
    trafficTimer = setTimeout(pass, 6500 + Math.random() * 3500)
  }

  pass(.2)
}

export function playCourseSound(cue: CourseCue, enabled: boolean) {
  if (!enabled || typeof AudioContext === 'undefined') return

  try {
    const audio = context ??= new AudioContext()
    if (audio.state === 'suspended') void audio.resume().catch(() => {})
    melodies[cue].forEach((frequency, index) => {
      const start = audio.currentTime + index * 0.07
      const end = start + 0.095
      const tone = audio.createOscillator()
      const volume = audio.createGain()
      tone.type = 'triangle'
      tone.frequency.value = frequency
      volume.gain.setValueAtTime(0.001, start)
      volume.gain.exponentialRampToValueAtTime(0.10, start + 0.012)
      volume.gain.exponentialRampToValueAtTime(0.001, end)
      tone.connect(volume)
      volume.connect(audio.destination)
      tone.onended = () => {
        tone.disconnect()
        volume.disconnect()
      }
      tone.start(start)
      tone.stop(end)
    })
  } catch {
    // Sound is optional on devices that cannot open an audio output.
  }
}
