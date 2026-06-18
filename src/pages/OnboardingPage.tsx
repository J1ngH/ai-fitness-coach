import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useUserStore } from '../stores/userStore'
import { type UserProfile, GOAL_LABELS, EXPERIENCE_LABELS, DAY_LABELS } from '../types'

const STEPS = ['身体数据', '训练偏好', '训练条件']

const GOALS = Object.entries(GOAL_LABELS).map(([value, label]) => ({ value, label }))
const EXPERIENCES = Object.entries(EXPERIENCE_LABELS).map(([value, label]) => ({ value, label }))
const DAYS = [1, 2, 3, 4, 5, 6, 7]
const DURATIONS = [30, 45, 60, 90]
const EQUIPMENT_LIST = [
  { value: 'bodyweight', label: '自重' },
  { value: 'dumbbell', label: '哑铃' },
  { value: 'barbell', label: '杠铃' },
  { value: 'band', label: '弹力带' },
  { value: 'cable', label: '龙门架' },
  { value: 'machine', label: '器械' },
  { value: 'kettlebell', label: '壶铃' },
]
const LOCATIONS = [
  { value: 'home', label: '家里' },
  { value: 'gym', label: '健身房' },
  { value: 'outdoor', label: '户外' },
]

export default function OnboardingPage() {
  const navigate = useNavigate()
  const setProfile = useUserStore(s => s.setProfile)

  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    gender: 'male' as UserProfile['gender'],
    age: 25,
    height: 170,
    weight: 70,
    goal: 'muscle_gain' as UserProfile['goal'],
    experience: 'beginner' as UserProfile['experience'],
    trainingDays: [1, 3, 5] as number[],
    trainingDuration: 45 as 30 | 45 | 60 | 90,
    equipment: ['bodyweight', 'dumbbell'] as string[],
    location: 'home' as UserProfile['location'],
    injuries: '',
  })

  const toggleDay = (day: number) => {
    setForm(f => ({
      ...f,
      trainingDays: f.trainingDays.includes(day)
        ? f.trainingDays.filter(d => d !== day)
        : [...f.trainingDays, day].sort(),
    }))
  }

  const toggleEquipment = (equip: string) => {
    setForm(f => ({
      ...f,
      equipment: f.equipment.includes(equip)
        ? f.equipment.filter(e => e !== equip)
        : [...f.equipment, equip],
    }))
  }

  const canNext = () => {
    if (step === 0) return form.age >= 14 && form.age <= 80 && form.height >= 100 && form.weight >= 30
    if (step === 1) return form.trainingDays.length > 0
    if (step === 2) return form.equipment.length > 0
    return true
  }

  const handleNext = () => {
    if (step < 2) setStep(s => s + 1)
  }

  const handleGenerate = () => {
    const now = new Date().toISOString()
    setProfile({ ...form, createdAt: now, updatedAt: now })
    navigate('/plan/generate')
  }

  const handleBack = () => {
    if (step > 0) setStep(s => s - 1)
    else navigate('/welcome')
  }

  const genderOptions = [
    { value: 'male', label: '男' },
    { value: 'female', label: '女' },
    { value: 'other', label: '其他' },
  ]

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={handleBack} className="p-1.5 rounded-lg hover:bg-gray-50">
            <ArrowLeft size={20} className="text-gray-500" />
          </button>
          <div className="flex-1 flex items-center gap-1.5">
            {STEPS.map((label, i) => (
              <div key={i} className="flex items-center gap-1.5 flex-1">
                <div className={`h-1.5 rounded-full flex-1 transition-colors ${
                  i <= step ? 'bg-indigo-500' : 'bg-gray-200'
                }`} />
                <span className={`text-[10px] whitespace-nowrap ${
                  i === step ? 'text-indigo-600 font-medium' : 'text-gray-400'
                }`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 overflow-y-auto">
        {step === 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">基本信息</h2>
            <p className="text-sm text-gray-500 mb-6">让我们了解你的身体状况</p>

            {/* 性别 */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 block">性别</label>
              <div className="flex gap-2">
                {genderOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setForm(f => ({ ...f, gender: opt.value as any }))}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      form.gender === opt.value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 年龄 */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 block">年龄</label>
              <div className="relative">
                <input
                  type="number"
                  value={form.age}
                  onChange={e => setForm(f => ({ ...f, age: Number(e.target.value) }))}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-gray-800 outline-none focus:ring-2 focus:ring-indigo-200 [appearance:textfield]"
                  min={14} max={80}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">岁</span>
              </div>
            </div>

            {/* 身高 */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 block">身高</label>
              <div className="relative">
                <input
                  type="number"
                  value={form.height}
                  onChange={e => setForm(f => ({ ...f, height: Number(e.target.value) }))}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-gray-800 outline-none focus:ring-2 focus:ring-indigo-200 [appearance:textfield]"
                  min={100} max={250}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">cm</span>
              </div>
            </div>

            {/* 体重 */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 block">体重</label>
              <div className="relative">
                <input
                  type="number"
                  value={form.weight}
                  onChange={e => setForm(f => ({ ...f, weight: Number(e.target.value) }))}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-gray-800 outline-none focus:ring-2 focus:ring-indigo-200 [appearance:textfield]"
                  min={30} max={300}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">kg</span>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">训练偏好</h2>
            <p className="text-sm text-gray-500 mb-6">你想达成什么目标？</p>

            {/* 训练目标 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">训练目标</label>
              <div className="grid grid-cols-3 gap-2">
                {GOALS.map(g => (
                  <button
                    key={g.value}
                    onClick={() => setForm(f => ({ ...f, goal: g.value as any }))}
                    className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                      form.goal === g.value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 训练经验 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">训练经验</label>
              <div className="grid grid-cols-2 gap-2">
                {EXPERIENCES.map(exp => (
                  <button
                    key={exp.value}
                    onClick={() => setForm(f => ({ ...f, experience: exp.value as any }))}
                    className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                      form.experience === exp.value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 每周天数 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                每周可训练天数 <span className="text-indigo-500">已选 {form.trainingDays.length} 天</span>
              </label>
              <div className="flex gap-2 flex-wrap">
                {DAYS.map(d => (
                  <button
                    key={d}
                    onClick={() => toggleDay(d)}
                    className={`w-11 h-11 rounded-lg text-sm font-medium transition-all ${
                      form.trainingDays.includes(d)
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {DAY_LABELS[d]}
                  </button>
                ))}
              </div>
            </div>

            {/* 单次时长 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">单次训练时长</label>
              <div className="flex gap-2">
                {DURATIONS.map(d => (
                  <button
                    key={d}
                    onClick={() => setForm(f => ({ ...f, trainingDuration: d as any }))}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      form.trainingDuration === d
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {d}min
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">训练条件</h2>
            <p className="text-sm text-gray-500 mb-6">你有什么可用器械？</p>

            {/* 器械 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">可用器械（多选）</label>
              <div className="flex gap-2 flex-wrap">
                {EQUIPMENT_LIST.map(eq => (
                  <button
                    key={eq.value}
                    onClick={() => toggleEquipment(eq.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      form.equipment.includes(eq.value)
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {form.equipment.includes(eq.value) && '✓ '}{eq.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 地点 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">训练地点</label>
              <div className="flex gap-2">
                {LOCATIONS.map(loc => (
                  <button
                    key={loc.value}
                    onClick={() => setForm(f => ({ ...f, location: loc.value as any }))}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      form.location === loc.value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 伤病 */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">伤病或身体限制（选填）</label>
              <textarea
                value={form.injuries}
                onChange={e => setForm(f => ({ ...f, injuries: e.target.value }))}
                placeholder="如：腰椎间盘突出，避免大重量深蹲..."
                className="w-full px-4 py-3 bg-gray-50 rounded-xl text-gray-800 outline-none focus:ring-2 focus:ring-indigo-200 resize-none h-20 text-sm"
              />
              {form.injuries && (
                <p className="text-xs text-orange-500 mt-1">我们会注意你的安全，避免高风险动作</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-gray-50">
        {step < 2 ? (
          <button
            onClick={handleNext}
            disabled={!canNext()}
            className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
              canNext()
                ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-100'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            下一步 <ArrowRight size={18} />
          </button>
        ) : (
          <button
            onClick={handleGenerate}
            disabled={!canNext()}
            className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
              canNext()
                ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-100'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            ✨ 生成我的计划
          </button>
        )}
      </div>
    </div>
  )
}
