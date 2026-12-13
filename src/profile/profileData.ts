import { completedQuests, questExperience, type QuestStatuses } from '../learning/quests'

export interface ProfileIdentity {
  name: string
  level: number
  avatarUrl?: string
}

export interface ProfileStatistics {
  experience: number
  nextLevelExperience: number
  nexCoin: number
  completedQuests: number
  activeDays: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: 'quest' | 'trophy' | 'check'
}

export interface ActivityEntry {
  id: string
  kind: 'quest' | 'achievement'
  title: string
  detail: string
  experience: number
}

export interface ProfileData {
  user: ProfileIdentity
  statistics: ProfileStatistics
  achievements: readonly Achievement[]
  activity: readonly ActivityEntry[]
}

const demoUser: ProfileIdentity = { name: 'Студент', level: 7 }

const demoAchievements: readonly Achievement[] = [
  { id: 'first-quest', title: 'Перший квест', description: 'Початок шляху', icon: 'quest' },
  { id: 'expert', title: 'Знавець', description: '1000 XP здобуто', icon: 'trophy' },
  { id: 'rhythm', title: 'В ритмі', description: '4 активні дні', icon: 'check' },
]

// The demo source can be replaced by an adapter that returns the same ProfileData.
export function getDemoProfile(statuses: QuestStatuses): ProfileData {
  const completed = completedQuests(statuses)
  const activity: ActivityEntry[] = completed.map((quest) => ({
    id: quest.id,
    kind: 'quest',
    title: 'Квест виконано',
    detail: quest.title,
    experience: quest.xp,
  }))
  activity.push({
    id: 'achievement-expert',
    kind: 'achievement',
    title: 'Досягнення відкрито',
    detail: 'Знавець',
    experience: 1000,
  })

  return {
    user: demoUser,
    statistics: {
      experience: 1150 + questExperience(completed),
      nextLevelExperience: 2000,
      nexCoin: 840,
      completedQuests: 11 + completed.length,
      activeDays: 4,
    },
    achievements: demoAchievements,
    activity,
  }
}
