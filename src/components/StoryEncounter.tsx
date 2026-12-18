import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { class1LessonArt } from '../data/story-assets'
import {
  courseQuestions,
  findStage,
  findStop,
  getStopLockReason,
  highestUnlockedStage,
  isCourseAnswerCorrect,
  isLessonWatched,
  isStageCompleted,
  isStopUnlocked,
  markLessonWatched,
  nextStopInStage,
  recordMistake,
  resolveMistake,
  storyLessons,
} from '../data/story-logic'
import type {
  CourseProgress,
  LessonStopId,
  PracticeProgress,
  PracticeStopId,
  StageId,
  StoryQuestion,
  StoryStopId,
} from '../data/story-logic'
import { playCourseSound } from '../course-audio'
import { PixelNpcPortrait, resolveNpcProfile } from './PixelNpcPortrait'
import { MiguelCoach } from './MiguelCoach'
import { LessonHomeworkCard } from './LessonHomeworkCard'
import type { HomeworkEvaluation } from '../data/lesson-homework'

type EncounterBaseProps = {
  progress: CourseProgress
  updateCourse: (update: (current: CourseProgress) => CourseProgress) => void
  go: (route: string) => void
  onTravelStage: (stageId: StageId) => void
  sound: boolean
  videoMuted: boolean
  onToggleVideoMuted: () => void
  onCelebrateGraduation?: (title: string) => void
}

const stopRoute = (stop: StoryStopId) => `#/course/${stop}`

