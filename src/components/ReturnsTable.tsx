import type { Priority, ReturnStatus, TaxReturn } from '../types'
import { PriorityIndicator } from './PriorityIndicator'
import { StatusBadge } from './StatusBadge'
import { IconSearch } from './icons'

interface ReturnsTableProps {
  returns: TaxReturn[]
  search: string
  onSearchChange: (value: string) => void
  statusFilter: ReturnStatus | 'all'
  onStatusFilterChange: (value: ReturnStatus | 'all') => void
  priorityFilter: Priority | 'all'
  onPriorityFilterChange: (value: Priority | 'all') => void
  selectedId: string | null
  onSelect: (id: string) => void
}

const STATUS_FILTERS: Array<ReturnStatus | 'all'> = [
  'all',
  'intake',
  'preparation',
  'review',
  'client_signature',
  'efile',
  'accepted',
  'blocked',
]

const PRIORITY_FILTERS: Array<Priority | 'all'> = ['all', 'critical', 'high', 'medium', 'low']

const STATUS_CHIP_LABELS: Record<string, string> = {
  all: 'All statuses',
  intake: 'Intake',
  preparation: 'Prep',
  review: 'Review',
  client_signature: 'Signature',
  efile: 'E-file',
  accepted: 'Accepted',
  blocked: 'Blocked',
}

function formatMoney(value: number | null, kind: 'refund' | 'due') {
  if (value == null) return <span className="money muted">—</span>
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
  return <span className={`money ${kind}`}>{formatted}</span>
}

function isUrgentDue(dueDate: string) {
  const due = new Date(dueDate)
  const today = new Date('2026-03-08T12:00:00')
  const diff = (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  return diff <= 10
}

function formatDue(dueDate: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(dueDate))
}

export function ReturnsTable({
  returns,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  selectedId,
  onSelect,
}: ReturnsTableProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div className="panel-title-group">
          <h2 className="panel-title">Return workbench</h2>
          <p className="panel-desc">{returns.length} returns in current view</p>
        </div>
      </div>

      <div className="toolbar">
        <label className="search-field">
          <IconSearch />
          <input
            type="search"
            placeholder="Search client, entity, or return ID"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search returns"
          />
        </label>
        <div className="filter-group" role="group" aria-label="Filter by status">
          <span className="filter-label">Status</span>
          <div className="segmented">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                className={`segment${statusFilter === status ? ' active' : ''}`}
                onClick={() => onStatusFilterChange(status)}
              >
                {STATUS_CHIP_LABELS[status]}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group" role="group" aria-label="Filter by priority">
          <span className="filter-label">Priority</span>
          <div className="segmented">
            {PRIORITY_FILTERS.map((priority) => (
              <button
                key={priority}
                type="button"
                className={`segment${priorityFilter === priority ? ' active' : ''}`}
                onClick={() => onPriorityFilterChange(priority)}
              >
                {priority === 'all' ? 'All' : priority.charAt(0).toUpperCase() + priority.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="returns-scroll">
        {returns.length === 0 ? (
          <p className="empty-state">No returns match the current filters.</p>
        ) : (
          <table className="returns-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Type</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assignee</th>
                <th>Due</th>
                <th>Position</th>
              </tr>
            </thead>
            <tbody>
              {returns.map((item) => {
                const selected = selectedId === item.id
                return (
                  <tr
                    key={item.id}
                    className={selected ? 'selected' : undefined}
                    onClick={() => onSelect(item.id)}
                    aria-selected={selected}
                  >
                    <td>
                      <div className="client-cell">
                        <span className="client-name">{item.client}</span>
                        <span className="client-meta">
                          {item.id} · {item.entity}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="type-pill">{item.type}</span>
                    </td>
                    <td>
                      <PriorityIndicator priority={item.priority} />
                    </td>
                    <td>
                      <StatusBadge status={item.status} progress={item.progress} />
                    </td>
                    <td>
                      <span className="assignee">{item.assignee}</span>
                    </td>
                    <td>
                      <span className={`due-date${isUrgentDue(item.dueDate) ? ' urgent' : ''}`}>
                        {formatDue(item.dueDate)}
                      </span>
                    </td>
                    <td>
                      {item.estimatedRefund != null
                        ? formatMoney(item.estimatedRefund, 'refund')
                        : formatMoney(item.balanceDue, 'due')}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
