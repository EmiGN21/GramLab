import { useEffect, useState } from 'react'
import { buildDemoShareUrl, DEMO_STEPS } from '../data/demo-showcase'

type DemoShowcaseBarProps = {
  active: boolean
  stepIndex: number
  demoProfileLoaded: boolean
  onSelectStep: (index: number) => void
  onToggleDemoProfile: () => void
  onClose: () => void
}

export function DemoShowcaseBar({
  active,
  stepIndex,
  demoProfileLoaded,
  onSelectStep,
  onToggleDemoProfile,
  onClose,
}: DemoShowcaseBarProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2400)
    return () => window.clearTimeout(timer)
  }, [copied])

  if (!active) return null

  const step = DEMO_STEPS[stepIndex] ?? DEMO_STEPS[0]
  const canPrev = stepIndex > 0
  const canNext = stepIndex < DEMO_STEPS.length - 1

  async function handleCopyDemoLink() {
    const shareUrl = buildDemoShareUrl(window.location.origin, window.location.pathname)
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
    } catch {
      try {
        const temp = document.createElement('textarea')
        temp.value = shareUrl
        temp.setAttribute('readonly', 'true')
        temp.style.position = 'fixed'
        temp.style.opacity = '0'
        document.body.appendChild(temp)
        temp.select()
        document.execCommand('copy')
        document.body.removeChild(temp)
        setCopied(true)
      } catch {
        setCopied(false)
      }
    }
  }

  return (
    <aside className="demo-dock" aria-label="Recorrido Demo para el Profesor Miguel">
      <div className="demo-dock-top">
        <div className="demo-dock-info">
          <p className="demo-dock-kicker">
            MODO DEMO · PROF. MIGUEL · PASO {stepIndex + 1} DE {DEMO_STEPS.length}
          </p>
          <strong className="demo-dock-title">{step.title}</strong>
          <p className="demo-dock-pitch">{step.pitch}</p>
        </div>
        <div className="demo-dock-controls">
          <button
            type="button"
            className="demo-dock-btn demo-dock-btn--share"
            onClick={handleCopyDemoLink}
            aria-label="Copiar enlace directo de la demo"
            title="Copia el enlace con ?demo=1 para enviárselo al Prof. Miguel"
          >
            {copied ? '✓ Link ?demo=1 copiado' : '🔗 Copiar link demo'}
          </button>
          <button
            type="button"
            className="demo-dock-btn demo-dock-btn--profile"
            aria-pressed={demoProfileLoaded}
            onClick={onToggleDemoProfile}
          >
            {demoProfileLoaded ? '✓ Perfil demo activo (Restaurar)' : '★ Cargar perfil completo'}
          </button>
          <button
            type="button"
            className="demo-dock-btn"
            disabled={!canPrev}
            onClick={() => onSelectStep(stepIndex - 1)}
            aria-label="Paso anterior de la demo"
          >
            ← Anterior
          </button>
          <button
            type="button"
            className="demo-dock-btn demo-dock-btn--next"
            disabled={!canNext}
            onClick={() => onSelectStep(stepIndex + 1)}
            aria-label="Siguiente paso de la demo"
          >
            Siguiente →
          </button>
          <button
            type="button"
            className="demo-dock-close"
            onClick={onClose}
            aria-label="Cerrar modo demo"
            title="Salir del modo demo"
          >
            ×
          </button>
        </div>
      </div>

      <nav className="demo-dock-steps" aria-label="Etapas del recorrido demo">
        {DEMO_STEPS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="demo-dock-step"
            aria-current={idx === stepIndex ? 'step' : undefined}
            onClick={() => onSelectStep(idx)}
          >
            {item.shortLabel}
          </button>
        ))}
      </nav>
    </aside>
  )
}