function LockedEncounter({
  title,
  reason,
  progress,
  onTravelStage,
  sound,
}: {
  title: string
  reason: string
  progress: CourseProgress
  onTravelStage: (stageId: StageId) => void
  sound: boolean
}) {
  const activeStage = findStage(highestUnlockedStage(progress))
  return (
    <section className="course-panel course-practice course-locked-panel" aria-labelledby="course-locked-title">
      <div className="course-briefing-card">
        <MiguelCoach variant="welcome" mode="practice-wrong" sound={sound} />
        <div>
          <p className="course-kicker">Parada bloqueada · Sigue el orden del curso</p>
          <h1 id="course-locked-title">{title}</h1>
          <p>{reason}</p>
          <div className="course-actions">
            <button
              type="button"
              className="course-primary"
              onClick={() => onTravelStage(activeStage.id)}
            >
              Ir a mi etapa actual ({activeStage.name}) <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function LessonEncounter({
  id,
  progress,
  updateCourse,
  go,
  onTravelStage,
  sound,
  videoMuted,
  onToggleVideoMuted,
}: EncounterBaseProps & { id: LessonStopId }) {
  const lesson = storyLessons[id]
  const stop = findStop(id)
  const unlocked = isStopUnlocked(progress, id)
  const [homeworkEval, setHomeworkEval] = useState<HomeworkEvaluation | null>(null)

  if (!unlocked) {
    return (
      <LockedEncounter
        title={`${lesson.badgeLabel} · ${lesson.title}`}
        reason={getStopLockReason(progress, id) ?? 'Completa primero la etapa anterior para abrir esta clase.'}
        progress={progress}
        onTravelStage={onTravelStage}
        sound={sound}
      />
    )
  }

  const watched = isLessonWatched(progress, id)
  const youtubeUrl = `https://www.youtube.com/watch?v=${lesson.videoId}`
  const nextStop = findStop(lesson.nextStopId)
  const savedHomework = progress.homeworks?.[id]

  function completeLesson() {
    updateCourse((current) => markLessonWatched(current, id))
    go(stopRoute(lesson.nextStopId))
  }

  const isAudiobook = lesson.format === 'audiobook'
  const miguelLessonMode = homeworkEval
    ? homeworkEval.perfect
      ? 'practice-correct'
      : 'practice-wrong'
    : isAudiobook
      ? 'audiobook'
      : 'lesson'
  const miguelLessonMessage = homeworkEval
    ? homeworkEval.perfect
      ? '¡Tarea entregada al 100%! Dominaste la clase de hoy.'
      : `Llevas ${homeworkEval.correct}/${homeworkEval.total} en la tarea. Revisa la respuesta modelo y corrige los detalles.`
    : (stop.npcGreeting ?? lesson.introQuote)

  return (
    <section
      className={`course-panel course-lesson${isAudiobook ? ' course-audiobook' : ''}`}
      aria-labelledby="course-lesson-title"
    >
      <div className="course-lesson-header">
        <p className="course-kicker">
          {lesson.cityName} · {lesson.placeName} · {lesson.badgeLabel}
          {lesson.durationLabel ? ` · ${lesson.durationLabel}` : ''}
        </p>
        <h1 id="course-lesson-title">{lesson.title}</h1>
      </div>

      <div className="course-lesson-grid">
        <div className="course-video-column">
          <iframe
            key={`${lesson.videoId}-${videoMuted ? 'muted' : 'sound'}`}
            className="course-video"
            title={`${lesson.badgeLabel} · ${lesson.title} · Soy Miguel Idiomas`}
            src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}?cc_load_policy=1&cc_lang_pref=es&hl=es&mute=${videoMuted ? 1 : 0}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />

          <div className="course-actions course-lesson-actions">
            <button type="button" className="course-primary" onClick={completeLesson}>
              {watched
                ? `Continuar a ${nextStop.name}`
                : isAudiobook
                  ? 'Marcar audiolibro escuchado'
                  : 'Marcar como vista y continuar'}{' '}
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="course-secondary"
              data-sound-toggle
              aria-pressed={videoMuted}
              onClick={onToggleVideoMuted}
            >
              {videoMuted ? '🔇 Video silenciado' : '🔊 Silenciar video'}
            </button>
            <a className="course-secondary" href={youtubeUrl} target="_blank" rel="noreferrer">
              Abrir en YouTube ↗
            </a>
            <button
              type="button"
              className="course-secondary"
              onClick={() => go(`${lesson.reference.route}${lesson.reference.route.includes('?') ? '&' : '?'}course=${id}`)}
            >
              {lesson.reference.label} ↗
            </button>
          </div>

          <LessonHomeworkCard
            lessonId={id}
            savedRecord={savedHomework}
            sound={sound}
            onEvaluationChange={setHomeworkEval}
            onSubmitHomework={(record) => {
              updateCourse((current) => ({
                ...current,
                homeworks: {
                  ...(current.homeworks ?? {}),
                  [id]: record,
                },
              }))
            }}
          />
        </div>

        <aside className="course-topics" aria-label={isAudiobook ? 'Guía de listening' : 'Temas de la clase'}>
          <h2>{isAudiobook ? 'Guía de listening' : 'Qué vas a aprender'}</h2>
          <MiguelCoach
            variant="lesson"
            mode={miguelLessonMode}
            message={miguelLessonMessage}
            sound={sound}
            seedIndex={lesson.number}
          />
          <ul className="course-topic-list">
            {lesson.topics.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          {id === 'class-1' && (
            <img
              className="course-lesson-art"
              src={class1LessonArt}
              alt="Ana y Leo se encuentran en el instituto"
              referrerPolicy="no-referrer"
            />
          )}
        </aside>
      </div>
    </section>
  )
}

function ExerciseInput({
  question,
  answer,
  submit,
}: {
  question: StoryQuestion
  answer?: string
  submit: (answer: string) => void
}) {
  const [input, setInput] = useState('')
  const [ordered, setOrdered] = useState<number[]>([])
  const hasAnswer = answer !== undefined

  function handleCheck(event: FormEvent) {
    event.preventDefault()
    const response =
      question.kind === 'order' ? ordered.map((idx) => question.options[idx]).join(' ') : input.trim()
    if (response && !hasAnswer) submit(response)
  }

  if (question.kind === 'choice') {
    return (
      <div className="course-options">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            className="course-option"
            onClick={() => submit(option)}
            disabled={hasAnswer}
            data-answer={
              answer === option
                ? isCourseAnswerCorrect(question, option)
                  ? 'correct'
                  : 'wrong'
                : undefined
            }
            lang="en"
          >
            {option}
          </button>
        ))}
      </div>
    )
  }

  if (hasAnswer) return <p className="course-answer" lang="en">{answer}</p>

  return (
    <form onSubmit={handleCheck}>
      {question.kind === 'order' ? (
        <>
          <p className="course-answer" aria-live="polite" lang={ordered.length ? 'en' : 'es'}>
            {ordered.map((idx) => question.options[idx]).join(' ') || 'Selecciona las palabras en orden.'}
          </p>
          <div className="course-options">
            {question.options.map((word, idx) => (
              <button
                key={`${word}-${idx}`}
                type="button"
                className="course-option"
                lang="en"
                disabled={ordered.includes(idx)}
                onClick={() => setOrdered((indices) => [...indices, idx])}
              >
                {word}
              </button>
            ))}
            <button
              type="button"
              className="course-secondary"
              disabled={!ordered.length}
              onClick={() => setOrdered((indices) => indices.slice(0, -1))}
            >
              Deshacer
            </button>
          </div>
        </>
      ) : (
        <label className="course-answer-input">
          Tu respuesta
          <input
            name="answer"
            type="text"
            lang="en"
            autoComplete="off"
            placeholder={question.kind === 'input' ? (question.placeholder ?? 'Escribe tu respuesta en inglés') : undefined}
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
        </label>
      )}
      <button
        className="course-primary"
        type="submit"
        disabled={question.kind === 'order' ? ordered.length !== question.options.length : !input.trim()}
      >
        Comprobar
      </button>
    </form>
  )
}

