import type { WorkoutLog, ExerciseLog, AdjustmentSuggestion, TrainingPlan, PlanExercise } from '../types'

// 分析最近训练记录，生成调整建议
export function analyzeWorkoutLogs(
  recentLogs: WorkoutLog[],
  currentPlan: TrainingPlan
): AdjustmentSuggestion[] {
  if (recentLogs.length < 3) return []

  const suggestions: AdjustmentSuggestion[] = []
  const recent3 = recentLogs.slice(-3)

  // 统计每个动作的难度标记
  const exerciseDifficulty: Record<string, DifficultyCount[]> = {}

  for (const log of recent3) {
    for (const exLog of log.exercises) {
      if (exLog.skipped) continue
      if (!exerciseDifficulty[exLog.exerciseId]) {
        exerciseDifficulty[exLog.exerciseId] = []
      }
      exerciseDifficulty[exLog.exerciseId].push({
        difficulty: exLog.difficulty,
        weight: exLog.weight,
      })
    }
  }

  // 检测连续太轻松
  for (const [exerciseId, records] of Object.entries(exerciseDifficulty)) {
    if (records.length < 3) continue

    const allTooEasy = records.every(r => r.difficulty === 'too_easy')
    const allCantComplete = records.every(r => r.difficulty === 'cant_complete')

    if (allTooEasy) {
      const planExercise = findExerciseInPlan(currentPlan, exerciseId)
      if (planExercise && planExercise.hasWeight !== false) {
        const avgWeight = Math.round(records.reduce((s, r) => s + r.weight, 0) / records.length)
        suggestions.push({
          id: 'adj-' + Date.now() + '-' + exerciseId,
          exerciseId,
          exerciseName: planExercise.name,
          reason: 'too_easy_consecutive',
          description: `${planExercise.name}连续${records.length}次训练都感觉太轻松`,
          adjustment: `建议增加重量：${avgWeight}kg → ${avgWeight + 2.5}kg，或每组增加2次`,
          suggestedAt: new Date().toISOString(),
          applied: false,
          dismissed: false,
        })
      }
    }

    if (allCantComplete) {
      const planExercise = findExerciseInPlan(currentPlan, exerciseId)
      if (planExercise) {
        suggestions.push({
          id: 'adj-' + Date.now() + '-' + exerciseId,
          exerciseId,
          exerciseName: planExercise.name,
          reason: 'cant_complete_consecutive',
          description: `${planExercise.name}连续${records.length}次训练都无法按计划完成`,
          adjustment: `建议降低难度：减少组数或降低重量，或替换为「${planExercise.alternatives?.[0] || '更简单的变式'}」`,
          suggestedAt: new Date().toISOString(),
          applied: false,
          dismissed: false,
        })
      }
    }
  }

  return suggestions
}

interface DifficultyCount {
  difficulty: ExerciseLog['difficulty']
  weight: number
}

function findExerciseInPlan(plan: TrainingPlan, exerciseId: string): (PlanExercise & { hasWeight?: boolean }) | null {
  for (const day of plan.days) {
    for (const ex of day.exercises) {
      if (ex.exerciseId === exerciseId) {
        // 通过检查 reps 是否包含重量相关关键词来判断
        const hasWeight = !ex.name.includes('俯卧撑') &&
          !ex.name.includes('引体') &&
          !ex.name.includes('平板支撑') &&
          !ex.name.includes('卷腹') &&
          !ex.name.includes('抬腿') &&
          !ex.name.includes('死虫') &&
          !ex.name.includes('鸟狗') &&
          !ex.name.includes('登山者') &&
          !ex.name.includes('开合跳')
        return { ...ex, hasWeight }
      }
    }
  }
  return null
}

// 应用调整建议到计划
export function applyAdjustment(
  plan: TrainingPlan,
  suggestion: AdjustmentSuggestion
): TrainingPlan {
  const newPlan = structuredClone(plan)

  for (const day of newPlan.days) {
    for (const ex of day.exercises) {
      if (ex.exerciseId === suggestion.exerciseId) {
        if (suggestion.reason === 'too_easy_consecutive') {
          // 增加 reps 范围
          const match = ex.reps.match(/(\d+)-(\d+)/)
          if (match) {
            const min = parseInt(match[1]) + 2
            const max = parseInt(match[2]) + 2
            ex.reps = `${min}-${max}`
          }
          ex.notes = '(已加重) ' + ex.notes
        } else if (suggestion.reason === 'cant_complete_consecutive') {
          // 减少组数或降低 reps
          if (ex.sets > 2) ex.sets -= 1
          const match = ex.reps.match(/(\d+)-(\d+)/)
          if (match) {
            const min = Math.max(4, parseInt(match[1]) - 2)
            const max = Math.max(6, parseInt(match[2]) - 2)
            ex.reps = `${min}-${max}`
          }
          ex.notes = '(已降难度) ' + ex.notes
        }
      }
    }
  }

  return newPlan
}
