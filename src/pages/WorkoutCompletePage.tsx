import { useState, useEffect } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'
import { CheckCircle, TrendingUp } from 'lucide-react'
import { useWorkoutStore } from '../stores/workoutStore'
import { usePlanStore } from '../stores/planStore'
import RpeSlider from '../components/RpeSlider'
import { DAY_LABELS } from '../types'

export default function WorkoutCompletePage() {
  const navigate = useNavigate()
  useParams() // planId available if needed
  const activeSession = useWorkoutStore(s => s.activeSession)
  const completeSession = useWorkoutStore(s => s.completeSession)
  const currentPlan = usePlanStore(s => s.currentPlan)

  const [rpe, setRpe] = useState(7)
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)
  const [showCelebrate, setShowCelebrate] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowCelebrate(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (!activeSession) {
    return <Navigate to="/" replace />
  }

  // 统计数据
  const completedExercises = activeSession.exerciseLogs.filter(e => !e.skipped)
  const totalSets = completedExercises.reduce((s, e) => s + e.completedSets, 0)
  const duration = Math.round(
    (Date.now() - new Date(activeSession.startTime).getTime()) / 60000
  )
  const estimatedCalories = totalSets * 15 // 简单估算

  // 找下一次训练
  const nextTrainingDay = currentPlan?.days.find(d => {
    if (!activeSession) return false
    return d.dayOfWeek > activeSession.dayOfWeek
  }) || currentPlan?.days[0]

  const handleSave = () => {
    completeSession(rpe, notes, duration)
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 celebrate">
          <CheckCircle size={32} className="text-green-500" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">已保存！</h2>
        <p className="text-sm text-gray-500 mb-2">训练数据已记录</p>
        {nextTrainingDay && (
          <p className="text-xs text-gray-400 mb-8">
            下次训练：{DAY_LABELS[nextTrainingDay.dayOfWeek]} · {nextTrainingDay.focus}
          </p>
        )}
        <button
          onClick={() => navigate('/')}
          className="w-full max-w-xs py-3.5 bg-indigo-500 text-white font-semibold rounded-xl hover:bg-indigo-600 shadow-lg shadow-indigo-100"
        >
          返回首页
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 pt-6 pb-4 text-center">
        {showCelebrate && (
          <div className="text-5xl celebrate mb-2">🎉</div>
        )}
        <h1 className="text-xl font-bold text-gray-900">训练完成！</h1>
        <p className="text-sm text-gray-500">辛苦了 💪</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        {/* Stats */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            {activeSession.focus} · 今日数据
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{totalSets}</div>
              <div className="text-xs text-gray-400 mt-0.5">总组数</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{duration}</div>
              <div className="text-xs text-gray-400 mt-0.5">分钟</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">~{estimatedCalories}</div>
              <div className="text-xs text-gray-400 mt-0.5">千卡</div>
            </div>
          </div>

          {/* Exercise summary */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            {completedExercises.map((ex, i) => (
              <div key={i} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-gray-600">{ex.exerciseName}</span>
                <span className="text-xs text-gray-400">
                  {ex.completedSets}组 × {ex.repsPerSet.join('/')}次
                  {ex.weight > 0 && ` · ${ex.weight}kg`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RPE */}
        <div className="mb-5">
          <label className="text-sm font-semibold text-gray-700 mb-3 block">整体感受</label>
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="text-center mb-2">
              <span className="text-2xl font-bold text-indigo-600">{rpe}</span>
              <span className="text-sm text-gray-400"> / 10</span>
            </div>
            <RpeSlider value={rpe} onChange={setRpe} />
          </div>
        </div>

        {/* Notes */}
        <div className="mb-5">
          <label className="text-sm font-semibold text-gray-700 mb-2 block">备注（选填）</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="记录今天的感受…"
            className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-200 resize-none h-20"
          />
        </div>

        {/* Next training */}
        {nextTrainingDay && (
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <TrendingUp size={14} />
            <span>下次训练：{DAY_LABELS[nextTrainingDay.dayOfWeek]} · {nextTrainingDay.focus}</span>
          </div>
        )}
      </div>

      {/* Save */}
      <div className="px-4 py-4 border-t border-gray-50">
        <button
          onClick={handleSave}
          className="w-full py-3.5 bg-indigo-500 text-white font-semibold rounded-xl hover:bg-indigo-600 shadow-lg shadow-indigo-100"
        >
          ✅ 保存并返回首页
        </button>
      </div>
    </div>
  )
}
