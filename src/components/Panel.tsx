
import type { ReactNode } from 'react'

type PanelProps = {
  title: string
  children: ReactNode
  className?: string
}

export default function Panel({
  title,
  children,
  className,
}: PanelProps) {
  return (
    <section className={`bg-white rounded-2xl px-2 ${className}`}>
      <h3 className="border-b-gray-300 border-b py-2 mb-2 font-bold">{title}</h3>
      <div className="text-left">
        {children}
      </div>
    </section>
  )
}
