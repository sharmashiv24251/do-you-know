'use client'
import { useParams, useRouter } from 'next/navigation'
import ScreenShell from '@/components/dyuknow/ScreenShell'
import TalentCard from '@/components/dyuknow/TalentCard'
import BottomNav from '@/components/dyuknow/BottomNav'
import { ChevronLeft, FilterIcon } from '@/components/dyuknow/Icons'
import { ROLES, TALENT } from '@/lib/dyuknow/data'

const FILTER_CHIPS = ['Available Now', 'Top Rated', '£30–50/hr', '5+ Years', 'Michelin Exp.']

export default function RolePage() {
  const { role } = useParams<{ role: string }>()
  const router = useRouter()

  const roleData = ROLES.find((r) => r.id === role)
  const talent = TALENT.filter((t) => t.roleId === role)
  const todayCount = talent.filter((t) => t.availableToday).length
  const roleLabel = roleData?.label ?? role

  const topBar = (
    <div className="h-14 px-4 flex items-center justify-between shrink-0">
      <button
        onClick={() => router.back()}
        className="w-10 h-10 flex items-center justify-center -ml-2 text-dyu-cream"
        aria-label="Go back"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <span className="font-display text-xl text-dyu-cream">{roleLabel}</span>
      <button className="w-10 h-10 flex items-center justify-center -mr-2 text-dyu-cream" aria-label="Filter">
        <FilterIcon className="w-5 h-5" />
      </button>
    </div>
  )

  const bottomNav = <BottomNav active="browse" />

  return (
    <ScreenShell topBar={topBar} bottomNav={bottomNav}>
      <div className="px-4 pt-2 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {FILTER_CHIPS.map((chip, i) => (
          <span
            key={chip}
            className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-sans cursor-pointer ${
              i === 0
                ? 'bg-dyu-gold text-dyu-bg'
                : 'bg-dyu-surface text-dyu-cream border border-dyu-gold/30'
            }`}
          >
            {chip}
          </span>
        ))}
      </div>

      <p className="px-4 pt-3 pb-1 font-sans text-[13px] text-dyu-muted">
        {talent.length} {roleLabel} available · {todayCount} can start today
      </p>

      <div className="px-4 pb-4 flex flex-col gap-3">
        {talent.length > 0 ? (
          talent.map((t) => (
            <TalentCard
              key={t.id}
              talent={t}
              onClick={() => router.push(`/hire/${role}/${t.id}`)}
            />
          ))
        ) : (
          <p className="font-sans text-sm text-dyu-muted text-center pt-10">
            No talent found for this role yet.
          </p>
        )}
      </div>
    </ScreenShell>
  )
}
