// ========== 用户档案 ==========
export interface UserProfile {
  gender: 'male' | 'female' | 'other'
  age: number
  height: number // cm
  weight: number // kg
  goal: 'fat_loss' | 'muscle_gain' | 'toning' | 'strength' | 'endurance'
  experience: 'beginner' | '0-6months' | '6months-2years' | '2years+'
  trainingDays: number[] // 1-7 代表周一到周日
  trainingDuration: 30 | 45 | 60 | 90
  equipment: string[]
  location: 'home' | 'gym' | 'outdoor'
  injuries: string
  createdAt: string
  updatedAt: string
}

export const GOAL_LABELS: Record<UserProfile['goal'], string> = {
  fat_loss: '减脂',
  muscle_gain: '增肌',
  toning: '塑形',
  strength: '力量',
  endurance: '耐力',
}

export const EXPERIENCE_LABELS: Record<UserProfile['experience'], string> = {
  'beginner': '零基础',
  '0-6months': '0-6个月',
  '6months-2years': '6个月-2年',
  '2years+': '2年以上',
}

export const DAY_LABELS: Record<number, string> = {
  1: '周一', 2: '周二', 3: '周三', 4: '周四', 5: '周五', 6: '周六', 7: '周日',
}

// ========== 动作 ==========
export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'full_body'
export type Equipment = 'bodyweight' | 'dumbbell' | 'barbell' | 'band' | 'cable' | 'machine' | 'kettlebell'

export const MUSCLE_LABELS: Record<MuscleGroup, string> = {
  chest: '胸',
  back: '背',
  legs: '腿',
  shoulders: '肩',
  arms: '臂',
  core: '核心',
  full_body: '全身',
}

export const EQUIPMENT_LABELS: Record<Equipment, string> = {
  bodyweight: '自重',
  dumbbell: '哑铃',
  barbell: '杠铃',
  band: '弹力带',
  cable: '龙门架',
  machine: '器械',
  kettlebell: '壶铃',
}

export interface Exercise {
  id: string
  name: string
  muscleGroups: { group: MuscleGroup; role: 'primary' | 'secondary' | 'assist' }[]
  equipment: Equipment[]
  tips: string[]
  commonMistakes: string[]
  alternatives: string[]
  hasWeight: boolean // 是否涉及重量
}

// ========== 训练计划 ==========
export interface PlanExercise {
  exerciseId: string
  name: string
  sets: number
  reps: string // "10-12" | "8-10" | "15-20" | "至力竭"
  restSeconds: number
  intensity: string // "RPE 6-7" | "RPE 7-8" | "RPE 8-9"
  notes: string
  alternatives: string[]
}

export interface TrainingDay {
  dayOfWeek: number
  focus: string
  estimatedDuration: number
  exercises: PlanExercise[]
}

export interface TrainingPlan {
  id: string
  name: string
  cycleWeeks: number
  currentWeek: number
  days: TrainingDay[]
  createdAt: string
  isActive: boolean
}

// ========== 训练记录 ==========
export type Difficulty = 'too_easy' | 'just_right' | 'hard' | 'cant_complete'

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  too_easy: '太轻松',
  just_right: '刚好',
  hard: '吃力',
  cant_complete: '无法完成',
}

export interface ExerciseLog {
  exerciseId: string
  exerciseName: string
  plannedSets: number
  completedSets: number
  repsPerSet: number[]    // 每组实际次数
  weight: number          // 使用重量 kg
  difficulty: Difficulty
  skipped: boolean
}

export interface WorkoutLog {
  id: string
  planId: string
  date: string            // ISO date
  dayOfWeek: number
  focus: string
  exercises: ExerciseLog[]
  overallRpe: number      // 1-10
  notes: string
  durationMinutes: number
}

// ========== 调整建议 ==========
export interface AdjustmentSuggestion {
  id: string
  exerciseId: string
  exerciseName: string
  reason: 'too_easy_consecutive' | 'cant_complete_consecutive' | 'injury' | 'equipment_change'
  description: string
  adjustment: string
  suggestedAt: string
  applied: boolean
  dismissed: boolean
}

// ========== 动作库筛选 ==========
export interface ExerciseFilter {
  search: string
  muscleGroup: MuscleGroup | 'all'
  equipment: Equipment | 'all'
}
