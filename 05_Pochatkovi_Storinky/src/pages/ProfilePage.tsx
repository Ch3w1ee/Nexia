import ActivityHistory from '../components/ActivityHistory'
import Icon from '../components/Icon'
import InfoBlock from '../components/InfoBlock'
import StudentProgress from '../components/StudentProgress'
import { completedQuests, questExperience, type QuestStatuses } from '../learning/quests'

const achievements = [
  { title: 'Перший квест', detail: 'Початок шляху', path: 'M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7L6.8 19l1-5.8-4.2-4.1 5.8-.8z' },
  { title: 'Знавець', detail: '1000 XP здобуто', path: 'M8 4h8v5a4 4 0 0 1-8 0z M8 6H4a5 5 0 0 0 5 5 M16 6h4a5 5 0 0 1-5 5 M12 13v6 M8 20h8' },
  { title: 'В ритмі', detail: '4 активні дні', path: 'M5 12l5 5L20 7' },
]

export default function ProfilePage({ statuses }: { statuses: QuestStatuses }) {
  const completed = completedQuests(statuses)
  const experience = 1150 + questExperience(completed)
  return (
    <div className="learning-page">
      <div className="page-heading"><h1>Мій профіль</h1><p>Твої результати та досягнення.</p></div>
      <StudentProgress title="Студент" experience={experience} />
      <dl className="stats-grid profile-stats" aria-label="Статистика профілю">
        <div><dt>Виконані квести</dt><dd>{11 + completed.length}</dd></div>
        <div><dt>Отриманий досвід</dt><dd>{experience}</dd></div>
        <div><dt>Дні активності</dt><dd>4</dd></div>
      </dl>
      <InfoBlock title="Мої досягнення" aside="3 нагороди" className="achievements">
        <ul className="achievement-grid">
          {achievements.map(({ title, detail, path }) => (
            <li key={title}><span className="symbol-box"><Icon path={path} size={18} /></span><strong>{title}</strong><span>{detail}</span></li>
          ))}
        </ul>
      </InfoBlock>
      <ActivityHistory completed={completed} />
    </div>
  )
}
