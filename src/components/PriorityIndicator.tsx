import type { Priority } from '../types'
import { PRIORITY_LABELS } from '../data/returns'

interface PriorityIndicatorProps {
  priority: Priority
}

export function PriorityIndicator({ priority }: PriorityIndicatorProps) {
  return (
    <div className={`priority ${priority}`} title={`Priority: ${PRIORITY_LABELS[priority]}`}>
      <div className="priority-bars" aria-hidden>
        <span />
        <span />
        <span />
        <span />
      </div>
      <span className="priority-label">{PRIORITY_LABELS[priority]}</span>
    </div>
  )
}
