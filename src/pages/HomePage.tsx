import ActionButton from '../components/ActionButton'
import ActivityHistory from '../components/ActivityHistory'
import Icon from '../components/Icon'
import InfoBlock from '../components/InfoBlock'
import StudentProgress from '../components/StudentProgress'
import TaskCard from '../components/TaskCard'
import WeeklyProgress from '../components/WeeklyProgress'
import { quests, questStatus, type QuestStatuses } from '../learning/quests'
import type { ProfileData } from '../profile/profileData'
import { navigation } from '../navigation'

const quickAccess = navigation.filter(({ id }) => id !== 'home')

export default function HomePage({ statuses, profile }: { statuses: QuestStatuses; profile: ProfileData }) {
  const today = quests.filter((quest) => questStatus(quest, statuses) !== 'done')

  return (
    <div className="learning-page">
      <div className="page-heading">
        <h1>Головна</h1>
        <p>Навчайся та відкривай нові можливості.</p>
      </div>
      <StudentProgress title="Твій навчальний прогрес" user={profile.user} statistics={profile.statistics} />
      <section className="page-section" aria-labelledby="quick-access">
        <h2 id="quick-access">Швидкий доступ</h2>
        <div className="quick-access">
          {quickAccess.map(({ id, icon, href, label }) => (
            <ActionButton key={id} href={href} variant="secondary">
              <Icon path={icon} size={19} />{label}
            </ActionButton>
          ))}
        </div>
      </section>
      <div className="dashboard-split">
        <section className="page-section today" aria-labelledby="today-title">
          <div className="block-heading"><h2 id="today-title">Сьогодні</h2><span className="block-aside">Завдань: {today.length}</span></div>
          {today.map((quest) => (
            <TaskCard key={quest.id} title={quest.title} context={quest.subject} status={questStatus(quest, statuses)} xp={quest.xp} />
          ))}
          {today.length === 0 && <p className="empty-note">Усі завдання виконано.</p>}
          <ActionButton href="#/quests">Перейти до квестів</ActionButton>
        </section>
        <div className="dashboard-side">
          <WeeklyProgress />
          <InfoBlock title="Останнє досягнення">
            <div className="recent-achievement"><span className="symbol-box"><Icon path="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7L6.8 19l1-5.8-4.2-4.1 5.8-.8z" /></span><div><strong>Знавець</strong><p>1000 XP здобуто</p></div></div>
          </InfoBlock>
        </div>
      </div>
      <ActivityHistory activities={profile.activity} />
    </div>
  )
}
