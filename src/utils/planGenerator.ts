import type { UserProfile, TrainingPlan, TrainingDay, PlanExercise, MuscleGroup } from '../types'
import { getExercisesByMuscleAndEquipment, exercises } from '../data/exercises'
import { getFallbackPlan } from '../data/fallbackPlans'

// 模拟 AI 生成延迟
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 根据目标和经验决定每周训练天数对应的分化方案
function getSplitType(
  trainingDays: number[],
  goal: UserProfile['goal']
): { name: string; focusPerDay: { focus: string; muscles: MuscleGroup[] }[] } {
  const dayCount = trainingDays.length

  if (dayCount <= 2) {
    return {
      name: '全身训练',
      focusPerDay: trainingDays.map(() => ({
        focus: '全身训练',
        muscles: ['chest', 'back', 'legs', 'shoulders', 'arms', 'core'],
      })),
    }
  }

  if (dayCount === 3) {
    if (goal === 'fat_loss' || goal === 'endurance') {
      return {
        name: '全身循环',
        focusPerDay: [
          { focus: '全身燃脂 A', muscles: ['chest', 'back', 'legs', 'core', 'full_body'] },
          { focus: '全身燃脂 B', muscles: ['legs', 'shoulders', 'arms', 'core', 'full_body'] },
          { focus: '全身燃脂 C', muscles: ['chest', 'back', 'shoulders', 'core', 'full_body'] },
        ],
      }
    }
    return {
      name: '三分化训练',
      focusPerDay: [
        { focus: '上肢推 + 核心', muscles: ['chest', 'shoulders', 'arms', 'core'] },
        { focus: '下肢 + 核心', muscles: ['legs', 'core'] },
        { focus: '上肢拉 + 核心', muscles: ['back', 'shoulders', 'arms', 'core'] },
      ],
    }
  }

  if (dayCount === 4) {
    return {
      name: '上下肢分化',
      focusPerDay: [
        { focus: '上肢推', muscles: ['chest', 'shoulders', 'arms'] },
        { focus: '下肢力量', muscles: ['legs', 'core'] },
        { focus: '上肢拉', muscles: ['back', 'shoulders', 'arms'] },
        { focus: '下肢耐力', muscles: ['legs', 'core', 'full_body'] },
      ],
    }
  }

  // 5+ 天
  return {
    name: '五分化训练',
    focusPerDay: [
      { focus: '胸部', muscles: ['chest', 'arms'] },
      { focus: '背部', muscles: ['back', 'core'] },
      { focus: '腿部', muscles: ['legs', 'core'] },
      { focus: '肩部', muscles: ['shoulders', 'arms'] },
      { focus: '手臂 + 核心', muscles: ['arms', 'core'] },
    ],
  }
}

// 根据经验决定训练量
function getVolumeParams(experience: UserProfile['experience']): {
  minSets: number
  maxSets: number
  repsRange: string
  intensity: string
} {
  switch (experience) {
    case 'beginner':
      return { minSets: 2, maxSets: 3, repsRange: '12-15', intensity: 'RPE 5-7' }
    case '0-6months':
      return { minSets: 3, maxSets: 4, repsRange: '10-12', intensity: 'RPE 6-8' }
    case '6months-2years':
      return { minSets: 3, maxSets: 4, repsRange: '8-12', intensity: 'RPE 7-9' }
    case '2years+':
      return { minSets: 3, maxSets: 5, repsRange: '6-12', intensity: 'RPE 7-9' }
  }
}

// 根据目标调整 reps 和休息时间
function getGoalParams(goal: UserProfile['goal']): {
  reps: string
  restSeconds: number
} {
  switch (goal) {
    case 'fat_loss':
      return { reps: '12-20', restSeconds: 30 }
    case 'muscle_gain':
      return { reps: '8-12', restSeconds: 60 }
    case 'toning':
      return { reps: '10-15', restSeconds: 45 }
    case 'strength':
      return { reps: '4-8', restSeconds: 90 }
    case 'endurance':
      return { reps: '15-25', restSeconds: 30 }
  }
}

// 从动作池中按肌肉群选取动作
function pickExercises(
  muscles: MuscleGroup[],
  equipment: string[],
  count: number,
  volume: ReturnType<typeof getVolumeParams>,
  goalParams: ReturnType<typeof getGoalParams>
): PlanExercise[] {
  const pool: { ex: typeof exercises[0]; matchMuscle: MuscleGroup }[] = []

  for (const muscle of muscles) {
    const candidates = getExercisesByMuscleAndEquipment(muscle, equipment)
    for (const c of candidates) {
      pool.push({ ex: c, matchMuscle: muscle })
    }
  }

  // 去重
  const seen = new Set<string>()
  const unique = pool.filter(p => {
    if (seen.has(p.ex.id)) return false
    seen.add(p.ex.id)
    return true
  })

  // 优先选复合动作（涉及多肌群）
  unique.sort((a, b) => {
    const aScore = a.ex.muscleGroups.length
    const bScore = b.ex.muscleGroups.length
    return bScore - aScore
  })

  const selected = unique.slice(0, Math.min(count, unique.length))

  return selected.map(({ ex }) => ({
    exerciseId: ex.id,
    name: ex.name,
    sets: volume.minSets + Math.floor(Math.random() * (volume.maxSets - volume.minSets + 1)),
    reps: goalParams.reps,
    restSeconds: goalParams.restSeconds,
    intensity: volume.intensity,
    notes: ex.tips[0] || '',
    alternatives: ex.alternatives.slice(0, 2),
  }))
}

// 主函数：生成个性化训练计划
export async function generatePlan(profile: UserProfile): Promise<TrainingPlan> {
  // 模拟 AI 生成延迟
  await delay(2000 + Math.random() * 2000)

  try {
    const split = getSplitType(profile.trainingDays, profile.goal)
    const volume = getVolumeParams(profile.experience)
    const goalParams = getGoalParams(profile.goal)
    const equipment = profile.equipment.length > 0 ? profile.equipment : ['bodyweight']

    const exercisesPerDay = profile.trainingDuration <= 30 ? 4
      : profile.trainingDuration <= 45 ? 5
      : profile.trainingDuration <= 60 ? 6
      : 7

    const sortedDays = [...profile.trainingDays].sort((a, b) => a - b)

    const days: TrainingDay[] = sortedDays.map((dayOfWeek, index) => {
      // 循环使用 split 模板
      const templateIndex = index % split.focusPerDay.length
      const template = split.focusPerDay[templateIndex]

      const planExercises = pickExercises(
        template.muscles,
        equipment,
        exercisesPerDay,
        volume,
        goalParams
      )

      return {
        dayOfWeek,
        focus: template.focus,
        estimatedDuration: profile.trainingDuration,
        exercises: planExercises,
      }
    })

    const plan: TrainingPlan = {
      id: 'plan-' + Date.now(),
      name: `${split.name}·${getGoalName(profile.goal)}`,
      cycleWeeks: 4,
      currentWeek: 1,
      days,
      createdAt: new Date().toISOString(),
      isActive: true,
    }

    return plan
  } catch (error) {
    console.error('Plan generation failed, using fallback:', error)
    const hasEquipment = profile.equipment.length > 0 && !(
      profile.equipment.length === 1 && profile.equipment[0] === 'bodyweight'
    )
    return getFallbackPlan(profile.goal, hasEquipment)
  }
}

function getGoalName(goal: UserProfile['goal']): string {
  const map = {
    fat_loss: '减脂期',
    muscle_gain: '增肌期',
    toning: '塑形期',
    strength: '力量期',
    endurance: '耐力期',
  }
  return map[goal]
}
