export type MiguelPoseId = 'wave' | 'explain' | 'book' | 'think' | 'headphones'

export type MiguelMode =
  | 'welcome'
  | 'lesson'
  | 'audiobook'
  | 'practice-ready'
  | 'practice-active'
  | 'practice-correct'
  | 'practice-wrong'
  | 'practice-victory'

export type MiguelMotion = 'bounce' | 'talk' | 'cheer' | 'nod' | 'groove'

export type MiguelSequenceConfig = {
  frames: readonly MiguelPoseId[]
  intervalMs: number
  motion: MiguelMotion
  sparkle: boolean
  poseLabel: string
}

export const MIGUEL_SEQUENCES: Record<MiguelMode, MiguelSequenceConfig> = {
  welcome: {
    frames: ['wave', 'explain', 'wave', 'book'],
    intervalMs: 1550,
    motion: 'bounce',
    sparkle: false,
    poseLabel: 'Saludando',
  },
  lesson: {
    frames: ['explain', 'book', 'wave', 'explain'],
    intervalMs: 1850,
    motion: 'talk',
    sparkle: false,
    poseLabel: 'Explicando clase',
  },
  audiobook: {
    frames: ['headphones', 'book', 'headphones'],
    intervalMs: 2150,
    motion: 'groove',
    sparkle: false,
    poseLabel: 'Modo audiolibro',
  },
  'practice-ready': {
    frames: ['wave', 'book', 'explain'],
    intervalMs: 1650,
    motion: 'bounce',
    sparkle: false,
    poseLabel: 'Listo para practicar',
  },
  'practice-active': {
    frames: ['explain', 'book', 'think', 'explain'],
    intervalMs: 2000,
    motion: 'talk',
    sparkle: false,
    poseLabel: 'Acompañando ejercicio',
  },
  'practice-correct': {
    frames: ['wave', 'explain', 'wave'],
    intervalMs: 560,
    motion: 'cheer',
    sparkle: true,
    poseLabel: '¡Celebrando acierto!',
  },
  'practice-wrong': {
    frames: ['think', 'explain', 'book'],
    intervalMs: 1400,
    motion: 'nod',
    sparkle: false,
    poseLabel: 'Dando pista',
  },
  'practice-victory': {
    frames: ['wave', 'explain', 'book'],
    intervalMs: 640,
    motion: 'cheer',
    sparkle: true,
    poseLabel: '¡Práctica superada!',
  },
}

const MIGUEL_TIPS: Record<MiguelMode, readonly string[]> = {
  welcome: [
    '¡Hola! Soy Miguel. Vamos a recorrer 14 ciudades practicando inglés real paso a paso.',
    'Cada clase desbloquea cuadernos y apuntes en tu Mochila de GramLab.',
  ],
  lesson: [
    'Mira el video con calma, repite los ejemplos en voz alta y revisa los puntos clave.',
    '¡Ojo a la estructura! Cuando la escuchas y la dices en voz alta, se queda mucho más rápido.',
    'Si quieres repasar la regla escrita, abre la ficha de gramática o tu Mochila.',
  ],
  audiobook: [
    'Ponte audífonos y disfruta la historia: primero capta la idea general sin traducir palabra por palabra.',
    'Escuchar historias completas entrena tu oído para el inglés real y natural.',
  ],
  'practice-ready': [
    '¡A poner en práctica lo de la clase! Hazlo sin prisas, yo te acompaño en cada ejercicio.',
    'Recuerda que cualquier error se guarda automáticamente en tu Cuaderno de Repaso.',
  ],
  'practice-active': [
    'Lee la frase completa antes de responder: el contexto siempre te da la clave.',
    '¡Tú puedes! Piensa en cómo suena la frase natural en inglés.',
    'Tócame si quieres cambiar mi pose o recibir otro consejo rápido.',
  ],
  'practice-correct': [
    '¡Excelente! Esa respuesta sonó súper natural.',
    '¡Bien hecho! Así se domina el inglés, paso a paso.',
    '¡Exacto! Sigue con esa racha.',
  ],
  'practice-wrong': [
    '¡Sin problema! De los fallos es de donde más se aprende. Revisa la explicación abajo.',
    'Buen intento: ya guardé este ejercicio en tu Cuaderno de Repaso para que lo domines.',
  ],
  'practice-victory': [
    '¡Gran trabajo terminando esta práctica! Ya estás más cerca de la siguiente parada.',
    '¡Felicidades! Tu oído y tu gramática acaban de subir de nivel.',
  ],
}

export function resolveMiguelFrame(mode: MiguelMode, tick: number): MiguelPoseId {
  const { frames } = MIGUEL_SEQUENCES[mode]
  const safeTick = Number.isFinite(tick) && tick >= 0 ? Math.floor(tick) : 0
  return frames[safeTick % frames.length]
}

export function getMiguelTip(mode: MiguelMode, stepIndex = 0): string {
  const tips = MIGUEL_TIPS[mode]
  const safeIndex = Number.isFinite(stepIndex) && stepIndex >= 0 ? Math.floor(stepIndex) : 0
  return tips[safeIndex % tips.length]
}
