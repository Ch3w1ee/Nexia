import { useId, useState } from 'react'
import ActionButton from '../components/ActionButton'
import Icon from '../components/Icon'
import TaskCard, { type TaskStatus } from '../components/TaskCard'
import type { Quest } from './quests'

export default function QuestCard({ quest, status, onAdvance }: {
  quest: Quest
  status: TaskStatus
  onAdvance: () => void
}) {
  const actionId = useId()
  const resultId = useId()
  const [expanded, setExpanded] = useState(false)
  const [resultVisible, setResultVisible] = useState(false)

  return (
    <TaskCard
      title={quest.title}
      context={`${quest.category} · ${quest.subject}`}
      status={status}
      xp={quest.xp}
      className={`quest-card ${expanded ? 'quest-card-expanded' : ''}`}
      headerAction={
        <button className="quest-disclosure" type="button"
          aria-label={`Дії: ${quest.title}`} aria-expanded={expanded} aria-controls={actionId}
          onClick={() => setExpanded(value => !value)}>
          <Icon path="M9 6l6 6-6 6" size={18} />
        </button>
      }
    >
      <div id={actionId} className="quest-card-actions">
        {status === 'done'
          ? <>
              <ActionButton variant="secondary" aria-expanded={resultVisible} aria-controls={resultId}
                onClick={() => setResultVisible(value => !value)}>
                {resultVisible ? 'Приховати результат' : 'Переглянути результат'}
              </ActionButton>
              <div id={resultId} hidden={!resultVisible} className="quest-result-detail">
                <p>Квест виконано. Нараховано {quest.xp} XP.</p>
              </div>
            </>
          : <ActionButton onClick={onAdvance}>
              {status === 'ready' ? 'Розпочати' : 'Позначити виконаним'}
            </ActionButton>}
      </div>
    </TaskCard>
  )
}
