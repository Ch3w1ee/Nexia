import { useEffect, useState } from 'react'
import { quests, questStatus, type Quest, type QuestStatuses } from './quests'

const storageKey = 'nexia-quest-statuses'

function readStatuses(): QuestStatuses {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!value || typeof value !== 'object') return {}
    const saved = value as Record<string, unknown>
    const statuses: QuestStatuses = {}
    for (const { id } of quests) {
      const status = saved[id]
      if (status === 'ready' || status === 'active' || status === 'done') statuses[id] = status
    }
    return statuses
  } catch {
    return {}
  }
}

export function useQuestStatuses() {
  const [statuses, setStatuses] = useState(readStatuses)

  useEffect(() => {
    if (Object.keys(statuses).length === 0) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(statuses))
    } catch {
      // The current tab can still use the quests when browser storage is unavailable.
    }
  }, [statuses])

  function advanceQuest(quest: Quest) {
    setStatuses((current) => {
      const status = questStatus(quest, current)
      if (status === 'done') return current
      return { ...current, [quest.id]: status === 'ready' ? 'active' : 'done' }
    })
  }

  return { statuses, advanceQuest }
}
