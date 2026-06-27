'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ChevronLeft, ShareIcon } from '@/components/dyuknow/Icons'
import BookingSheet from '@/components/dyuknow/BookingSheet'
import { TALENT } from '@/lib/dyuknow/data'

const MOCK_REVIEWS = [
  {
    stars: 5,
    quote: 'Exceptional professionalism — arrived early, briefed the brigade in minutes, and delivered a faultless 12-course service.',
    attribution: 'Head of F&B, The Langham London',
  },
  {
    stars: 5,
    quote: 'We had 48 hours notice and Marcus made it feel like he had been with us for years. Highly recommended.',
    attribution: 'Events Director, Corinthia Hotel',
  },
]

export default function TalentProfilePage() {
  const { talentId } = useParams<{ role: string; talentId: string }>()
  const router = useRouter()
  const [showBookingSheet, setShowBookingSheet] = useState(false)

  const talent = TALENT.find((t) => t.id === talentId)

  if (!talent) {
    return (
      <div className="flex h-full items-center justify-center bg-dyu-bg">
        <p className="font-sans text-dyu-muted">Talent not found.</p>
      </div>
    )
  }

  return (
    <div className="relative h-full overflow-hidden flex flex-col bg-dyu-bg">

      {/* Header */}
      <div className="h-[200px] relative shrink-0 bg-gradient-to-b from-[#1A1915] to-dyu-bg flex flex-col items-center justify-center">
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-dyu-cream"
          aria-label="Go back"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-dyu-cream"
          aria-label="Share"
        >
          <ShareIcon className="w-5 h-5" />
        </button>
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2A2820] to-dyu-surface ring-2 ring-dyu-gold/50 font-display text-3xl text-dyu-cream flex items-center justify-center">
          {talent.initials}
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-28">

        <div className="mt-5 flex items-center gap-2">
          <h1 className="font-display text-[28px] text-dyu-cream leading-tight">{talent.name}</h1>
          <span className="w-5 h-5 rounded-full bg-dyu-gold/20 border border-dyu-gold/40 text-dyu-gold text-[10px] font-sans flex items-center justify-center shrink-0">✓</span>
        </div>

        <div className="mt-1 flex items-center gap-2 flex-wrap">
          <span className="font-sans text-[12px] text-dyu-gold uppercase tracking-wide">{talent.role}</span>
          <span className="font-sans text-[12px] text-dyu-gold">★ {talent.rating.toFixed(1)}</span>
          <span className="font-sans text-[12px] text-dyu-muted">({talent.reviews} reviews)</span>
        </div>

        <div className="mt-3">
          {talent.availableToday ? (
            <span className="inline-flex items-center gap-1.5 bg-dyu-green/20 border border-dyu-green/40 text-dyu-green text-[12px] font-sans px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-dyu-green" />
              Available Today
            </span>
          ) : talent.availableDay ? (
            <span className="inline-flex items-center gap-1.5 bg-dyu-gold/10 border border-dyu-gold/30 text-dyu-gold text-[12px] font-sans px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-dyu-gold" />
              Available {talent.availableDay}
            </span>
          ) : null}
        </div>

        <div className="mt-5 grid grid-cols-3 divide-x divide-dyu-border border border-dyu-border rounded-xl overflow-hidden">
          {[
            { value: `${talent.years}`, unit: 'yrs', label: 'Experience' },
            { value: `£${talent.rate}`, unit: '/hr', label: 'Rate' },
            { value: `${talent.reviews}`, unit: '', label: 'Shifts' },
          ].map((stat) => (
            <div key={stat.label} className="py-4 text-center">
              <div className="font-display text-[22px] text-dyu-cream leading-none">
                {stat.value}<span className="text-[14px] text-dyu-muted">{stat.unit}</span>
              </div>
              <div className="font-sans text-[11px] text-dyu-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-sans tracking-[0.12em] text-dyu-gold uppercase mb-2">About</p>
          <p className="font-sans text-[14px] text-dyu-muted leading-relaxed">{talent.bio}</p>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-sans tracking-[0.12em] text-dyu-gold uppercase mb-2">Previous Venues</p>
          <div className="flex flex-wrap gap-2">
            {talent.venues.map((venue) => (
              <span key={venue} className="border border-dyu-gold/30 text-dyu-cream text-[12px] font-sans px-3 py-1.5 rounded-full">
                {venue}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-sans tracking-[0.12em] text-dyu-gold uppercase mb-2">Specialties</p>
          <div className="flex flex-wrap gap-2">
            {talent.specialties.map((s) => (
              <span key={s} className="bg-dyu-surface border border-dyu-border text-dyu-cream text-[11px] font-sans px-2.5 py-1 rounded-[4px]">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-sans tracking-[0.12em] text-dyu-gold uppercase mb-2">Reviews</p>
          <div className="flex flex-col gap-3">
            {MOCK_REVIEWS.map((review, i) => (
              <div key={i} className="bg-dyu-surface rounded-xl p-4 border border-dyu-border">
                <div className="text-dyu-gold text-[13px]">{'★'.repeat(review.stars)}</div>
                <p className="font-sans text-[13px] text-dyu-cream italic mt-1">&ldquo;{review.quote}&rdquo;</p>
                <p className="font-sans text-[11px] text-dyu-muted mt-2">{review.attribution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-dyu-bg border-t border-dyu-border px-4 flex items-center gap-3">
        <button className="flex-1 h-11 rounded-[4px] border border-dyu-gold/50 text-dyu-cream font-sans text-[14px] hover:bg-dyu-gold/10 active:bg-dyu-gold/10 transition-colors">
          Send Enquiry
        </button>
        <button
          onClick={() => setShowBookingSheet(true)}
          className="h-11 rounded-[4px] bg-dyu-gold text-dyu-bg font-sans text-[14px] font-medium hover:bg-dyu-gold/90 active:bg-dyu-gold/90 transition-colors px-6"
          style={{ flex: 1.6 }}
        >
          Book This Shift →
        </button>
      </div>

      <BookingSheet
        talent={talent}
        open={showBookingSheet}
        onClose={() => setShowBookingSheet(false)}
      />
    </div>
  )
}
