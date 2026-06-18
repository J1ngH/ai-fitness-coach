import { create } from 'zustand'
import type { WorkoutLog, ExerciseLog, Difficulty } from '../types'
import { loadFromStorage, saveToStorage, KEYS } from '../utils/storage'
import { analyzeWorkoutLogs } from '../utils/planAdjuster'
import { usePlanStore } from './planStore'

interface ActiveSession {
  planId: string
  dayOfWeek: number
  focus: string
  exerciseLogs: ExerciseLog[]
  currentExerciseIndex: number
  startTime: string
}

interface WorkoutState {
  logs: WorkoutLog[]
  activeSession: ActiveSession | null
  todayCompleted: boolean

  startSession: (planId: string, dayOfWeek: number, focus: string,
    exercises: { exerciseId: string; exerciseName: string; sets: number }[]) => void
  logExercise: (log: ExerciseLog) => void
  nextExercise: () => void
  prevExercise: () => void
  getCurrentExerciseLog: () => ExerciseLog | null
  completeSession: (overallRpe: number, notes: string, durationMinutes: number) => WorkoutLog
  cancelSession: () => void
  isTodayCompleted: () => boolean
  getRecentLogs: (count: number) => WorkoutLog[]
  checkForAdjustments: () => void
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  logs: loadFromStorage<WorkoutLog[]>(KEYS.WORKOUT_LOGS, []),
  activeSession: null,
  todayCompleted: false,

  startSession: (planId, dayOfWeek, focus, exercises) => {
    const exerciseLogs: ExerciseLog[] = exercises.map(ex => ({
      exerciseId: ex.exerciseId,
      exerciseName: ex.exerciseName,
      plannedSets: ex.sets,
      completedSets: 0,
      repsPerSet: [],
      weight: 0,
      difficulty: 'just_right' as Difficulty,
      skipped: false,
    }))

    set({
      activeSession: {
        planId,
        dayOfWeek,
        focus,
        exerciseLogs,
        currentExerciseIndex: 0,
        startTime: new Date().toISOString(),
      },
    })
  },

  logExercise: (log) => {
    const session = get().activeSession
    if (!session) return

    const updated = [...session.exerciseLogs]
    updated[session.currentExerciseIndex] = log

    set({
      activeSession: { ...session, exerciseLogs: updated },
    })
  },

  nextExercise: () => {
    const session = get().activeSession
    if (!session) return
    if (session.currentExerciseIndex < session.exerciseLogs.length - 1) {
      set({
        activeSession: { ...session, currentExerciseIndex: session.currentExerciseIndex + 1 },
      })
    }
  },

  prevExercise: () => {
    const session = get().activeSession
    if (!session) return
    if (session.currentExerciseIndex > 0) {
      set({
        activeSession: { ...session, currentExerciseIndex: session.currentExerciseIndex - 1 },
      })
    }
  },

  getCurrentExerciseLog: () => {
    const session = get().activeSession
    if (!session) return null
    return session.exerciseLogs[session.currentExerciseIndex]
  },

  completeSession: (overallRpe, notes, durationMinutes) => {
    const session = get().activeSession
    if (!session) throw new Error('No active session')

    const log: WorkoutLog = {
      id: 'log-' + Date.now(),
      planId: session.planId,
      date: new Date().toISOString(),
      dayOfWeek: session.dayOfWeek,
      focus: session.focus,
      exercises: session.exerciseLogs,
      overallRpe,
      notes,
      durationMinutes,
    }

    const updatedLogs = [...get().logs, log]
    saveToStorage(KEYS.WORKOUT_LOGS, updatedLogs)

    set({
      logs: updatedLogs,
      activeSession: null,
      todayCompleted: true,
    })

    // 异步检查调整建议
    setTimeout(() => get().checkForAdjustments(), 100)

    return log
  },

  cancelSession: () => {
    set({ activeSession: null })
  },

  isTodayCompleted: () => {
    const today = new Date().toISOString().split('T')[0]
    return get().logs.some(l => l.date.startsWith(today))
  },

  getRecentLogs: (count) => {
    return get().logs.slice(-count)
  },

  checkForAdjustments: () => {
    const plan = usePlanStore.getState().currentPlan
    if (!plan) return

    const recentLogs = get().getRecentLogs(10)
    const suggestions = analyzeWorkoutLogs(recentLogs, plan)

    if (suggestions.length > 0) {
      usePlanStore.getState().addAdjustmentSuggestions(suggestions)
    }
  },
}))
