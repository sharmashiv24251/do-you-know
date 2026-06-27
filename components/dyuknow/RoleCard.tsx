'use client'
import Icons from './Icons'
import type { Role } from '@/lib/dyuknow/types'

type Props = {
  role: Role
  onClick: () => void
}

export default function RoleCard({ role, onClick }: Props) {
  const IconComponent = Icons[role.icon]
  return (
    <button
      onClick={onClick}
      className="
        bg-dyu-surface rounded-xl p-5 h-[120px]
        flex flex-col justify-between w-full text-left
        border border-dyu-border
        active:scale-[0.97] active:border-dyu-gold/40
        transition-all duration-150 cursor-pointer
      "
    >
      <IconComponent className="w-7 h-7" />
      <div>
        <div className="font-display text-[17px] text-dyu-cream leading-tight">{role.label}</div>
        <div className="font-sans text-[11px] text-dyu-muted mt-0.5">{role.count} available</div>
      </div>
    </button>
  )
}
