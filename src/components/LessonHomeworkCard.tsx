import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { evaluateHomeworkSubmission, getHomeworkForLesson } from '../data/lesson-homework'
import type { HomeworkEvaluation } from '../data/lesson-homework'
import type { LessonHomeworkRecord, LessonStopId } from '../data/story-logic'
import { playCourseSound } from '../course-audio'

type LessonHomeworkCardProps = {
  lessonId: LessonStopId
  savedRecord?: LessonHomeworkRecord
  sound: boolean
  onSubmitHomework: (record: LessonHomeworkRecord) => void
  onEvaluationChange?: (evaluation: HomeworkEvaluation | null) => void
}

export function LessonHomeworkCard({
  lessonId,
  savedRecord,
  sound,
  onSubmitHomework,
  onEvaluationChange,
}: LessonHomeworkCardProps) {
  const homework = useMemo(() => getHomeworkForLesson(lessonId), [lessonId])
  const [expanded, setExpanded] = useState(() => Boolean(savedRecord))
  const [answers, setAnswers] = useState<string[]>(() =>
    (homework?.tasks ?? []).map((_, idx) => savedRecord?.answers[idx] ?? ''),
  )
  const [evaluation, setEvaluation] = useState<HomeworkEvaluation | null>(() =>
    homework && savedRecord ? evaluateHomeworkSubmission(homework, savedRecord.answers) : null,
  )
  const [showModels, setShowModels] = useState(false)
  const [formNotice, setFormNotice] = useState('')

  useEffect(() => {
    const initialAnswers = (homework?.tasks ?? []).map((_, idx) => savedRecord?.answers[idx] ?? '')
    setAnswers(initialAnswers)
    const nextEval = homework && savedRecord ? evaluateHomeworkSubmission(homework, savedRecord.answers) : null
    setEvaluation(nextEval)
    setShowModels(false)
    setFormNotice('')
    onEvaluationChange?.(nextEval)
  }, [homework, lessonId])

  if (!homework) return null
  const activeHomework = homework

  const hasAnyInput = answers.some((val) => val.trim().length > 0)

  function handleChange(index: number, value: string) {
    setAnswers((current) => current.map((item, idx) => (idx === index ? value : item)))
    if (formNotice) setFormNotice('')
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!hasAnyInput) {
      setFormNotice('Escribe al menos una respuesta en inglés antes de verificar tu tarea.')
      return
    }
    const result = evaluateHomeworkSubmission(activeHomework, answers)
    setEvaluation(result)
    setFormNotice('')
    onEvaluationChange?.(result)
    playCourseSound(result.perfect || result.correct >= Math.ceil(result.total / 2) ? 'correct' : 'wrong', sound)
    onSubmitHomework({
      answers: [...answers],
      correct: result.correct,
      total: result.total,
      submittedAt: new Date().toISOString(),
    })
  }

  function handleReset() {
    setAnswers(activeHomework.tasks.map(() => ''))
    setEvaluation(null)
    setShowModels(false)
    setFormNotice('')
    onEvaluationChange?.(null)
  }

  const statusBadge = evaluation
    ? evaluation.perfect
      ? `✓ Entregada · ${evaluation.correct}/${evaluation.total}`
      : `Revisada · ${evaluation.correct}/${evaluation.total}`
    : 'Al final del video'

  return (
    <section
      className={`course-homework${evaluation?.perfect ? ' is-perfect' : ''}`}
      aria-labelledby="course-homework-title"
    >
      <div className="course-homework-header">
        <div className="course-homework-heading">
          <p className="course-homework-kicker">Tarea de la clase · {statusBadge}</p>
          <h2 id="course-homework-title">{homework.title}</h2>
        </div>
        <button
          type="button"
          className="course-secondary course-homework-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? 'Ocultar tarea' : 'Abrir tarea'}
        </button>
      </div>

      {expanded && (
        <div className="course-homework-body">
          <p className="course-homework-instructions">{homework.instructions}</p>
          <p className="course-homework-tip">{homework.videoTip}</p>

          <form className="course-homework-form" onSubmit={handleSubmit} noValidate>
            <ol className="course-homework-list">
              {homework.tasks.map((task, idx) => {
                const taskResult = evaluation?.results[idx]
                const inputId = `hw-input-${task.id}`
                return (
                  <li
                    key={task.id}
                    className={`course-homework-item${taskResult ? ` is-${taskResult.status}` : ''}`}
                  >
                    <label className="course-homework-label" htmlFor={inputId}>
                      <span className="course-homework-prompt">{task.promptEs}</span>
                      {task.hint && <small className="course-homework-hint">{task.hint}</small>}
                    </label>
                    <div className="course-homework-input-row">
                      <input
                        id={inputId}
                        type="text"
                        lang="en"
                        autoComplete="off"
                        className="course-homework-input"
                        placeholder={task.placeholder}
                        value={answers[idx] ?? ''}
                        onChange={(event) => handleChange(idx, event.target.value)}
                      />
                      {taskResult && (
                        <span className={`course-homework-badge is-${taskResult.status}`} role="status">
                          {taskResult.status === 'correct'
                            ? '✓ Bien'
                            : taskResult.status === 'almost'
                              ? '~ Casi'
                              : '✕ Revisar'}
                        </span>
                      )}
                    </div>

                    {(taskResult || showModels) && (
                      <div className="course-homework-solution">
                        {taskResult && taskResult.status !== 'correct' && (
                          <p className="course-homework-model">
                            Respuesta modelo: <strong lang="en">{task.modelAnswer}</strong>
                          </p>
                        )}
                        {showModels && (!taskResult || taskResult.status === 'correct') && (
                          <p className="course-homework-model">
                            Respuesta modelo: <strong lang="en">{task.modelAnswer}</strong>
                          </p>
                        )}
                        <p className="course-homework-explain">{task.explanation}</p>
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>

            {formNotice && (
              <p className="course-homework-notice" role="alert">
                {formNotice}
              </p>
            )}

            {evaluation && (
              <div className="course-homework-summary" data-perfect={evaluation.perfect} role="status">
                <strong>
                  {evaluation.perfect
                    ? `¡Tarea perfecta! ${evaluation.correct}/${evaluation.total} respuestas correctas.`
                    : `Resultado de tu entrega: ${evaluation.correct}/${evaluation.total} correctas${
                        evaluation.almost > 0 ? ` · ${evaluation.almost} casi perfecta(s)` : ''
                      }.`}
                </strong>
                <span>
                  {evaluation.perfect
                    ? 'Tu entrega quedó guardada. ¡Excelente trabajo en clase!'
                    : 'Compara tus frases con la respuesta modelo y corrige las que falten para sacar el 100%.'}
                </span>
              </div>
            )}

            <div className="course-actions course-homework-actions">
              <button type="submit" className="course-primary">
                {evaluation ? 'Volver a verificar tarea' : 'Verificar y entregar tarea'}
              </button>
              <button
                type="button"
                className="course-secondary"
                aria-pressed={showModels}
                onClick={() => setShowModels((current) => !current)}
              >
                {showModels ? 'Ocultar respuestas modelo' : 'Ver respuestas modelo'}
              </button>
              {evaluation && (
                <button type="button" className="course-secondary" onClick={handleReset}>
                  Limpiar tarea
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
