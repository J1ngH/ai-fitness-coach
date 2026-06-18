import { useNavigate } from 'react-router-dom'
import { User, Edit3, TrendingUp, ChevronRight, Dumbbell } from 'lucide-react'
import { useUserStore } from '../stores/userStore'
import { useWorkoutStore } from '../stores/workoutStore'
import { usePlanStore } from '../stores/planStore'
import { GOAL_LABELS, EXPERIENCE_LABELS } from '../types'

export default function ProfilePage() {
  const navigate = useNavigate()
  const profile = useUserStore(s => s.profile)
  const bmi = useUserStore(s => s.getBmi())
  const logs = useWorkoutStore(s => s.logs)
  const currentPlan = usePlanStore(s => s.currentPlan)

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <button
          onClick={() => navigate('/welcome')}
          className="px-6 py-3 bg-indigo-500 text-white rounded-xl font-medium"
        >
          创建档案
        </button>
      </div>
    )
  }

  const totalWorkouts = logs.length
  const totalDays = logs.length
  const latestWeight = profile.weight

  const bmiCategory = bmi
    ? bmi < 18.5 ? '偏瘦' : bmi < 24 ? '正常' : bmi < 28 ? '超重' : '肥胖'
    : '未知'

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Profile Card */}
      <div className="bg-white px-4 pt-6 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
            <User size={28} className="text-indigo-500" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {profile.gender === 'female' ? '健身达人' : '健身达人'}
            </h2>
            <p className="text-sm text-gray-500">
              加入 {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('zh-CN') : '—'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="text-center bg-gray-50 rounded-xl py-3">
            <div className="text-xl font-bold text-gray-900">{totalWorkouts}</div>
            <div className="text-xs text-gray-400 mt-0.5">训练次数</div>
          </div>
          <div className="text-center bg-gray-50 rounded-xl py-3">
            <div className="text-xl font-bold text-gray-900">{latestWeight}</div>
            <div className="text-xs text-gray-400 mt-0.5">体重 kg</div>
          </div>
          <div className="text-center bg-gray-50 rounded-xl py-3">
            <div className="text-xl font-bold text-gray-900">{bmi ?? '—'}</div>
            <div className="text-xs text-gray-400 mt-0.5">BMI · {bmiCategory}</div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 px-4 py-4">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm divide-y divide-gray-50">
          <button
            onClick={() => navigate('/onboarding')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 text-left"
          >
            <div className="flex items-center gap-3">
              <Edit3 size={18} className="text-indigo-500" />
              <span className="text-sm font-medium text-gray-700">编辑档案</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/plan')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 text-left"
          >
            <div className="flex items-center gap-3">
              <Dumbbell size={18} className="text-indigo-500" />
              <span className="text-sm font-medium text-gray-700">训练历史</span>
              <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                {totalDays} 次
              </span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 text-left"
          >
            <div className="flex items-center gap-3">
              <TrendingUp size={18} className="text-indigo-500" />
              <span className="text-sm font-medium text-gray-700">身体数据变化</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
        </div>

        {/* Plan Summary */}
        {currentPlan && (
          <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">当前计划</h3>
            <p className="text-sm text-gray-600">{currentPlan.name}</p>
            <p className="text-xs text-gray-400 mt-1">
              {currentPlan.days.length} 天/周 · 第 {currentPlan.currentWeek}/{currentPlan.cycleWeeks} 周
            </p>
          </div>
        )}

        {/* Profile Summary */}
        <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">档案概览</h3>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">目标</span>
              <span className="text-gray-700">{GOAL_LABELS[profile.goal]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">经验</span>
              <span className="text-gray-700">{EXPERIENCE_LABELS[profile.experience]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">器械</span>
              <span className="text-gray-700">{profile.equipment.map(e => {
                const map: Record<string, string> = {
                  bodyweight: '自重', dumbbell: '哑铃', barbell: '杠铃',
                  band: '弹力带', cable: '龙门架', machine: '器械', kettlebell: '壶铃',
                }
                return map[e] || e
              }).join('、')}</span>
            </div>
            {profile.injuries && (
              <div className="flex justify-between">
                <span className="text-gray-400">伤病注意</span>
                <span className="text-orange-600 text-xs max-w-[180px] text-right">{profile.injuries}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
