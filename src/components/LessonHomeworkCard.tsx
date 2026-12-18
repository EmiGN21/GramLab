import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  HOMEWORK_CATEGORY_LABELS,
  evaluateHomeworkSubmission,
  getHomeworkForLesson,
} from '../data/lesson-homework'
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
  const [showSlides, setShowSlides] = useState(false)
  const [formNotice, setFormNotice] = useState('')
  const onEvaluationChangeRef = useRef(onEvaluationChange)
  onEvaluationChangeRef.current = onEvaluationChange

  const savedKey = savedRecord
    ? `${savedRecord.submittedAt}|${savedRecord.answers.join('\u0000')}`
    : ''

  useEffect(() => {
    const initialAnswers = (homework?.tasks ?? []).map((_, idx) => savedRecord?.answers[idx] ?? '')
    setAnswers(initialAnswers)
    const nextEval = homework && savedRecord ? evaluateHomeworkSubmission(homework, savedRecord.answers) : null
    setEvaluation(nextEval)
    setExpanded(Boolean(savedRecord))
    setShowModels(false)
    setShowSlides(false)
    setFormNotice('')
    onEvaluationChangeRef.current?.(nextEval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [homework, lessonId, savedKey])

  if (!homework) return null
  const activeHomework = homework

  const allSelfCheck = activeHomework.tasks.every((task) => task.verificationMode === 'self-check')
  const hasWrittenTasks = !allSelfCheck
  const hasSlides = Boolean(activeHomework.slideImages && activeHomework.slideImages.length > 0)
  const hasAnyInput = answers.some((val) => val.trim().length > 0)
  const categoryLabel = HOMEWORK_CATEGORY_LABELS[activeHomework.category]

  function handleChange(index: number, value: string) {
    setAnswers((current) => current.map((item, idx) => (idx === index ? value : item)))
    if (formNotice) setFormNotice('')
  }

  function handleToggleCheck(index: number, checked: boolean) {
    setAnswers((current) => current.map((item, idx) => (idx === index ? (checked ? 'done' : '') : item)))
    if (formNotice) setFormNotice('')
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!hasAnyInput) {
      setFormNotice(
        allSelfCheck
          ? 'Marca la casilla de confirmación antes de guardar esta consigna.'
          : 'Escribe al menos una respuesta o marca un paso antes de verificar tu tarea.',
      )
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

  const timeTag = activeHomework.videoTimestamp ? `Min ${activeHomework.videoTimestamp}` : 'Al cierre del video'
  const statusBadge = evaluation
    ? evaluation.perfect
      ? allSelfCheck
        ? '✓ Completada'
        : `✓ Entregada · ${evaluation.correct}/${evaluation.total}`
      : `Revisada · ${evaluation.correct}/${evaluation.total}`
    : timeTag

  return (
    <section
      className={`course-homework is-cat-${activeHomework.category}${evaluation?.perfect ? ' is-perfect' : ''}`}
      aria-labelledby="course-homework-title"
      data-homework-category={activeHomework.category}
    >
      <div className="course-homework-header">
        <div className="course-homework-heading">
          <p className="course-homework-kicker">
            {categoryLabel} · {statusBadge}
          </p>
          <h2 id="course-homework-title">{activeHomework.title}</h2>
        </div>
        <button
          type="button"
          className="course-secondary course-homework-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? 'Ocultar tarea' : allSelfCheck ? 'Abrir consigna' : 'Abrir tarea'}
        </button>
      </div>

      {expanded && (
        <div className="course-homework-body">
          <p className="course-homework-instructions">{activeHomework.instructions}</p>
          <p className="course-homework-tip">{activeHomework.videoTip}</p>

          {activeHomework.auditNote && (
            <p className="course-homework-audit" role="note">
              <strong>Nota de revisión:</strong> {activeHomework.auditNote}
            </p>
          )}

          {(hasSlides || activeHomework.videoMomentUrl) && (
            <div className="course-homework-slide-wrap">
              <div className="course-homework-media-bar">
                {hasSlides && (
                  <button
                    type="button"
                    className="course-secondary course-homework-slide-btn"
                    aria-expanded={showSlides}
                    onClick={() => setShowSlides((open) => !open)}
                  >
                    {showSlides
                      ? 'Ocultar captura original del video'
                      : `Ver captura original del video (${activeHomework.slideImages!.length})`}
                  </button>
                )}
                {activeHomework.videoMomentUrl && (
                  <a
                    className="course-secondary course-homework-slide-btn"
                    href={activeHomework.videoMomentUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {activeHomework.videoMomentLabel ?? 'Ver momento en YouTube'} ↗
                  </a>
                )}
              </div>
              {hasSlides && showSlides && (
                <div className="course-homework-slide-grid">
                  {activeHomework.slideImages!.map((slide) => (
                    <figure key={slide.src} className="course-homework-slide-figure">
                      <img
                        src={slide.src}
                        alt={`${activeHomework.title} — ${slide.caption}`}
                        className="course-homework-slide-img"
                        loading="lazy"
                      />
                      <figcaption>{slide.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeHomework.referenceList && activeHomework.referenceList.length > 0 && (
            <dl className="course-homework-ref-list" aria-label="Material de referencia de la tarea">
              {activeHomework.referenceList.map((item) => (
                <div key={item.label} className="course-homework-ref-row">
                  <dt>{item.label}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          )}

          <form className="course-homework-form" onSubmit={handleSubmit} noValidate>
            <ol className="course-homework-list">
              {activeHomework.tasks.map((task, idx) => {
                const mode = task.verificationMode ?? 'exact'
                const taskResult = evaluation?.results[idx]
                const inputId = `hw-input-${task.id}`
                const lang = task.inputLang ?? 'en'

                if (mode === 'self-check') {
                  const isChecked = answers[idx] === 'done'
                  return (
                    <li
                      key={task.id}
                      className={`course-homework-item is-self-check${taskResult ? ` is-${taskResult.status}` : ''}`}
                    >
                      <label className="course-homework-check-label" htmlFor={inputId}>
                        <input
                          id={inputId}
                          type="checkbox"
                          className="course-homework-checkbox"
                          checked={isChecked}
                          onChange={(event) => handleToggleCheck(idx, event.target.checked)}
                        />
                        <span className="course-homework-prompt">{task.promptEs}</span>
                        {taskResult && (
                          <span className={`course-homework-badge is-${taskResult.status}`} role="status">
                            {taskResult.status === 'correct' ? '✓ Listo' : 'Pendiente'}
                          </span>
                        )}
                      </label>
                      {(taskResult || showModels) && (
                        <div className="course-homework-solution">
                          <p className="course-homework-explain">{task.explanation}</p>
                        </div>
                      )}
                    </li>
                  )
                }

                return (
                  <li
                    key={task.id}
                    className={`course-homework-item${taskResult ? ` is-${taskResult.status}` : ''}`}
                  >
                    <label className="course-homework-label" htmlFor={inputId}>
                      <span className="course-homework-prompt">
                        {task.promptEs}
                        {mode === 'keyword' && (
                          <span className="course-homework-mode-tag"> · Respuesta libre guiada</span>
                        )}
                      </span>
                      {task.hint && <small className="course-homework-hint">{task.hint}</small>}
                    </label>
                    <div className="course-homework-input-row">
                      <input
                        id={inputId}
                        type="text"
                        lang={lang}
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
                            Respuesta modelo: <strong lang={lang}>{task.modelAnswer}</strong>
                          </p>
                        )}
                        {showModels && (!taskResult || taskResult.status === 'correct') && (
                          <p className="course-homework-model">
                            Respuesta modelo: <strong lang={lang}>{task.modelAnswer}</strong>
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
                    ? allSelfCheck
                      ? '¡Consigna completada y guardada!'
                      : `¡Tarea perfecta! ${evaluation.correct}/${evaluation.total} respuestas correctas.`
                    : `Resultado de tu entrega: ${evaluation.correct}/${evaluation.total} correctas${
                        evaluation.almost > 0 ? ` · ${evaluation.almost} casi perfecta(s)` : ''
                      }.`}
                </strong>
                <span>
                  {evaluation.perfect
                    ? 'Tu entrega quedó guardada. ¡Excelente trabajo en clase!'
                    : 'Compara tus respuestas con la guía modelo y corrige las que falten para sacar el 100%.'}
                </span>
              </div>
            )}

            <div className="course-actions course-homework-actions">
              <button type="submit" className="course-primary">
                {allSelfCheck
                  ? evaluation
                    ? 'Actualizar confirmación'
                    : 'Marcar como completada'
                  : evaluation
                    ? 'Volver a verificar tarea'
                    : 'Verificar y entregar tarea'}
              </button>
              {hasWrittenTasks && (
                <button
                  type="button"
                  className="course-secondary"
                  aria-pressed={showModels}
                  onClick={() => setShowModels((current) => !current)}
                >
                  {showModels ? 'Ocultar respuestas modelo' : 'Ver respuestas modelo'}
                </button>
              )}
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
