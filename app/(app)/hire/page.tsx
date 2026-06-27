'use client'
import { useRouter } from 'next/navigation'
import ScreenShell from '@/components/dyuknow/ScreenShell'
import RoleCard from '@/components/dyuknow/RoleCard'
import BottomNav from '@/components/dyuknow/BottomNav'
import { ROLES, TALENT } from '@/lib/dyuknow/data'

export default function HirePage() {
  const router = useRouter()

  const topBar = (
    <div className="h-14 px-4 flex items-center justify-between shrink-0">
      <div className="w-8" />
      <span className="font-display text-xl tracking-wide text-dyu-cream">
        Dyu<span className="text-dyu-gold">know</span>
      </span>
      <div className="w-8 h-8 rounded-full bg-dyu-surface ring-1 ring-dyu-gold/30 flex items-center justify-center font-display text-sm text-dyu-gold">
        JD
      </div>
    </div>
  )

  const bottomNav = <BottomNav active="search" />

  return (
    <ScreenShell topBar={topBar} bottomNav={bottomNav}>
      <div className="px-4 pt-6 pb-2">
        <p className="text-[11px] font-sans tracking-[0.14em] text-dyu-gold uppercase">
          Who do you need?
        </p>
        <h1 className="font-display text-[34px] text-dyu-cream leading-[1.1] mt-2">
          Find the right professional.
        </h1>
        <p className="font-sans text-sm text-dyu-muted mt-2">
          Vetted talent, available today.
        </p>
      </div>

      <div className="px-4 mt-6 grid grid-cols-2 gap-3">
        {ROLES.map((role) => (
          <RoleCard
            key={role.id}
            role={role}
            onClick={() => router.push(`/hire/${role.id}`)}
          />
        ))}
      </div>

      <div className="px-4 mt-6">
        <div className="border-t border-dyu-gold/20" />
        <p className="pt-4 text-[11px] font-sans tracking-[0.14em] text-dyu-gold uppercase">
          Most Booked Today
        </p>
        <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {TALENT.slice(0, 3).map((talent) => (
            <button
              key={talent.id}
              onClick={() => router.push(`/hire/${talent.roleId}/${talent.id}`)}
              className="flex items-center gap-2 bg-dyu-surface rounded-full px-3 py-2 border border-dyu-border shrink-0 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#2A2820] to-dyu-surface ring-1 ring-dyu-gold/30 font-display text-xs text-dyu-cream flex items-center justify-center shrink-0">
                {talent.initials}
              </div>
              <div className="text-left">
                <div className="font-sans text-xs text-dyu-cream whitespace-nowrap">{talent.name}</div>
                <div className="font-sans text-[10px] text-dyu-gold">{talent.role}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="h-6" />
    </ScreenShell>
  )
}
