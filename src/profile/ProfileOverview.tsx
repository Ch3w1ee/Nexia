import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'
import type { ProfileIdentity, ProfileStatistics } from './profileData'

export default function ProfileOverview({ user, statistics }: {
  user: ProfileIdentity
  statistics: ProfileStatistics
}) {
  const { experience, nextLevelExperience, nexCoin } = statistics

  return (
    <section className="panel profile-overview" aria-label="Інформація користувача">
      <div className="profile-overview-heading">
        <h2>{user.name}</h2>
        <span>Баланс: {nexCoin} NexCoin</span>
      </div>
      <div className="profile-overview-grid">
        <div className="profile-identity-card">
          <span className="symbol-box student-avatar">
            {user.avatarUrl
              ? <img src={user.avatarUrl} alt="" />
              : <Icon path="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M5 20a7 7 0 0 1 14 0" size={27} />}
          </span>
          <div className="profile-identity-copy">
            <strong>{user.name}</strong>
            <span>Рівень {user.level}</span>
          </div>
          <dl className="profile-balance">
            <div>
              <dt>NexCoin</dt>
              <dd><Icon path="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9 16V8l6 8V8" size={16} />{nexCoin}</dd>
            </div>
          </dl>
        </div>
        <div className="profile-xp-card">
          <ProgressBar label="Твій досвід" value={experience} max={nextLevelExperience} />
          <p className="progress-hint">Ще {Math.max(0, nextLevelExperience - experience)} XP до наступного рівня</p>
        </div>
      </div>
    </section>
  )
}
