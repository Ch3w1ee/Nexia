import type { TaskStatus } from '../components/TaskCard'

export const quests = [
  { id: 'lab', title: 'Виконати лабораторну роботу', subject: 'Інформатика', category: 'Навчальні', status: 'active', xp: 200 },
  { id: 'slides', title: 'Підготувати презентацію', subject: 'Проєктна робота', category: 'Навчальні', status: 'ready', xp: 150 },
  { id: 'report', title: 'Скласти звіт', subject: 'Самостійна робота', category: 'Щоденні', status: 'done', xp: 100 },
] as const

export type Quest = (typeof quests)[number]
export type QuestStatuses = Partial<Record<Quest['id'], TaskStatus>>

export function questStatus(quest: Quest, statuses: QuestStatuses): TaskStatus {
  return statuses[quest.id] ?? quest.status
}

export function completedQuests(statuses: QuestStatuses) {
  return quests.filter((quest) => questStatus(quest, statuses) === 'done')
}

export function questExperience(completed: readonly Quest[]) {
  return completed.reduce((total, quest) => total + quest.xp, 0)
}
