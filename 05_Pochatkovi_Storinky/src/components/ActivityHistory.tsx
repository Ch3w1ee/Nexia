import type { Quest } from '../learning/quests'
import Icon from './Icon'
import InfoBlock from './InfoBlock'

export default function ActivityHistory({ completed }: { completed: readonly Quest[] }) {
  return (
    <InfoBlock title="Історія активності" aside="Останні події">
      <ul className="activity-list">
        {completed.map((quest) => (
          <li key={quest.id}>
            <span className="symbol-box"><Icon path="M5 12l5 5L20 7" size={17} /></span>
            <div><strong>Квест виконано</strong><span>{quest.title}</span></div>
            <span className="reward">+{quest.xp} XP</span>
          </li>
        ))}
        <li>
          <span className="symbol-box"><Icon path="M8 4h8v5a4 4 0 0 1-8 0z M8 6H4a5 5 0 0 0 5 5 M16 6h4a5 5 0 0 1-5 5 M12 13v6 M8 20h8" size={17} /></span>
          <div><strong>Досягнення відкрито</strong><span>Знавець</span></div>
          <span className="reward">1000 XP</span>
        </li>
      </ul>
    </InfoBlock>
  )
}
