import { useState } from 'react'
import InfoBlock from '../components/InfoBlock'
import WeeklyProgress from '../components/WeeklyProgress'
import QuestCard from '../learning/QuestCard'
import { completedQuests, questExperience, quests, questStatus, type Quest, type QuestStatuses } from '../learning/quests'
import '../learning/quests.css'

const filters = ['Усі', 'Навчальні', 'Щоденні'] as const
const totalXp = questExperience(quests)

export default function QuestsPage({ statuses, onAdvance }: { statuses: QuestStatuses; onAdvance: (quest: Quest) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Усі')
  const completed = completedQuests(statuses)
  const earnedXp = questExperience(completed)
  const active = quests.filter((quest) => questStatus(quest, statuses) === 'active').length
  const visible = quests.filter((quest) => filter === 'Усі' || quest.category === filter)
  const remainingXp = totalXp - earnedXp

  return (
    <div className="learning-page quests-page">
      <InfoBlock title="Твій прогрес" aside={`${completed.length} із ${quests.length} виконано`} className="quests-progress">
        <div className="progress-copy">
          <progress aria-label="Досвід за квести" value={earnedXp} max={totalXp} />
          <div className="progress-label">
            <span>Отримано {earnedXp} XP</span>
            <span>Ще {remainingXp} XP попереду</span>
          </div>
        </div>
        <p className="quests-progress-tip">{completed.length === quests.length
          ? 'Усі квести виконано!'
          : 'Продовжуй виконувати завдання та здобувай досвід.'}</p>
      </InfoBlock>
      <section className="page-section quests-section" aria-labelledby="quest-heading">
        <fieldset className="quest-filters">
          <legend className="visually-hidden">Категорії квестів</legend>
          {filters.map((item) => (
            <button type="button" key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </fieldset>
        <div className="block-heading"><h2 id="quest-heading">Мої квести</h2><span className="block-aside" role="status">Квестів: {visible.length}</span></div>
        <div className="quest-grid">
          {visible.map((quest) => (
            <QuestCard key={quest.id} quest={quest} status={questStatus(quest, statuses)} onAdvance={() => onAdvance(quest)} />
          ))}
          <InfoBlock title="Твій результат" className="quest-totals">
            <dl className="stats-grid">
              <div><dt>Виконано</dt><dd>{completed.length}</dd></div>
              <div><dt>У процесі</dt><dd>{active}</dd></div>
              <div><dt>Не розпочато</dt><dd>{quests.length - completed.length - active}</dd></div>
            </dl>
            <p>{remainingXp > 0 ? `Виконай решту квестів та отримай ще ${remainingXp} XP.` : 'Ти здобув увесь доступний досвід.'}</p>
          </InfoBlock>
        </div>
      </section>
      <WeeklyProgress className="quests-weekly" />
    </div>
  )
}
