import { useNavigate } from 'react-router-dom'
import { Clock, Dumbbell, ChevronRight, GitBranch, RotateCcw, Zap, AlertTriangle } from 'lucide-react'
import { usePlanStore } from '../stores/planStore'
import { DAY_LABELS } from '../types'

export default function PlanPage() {
  const navigate = useNavigate()
  const currentPlan = usePlanStore(s => s.currentPlan)
  const adjustmentHistory = usePlanStore(s => s.adjustmentHistory)

  if (!currentPlan) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-8">
        <Dumbbell size={40} className="text-gray-200 mb-4" />
        <h2 className="font-semibold text-gray-800 mb-1">还没有训练计划</h2>
        <p className="text-sm text-gray-400 mb-4 text-center">先去创建你的身体档案，AI 会为你生成专属计划</p>
        <button
          onClick={() => navigate('/onboarding')}
          className="px-6 py-2.5 bg-indigo-500 text-white rounded-xl font-medium"
        >
          去创建
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-4">
        <h1 className="text-lg font-bold text-gray-900 mb-1">我的训练计划</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Current Plan */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-semibold text-gray-800">🎯 {currentPlan.name}</h3>
              <p className="text-xs text-gray-400 mt-0.5">
                第 {currentPlan.currentWeek} 周 / 共 {currentPlan.cycleWeeks} 周
              </p>
            </div>
          </div>

          {/* Week view */}
          <div className="space-y-2">
            {currentPlan.days.map(day => (
              <div key={day.dayOfWeek} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-sm font-bold text-indigo-600">
                  {DAY_LABELS[day.dayOfWeek]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{day.focus}</p>
                  <p className="text-xs text-gray-400">
                    {day.exercises.length} 个动作 · 约 {day.estimatedDuration} 分钟
                  </p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Adjust Plan */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-3">调整计划</h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate('/onboarding')}
              className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl hover:bg-gray-100"
            >
              <RotateCcw size={20} className="text-orange-500" />
              <span className="text-xs font-medium text-gray-600">器械变了</span>
            </button>
            <button
              onClick={() => navigate('/onboarding')}
              className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl hover:bg-gray-100"
            >
              <Clock size={20} className="text-blue-500" />
              <span className="text-xs font-medium text-gray-600">时间变了</span>
            </button>
            <button
              onClick={() => navigate('/onboarding')}
              className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl hover:bg-gray-100"
            >
              <GitBranch size={20} className="text-green-500" />
              <span className="text-xs font-medium text-gray-600">换个风格</span>
            </button>
            <button
              onClick={() => navigate('/onboarding')}
              className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl hover:bg-gray-100"
            >
              <AlertTriangle size={20} className="text-red-500" />
              <span className="text-xs font-medium text-gray-600">降低强度</span>
            </button>
          </div>
        </div>

        {/* Adjustment History */}
        {adjustmentHistory.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-1.5">
              <Zap size={16} className="text-amber-500" />
              调整历史
            </h3>
            <div className="space-y-2">
              {adjustmentHistory.map(h => (
                <div key={h.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 mt-0.5 ${
                    h.applied ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {h.applied ? '已应用' : '已忽略'}
                  </span>
                  <div>
                    <p className="text-sm text-gray-700">{h.description}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(h.suggestedAt).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
