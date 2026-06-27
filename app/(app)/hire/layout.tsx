import PhoneFrame from '@/components/dyuknow/PhoneFrame'

export default function HireLayout({ children }: { children: React.ReactNode }) {
  return (
    <PhoneFrame>
      <div className="relative w-full h-full overflow-hidden">
        {children}
      </div>
    </PhoneFrame>
  )
}