export function PracticeEncounter({
  id,
  progress,
  updateCourse,
  go,
  onTravelStage,
  sound,
  onCelebrateGraduation,
}: EncounterBaseProps & { id: PracticeStopId }) {
  const stop = findStop(id)
  const stage = findStage(stop.stageId)
  const unlocked = isStopUnlocked(progress, id)
  const npcProfile = resolveNpcProfile({
    cityId: stage.cityId,
    placeName: stop.name,
    npcName: stop.npcName,
    npcRole: stop.npcRole,
    npcGreeting: stop.npcGreeting,
  })

  const practice = progress.practices[id] ?? {}
  const questions = courseQuestions[id]
  const { draft, last, best, skipped } = practice

  const headingRef = useRef<HTMLHeadingElement>(null)
  const resultTitleRef = useRef<HTMLHeadingElement>(null)
  const advanceButtonRef = useRef<HTMLButtonElement>(null)

  const answered = draft !== undefined && draft.answers.length > draft.index
  const index = draft?.index

  useEffect(() => {
    if (unlocked && index !== undefined) headingRef.current?.focus()
  }, [index, unlocked])
  useEffect(() => {
    if (unlocked && answered) advanceButtonRef.current?.focus()
  }, [answered, unlocked])
  useEffect(() => {
    if (unlocked && last && !draft) resultTitleRef.current?.focus()
  }, [draft, last, unlocked])

  if (!unlocked) {
    return (
      <LockedEncounter
        title={`${stop.kind} · ${stop.title}`}
        reason={getStopLockReason(progress, id) ?? 'Mira primero la clase de esta etapa para desbloquear esta práctica.'}
        progress={progress}
        onTravelStage={onTravelStage}
        sound={sound}
      />
    )
  }

  function updatePractice(update: (current: PracticeProgress) => PracticeProgress) {
    updateCourse((current) => ({
      ...current,
      practices: { ...current.practices, [id]: update(current.practices[id] ?? {}) },
    }))
  }

  function continueRoute(nextProgress: CourseProgress) {
    const nextStopId = nextStopInStage(nextProgress, stop.stageId)
    const nextStop = findStop(nextStopId)
    if (nextStop.activity === 'portal') {
      // Return to the animated scene so the player sees their unlocked portal door glowing!
      onTravelStage(stop.stageId)
    } else {
      go(stopRoute(nextStopId))
    }
  }

  function skip() {
    const nextProgress: CourseProgress = {
      ...progress,
      practices: { ...progress.practices, [id]: { ...practice, skipped: true, draft: undefined } },
    }
    updatePractice((current) => ({ ...current, skipped: true, draft: undefined }))
    continueRoute(nextProgress)
  }

  const startActions = (
    <div className="course-actions">
      <button
        type="button"
        className="course-primary"
        onClick={() => updatePractice((current) => ({ ...current, draft: { index: 0, answers: [] } }))}
      >
        {last ? 'Reintentar' : 'Iniciar'}
      </button>
      {!last && (
        <button type="button" className="course-secondary" onClick={skip}>
          Saltar
        </button>
      )}
    </div>
  )

  if (!draft) {
    return (
      <section className={`course-panel course-practice${last ? ' course-result' : ''}`}>
        <p className="course-kicker">
          {stage.name} · {stop.kind} · {stop.name}
        </p>
        <h1 ref={resultTitleRef} tabIndex={-1}>{stop.title}</h1>
        <div className="course-companions-row">
          <div className="course-npc-card">
            <PixelNpcPortrait
              profile={npcProfile}
              mood={last ? (last.correct === questions.length ? 'happy' : 'hint') : 'neutral'}
            />
            <div className="course-npc-bubble">
              <p className="course-npc-meta">
                <strong>{npcProfile.name}</strong> · {npcProfile.role}
              </p>
              <p className="course-npc-speech">
                «{last
                  ? last.correct === questions.length
                    ? 'Awesome job! Tu respuesta sonó muy natural.'
                    : 'Buen intento. Guardé cualquier fallo en tu Cuaderno de Repaso para practicarlo luego.'
                  : npcProfile.greeting}»
              </p>
            </div>
          </div>
          <MiguelCoach
            variant="practice"
            mode={last ? (last.correct === questions.length ? 'practice-victory' : 'practice-wrong') : 'practice-ready'}
            sound={sound}
            seedIndex={questions.length}
          />
        </div>
        {last ? (
          <>
            <p className="course-status" role="status">
              {last.correct}/{questions.length} aciertos · Mejor resultado {best?.correct ?? last.correct}/{questions.length}
            </p>
            <p>
              {last.correct === questions.length
                ? 'Respondiste bien todos los ejercicios.'
                : 'Puedes reintentar y aplicar las correcciones.'}{' '}
              Tu recorrido continúa.
            </p>
            <div className="course-actions">
              <button
                type="button"
                className="course-primary"
                onClick={() => continueRoute(progress)}
              >
                Continuar recorrido <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="course-secondary"
                onClick={() => updatePractice((current) => ({ ...current, draft: { index: 0, answers: [] } }))}
              >
                Reintentar
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              {stop.detail}{' '}
              {skipped
                ? 'La omitiste antes. Puedes hacerla ahora.'
                : `${questions.length} ejercicios`}
            </p>
            {startActions}
          </>
        )}
      </section>
    )
  }

  const question = questions[draft.index]
  const answer = draft.answers[draft.index]
  const correct = answered && isCourseAnswerCorrect(question, answer)

  function advance() {
    if (!draft || !answered) return
    if (draft.index + 1 < questions.length) {
      updatePractice((current) => ({ ...current, draft: { ...draft, index: draft.index + 1 } }))
      return
    }
    const result = {
      id: globalThis.crypto?.randomUUID?.() ?? `${id}-${Date.now()}`,
      at: new Date().toISOString(),
      correct: questions.filter((item, offset) => isCourseAnswerCorrect(item, draft.answers[offset])).length,
    }
    const nextProgress: CourseProgress = {
      ...progress,
      practices: {
        ...progress.practices,
        [id]: {
          ...practice,
          draft: undefined,
          last: result,
          best: !practice.best || result.correct > practice.best.correct ? result : practice.best,
        },
      },
    }
    updatePractice((current) => ({
      ...current,
      draft: undefined,
      last: result,
      best: !current.best || result.correct > current.best.correct ? result : current.best,
    }))
    if (
      onCelebrateGraduation &&
      (stop.stageId === 'sydney-opera' ||
        stop.stageId === 'singapore-gardens' ||
        stop.stageId === 'hongkong-peak') &&
      isStageCompleted(nextProgress, stop.stageId)
    ) {
      onCelebrateGraduation(
        stop.stageId === 'hongkong-peak'
          ? '¡Graduación Global · 16 Ciudades Completadas!'
          : stop.stageId === 'singapore-gardens'
            ? '¡Graduación Maestra · Singapur Completado!'
            : '¡Graduación del Curso Básico · Ópera de Sídney!',
      )
    }
  }

  const refUrl = `${question.reference.route}${question.reference.route.includes('?') ? '&' : '?'}course=${id}`

  return (
    <section className="course-panel course-practice">
      <p className="course-kicker">
        {stop.kind} · {draft.index + 1} de {questions.length}
        {question.speaker ? ` · ${question.speaker}` : ''}
        {question.contextLine ? ` (${question.contextLine})` : ''}
      </p>
      <div className="course-companions-row course-companions-row--active">
        <div className="course-npc-card course-npc-card--compact">
          <PixelNpcPortrait
            profile={npcProfile}
            mood={answered ? (correct ? 'happy' : 'hint') : 'neutral'}
          />
          <div className="course-npc-bubble">
            <p className="course-npc-meta">
              <strong>{question.speaker ?? npcProfile.name}</strong> · {npcProfile.role}
            </p>
            <p className="course-npc-speech">
              {answered
                ? correct
                  ? '«Spot on! Excelente respuesta en inglés.»'
                  : '«No te preocupes, lo guardé en tu Cuaderno de Repaso en la Mochila.»'
                : `«${question.contextLine ? `${question.contextLine} — ` : ''}${stop.title}»`}
            </p>
          </div>
        </div>
        <MiguelCoach
          variant="practice"
          mode={answered ? (correct ? 'practice-correct' : 'practice-wrong') : 'practice-active'}
          sound={sound}
          seedIndex={draft.index}
        />
      </div>
      <h1>{stop.title}</h1>
      <h2 ref={headingRef} tabIndex={-1} lang={question.kind === 'choice' ? 'en' : 'es'}>
        {question.prompt}
      </h2>

      <ExerciseInput
        key={question.id}
        question={question}
        answer={answer}
        submit={(response) => {
          if (answered) return
          const isRight = isCourseAnswerCorrect(question, response)
          playCourseSound(isRight ? 'correct' : 'wrong', sound)
          updateCourse((current) => {
            const entry = current.practices[id]
            if (!entry?.draft || entry.draft.index !== draft.index || entry.draft.answers.length > draft.index) {
              return current
            }
            const withAnswer: CourseProgress = {
              ...current,
              practices: {
                ...current.practices,
                [id]: {
                  ...entry,
                  draft: { ...entry.draft, answers: [...entry.draft.answers, response] },
                },
              },
            }
            return isRight ? resolveMistake(withAnswer, question.id) : recordMistake(withAnswer, question.id)
          })
        }}
      />

      {answered && (
        <div className="course-feedback" data-correct={correct} role="status">
          <strong>{correct ? 'Correcto' : 'Revisa la respuesta'}</strong>
          <p>{question.explanation}</p>
          {!correct && (
            <p>
              Respuesta: <strong lang="en">{question.answers[0]}</strong>
            </p>
          )}
        </div>
      )}

      <div className="course-actions">
        {answered && (
          <button ref={advanceButtonRef} type="button" className="course-primary" onClick={advance}>
            {draft.index + 1 === questions.length ? 'Ver resultado' : 'Siguiente ejercicio'}
          </button>
        )}
        <button type="button" className="course-secondary" onClick={() => go(refUrl)}>
          {question.reference.label} ↗
        </button>
        {!last && (
          <button type="button" className="course-secondary" onClick={skip}>
            Saltar práctica
          </button>
        )}
      </div>
    </section>
  )
}
