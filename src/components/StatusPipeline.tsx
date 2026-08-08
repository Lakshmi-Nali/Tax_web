import type { ReturnStatus, TaxReturn } from '../types'
import { STATUS_LABELS, STATUS_ORDER } from '../data/returns'

interface StatusPipelineProps {
  returns: TaxReturn[]
  onSelectReturn: (id: string) => void
}

const PIPELINE_COLORS: Record<string, string> = {
  intake: 'var(--status-intake)',
  preparation: 'var(--status-preparation)',
  review: 'var(--status-review)',
  client_signature: 'var(--status-signature)',
  efile: 'var(--status-efile)',
  accepted: 'var(--status-accepted)',
  blocked: 'var(--status-blocked)',
}

export function StatusPipeline({ returns, onSelectReturn }: StatusPipelineProps) {
  const counts = [...STATUS_ORDER, 'blocked' as const].map((status) => ({
    status: status as ReturnStatus,
    count: returns.filter((item) => item.status === status).length,
  }))

  const max = Math.max(...counts.map((item) => item.count), 1)
  const attention = returns
    .filter((item) => item.priority === 'critical' || item.status === 'blocked')
    .slice(0, 4)

  return (
    <div className="insight-stack">
      <section className="panel">
        <div className="panel-header">
          <div className="panel-title-group">
            <h2 className="panel-title">Return status</h2>
            <p className="panel-desc">Firm-wide workflow distribution</p>
          </div>
        </div>
        <div className="panel-body">
          <div className="pipeline-list">
            {counts.map(({ status, count }, index) => (
              <div className="pipeline-row" key={status}>
                <span className="pipeline-label">{STATUS_LABELS[status]}</span>
                <div className="pipeline-bar" aria-hidden>
                  <div
                    className="pipeline-fill"
                    style={{
                      width: `${(count / max) * 100}%`,
                      background: PIPELINE_COLORS[status],
                      animationDelay: `${index * 60}ms`,
                    }}
                  />
                </div>
                <span className="pipeline-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div className="panel-title-group">
            <h2 className="panel-title">Priority queue</h2>
            <p className="panel-desc">Critical and blocked returns</p>
          </div>
        </div>
        <div className="panel-body">
          <div className="insight-card alert">
            <h3 className="insight-title">Action required today</h3>
            <p className="insight-body">
              Escalate blocked workpapers and clear signature bottlenecks before the March cluster.
            </p>
            <div className="attention-list">
              {attention.length === 0 ? (
                <p className="empty-state" style={{ padding: '12px 0' }}>
                  No critical items in the current filter.
                </p>
              ) : (
                attention.map((item) => (
                  <div className="attention-item" key={item.id}>
                    <button type="button" onClick={() => onSelectReturn(item.id)}>
                      {item.client}
                    </button>
                    <span className="attention-meta">
                      {item.status === 'blocked' ? 'Blocked' : 'Critical'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
