'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from './Icons'
import type { Talent } from '@/lib/dyuknow/types'

type Props = {
  talent: Talent
  open: boolean
  onClose: () => void
}

export default function BookingSheet({ talent, open, onClose }: Props) {
  const hours = 5
  const subtotal = talent.rate * hours
  const fee = subtotal * 0.15
  const total = subtotal * 1.15

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-40"
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 inset-x-0 z-50 max-w-[390px] mx-auto bg-dyu-surface rounded-t-[20px] px-5 pt-3 pb-8"
          >
            <div className="w-10 h-1 bg-dyu-muted/40 rounded-full mx-auto mb-5" />

            <h2 className="font-display text-2xl text-dyu-cream">Confirm Booking</h2>

            <div className="mt-5 flex items-center justify-between">
              <button className="p-1 text-dyu-gold" aria-label="Previous day">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-sans text-[15px] text-dyu-cream">Mon 30 Jun</span>
              <button className="p-1 text-dyu-gold" aria-label="Next day">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex justify-between gap-3">
              <div className="flex-1 border border-dyu-gold/40 rounded-[4px] px-4 py-2 font-sans text-[14px] text-dyu-cream text-center">
                Start 18:00
              </div>
              <div className="flex-1 border border-dyu-gold/40 rounded-[4px] px-4 py-2 font-sans text-[14px] text-dyu-cream text-center">
                End 23:00
              </div>
            </div>

            <div className="mt-5 bg-dyu-bg rounded-xl p-4 space-y-2 font-sans text-[13px]">
              <div className="flex justify-between">
                <span className="text-dyu-muted">{hours} hours</span>
                <span className="text-dyu-cream">£{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dyu-muted">Dyuknow fee</span>
                <span className="text-dyu-gold">£{fee.toFixed(2)}</span>
              </div>
              <div className="border-t border-dyu-border pt-2 flex justify-between">
                <span className="text-dyu-cream font-medium">Total</span>
                <span className="text-dyu-cream font-medium">£{total.toFixed(2)}</span>
              </div>
            </div>

            <button className="mt-6 w-full h-[52px] bg-dyu-gold text-dyu-bg font-sans text-[15px] font-medium rounded-[4px] active:opacity-90 transition-opacity">
              Confirm &amp; Pay →
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
