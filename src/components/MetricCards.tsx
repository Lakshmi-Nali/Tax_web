import { IconAlert, IconCheck, IconClock, IconStack, IconTrendUp } from './icons'

interface MetricCardsProps {
  total: number
  atRisk: number
  dueThisWeek: number
  filed: number
}

export function MetricCards({ total, atRisk, dueThisWeek, filed }: MetricCardsProps) {
  return (
    <section className="metrics-grid" aria-label="Portfolio metrics">
      <article className="metric-card">
        <div className="metric-label">
          <span>Active returns</span>
          <span className="metric-icon">
            <IconStack />
          </span>
        </div>
        <div className="metric-value">{total}</div>
        <div className="metric-foot">
          <span className="delta up">
            <IconTrendUp />
            12%
          </span>
          <span>vs last week</span>
        </div>
      </article>

      <article className="metric-card">
        <div className="metric-label">
          <span>At risk</span>
          <span className="metric-icon">
            <IconAlert />
          </span>
        </div>
        <div className="metric-value">{atRisk}</div>
        <div className="metric-foot">
          <span className="delta down">Needs attention</span>
          <span>blocked or critical</span>
        </div>
      </article>

      <article className="metric-card">
        <div className="metric-label">
          <span>Due within 7 days</span>
          <span className="metric-icon">
            <IconClock />
          </span>
        </div>
        <div className="metric-value">{dueThisWeek}</div>
        <div className="metric-foot">
          <span className="delta neutral">Filing window</span>
          <span>Mar 15 cluster</span>
        </div>
      </article>

      <article className="metric-card">
        <div className="metric-label">
          <span>Accepted YTD</span>
          <span className="metric-icon">
            <IconCheck />
          </span>
        </div>
        <div className="metric-value">{filed}</div>
        <div className="metric-foot">
          <span className="delta up">
            <IconTrendUp />
            On pace
          </span>
          <span>firm target 92%</span>
        </div>
      </article>
    </section>
  )
}
