import { DEMO_STEPS } from '../data/demo-showcase'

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
  if (!active) return null

  const step = DEMO_STEPS[stepIndex] ?? DEMO_STEPS[0]
  const canPrev = stepIndex > 0
  const canNext = stepIndex < DEMO_STEPS.length - 1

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
