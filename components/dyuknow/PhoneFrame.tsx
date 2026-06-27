export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="
      w-full min-h-screen bg-dyu-bg
      min-[430px]:bg-[#060503] min-[430px]:flex min-[430px]:items-center min-[430px]:justify-center min-[430px]:py-10
    ">
      <div className="
        relative w-full h-screen bg-dyu-bg overflow-hidden
        min-[430px]:w-[390px] min-[430px]:h-[844px]
        min-[430px]:rounded-[44px]
        min-[430px]:ring-1 min-[430px]:ring-dyu-gold/20
        min-[430px]:shadow-[0_40px_80px_rgba(0,0,0,0.6)]
      ">
        {children}
      </div>
    </div>
  )
}
