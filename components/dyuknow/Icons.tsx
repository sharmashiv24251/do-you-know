type IconProps = { className?: string }

const goldBase = {
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: '#C9A96E',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const currentBase = {
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function ChefHat({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <path d="M8 14V9a4 4 0 0 1 8 0v5" />
      <path d="M7 14h10" />
      <path d="M7 14v3h10v-3" />
      <path d="M5.5 14A2.5 2.5 0 0 1 8 11.5" />
      <path d="M18.5 14A2.5 2.5 0 0 0 16 11.5" />
      <path d="M10 14v3M12 14v3M14 14v3" />
      <rect x="6" y="17" width="12" height="2" rx="1" />
    </svg>
  )
}

export function Knife({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <path d="M3 12L14 5l1 1-10 7" />
      <path d="M3 12l11-7 2 2-11 8" />
      <rect x="14" y="10" width="2" height="4" rx="0.5" />
      <path d="M16 10.5l4.5 1v1l-4.5 1" />
    </svg>
  )
}

export function Whisk({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <line x1="12" y1="22" x2="12" y2="14" />
      <path d="M12 14 C9 12 6 10 7 6 C8 3 12 2 12 6" />
      <path d="M12 14 C15 12 18 10 17 6 C16 3 12 2 12 6" />
      <path d="M12 14 C8 11 7 8 9 5" />
      <path d="M12 14 C16 11 17 8 15 5" />
      <path d="M12 14 C10 11 10 8 12 6" />
      <path d="M12 14 C14 11 14 8 12 6" />
    </svg>
  )
}

export function WineGlass({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <path d="M7 3h10l-1 6a5 5 0 0 1-8 0L7 3z" />
      <line x1="12" y1="14" x2="12" y2="19" />
      <line x1="9" y1="19" x2="15" y2="19" />
    </svg>
  )
}

export function Clipboard({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <rect x="8" y="4" width="13" height="17" rx="2" />
      <path d="M8 7H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h2" />
      <path d="M13 2h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2z" />
      <path d="M11 13l2 2 4-4" />
    </svg>
  )
}

export function Shaker({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <path d="M10 3h4l1 3H9L10 3z" />
      <path d="M9 6l-1 6h8l-1-6H9z" />
      <path d="M8 12l1 7h6l1-7H8z" />
      <line x1="9" y1="6" x2="15" y2="6" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  )
}

export function Headset({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <path d="M5 12a7 7 0 0 1 14 0" />
      <rect x="3" y="12" width="4" height="5" rx="2" />
      <rect x="17" y="12" width="4" height="5" rx="2" />
      <path d="M7 16.5 C7 18 9 20 12 20" />
      <circle cx="12" cy="20" r="0.8" fill="#C9A96E" />
    </svg>
  )
}

export function Star({ className }: IconProps) {
  return (
    <svg {...goldBase} className={className}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export function ChevronLeft({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

export function ChevronRight({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

export function ShareIcon({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  )
}

export function FilterIcon({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

export function GridIcon({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  )
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

export function PersonIcon({ className }: IconProps) {
  return (
    <svg {...currentBase} className={className}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

const Icons = {
  ChefHat,
  Knife,
  Whisk,
  WineGlass,
  Clipboard,
  Shaker,
  Headset,
  Star,
}

export default Icons
