import { useEffect, useState } from 'react'
import { avatarSprites, miguelSprite } from '../data/story-assets'
import { getGraduationStatus } from '../data/story-logic'
import type { CourseProgress } from '../data/story-logic'
import { getPackStats } from '../data/pack-inventory'

type GraduationModalProps = {
  open: boolean
  progress: CourseProgress
  onClose: () => void
  onUpdateStudentName: (name: string) => void
  celebrationTitle?: string
}

function downloadDiplomaPng({
  studentName,
  tierTitle,
  tierSubtitle,
  stats,
  packEarned,
  packTotal,
}: {
  studentName: string
  tierTitle: string
  tierSubtitle: string
  stats: ReturnType<typeof getGraduationStatus>
  packEarned: number
  packTotal: number
}) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 760
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Deep nocturnal pixel-art parchment background
  ctx.fillStyle = '#120d26'
  ctx.fillRect(0, 0, 1200, 760)

  // Subtle woven grid lines
  ctx.strokeStyle = 'rgba(138, 118, 206, 0.14)'
  ctx.lineWidth = 1
  for (let x = 24; x < 1200; x += 24) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 760)
    ctx.stroke()
  }
  for (let y = 24; y < 760; y += 24) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(1200, y)
    ctx.stroke()
  }

  // Outer & inner golden borders
  ctx.strokeStyle = '#d9a441'
  ctx.lineWidth = 8
  ctx.strokeRect(28, 28, 1144, 704)
  ctx.strokeStyle = '#6c5a9e'
  ctx.lineWidth = 3
  ctx.strokeRect(46, 46, 1108, 668)

  // Corner gold pixels
  ctx.fillStyle = '#ffd166'
  for (const [cx, cy] of [
    [24, 24],
    [1156, 24],
    [24, 716],
    [1156, 716],
  ]) {
    ctx.fillRect(cx, cy, 20, 20)
  }

  // Header
  ctx.textAlign = 'center'
  ctx.fillStyle = '#7ef2d2'
  ctx.font = 'bold 20px monospace'
  ctx.fillText('GRAMLAB · SOY MIGUEL IDIOMAS · MODO HISTORIA', 600, 110)

  ctx.fillStyle = '#ffd978'
  ctx.font = 'bold 46px monospace'
  ctx.fillText(tierTitle.toUpperCase(), 600, 174)

  ctx.fillStyle = '#c9c1e8'
  ctx.font = '22px sans-serif'
  ctx.fillText(tierSubtitle, 600, 218)

  // Recipient block
  ctx.fillStyle = '#9f94c4'
  ctx.font = '18px monospace'
  ctx.fillText('OTORGADO A', 600, 290)

  ctx.fillStyle = '#fff9eb'
  ctx.font = 'bold 54px sans-serif'
  ctx.fillText(studentName || 'Viajero de GramLab', 600, 358)

  ctx.strokeStyle = '#d9a441'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(300, 382)
  ctx.lineTo(900, 382)
  ctx.stroke()

  // Live course metrics grid
  const metrics = [
    ['CIUDADES', `${stats.citiesCompleted} / ${stats.totalCities}`],
    ['ETAPAS', `${stats.stagesCompleted} / ${stats.totalStages}`],
    ['CLASES', `${stats.lessonsWatched} / ${stats.totalLessons}`],
    ['MOCHILA', `${packEarned} / ${packTotal}`],
  ]

  metrics.forEach(([label, value], idx) => {
    const x = 160 + idx * 235
    ctx.fillStyle = '#1d1638'
    ctx.fillRect(x, 430, 205, 112)
    ctx.strokeStyle = '#5e4b91'
    ctx.lineWidth = 2
    ctx.strokeRect(x, 430, 205, 112)

    ctx.fillStyle = '#a79ccf'
    ctx.font = 'bold 16px monospace'
    ctx.fillText(label, x + 102, 468)

    ctx.fillStyle = '#ffd978'
    ctx.font = 'bold 30px monospace'
    ctx.fillText(value, x + 102, 514)
  })

  // Footer signature
  const today = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  ctx.fillStyle = '#c8c0e6'
  ctx.font = '20px sans-serif'
  ctx.fillText(`Nueva York → Sídney → Singapur → Hong Kong · Emitido el ${today}`, 600, 622)

  ctx.fillStyle = '#7ef2d2'
  ctx.font = 'bold 18px monospace'
  ctx.fillText('PROFESOR MIGUEL · GUÍA DE GRAMLAB', 600, 666)

  const link = document.createElement('a')
  link.download = `diploma-gramlab-${(studentName || 'viajero').toLowerCase().replace(/\s+/g, '-')}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export function GraduationModal({
  open,
  progress,
  onClose,
  onUpdateStudentName,
  celebrationTitle,
}: GraduationModalProps) {
  const [nameDraft, setNameDraft] = useState(progress.studentName ?? '')

  useEffect(() => {
    setNameDraft(progress.studentName ?? '')
  }, [progress.studentName, open])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const stats = getGraduationStatus(progress)
  const pack = getPackStats(progress)
  const avatar = avatarSprites[progress.avatar]

  const tierTitle =
    stats.tier === 'immersion-grad'
      ? 'Diploma Global Arco I–III'
      : stats.tier === 'master-grad'
        ? 'Diploma Maestro A1–C2'
        : stats.tier === 'basic-grad'
          ? 'Diploma Curso Básico A1–A2'
          : 'Pasaporte de Viajero GramLab'

  const tierSubtitle =
    stats.tier === 'immersion-grad'
      ? 'Has recorrido las 16 ciudades de Arco I, II y III con todas las clases, exámenes, historias y audiolibros.'
      : stats.tier === 'master-grad'
        ? 'Has completado el Curso Básico (12 ciudades) y el Curso Avanzado hasta Singapur.'
        : stats.tier === 'basic-grad'
          ? 'Has completado el Arco I desde Nueva York hasta la Ópera de Sídney.'
          : 'Completa Sídney (Arco I), Singapur (Arco II) y Hong Kong (Arco III) para sellar tus diplomas oficiales.'

  return (
    <div
      className="pack-backdrop graduation-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="graduation-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="graduation-frame">
        <span className="pack-strap pack-strap--tl" aria-hidden="true" />
        <span className="pack-strap pack-strap--tr" aria-hidden="true" />
        <span className="pack-strap pack-strap--bl" aria-hidden="true" />
        <span className="pack-strap pack-strap--br" aria-hidden="true" />

        <header className="graduation-header">
          <div>
            <p className="pack-kicker">
              {celebrationTitle ?? 'Certificado oficial · Soy Miguel Idiomas × GramLab'}
            </p>
            <h1 id="graduation-modal-title">{tierTitle}</h1>
          </div>
          <button
            type="button"
            className="pack-close-btn"
            onClick={onClose}
            aria-label="Cerrar diploma"
          >
            × Cerrar
          </button>
        </header>

        <div className="graduation-body">
          <div className="graduation-seal-stage">
            <div className="graduation-portraits">
              <figure className="graduation-character">
                <img src={avatar.src} alt={avatar.name} referrerPolicy="no-referrer" />
                <figcaption>{nameDraft.trim() || avatar.name}</figcaption>
              </figure>

              <div className="graduation-medal" data-tier={stats.tier}>
                <svg viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="8" y="20" width="5" height="10" fill="#dc2626" />
                  <rect x="19" y="20" width="5" height="10" fill="#dc2626" />
                  <rect x="6" y="4" width="20" height="20" fill="#b45309" />
                  <rect x="8" y="6" width="16" height="16" fill="#fbbf24" />
                  <rect x="10" y="8" width="12" height="12" fill="#fef08a" />
                  <rect x="15" y="10" width="2" height="8" fill="#92400e" />
                  <rect x="12" y="13" width="8" height="2" fill="#92400e" />
                </svg>
                <strong>{stats.overallPercent}%</strong>
                <span>Avance total</span>
              </div>

              <figure className="graduation-character">
                <img src={miguelSprite} alt="Profesor Miguel" referrerPolicy="no-referrer" />
                <figcaption>Prof. Miguel</figcaption>
              </figure>
            </div>

            <p className="graduation-subtitle">{tierSubtitle}</p>

            <label className="graduation-name-field">
              <span>Nombre para tu diploma</span>
              <input
                type="text"
                maxLength={40}
                value={nameDraft}
                placeholder="Escribe tu nombre completo..."
                onChange={(event) => {
                  setNameDraft(event.target.value)
                  onUpdateStudentName(event.target.value)
                }}
              />
            </label>
          </div>

          <div className="graduation-milestones">
            <div className={`graduation-arc${stats.basicGraduated ? ' is-earned' : ''}`}>
              <div>
                <strong>Arco I · Curso Básico Completo (A1–A2)</strong>
                <p>12 ciudades · Nueva York a la Ópera de Sídney (75 clases + 3 exámenes)</p>
              </div>
              <span className="graduation-arc-state">
                {stats.basicGraduated ? '✓ Sellado' : 'En progreso'}
              </span>
            </div>

            <div className={`graduation-arc${stats.masterGraduated ? ' is-earned' : ''}`}>
              <div>
                <strong>Arco II · Curso Avanzado Maestro (B1–C2)</strong>
                <p>Auckland y Singapur (32 clases avanzadas + Harry Potter C1–C2 + Examen Certificado)</p>
              </div>
              <span className="graduation-arc-state">
                {stats.masterGraduated ? '✓ Sellado' : 'En progreso'}
              </span>
            </div>

            <div className={`graduation-arc${stats.immersionGraduated ? ' is-earned' : ''}`}>
              <div>
                <strong>Arco III · Inmersión Global (Malta y Hong Kong)</strong>
                <p>16 sesiones de Listening e Historias A1–B2 + Harry Potter B1–B2 Sesión 5</p>
              </div>
              <span className="graduation-arc-state">
                {stats.immersionGraduated ? '✓ Sellado' : 'En progreso'}
              </span>
            </div>
          </div>

          <div className="graduation-stats-grid">
            <div className="graduation-stat">
              <span>Ciudades</span>
              <strong>{stats.citiesCompleted}/{stats.totalCities}</strong>
            </div>
            <div className="graduation-stat">
              <span>Etapas</span>
              <strong>{stats.stagesCompleted}/{stats.totalStages}</strong>
            </div>
            <div className="graduation-stat">
              <span>Clases vistas</span>
              <strong>{stats.lessonsWatched}/{stats.totalLessons}</strong>
            </div>
            <div className="graduation-stat">
              <span>Prácticas</span>
              <strong>{stats.practicesCompleted}/{stats.totalPractices}</strong>
            </div>
            <div className="graduation-stat">
              <span>Audiolibros</span>
              <strong>{stats.audiobooksWatched}/{stats.totalAudiobooks}</strong>
            </div>
            <div className="graduation-stat">
              <span>Mochila</span>
              <strong>{pack.earned}/{pack.total}</strong>
            </div>
          </div>

          <div className="graduation-actions">
            <button
              type="button"
              className="course-primary"
              onClick={() =>
                downloadDiplomaPng({
                  studentName: nameDraft.trim() || avatar.name,
                  tierTitle,
                  tierSubtitle,
                  stats,
                  packEarned: pack.earned,
                  packTotal: pack.total,
                })
              }
            >
              ⬇ Descargar diploma (.png)
            </button>
            <button type="button" className="course-secondary" onClick={onClose}>
              Seguir explorando el mundo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
