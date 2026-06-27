'use client'
import type { Talent } from '@/lib/dyuknow/types'

type Props = {
  talent: Talent
  onClick: () => void
}

export default function TalentCard({ talent, onClick }: Props) {
  const dotColor = talent.availableToday
    ? 'bg-dyu-green'
    : talent.availableDay
    ? 'bg-dyu-gold'
    : 'bg-dyu-muted'

  return (
    <button
      onClick={onClick}
      className="
        bg-dyu-surface rounded-xl p-4 border border-dyu-border
        flex gap-4 items-start w-full text-left
        active:scale-[0.99] active:border-dyu-gold/30
        transition-all duration-150 cursor-pointer
      "
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="
          w-14 h-14 rounded-full
          bg-gradient-to-br from-[#2A2820] to-dyu-surface
          ring-[1.5px] ring-dyu-gold/40
          font-display text-xl text-dyu-cream
          flex items-center justify-center
        ">
          {talent.initials}
        </div>
        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-dyu-surface ${dotColor}`} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-[18px] text-dyu-cream leading-tight">{talent.name}</span>
          <span className="
            w-4 h-4 rounded-full bg-dyu-gold/20 border border-dyu-gold/40
            text-dyu-gold text-[9px] font-sans font-medium
            flex items-center justify-center shrink-0
          ">✓</span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="font-sans text-[11px] text-dyu-gold uppercase tracking-wide">{talent.role}</span>
          <span className="text-dyu-muted text-[11px]">·</span>
          <span className="font-sans text-[11px] text-dyu-muted">{talent.years} yrs exp</span>
        </div>
        <div className="font-sans text-[12px] text-dyu-muted italic truncate mt-0.5">
          {talent.venues.join(', ')}
        </div>
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-1">
            <span className="font-sans text-[12px] text-dyu-gold">★ {talent.rating.toFixed(1)}</span>
            <span className="text-dyu-muted text-[12px]">· £{talent.rate}/hr</span>
          </div>
          {talent.availableToday ? (
            <span className="font-sans text-[11px] text-dyu-green">Available today</span>
          ) : talent.availableDay ? (
            <span className="font-sans text-[11px] text-dyu-muted">Available {talent.availableDay}</span>
          ) : null}
        </div>
      </div>
    </button>
  )
}
