import type { ReactNode } from 'react'

type Props = {
  topBar: ReactNode
  children: ReactNode
  bottomNav?: ReactNode
  className?: string
}

export default function ScreenShell({ topBar, children, bottomNav, className }: Props) {
  return (
    <div className={`flex flex-col h-full bg-dyu-bg overflow-hidden ${className ?? ''}`}>
      {topBar}
      <main className="flex-1 overflow-y-auto scrollbar-hide">
        {children}
      </main>
      {bottomNav}
    </div>
  )
}
