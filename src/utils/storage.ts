const KEYS = {
  USER_PROFILE: 'afc_user_profile',
  TRAINING_PLAN: 'afc_training_plan',
  WORKOUT_LOGS: 'afc_workout_logs',
  ADJUSTMENTS: 'afc_adjustments',
  ONBOARDING_DONE: 'afc_onboarding_done',
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error('Failed to save to localStorage:', e)
  }
}

export function removeFromStorage(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    console.error('Failed to remove from localStorage:', e)
  }
}

export { KEYS }
