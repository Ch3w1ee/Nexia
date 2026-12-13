import Icon from './Icon'
import InfoBlock from './InfoBlock'
import ProgressBar from './ProgressBar'
import type { ProfileIdentity, ProfileStatistics } from '../profile/profileData'

export default function StudentProgress({ title, user, statistics }: { title: string; user: ProfileIdentity; statistics: ProfileStatistics }) {
  const { experience, nextLevelExperience, nexCoin } = statistics
  return (
    <InfoBlock title={title} aside={`Баланс: ${nexCoin} NexCoin`} className="student-panel">
      <div className="student-panel-inner">
        <div className="student-identity">
          <span className="symbol-box student-avatar"><Icon path="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M5 20a7 7 0 0 1 14 0" /></span>
          <div><strong>{user.name}</strong><span>Рівень {user.level}</span></div>
        </div>
        <div>
          <ProgressBar label="Твій досвід" value={experience} max={nextLevelExperience} />
          <p className="progress-hint">Ще {Math.max(0, nextLevelExperience - experience)} XP до наступного рівня</p>
        </div>
      </div>
    </InfoBlock>
  )
}
