import type { ActivityEntry } from '../profile/profileData'
import Icon from './Icon'
import InfoBlock from './InfoBlock'

export default function ActivityHistory({ activities }: { activities: readonly ActivityEntry[] }) {
  return (
    <InfoBlock title="Історія активності" aside="Останні події" className="activity-history">
      {activities.length === 0
        ? <p>Історія активності поки порожня.</p>
        : <ul className="activity-list">
          {activities.map(({ id, kind, title, detail, experience }) => (
            <li key={id}>
              <span className="symbol-box"><Icon path={kind === 'quest'
                ? 'M5 12l5 5L20 7'
                : 'M8 4h8v5a4 4 0 0 1-8 0z M8 6H4a5 5 0 0 0 5 5 M16 6h4a5 5 0 0 1-5 5 M12 13v6 M8 20h8'} size={17} /></span>
              <div><strong>{title}</strong><span>{detail}</span></div>
              <span className="reward">{kind === 'quest' ? '+' : ''}{experience} XP</span>
            </li>
          ))}
        </ul>}
    </InfoBlock>
  )
}
