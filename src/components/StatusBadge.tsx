import type { ReturnStatus } from '../types'
import { STATUS_LABELS, STATUS_ORDER } from '../data/returns'

interface StatusBadgeProps {
  status: ReturnStatus
  progress: number
  showTrack?: boolean
}

function trackState(status: ReturnStatus, stepIndex: number) {
  if (status === 'blocked') {
    return stepIndex === 0 ? 'blocked-tone' : ''
  }

  const currentIndex = STATUS_ORDER.indexOf(status as (typeof STATUS_ORDER)[number])
  if (currentIndex < 0) return ''
  if (stepIndex < currentIndex) return 'done'
  if (stepIndex === currentIndex) return 'current'
  return ''
}

export function StatusBadge({ status, progress, showTrack = true }: StatusBadgeProps) {
  return (
    <div className="status-cell">
      <span className={`status-badge ${status}`}>
        <span className="status-dot" aria-hidden />
        {STATUS_LABELS[status]}
        {status !== 'blocked' && status !== 'accepted' ? (
          <span style={{ opacity: 0.7, fontVariantNumeric: 'tabular-nums' }}>{progress}%</span>
        ) : null}
      </span>
      {showTrack ? (
        <div
          className="status-track"
          role="img"
          aria-label={`Workflow progress: ${STATUS_LABELS[status]}, ${progress}% complete`}
        >
          {STATUS_ORDER.map((step, index) => (
            <span key={step} className={`status-track-step ${trackState(status, index)}`} />
          ))}
        </div>
      ) : null}
    </div>
  )
}
