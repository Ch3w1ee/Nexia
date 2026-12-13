import type { ProfileStatistics } from './profileData'

export default function ProfileStats({ statistics }: { statistics: ProfileStatistics }) {
  return (
    <dl className="stats-grid profile-stats" aria-label="Статистика профілю">
      <div><dt>Виконані квести</dt><dd>{statistics.completedQuests}</dd></div>
      <div><dt>Отриманий досвід</dt><dd>{statistics.experience}</dd></div>
      <div><dt>Дні активності</dt><dd>{statistics.activeDays}</dd></div>
    </dl>
  )
}
