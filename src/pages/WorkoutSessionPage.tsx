import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, X, Info } from 'lucide-react'
import { useWorkoutStore } from '../stores/workoutStore'
import { usePlanStore } from '../stores/planStore'
import ProgressBar from '../components/ProgressBar'
import RestTimer from '../components/RestTimer'
import { type ExerciseLog, type Difficulty, DIFFICULTY_LABELS } from '../types'

export default function WorkoutSessionPage() {
  const navigate = useNavigate()
  const { planId } = useParams()
  const activeSession = useWorkoutStore(s => s.activeSession)
  const logExercise = useWorkoutStore(s => s.logExercise)
  const nextExercise = useWorkoutStore(s => s.nextExercise)
  const prevExercise = useWorkoutStore(s => s.prevExercise)
  const cancelSession = useWorkoutStore(s => s.cancelSession)
  const currentPlan = usePlanStore(s => s.currentPlan)

  const [showRecord, setShowRecord] = useState(false)
  const [showExit, setShowExit] = useState(false)
  const [recordData, setRecordData] = useState({
    repsPerSet: [] as number[],
    weight: 0,
    difficulty: 'just_right' as Difficulty,
  })

  const planDay = currentPlan?.days.find(d => d.dayOfWeek === activeSession?.dayOfWeek)
  const currentPlanEx = planDay?.exercises[activeSession?.currentExerciseIndex ?? 0]
  const currentLog = activeSession?.exerciseLogs[activeSession?.currentExerciseIndex ?? 0]

  useEffect(() => {
    if (!activeSession) {
      navigate('/')
      return
    }
  }, [activeSession, navigate])

  if (!activeSession || !currentPlanEx) {
    return null
  }

  const totalExercises = activeSession.exerciseLogs.length
  const currentIdx = activeSession.currentExerciseIndex
  const isLast = currentIdx === totalExercises - 1

  const handleCompleteExercise = () => {
    // 初始化记录数据
    setRecordData({
      repsPerSet: Array.from({ length: currentPlanEx.sets }, () => {
        const match = currentPlanEx.reps.match(/(\d+)-(\d+)/)
        return match ? parseInt(match[2]) : 12
      }),
      weight: currentLog?.weight || 0,
      difficulty: currentLog?.difficulty || 'just_right',
    })
    setShowRecord(true)
  }

  const handleSaveRecord = () => {
    const log: ExerciseLog = {
      exerciseId: currentPlanEx.exerciseId,
      exerciseName: currentPlanEx.name,
      plannedSets: currentPlanEx.sets,
      completedSets: recordData.repsPerSet.length,
      repsPerSet: recordData.repsPerSet,
      weight: recordData.weight,
      difficulty: recordData.difficulty,
      skipped: false,
    }
    logExercise(log)
    setShowRecord(false)

    if (isLast) {
      // All done - navigate to complete
      navigate(`/workout/${planId}/complete`)
    } else {
      nextExercise()
    }
  }

  const handleSkipExercise = () => {
    const log: ExerciseLog = {
      exerciseId: currentPlanEx.exerciseId,
      exerciseName: currentPlanEx.name,
      plannedSets: currentPlanEx.sets,
      completedSets: 0,
      repsPerSet: [],
      weight: 0,
      difficulty: 'just_right',
      skipped: true,
    }
    logExercise(log)
    if (isLast) {
      navigate(`/workout/${planId}/complete`)
    } else {
      nextExercise()
    }
  }

  const handleExit = () => {
    cancelSession()
    navigate('/')
  }

  const tips = currentPlanEx.notes ? [currentPlanEx.notes] : ['注意动作标准，保持呼吸节奏']

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => setShowExit(true)} className="p-1.5 rounded-lg hover:bg-gray-50">
            <X size={20} className="text-gray-400" />
          </button>
          <span className="text-xs font-medium text-gray-500">
            {planDay?.focus || ''}
          </span>
          <div className="w-8" />
        </div>
        <ProgressBar current={currentIdx + 1} total={totalExercises} />
      </div>

      {/* Current Exercise */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="bg-indigo-50 rounded-2xl p-5 mb-4">
          <div className="text-center mb-1">
            <span className="text-xs font-medium text-indigo-500 bg-indigo-100 px-3 py-1 rounded-full">
              动作 {currentIdx + 1}/{totalExercises}
            </span>
          </div>
          <h2 className="text-xl font-bold text-center text-gray-900 mt-2">
            {currentPlanEx.name}
          </h2>
          <div className="flex justify-center gap-4 mt-3 text-sm text-gray-500">
            <span>{currentPlanEx.sets} 组</span>
            <span>×</span>
            <span>{currentPlanEx.reps} 次</span>
            <span>·</span>
            <span>休息 {currentPlanEx.restSeconds}s</span>
          </div>

          {/* Exercise illustration placeholder */}
          <div className="w-full h-32 bg-indigo-100/50 rounded-xl mt-4 flex items-center justify-center">
            <span className="text-4xl">🏋️</span>
          </div>
        </div>

        {/* Tips */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Info size={14} className="text-gray-400" />
            <span className="text-xs font-medium text-gray-500">动作要点</span>
          </div>
          <ul className="space-y-1.5">
            {tips.map((tip, i) => (
              <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="text-indigo-400 mt-0.5">·</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Alternatives */}
        {currentPlanEx.alternatives.length > 0 && (
          <p className="text-xs text-gray-400 mb-4">
            💡 备选动作：{currentPlanEx.alternatives.join(' / ')}
          </p>
        )}

        {/* Rest Timer */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-4">
          <p className="text-xs font-medium text-gray-400 text-center mb-2">组间休息</p>
          <RestTimer
            initialSeconds={currentPlanEx.restSeconds}
            onComplete={() => {}}
            onSkip={() => {}}
          />
        </div>

        {/* Group counter */}
        <div className="text-center mb-4">
          <span className="text-sm font-medium text-gray-700">
            第 {currentLog?.completedSets || 1} 组 · 目标 {currentPlanEx.reps} 次
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 py-4 border-t border-gray-50 flex gap-3">
        {currentIdx > 0 && (
          <button
            onClick={prevExercise}
            className="px-4 py-3 rounded-xl text-gray-500 bg-gray-50 hover:bg-gray-100"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <button
          onClick={handleSkipExercise}
          className="px-4 py-3 rounded-xl text-gray-500 bg-gray-50 hover:bg-gray-100"
        >
          跳过动作
        </button>
        <button
          onClick={handleCompleteExercise}
          className="flex-1 py-3 bg-indigo-500 text-white font-semibold rounded-xl hover:bg-indigo-600"
        >
          {isLast ? '完成最后动作' : '完成本动作'}
        </button>
      </div>

      {/* Record Panel Modal */}
      {showRecord && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-[480px] rounded-t-3xl p-5 animate-slide-up safe-bottom">
            <h3 className="font-bold text-gray-900 mb-4">记录：{currentPlanEx.name}</h3>

            {/* Sets */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">每组次数</label>
              <div className="flex gap-2 flex-wrap">
                {Array.from({ length: currentPlanEx.sets }, (_, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] text-gray-400">组{i + 1}</span>
                    <input
                      type="number"
                      value={recordData.repsPerSet[i] || ''}
                      onChange={e => {
                        const newReps = [...recordData.repsPerSet]
                        newReps[i] = Number(e.target.value) || 0
                        setRecordData(r => ({ ...r, repsPerSet: newReps }))
                      }}
                      className="w-14 h-10 text-center bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-200 [appearance:textfield]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Weight */}
            {currentPlanEx.intensity.includes('RPE') && (
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700 mb-2 block">使用重量 (kg)</label>
                <input
                  type="number"
                  value={recordData.weight || ''}
                  onChange={e => setRecordData(r => ({ ...r, weight: Number(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-200 [appearance:textfield]"
                  placeholder="0"
                />
              </div>
            )}

            {/* Difficulty */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-2 block">难度感受</label>
              <div className="flex gap-2 flex-wrap">
                {(Object.entries(DIFFICULTY_LABELS) as [Difficulty, string][]).map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setRecordData(r => ({ ...r, difficulty: value }))}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      recordData.difficulty === value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSaveRecord}
              disabled={recordData.repsPerSet.some(r => !r)}
              className={`w-full py-3 rounded-xl font-semibold transition-all ${
                recordData.repsPerSet.some(r => !r)
                  ? 'bg-gray-100 text-gray-400'
                  : 'bg-indigo-500 text-white'
              }`}
            >
              保存
            </button>
          </div>
        </div>
      )}

      {/* Exit Modal */}
      {showExit && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center px-8">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-2">确定退出训练？</h3>
            <p className="text-sm text-gray-500 mb-5">已完成的数据将不会保存</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExit(false)}
                className="flex-1 py-2.5 rounded-xl text-gray-500 bg-gray-50 font-medium"
              >
                继续训练
              </button>
              <button
                onClick={handleExit}
                className="flex-1 py-2.5 rounded-xl text-white bg-red-500 font-medium"
              >
                退出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
