import ActivityHistory from '../components/ActivityHistory'
import Icon from '../components/Icon'
import ProfileAchievements from '../profile/ProfileAchievements'
import ProfileOverview from '../profile/ProfileOverview'
import ProfileStats from '../profile/ProfileStats'
import type { ProfileData } from '../profile/profileData'
import '../profile/profile.css'

export default function ProfilePage({ profile }: { profile: ProfileData }) {
  const { user, statistics, achievements, activity } = profile

  return (
    <div className="learning-page profile-page">
      <ProfileOverview user={user} statistics={statistics} />
      <ProfileStats statistics={statistics} />
      <ProfileAchievements achievements={achievements} />
      <ActivityHistory activities={activity} />
      <details className="profile-settings">
        <summary>
          <Icon path="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M5 20a7 7 0 0 1 14 0" />
          Налаштування профілю
          <span className="profile-settings-arrow"><Icon path="M9 6l6 6-6 6" size={18} /></span>
        </summary>
        <div className="profile-settings-content">
          <p>Редагування даних буде доступне після підключення облікового запису.</p>
          <a className="text-link" href="#/login">Вхід до облікового запису</a>
          <a className="text-link" href="#/about">Про Nexia</a>
        </div>
      </details>
    </div>
  )
}
