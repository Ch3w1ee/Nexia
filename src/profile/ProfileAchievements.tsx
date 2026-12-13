import Icon from '../components/Icon'
import type { Achievement } from './profileData'

const icons = {
  quest: 'M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h4',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0z M8 6H4a5 5 0 0 0 5 5 M16 6h4a5 5 0 0 1-5 5 M12 13v6 M8 20h8',
  check: 'M5 12l5 5L20 7',
} satisfies Record<Achievement['icon'], string>

export default function ProfileAchievements({ achievements }: { achievements: readonly Achievement[] }) {
  return (
    <section className="profile-achievements" aria-labelledby="profile-achievements-heading">
      <div className="block-heading">
        <h2 id="profile-achievements-heading">Мої досягнення</h2>
        <span className="block-aside">Нагород: {achievements.length}</span>
      </div>
      {achievements.length === 0
        ? <p className="panel empty-note">Поки немає досягнень.</p>
        : <ul className="achievement-grid">
          {achievements.map(({ id, title, description, icon }) => (
            <li key={id}>
              <span className="symbol-box"><Icon path={icons[icon]} size={20} /></span>
              <strong>{title}</strong><span>{description}</span>
            </li>
          ))}
        </ul>}
    </section>
  )
}
