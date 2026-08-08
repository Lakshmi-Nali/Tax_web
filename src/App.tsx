import { useMemo, useState } from 'react'
import { MetricCards } from './components/MetricCards'
import { ReturnsTable } from './components/ReturnsTable'
import { Sidebar } from './components/Sidebar'
import { StatusPipeline } from './components/StatusPipeline'
import { IconExport, IconPlus } from './components/icons'
import { TAX_RETURNS } from './data/returns'
import type { NavItemId, Priority, ReturnStatus } from './types'

const PAGE_COPY: Record<NavItemId, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Tax operations dashboard',
    subtitle: 'Prioritize filing risk, clear blockers, and keep every return moving toward acceptance.',
  },
  returns: {
    title: 'Returns',
    subtitle: 'Workbench for every engagement in the current filing season.',
  },
  clients: {
    title: 'Clients',
    subtitle: 'Entity roster and relationship ownership across the firm.',
  },
  documents: {
    title: 'Documents',
    subtitle: 'Source packages, organizer packets, and e-file acknowledgements.',
  },
  calendar: {
    title: 'Calendar',
    subtitle: 'Statutory deadlines, extension windows, and review milestones.',
  },
  reports: {
    title: 'Reports',
    subtitle: 'Utilization, cycle time, and acceptance rate analytics.',
  },
  settings: {
    title: 'Settings',
    subtitle: 'Firm preferences, roles, and notification policies.',
  },
}

function daysUntil(dueDate: string) {
  const due = new Date(dueDate)
  const today = new Date('2026-03-08T12:00:00')
  return (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItemId>('dashboard')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ReturnStatus | 'all'>('all')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(TAX_RETURNS[0]?.id ?? null)

  const openReturns = TAX_RETURNS.filter((item) => item.status !== 'accepted').length

  const filteredReturns = useMemo(() => {
    const query = search.trim().toLowerCase()
    return TAX_RETURNS.filter((item) => {
      const matchesQuery =
        !query ||
        item.client.toLowerCase().includes(query) ||
        item.entity.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.assignee.toLowerCase().includes(query)

      const matchesStatus = statusFilter === 'all' || item.status === statusFilter
      const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter
      return matchesQuery && matchesStatus && matchesPriority
    })
  }, [search, statusFilter, priorityFilter])

  const metrics = useMemo(() => {
    const active = TAX_RETURNS.filter((item) => item.status !== 'accepted')
    return {
      total: active.length,
      atRisk: TAX_RETURNS.filter(
        (item) => item.priority === 'critical' || item.status === 'blocked',
      ).length,
      dueThisWeek: TAX_RETURNS.filter(
        (item) => item.status !== 'accepted' && daysUntil(item.dueDate) <= 7,
      ).length,
      filed: TAX_RETURNS.filter((item) => item.status === 'accepted').length,
    }
  }, [])

  const copy = PAGE_COPY[activeNav]
  const showWorkbench = activeNav === 'dashboard' || activeNav === 'returns'

  return (
    <div className="app-shell">
      <Sidebar active={activeNav} onNavigate={setActiveNav} openReturns={openReturns} />

      <div className="main-panel">
        <header className="page-header">
          <div className="page-heading">
            <span className="eyebrow">Hale &amp; North LLP · Tax year 2025</span>
            <h1 className="page-title">{copy.title}</h1>
            <p className="page-subtitle">{copy.subtitle}</p>
          </div>
          <div className="header-actions">
            <button type="button" className="btn btn-secondary">
              <IconExport />
              Export
            </button>
            <button type="button" className="btn btn-primary">
              <IconPlus />
              New return
            </button>
          </div>
        </header>

        <main className="main-scroll">
          {showWorkbench ? (
            <>
              <MetricCards
                total={metrics.total}
                atRisk={metrics.atRisk}
                dueThisWeek={metrics.dueThisWeek}
                filed={metrics.filed}
              />

              <div className="content-grid">
                <ReturnsTable
                  returns={filteredReturns}
                  search={search}
                  onSearchChange={setSearch}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  priorityFilter={priorityFilter}
                  onPriorityFilterChange={setPriorityFilter}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                />
                <StatusPipeline returns={TAX_RETURNS} onSelectReturn={setSelectedId} />
              </div>
            </>
          ) : (
            <section className="panel">
              <div className="panel-body">
                <p className="empty-state">
                  {copy.title} is available in the full workspace. Use Dashboard or Returns to manage
                  the filing queue.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
