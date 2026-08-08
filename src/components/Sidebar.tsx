import type { NavItemId } from '../types'
import {
  IconBrandMark,
  IconCalendar,
  IconClients,
  IconDashboard,
  IconDocuments,
  IconReports,
  IconReturns,
  IconSettings,
} from './icons'

interface SidebarProps {
  active: NavItemId
  onNavigate: (id: NavItemId) => void
  openReturns: number
}

const NAV_ITEMS: Array<{
  id: NavItemId
  label: string
  icon: typeof IconDashboard
  count?: boolean
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: IconDashboard },
  { id: 'returns', label: 'Returns', icon: IconReturns, count: true },
  { id: 'clients', label: 'Clients', icon: IconClients },
  { id: 'documents', label: 'Documents', icon: IconDocuments },
  { id: 'calendar', label: 'Calendar', icon: IconCalendar },
  { id: 'reports', label: 'Reports', icon: IconReports },
]

export function Sidebar({ active, onNavigate, openReturns }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Primary">
      <div className="sidebar-brand">
        <div className="brand-mark">
          <IconBrandMark />
        </div>
        <div className="brand-copy">
          <span className="brand-name">Ledgerline</span>
          <span className="brand-tag">Tax operations</span>
        </div>
      </div>

      <div className="sidebar-section-label">Workspace</div>
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item${isActive ? ' active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-icon">
                <Icon />
              </span>
              <span className="nav-label">{item.label}</span>
              {item.count ? <span className="nav-count">{openReturns}</span> : null}
            </button>
          )
        })}
      </nav>

      <div className="sidebar-section-label">Account</div>
      <button
        type="button"
        className={`nav-item${active === 'settings' ? ' active' : ''}`}
        onClick={() => onNavigate('settings')}
        aria-current={active === 'settings' ? 'page' : undefined}
      >
        <span className="nav-icon">
          <IconSettings />
        </span>
        <span className="nav-label">Settings</span>
      </button>

      <div className="sidebar-footer">
        <div className="firm-card">
          <div className="firm-avatar" aria-hidden>
            HN
          </div>
          <div className="firm-meta">
            <span className="firm-name">Hale & North LLP</span>
            <span className="firm-role">Tax Manager · Season 2025</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
