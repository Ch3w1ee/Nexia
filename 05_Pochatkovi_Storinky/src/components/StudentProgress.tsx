import Icon from './Icon'
import InfoBlock from './InfoBlock'
import ProgressBar from './ProgressBar'

export default function StudentProgress({ title, experience }: { title: string; experience: number }) {
  return (
    <InfoBlock title={title} aside="Баланс: 840 NexCoin" className="student-panel">
      <div className="student-panel-inner">
        <div className="student-identity">
          <span className="symbol-box student-avatar"><Icon path="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M5 20a7 7 0 0 1 14 0" /></span>
          <div><strong>Студент</strong><span>Рівень 7</span></div>
        </div>
        <div>
          <ProgressBar label="Твій досвід" value={experience} max={2000} />
          <p className="progress-hint">Ще {2000 - experience} XP до наступного рівня</p>
        </div>
      </div>
    </InfoBlock>
  )
}
