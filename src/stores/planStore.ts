import { create } from 'zustand'
import type { TrainingPlan, AdjustmentSuggestion } from '../types'
import { loadFromStorage, saveToStorage, KEYS } from '../utils/storage'
import { applyAdjustment } from '../utils/planAdjuster'

interface PlanState {
  currentPlan: TrainingPlan | null
  adjustmentHistory: AdjustmentSuggestion[]
  adjustmentSuggestions: AdjustmentSuggestion[]

  setCurrentPlan: (plan: TrainingPlan) => void
  clearPlan: () => void
  updatePlan: (plan: TrainingPlan) => void
  addAdjustmentSuggestions: (suggestions: AdjustmentSuggestion[]) => void
  applySuggestion: (suggestionId: string) => void
  dismissSuggestion: (suggestionId: string) => void
}

export const usePlanStore = create<PlanState>((set, get) => ({
  currentPlan: loadFromStorage<TrainingPlan | null>(KEYS.TRAINING_PLAN, null),
  adjustmentHistory: loadFromStorage<AdjustmentSuggestion[]>(KEYS.ADJUSTMENTS, []),
  adjustmentSuggestions: [],

  setCurrentPlan: (plan) => {
    saveToStorage(KEYS.TRAINING_PLAN, plan)
    set({ currentPlan: plan, adjustmentSuggestions: [] })
  },

  clearPlan: () => {
    saveToStorage(KEYS.TRAINING_PLAN, null)
    set({ currentPlan: null })
  },

  updatePlan: (plan) => {
    saveToStorage(KEYS.TRAINING_PLAN, plan)
    set({ currentPlan: plan })
  },

  addAdjustmentSuggestions: (suggestions) => {
    set({ adjustmentSuggestions: suggestions })
  },

  applySuggestion: (suggestionId) => {
    const { currentPlan, adjustmentSuggestions, adjustmentHistory } = get()
    if (!currentPlan) return

    const suggestion = adjustmentSuggestions.find(s => s.id === suggestionId)
    if (!suggestion) return

    const updatedPlan = applyAdjustment(currentPlan, suggestion)
    saveToStorage(KEYS.TRAINING_PLAN, updatedPlan)

    const updatedSuggestion = { ...suggestion, applied: true }
    const updatedHistory = [...adjustmentHistory, updatedSuggestion]
    saveToStorage(KEYS.ADJUSTMENTS, updatedHistory)

    set({
      currentPlan: updatedPlan,
      adjustmentSuggestions: adjustmentSuggestions.filter(s => s.id !== suggestionId),
      adjustmentHistory: updatedHistory,
    })
  },

  dismissSuggestion: (suggestionId) => {
    const { adjustmentSuggestions, adjustmentHistory } = get()
    const suggestion = adjustmentSuggestions.find(s => s.id === suggestionId)
    const updated = adjustmentSuggestions.filter(s => s.id !== suggestionId)

    if (suggestion) {
      const dismissed = { ...suggestion, dismissed: true }
      const updatedHistory = [...adjustmentHistory, dismissed]
      saveToStorage(KEYS.ADJUSTMENTS, updatedHistory)
      set({ adjustmentSuggestions: updated, adjustmentHistory: updatedHistory })
    } else {
      set({ adjustmentSuggestions: updated })
    }
  },
}))
