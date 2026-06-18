import { create } from 'zustand'
import type { UserProfile } from '../types'
import { loadFromStorage, saveToStorage, KEYS } from '../utils/storage'

interface UserState {
  profile: UserProfile | null
  onboardingDone: boolean
  setProfile: (profile: UserProfile) => void
  updateProfile: (updates: Partial<UserProfile>) => void
  setOnboardingDone: (done: boolean) => void
  hasProfile: () => boolean
  getBmi: () => number | null
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: loadFromStorage<UserProfile | null>(KEYS.USER_PROFILE, null),
  onboardingDone: loadFromStorage<boolean>(KEYS.ONBOARDING_DONE, false),

  setProfile: (profile) => {
    const now = new Date().toISOString()
    const withDates = { ...profile, createdAt: now, updatedAt: now }
    saveToStorage(KEYS.USER_PROFILE, withDates)
    set({ profile: withDates, onboardingDone: true })
    saveToStorage(KEYS.ONBOARDING_DONE, true)
  },

  updateProfile: (updates) => {
    const current = get().profile
    if (!current) return
    const updated = { ...current, ...updates, updatedAt: new Date().toISOString() }
    saveToStorage(KEYS.USER_PROFILE, updated)
    set({ profile: updated })
  },

  setOnboardingDone: (done) => {
    saveToStorage(KEYS.ONBOARDING_DONE, done)
    set({ onboardingDone: done })
  },

  hasProfile: () => {
    return get().profile !== null && get().onboardingDone
  },

  getBmi: () => {
    const p = get().profile
    if (!p || !p.height || !p.weight) return null
    const h = p.height / 100
    return Math.round((p.weight / (h * h)) * 10) / 10
  },
}))
