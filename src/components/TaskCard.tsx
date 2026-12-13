import type { ReactNode } from 'react'
import Icon from './Icon'

export type TaskStatus = 'ready' | 'active' | 'done'

const statusLabel = {
  ready: 'Не розпочато',
  active: 'У процесі',
  done: 'Виконано',
} satisfies Record<TaskStatus, string>

export default function TaskCard({ title, context, status, xp, children, className = '', headerAction }: {
  title: string
  context: string
  status: TaskStatus
  xp: number
  children?: ReactNode
  className?: string
  headerAction?: ReactNode
}) {
  return (
    <article className={`task-card task-${status} ${className}`}>
      <div className="task-main">
        <span className="symbol-box">
          <Icon path={status === 'done' ? 'M5 12l5 5L20 7' : 'M6 3h9l3 3v15H6z M9 10h6 M9 14h6'} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{context}</p>
        </div>
        {headerAction}
      </div>
      <div className="task-meta">
        <span className="task-status">{statusLabel[status]}</span>
        <span className="task-points">+{xp} XP</span>
      </div>
      {children && <div className="task-action">{children}</div>}
    </article>
  )
}
