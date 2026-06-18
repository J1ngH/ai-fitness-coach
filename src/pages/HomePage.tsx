import { useNavigate, Navigate } from 'react-router-dom'
import { Dumbbell, Sparkles, Calendar, User, Coffee } from 'lucide-react'
import { useUserStore } from '../stores/userStore'
import { usePlanStore } from '../stores/planStore'
import { useWorkoutStore } from '../stores/workoutStore'
import { DAY_LABELS } from '../types'

export default function HomePage() {
  const navigate = useNavigate()
  const profile = useUserStore(s => s.profile)
  const currentPlan = usePlanStore(s => s.currentPlan)
  const suggestions = usePlanStore(s => s.adjustmentSuggestions)
  const applySuggestion = usePlanStore(s => s.applySuggestion)
  const dismissSuggestion = usePlanStore(s => s.dismissSuggestion)
  const logs = useWorkoutStore(s => s.logs)
  const todayCompleted = useWorkoutStore(s => s.todayCompleted)
  const startSession = useWorkoutStore(s => s.startSession)

  if (!profile || !currentPlan) {
    return <Navigate to="/welcome" replace />
  }

  // 获取今日相关数据
  const today = new Date()
  const todayDayOfWeek = today.getDay() || 7 // 周日为7
  const hour = today.getHours()
  const greeting = hour < 12 ? '上午好' : hour < 18 ? '下午好' : '晚上好'

  // 找到今天的训练计划
  const todayPlan = currentPlan.days.find(d => d.dayOfWeek === todayDayOfWeek)
  const isRestDay = !todayPlan

  // 本周训练天数
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - todayDayOfWeek + 1)
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart)
    d.setDate(weekStart.getDate() + i)
    return {
      dayOfWeek: (i % 7) + 1,
      date: d.toISOString().split('T')[0],
      hasPlan: currentPlan.days.some(p => p.dayOfWeek === (i % 7) + 1),
      isToday: (i % 7) + 1 === todayDayOfWeek,
    }
  })

  const completedDays = weekDays.filter(d => {
    return logs.some(l => l.date.startsWith(d.date))
  })

  const handleStartTraining = () => {
    if (!todayPlan) return
    startSession(
      currentPlan.id,
      todayDayOfWeek,
      todayPlan.focus,
      todayPlan.exercises.map(e => ({ exerciseId: e.exerciseId, exerciseName: e.name, sets: e.sets }))
    )
    navigate(`/workout/${currentPlan.id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">
              {greeting}，{profile.gender === 'female' ? '🏃‍♀️' : '💪'}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">坚持就是胜利</p>
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <User size={18} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* 今日训练卡片 */}
        <div className={`rounded-2xl overflow-hidden shadow-sm ${
          isRestDay ? 'bg-gradient-to-br from-green-400 to-emerald-500'
            : todayCompleted ? 'bg-gradient-to-br from-gray-400 to-gray-500'
            : 'bg-gradient-to-br from-indigo-500 to-purple-500'
        }`}>
          <div className="p-5 text-white">
            {isRestDay ? (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <Coffee size={20} />
                  <span className="font-semibold">今天是休息日 🎉</span>
                </div>
                <p className="text-sm text-white/80">好好恢复，明天继续！</p>
                <p className="text-xs text-white/60 mt-3">
                  下次训练：找到下一个训练日
                </p>
              </>
            ) : todayCompleted ? (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">✅</span>
                  <span className="font-semibold">今日训练已完成</span>
                </div>
                <p className="text-sm text-white/80">
                  {todayPlan.focus} · {todayPlan.exercises.length} 个动作
                </p>
                <button
                  onClick={() => navigate('/profile')}
                  className="mt-3 px-4 py-1.5 bg-white/20 rounded-full text-sm"
                >
                  查看今日记录 →
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <Dumbbell size={18} />
                  <span className="font-semibold">{DAY_LABELS[todayDayOfWeek]} · {todayPlan.focus}</span>
                </div>
                <div className="space-y-1 mt-2">
                  {todayPlan.exercises.slice(0, 3).map((ex, i) => (
                    <p key={i} className="text-sm text-white/80">
                      {ex.name} · {ex.sets}组×{ex.reps}
                    </p>
                  ))}
                  {todayPlan.exercises.length > 3 && (
                    <p className="text-xs text-white/60">
                      … 共 {todayPlan.exercises.length} 个动作
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-white/70">
                    约 {todayPlan.estimatedDuration} 分钟
                  </span>
                  <button
                    onClick={handleStartTraining}
                    className="px-5 py-2 bg-white text-indigo-600 font-semibold rounded-full text-sm hover:bg-gray-50 active:scale-95 transition-all"
                  >
                    开始训练 →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 本周进度 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-800 flex items-center gap-1.5">
              <Calendar size={16} className="text-indigo-500" />
              本周进度
            </h3>
            <span className="text-sm text-indigo-500 font-medium">
              {completedDays.length}/{currentPlan.days.length} 完成
            </span>
          </div>
          <div className="flex justify-between">
            {weekDays.map(d => (
              <div key={d.dayOfWeek} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-gray-400">{DAY_LABELS[d.dayOfWeek]}</span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                    completedDays.some(l => l.date.startsWith(d.date))
                      ? 'bg-green-500 text-white'
                      : d.isToday
                      ? 'bg-indigo-100 text-indigo-600 ring-2 ring-indigo-300'
                      : d.hasPlan
                      ? 'bg-gray-100 text-gray-400'
                      : 'bg-gray-50 text-gray-300'
                  }`}
                >
                  {completedDays.some(l => l.date.startsWith(d.date)) ? '✓' : d.dayOfWeek}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 调整建议 */}
        {suggestions.length > 0 && (
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles size={16} className="text-orange-500" />
              <h3 className="font-semibold text-gray-800">调整建议</h3>
            </div>
            {suggestions.slice(0, 2).map(s => (
              <div key={s.id} className="mt-2">
                <p className="text-sm text-gray-700">{s.description}</p>
                <p className="text-xs text-orange-600 mt-1">{s.adjustment}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => applySuggestion(s.id)}
                    className="px-4 py-1.5 bg-orange-500 text-white text-sm font-medium rounded-full hover:bg-orange-600"
                  >
                    应用
                  </button>
                  <button
                    onClick={() => dismissSuggestion(s.id)}
                    className="px-4 py-1.5 text-sm text-gray-500 hover:text-gray-700"
                  >
                    暂不
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 快捷入口 */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/exercises')}
            className="bg-white rounded-2xl p-4 shadow-sm text-left hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mb-2">
              <Dumbbell size={16} className="text-indigo-500" />
            </div>
            <h4 className="font-medium text-gray-800 text-sm">动作库</h4>
            <p className="text-xs text-gray-400 mt-0.5">50+ 标准动作</p>
          </button>
          <button
            onClick={() => navigate('/plan')}
            className="bg-white rounded-2xl p-4 shadow-sm text-left hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
              <Calendar size={16} className="text-purple-500" />
            </div>
            <h4 className="font-medium text-gray-800 text-sm">我的计划</h4>
            <p className="text-xs text-gray-400 mt-0.5">查看与调整</p>
          </button>
        </div>
      </div>
    </div>
  )
}
