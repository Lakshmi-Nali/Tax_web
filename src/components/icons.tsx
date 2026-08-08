import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function IconDashboard(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="2.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.5" y="11" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="11" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function IconReturns(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <path
        d="M5 3.5h7.2L15.5 7v9.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M12 3.5V7h3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10.5h6M7 13.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconClients(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <circle cx="7.5" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.5 15.5c.6-2.2 2.2-3.5 4-3.5s3.4 1.3 4 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="13.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 12c1.5.2 2.8 1.2 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconDocuments(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <path
        d="M4.5 4.5A1.5 1.5 0 0 1 6 3h5.2L15.5 7.3V15.5A1.5 1.5 0 0 1 14 17H6a1.5 1.5 0 0 1-1.5-1.5v-11Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M11 3v4.5h4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function IconCalendar(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <rect x="3" y="4.5" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5h14M7 3v3M13 3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconReports(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <path d="M4 15.5V9M8.5 15.5V5M13 15.5v-4.5M17 15.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconSettings(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 3.5v1.2M10 15.3v1.2M3.5 10h1.2M15.3 10h1.2M5.4 5.4l.85.85M13.75 13.75l.85.85M14.6 5.4l-.85.85M6.25 13.75l-.85.85"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function IconSearch(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="16" height="16" aria-hidden {...props}>
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.2 13.2 16.5 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconPlus(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="16" height="16" aria-hidden {...props}>
      <path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconExport(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="16" height="16" aria-hidden {...props}>
      <path d="M10 12.5V3.5M6.5 7 10 3.5 13.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12.5v3A1.5 1.5 0 0 0 5.5 17h9A1.5 1.5 0 0 0 16 15.5v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconTrendUp(props: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" width="12" height="12" aria-hidden {...props}>
      <path d="M1.5 8.5 5 5l2.5 2.5 3-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 4h3v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconBrandMark(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18" aria-hidden {...props}>
      <path d="M3.5 15V5h3.2c1.9 0 3.1 1 3.1 2.6 0 1-.6 1.8-1.5 2.2L11.5 15H9.1l-2.9-4.3H6V15H3.5zm2.5-6.2h.75c.85 0 1.35-.4 1.35-1.1S7.6 6.6 6.75 6.6H6v2.2z" fill="currentColor" />
      <path d="M12.2 15 15.3 5h2.2L20.6 15h-2.3l-.55-1.9h-2.9L14.5 15h-2.3zm3.25-3.7h1.9l-.95-3.1-.95 3.1z" fill="#5ecfbf" />
    </svg>
  )
}

export function IconStack(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden {...props}>
      <path d="M3.5 7.5 10 4l6.5 3.5L10 11 3.5 7.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M3.5 10.5 10 14l6.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconAlert(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden {...props}>
      <path d="M10 3.5 17 16H3L10 3.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 8v3.5M10 13.8v.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function IconClock(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden {...props}>
      <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 6.5V10l2.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function IconCheck(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden {...props}>
      <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m7 10 2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
