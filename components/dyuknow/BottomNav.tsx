'use client'
import { SearchIcon, GridIcon, CalendarIcon, PersonIcon } from './Icons'

type Tab = 'search' | 'browse' | 'bookings' | 'profile'

type Props = { active: Tab }

const tabs: { id: Tab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'search',   label: 'Search',   Icon: SearchIcon },
  { id: 'browse',   label: 'Browse',   Icon: GridIcon },
  { id: 'bookings', label: 'Bookings', Icon: CalendarIcon },
  { id: 'profile',  label: 'Profile',  Icon: PersonIcon },
]

export default function BottomNav({ active }: Props) {
  return (
    <div className="h-16 bg-dyu-deep border-t border-dyu-border grid grid-cols-4 shrink-0">
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <div
            key={tab.id}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          >
            <tab.Icon className={`w-5 h-5 ${isActive ? 'text-dyu-gold' : 'text-dyu-muted'}`} />
            <span className={`font-sans text-[10px] ${isActive ? 'text-dyu-gold' : 'text-dyu-muted'}`}>
              {tab.label}
            </span>
            {isActive && <span className="w-1 h-1 rounded-full bg-dyu-gold" />}
          </div>
        )
      })}
    </div>
  )
}
