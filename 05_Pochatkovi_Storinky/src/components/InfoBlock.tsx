import { useId, type ReactNode } from 'react'

export default function InfoBlock({ title, aside, className = '', children }: {
  title: string
  aside?: ReactNode
  className?: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section className={`panel info-block ${className}`} aria-labelledby={id}>
      <div className="block-heading">
        <h2 id={id}>{title}</h2>
        {aside && <span className="block-aside">{aside}</span>}
      </div>
      {children}
    </section>
  )
}
