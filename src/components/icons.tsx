export function BugIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <ellipse cx="12" cy="13" rx="6" ry="7" stroke="currentColor" strokeWidth="1.6" />
      <line x1="12" y1="6" x2="12" y2="20" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 5 L9 2 M12 5 L15 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 9 L2 7 M6 13 L1.5 13 M6 17 L2 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M18 9 L22 7 M18 13 L22.5 13 M18 17 L22 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="9" r="1.3" fill="currentColor" />
    </svg>
  )
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="20" y1="20" x2="15.2" y2="15.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function LibraryIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="4" width="18" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="10" width="18" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="16" width="18" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export function PatternsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 20 V13 M11 20 V7 M18 20 V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function TeamIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="17" cy="7" r="2.3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15 20c0-2.3 1.5-4 3.7-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function StampIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="7" y="3" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 11 L7 21 M15 11 L17 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="5" y1="21" x2="19" y2="21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}