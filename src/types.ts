export type ReturnStatus =
  | 'intake'
  | 'preparation'
  | 'review'
  | 'client_signature'
  | 'efile'
  | 'accepted'
  | 'blocked'

export type Priority = 'critical' | 'high' | 'medium' | 'low'

export type ReturnType = '1040' | '1120' | '1120S' | '1065' | '1041'

export interface TaxReturn {
  id: string
  client: string
  entity: string
  type: ReturnType
  taxYear: number
  assignee: string
  dueDate: string
  status: ReturnStatus
  priority: Priority
  progress: number
  estimatedRefund: number | null
  balanceDue: number | null
  lastActivity: string
}

export type NavItemId =
  | 'dashboard'
  | 'returns'
  | 'clients'
  | 'documents'
  | 'calendar'
  | 'reports'
  | 'settings'
