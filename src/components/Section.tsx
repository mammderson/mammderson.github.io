import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  tag?: string // small red tag after the title, e.g. "New"
  children: ReactNode
}

export function Section({ id, title, tag, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <h2>{title}{tag && <span className="new-tag">{tag}</span>}</h2>
      {children}
    </section>
  )
}
