import { useState } from 'react'
import ActionButton from '../components/ActionButton'
import InfoBlock from '../components/InfoBlock'
import ProgressBar from '../components/ProgressBar'
import TaskCard from '../components/TaskCard'
import WeeklyProgress from '../components/WeeklyProgress'
import { completedQuests, questExperience, quests, questStatus, type Quest, type QuestStatuses } from '../learning/quests'

const filters = ['Усі', 'Навчальні', 'Щоденні'] as const
const totalXp = questExperience(quests)

export default function QuestsPage({ statuses, onAdvance }: { statuses: QuestStatuses; onAdvance: (quest: Quest) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Усі')
  const completed = completedQuests(statuses)
  const earnedXp = questExperience(completed)
  const active = quests.filter((quest) => questStatus(quest, statuses) === 'active').length
  const visible = quests.filter((quest) => filter === 'Усі' || quest.category === filter)

  return (
    <div className="learning-page">
      <div className="page-heading"><h1>Квести</h1><p>Твій шлях до нових знань.</p></div>
      <InfoBlock title="Твій прогрес" aside={`${completed.length} із ${quests.length} виконано`}>
        <ProgressBar label="Досвід за квести" value={earnedXp} max={totalXp} />
      </InfoBlock>
      <section className="page-section" aria-labelledby="quest-heading">
        <fieldset className="quest-filters">
          <legend className="visually-hidden">Категорії квестів</legend>
          {filters.map((item) => (
            <button type="button" key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </fieldset>
        <div className="block-heading"><h2 id="quest-heading">Мої квести</h2><span className="block-aside" role="status">Квестів: {visible.length}</span></div>
        <div className="quest-grid">
          {visible.map((quest) => {
            const status = questStatus(quest, statuses)
            return (
              <TaskCard key={quest.id} title={quest.title} context={`${quest.category} · ${quest.subject}`} status={status} xp={quest.xp}>
                {status !== 'done' && <ActionButton onClick={() => onAdvance(quest)}>{status === 'ready' ? 'Розпочати' : 'Позначити виконаним'}</ActionButton>}
              </TaskCard>
            )
          })}
          <InfoBlock title="Твій результат" className="quest-totals">
            <dl className="stats-grid">
              <div><dt>Виконано</dt><dd>{completed.length}</dd></div>
              <div><dt>У процесі</dt><dd>{active}</dd></div>
              <div><dt>Не розпочато</dt><dd>{quests.length - completed.length - active}</dd></div>
            </dl>
          </InfoBlock>
        </div>
      </section>
      <WeeklyProgress />
    </div>
  )
}
