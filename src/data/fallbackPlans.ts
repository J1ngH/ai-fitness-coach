import type { TrainingPlan } from '../types'

// 兜底模板：新手减脂（自重为主）
export const fallbackPlanFatLoss: TrainingPlan = {
  id: 'fallback-fat-loss',
  name: '新手减脂·自重循环',
  cycleWeeks: 4,
  currentWeek: 1,
  days: [
    {
      dayOfWeek: 1,
      focus: '全身燃脂',
      estimatedDuration: 30,
      exercises: [
        { exerciseId: 'jumping-jack', name: '开合跳', sets: 3, reps: '30秒', restSeconds: 30, intensity: 'RPE 5-6', notes: '热身，逐步提高心率', alternatives: ['高抬腿'] },
        { exerciseId: 'squat', name: '自重深蹲', sets: 3, reps: '15-20', restSeconds: 45, intensity: 'RPE 6-7', notes: '慢下快上，膝盖与脚尖同向', alternatives: ['高脚杯深蹲'] },
        { exerciseId: 'push-up', name: '俯卧撑', sets: 3, reps: '8-12', restSeconds: 45, intensity: 'RPE 7-8', notes: '可从跪姿开始', alternatives: ['上斜俯卧撑'] },
        { exerciseId: 'mountain-climber', name: '登山者', sets: 3, reps: '20次/侧', restSeconds: 30, intensity: 'RPE 7-8', notes: '保持核心收紧', alternatives: ['高抬腿'] },
        { exerciseId: 'plank', name: '平板支撑', sets: 3, reps: '30-45秒', restSeconds: 30, intensity: 'RPE 6-7', notes: '身体一条直线，自然呼吸', alternatives: ['侧平板'] },
        { exerciseId: 'glute-bridge', name: '臀桥', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 6-7', notes: '顶峰收缩臀肌', alternatives: ['单腿臀桥'] },
      ],
    },
    {
      dayOfWeek: 3,
      focus: '全身燃脂',
      estimatedDuration: 30,
      exercises: [
        { exerciseId: 'jumping-jack', name: '开合跳', sets: 3, reps: '30秒', restSeconds: 30, intensity: 'RPE 5-6', notes: '热身', alternatives: ['高抬腿'] },
        { exerciseId: 'lunge', name: '弓步蹲', sets: 3, reps: '10-12/侧', restSeconds: 45, intensity: 'RPE 6-7', notes: '身体直立，前膝不超脚尖', alternatives: ['保加利亚分腿蹲'] },
        { exerciseId: 'diamond-push-up', name: '钻石俯卧撑', sets: 3, reps: '6-10', restSeconds: 45, intensity: 'RPE 7-8', notes: '侧重三头肌', alternatives: ['窄距俯卧撑'] },
        { exerciseId: 'russian-twist', name: '俄罗斯转体', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 6-7', notes: '只转动躯干', alternatives: ['自行车卷腹'] },
        { exerciseId: 'leg-raise', name: '仰卧抬腿', sets: 3, reps: '12-15', restSeconds: 30, intensity: 'RPE 6-7', notes: '腰部贴地', alternatives: ['反向卷腹'] },
        { exerciseId: 'burpee', name: '波比跳', sets: 3, reps: '6-8', restSeconds: 45, intensity: 'RPE 8-9', notes: '控制呼吸节奏', alternatives: ['半波比'] },
      ],
    },
    {
      dayOfWeek: 5,
      focus: '全身燃脂',
      estimatedDuration: 30,
      exercises: [
        { exerciseId: 'jumping-jack', name: '开合跳', sets: 3, reps: '30秒', restSeconds: 30, intensity: 'RPE 5-6', notes: '热身', alternatives: ['高抬腿'] },
        { exerciseId: 'bulgarian-split-squat', name: '保加利亚分腿蹲', sets: 3, reps: '10-12/侧', restSeconds: 45, intensity: 'RPE 7-8', notes: '前脚离凳足够远', alternatives: ['弓步蹲'] },
        { exerciseId: 'push-up', name: '俯卧撑', sets: 3, reps: '10-15', restSeconds: 45, intensity: 'RPE 7-8', notes: '尝试增加次数', alternatives: ['跪姿俯卧撑'] },
        { exerciseId: 'mountain-climber', name: '登山者', sets: 3, reps: '25次/侧', restSeconds: 30, intensity: 'RPE 8-9', notes: '加快节奏', alternatives: ['高抬腿'] },
        { exerciseId: 'bicycle-crunch', name: '自行车卷腹', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 6-7', notes: '慢速控制', alternatives: ['卷腹'] },
        { exerciseId: 'dead-bug', name: '死虫式', sets: 3, reps: '10/侧', restSeconds: 30, intensity: 'RPE 5-6', notes: '腰部始终贴地', alternatives: ['鸟狗式'] },
      ],
    },
  ],
  createdAt: new Date().toISOString(),
  isActive: true,
}

// 兜底模板：新手增肌（哑铃）
export const fallbackPlanMuscleGain: TrainingPlan = {
  id: 'fallback-muscle-gain',
  name: '新手增肌·全身分化',
  cycleWeeks: 4,
  currentWeek: 1,
  days: [
    {
      dayOfWeek: 1,
      focus: '上肢推 + 核心',
      estimatedDuration: 45,
      exercises: [
        { exerciseId: 'dumbbell-bench-press', name: '哑铃卧推', sets: 4, reps: '10-12', restSeconds: 60, intensity: 'RPE 7-8', notes: '控制离心3秒', alternatives: ['俯卧撑'] },
        { exerciseId: 'seated-dumbbell-press', name: '坐姿哑铃推举', sets: 3, reps: '10-12', restSeconds: 60, intensity: 'RPE 7-8', notes: '核心收紧，不过度反弓', alternatives: ['站姿推举'] },
        { exerciseId: 'lateral-raise', name: '侧平举', sets: 3, reps: '12-15', restSeconds: 45, intensity: 'RPE 7-8', notes: '轻重量，中束发力', alternatives: ['弹力带侧平举'] },
        { exerciseId: 'tricep-extension', name: '哑铃颈后臂屈伸', sets: 3, reps: '10-12', restSeconds: 45, intensity: 'RPE 7-8', notes: '上臂固定不动', alternatives: ['窄距俯卧撑'] },
        { exerciseId: 'plank', name: '平板支撑', sets: 3, reps: '45-60秒', restSeconds: 30, intensity: 'RPE 6-7', notes: '腹部收紧不塌腰', alternatives: ['侧平板'] },
      ],
    },
    {
      dayOfWeek: 3,
      focus: '下肢 + 核心',
      estimatedDuration: 45,
      exercises: [
        { exerciseId: 'goblet-squat', name: '高脚杯深蹲', sets: 4, reps: '10-12', restSeconds: 60, intensity: 'RPE 7-8', notes: '肘触膝，挺胸', alternatives: ['深蹲'] },
        { exerciseId: 'romanian-deadlift', name: '罗马尼亚硬拉', sets: 3, reps: '10-12', restSeconds: 60, intensity: 'RPE 7-8', notes: '膝盖微弯，臀部后推', alternatives: ['臀推'] },
        { exerciseId: 'lunge', name: '弓步蹲', sets: 3, reps: '10-12/侧', restSeconds: 45, intensity: 'RPE 7-8', notes: '身体直立不前倾', alternatives: ['保加利亚分腿蹲'] },
        { exerciseId: 'calf-raise', name: '提踵', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 7-8', notes: '慢下快上', alternatives: ['单腿提踵'] },
        { exerciseId: 'leg-raise', name: '仰卧抬腿', sets: 3, reps: '12-15', restSeconds: 30, intensity: 'RPE 6-7', notes: '腰部贴地', alternatives: ['反向卷腹'] },
      ],
    },
    {
      dayOfWeek: 5,
      focus: '上肢拉 + 核心',
      estimatedDuration: 45,
      exercises: [
        { exerciseId: 'dumbbell-row', name: '哑铃划船', sets: 4, reps: '10-12/侧', restSeconds: 60, intensity: 'RPE 7-8', notes: '顶峰收缩挤压背部', alternatives: ['杠铃划船'] },
        { exerciseId: 'bicep-curl', name: '哑铃弯举', sets: 3, reps: '10-12', restSeconds: 45, intensity: 'RPE 7-8', notes: '上臂固定，离心控制', alternatives: ['锤式弯举'] },
        { exerciseId: 'rear-delt-fly', name: '俯身飞鸟', sets: 3, reps: '12-15', restSeconds: 45, intensity: 'RPE 7-8', notes: '后束发力，轻重量', alternatives: ['面拉'] },
        { exerciseId: 'chest-fly', name: '哑铃飞鸟', sets: 3, reps: '10-12', restSeconds: 45, intensity: 'RPE 7-8', notes: '手臂微弯固定角度', alternatives: ['龙门架夹胸'] },
        { exerciseId: 'russian-twist', name: '俄罗斯转体', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 6-7', notes: '双脚离地，控制节奏', alternatives: ['自行车卷腹'] },
      ],
    },
  ],
  createdAt: new Date().toISOString(),
  isActive: true,
}

// 兜底模板：自重训练（无器械）
export const fallbackPlanBodyweight: TrainingPlan = {
  id: 'fallback-bodyweight',
  name: '自重训练·全身塑形',
  cycleWeeks: 4,
  currentWeek: 1,
  days: [
    {
      dayOfWeek: 1,
      focus: '全身力量',
      estimatedDuration: 30,
      exercises: [
        { exerciseId: 'jumping-jack', name: '开合跳', sets: 2, reps: '30秒', restSeconds: 30, intensity: 'RPE 5-6', notes: '热身', alternatives: ['高抬腿'] },
        { exerciseId: 'push-up', name: '俯卧撑', sets: 3, reps: '8-12', restSeconds: 45, intensity: 'RPE 7-8', notes: '身体一条直线', alternatives: ['跪姿俯卧撑'] },
        { exerciseId: 'squat', name: '自重深蹲', sets: 3, reps: '15-20', restSeconds: 45, intensity: 'RPE 6-7', notes: '臀部向后坐', alternatives: ['弓步蹲'] },
        { exerciseId: 'bench-dips', name: '凳上臂屈伸', sets: 3, reps: '10-12', restSeconds: 45, intensity: 'RPE 7-8', notes: '肘部约90°', alternatives: ['钻石俯卧撑'] },
        { exerciseId: 'plank', name: '平板支撑', sets: 3, reps: '30-45秒', restSeconds: 30, intensity: 'RPE 6-7', notes: '收紧核心', alternatives: ['侧平板'] },
      ],
    },
    {
      dayOfWeek: 3,
      focus: '下肢 + 有氧',
      estimatedDuration: 30,
      exercises: [
        { exerciseId: 'jumping-jack', name: '开合跳', sets: 2, reps: '45秒', restSeconds: 30, intensity: 'RPE 6-7', notes: '提高心率', alternatives: ['高抬腿'] },
        { exerciseId: 'lunge', name: '弓步蹲', sets: 3, reps: '12-15/侧', restSeconds: 45, intensity: 'RPE 6-7', notes: '身体直立', alternatives: ['保加利亚分腿蹲'] },
        { exerciseId: 'glute-bridge', name: '臀桥', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 6-7', notes: '顶峰收缩臀肌', alternatives: ['单腿臀桥'] },
        { exerciseId: 'mountain-climber', name: '登山者', sets: 3, reps: '20次/侧', restSeconds: 30, intensity: 'RPE 7-8', notes: '保持节奏', alternatives: ['高抬腿'] },
        { exerciseId: 'leg-raise', name: '仰卧抬腿', sets: 3, reps: '12-15', restSeconds: 30, intensity: 'RPE 6-7', notes: '腰部贴地', alternatives: ['死虫式'] },
      ],
    },
    {
      dayOfWeek: 5,
      focus: '全身力量 + 核心',
      estimatedDuration: 30,
      exercises: [
        { exerciseId: 'burpee', name: '波比跳', sets: 3, reps: '5-8', restSeconds: 45, intensity: 'RPE 8-9', notes: '控制呼吸', alternatives: ['半波比'] },
        { exerciseId: 'diamond-push-up', name: '钻石俯卧撑', sets: 3, reps: '6-10', restSeconds: 45, intensity: 'RPE 8-9', notes: '侧重三头肌', alternatives: ['窄距俯卧撑'] },
        { exerciseId: 'bulgarian-split-squat', name: '保加利亚分腿蹲', sets: 3, reps: '10-12/侧', restSeconds: 45, intensity: 'RPE 7-8', notes: '前脚离凳足够远', alternatives: ['弓步蹲'] },
        { exerciseId: 'bicycle-crunch', name: '自行车卷腹', sets: 3, reps: '15-20', restSeconds: 30, intensity: 'RPE 6-7', notes: '慢速控制', alternatives: ['卷腹'] },
        { exerciseId: 'dead-bug', name: '死虫式', sets: 3, reps: '10/侧', restSeconds: 30, intensity: 'RPE 5-6', notes: '腰部始终贴地', alternatives: ['鸟狗式'] },
      ],
    },
  ],
  createdAt: new Date().toISOString(),
  isActive: true,
}

export function getFallbackPlan(
  goal: string,
  hasEquipment: boolean
): TrainingPlan {
  if (!hasEquipment) return { ...fallbackPlanBodyweight, id: 'fallback-' + Date.now(), createdAt: new Date().toISOString() }
  if (goal === 'fat_loss') return { ...fallbackPlanFatLoss, id: 'fallback-' + Date.now(), createdAt: new Date().toISOString() }
  return { ...fallbackPlanMuscleGain, id: 'fallback-' + Date.now(), createdAt: new Date().toISOString() }
}
