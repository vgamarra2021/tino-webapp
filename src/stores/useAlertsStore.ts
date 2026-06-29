import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { ALERTS } from '@/data/alerts'
import { CAMPAIGNS } from '@/data/campaigns'
import { AI_SUGGESTIONS } from '@/data/aiSuggestions'
import { SEED_CHAT } from '@/data/chat'
import type { Alert, Campaign, AISuggestion, ChatMessage } from '@/types'

export const useAlertsStore = defineStore('alerts', () => {
  const alerts = ref<Alert[]>([...ALERTS])
  const campaigns = ref<Campaign[]>([...CAMPAIGNS])
  const suggestions = ref<AISuggestion[]>([...AI_SUGGESTIONS])
  const chat = ref<ChatMessage[]>([...SEED_CHAT])

  const unreadCount = computed(() => alerts.value.filter((a) => a.unread).length)
  const activeCampaigns = computed(() => {
    const now = new Date('2026-06-28')
    return campaigns.value
      .filter((c) => {
        const s = new Date(c.startsAt)
        const e = new Date(c.endsAt)
        return now >= new Date(s.getTime() - 30 * 86400000) && now <= e
      })
      .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
  })
  const upcomingCampaigns = computed(() => {
    const now = new Date('2026-06-28')
    return campaigns.value
      .filter((c) => new Date(c.startsAt) > now)
      .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
  })

  function markRead(id: string) {
    const a = alerts.value.find((x) => x.id === id)
    if (a) a.unread = false
  }

  function markAllRead() {
    alerts.value = alerts.value.map((a) => ({ ...a, unread: false }))
  }

  function pushChat(message: ChatMessage) {
    chat.value = [...chat.value, message]
  }

  function clearChat() {
    chat.value = []
  }

  return {
    alerts,
    campaigns,
    suggestions,
    chat,
    unreadCount,
    activeCampaigns,
    upcomingCampaigns,
    markRead,
    markAllRead,
    pushChat,
    clearChat,
  }
})
