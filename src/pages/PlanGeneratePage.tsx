import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, Clock, Dumbbell, ChevronDown, ChevronUp } from 'lucide-react'
import { useUserStore } from '../stores/userStore'
import { usePlanStore } from '../stores/planStore'
import { generatePlan } from '../utils/planGenerator'
import { type TrainingPlan, DAY_LABELS } from '../types'

type Phase = 'loading' | 'preview' | 'error'

const LOADING_STEPS = [
  '计算 BMI 与训练等级',
  '匹配最佳训练分化方案',
  '为你挑选适合的动作',
  '生成训练计划',
]

export default function PlanGeneratePage() {
  const navigate = useNavigate()
  const profile = useUserStore(s => s.profile)
  const setCurrentPlan = usePlanStore(s => s.setCurrentPlan)

  const [phase, setPhase] = useState<Phase>('loading')
  const [loadingStep, setLoadingStep] = useState(0)
  const [plan, setPlan] = useState<TrainingPlan | null>(null)
  const [selectedDay, setSelectedDay] = useState(0)
  const [expandedExercises, setExpandedExercises] = useState<Set<number>>(new Set())
  const [isGenerating, setIsGenerating] = useState(true)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    if (!profile) {
      navigate('/welcome')
      return
    }

    let cancelled = false

    const runGeneration = async () => {
      // 逐步展示 loading
      for (let i = 1; i <= LOADING_STEPS.length; i++) {
        if (cancelled) return
        await new Promise(r => { timeoutRef.current = setTimeout(r, 600) })
        setLoadingStep(i)
      }

      try {
        const generatedPlan = await generatePlan(profile)
        if (!cancelled) {
          setPlan(generatedPlan)
          setSelectedDay(0)
          setPhase('preview')
          setIsGenerating(false)
        }
      } catch {
        if (!cancelled) {
          setPhase('error')
          setIsGenerating(false)
        }
      }
    }

    runGeneration()

    return () => {
      cancelled = true
      clearTimeout(timeoutRef.current)
    }
  }, [profile, navigate])

  const handleConfirm = () => {
    if (plan) {
      setCurrentPlan(plan)
      navigate('/')
    }
  }

  const toggleExpand = (index: number) => {
    setExpandedExercises(prev => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const selectedDayData = plan?.days[selectedDay]
  const dayTabs = plan?.days.map(d => ({
    dayOfWeek: d.dayOfWeek,
    focus: d.focus,
  })) || []

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-gray-50">
        {phase !== 'loading' && (
          <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-50">
            <ArrowLeft size={20} className="text-gray-500" />
          </button>
        )}
        <h1 className="text-lg font-bold text-gray-900">
          {phase === 'loading' ? '正在生成计划' : '你的专属训练计划'}
        </h1>
      </div>

      {/* Loading Phase */}
      {phase === 'loading' && (
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="mb-8 relative">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
              {isGenerating ? (
                <Sparkles size={28} className="text-indigo-500 animate-pulse" />
              ) : (
                <Clock size={28} className="text-indigo-500" />
              )}
            </div>
          </div>

          <div className="space-y-3 w-full max-w-xs">
            {LOADING_STEPS.map((text, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
                  i < loadingStep
                    ? 'text-green-600 bg-green-50'
                    : i === loadingStep
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-gray-300 bg-gray-50'
                }`}
              >
                <span className="text-sm">
                  {i < loadingStep ? '✓' : i === loadingStep ? '⏳' : '○'}
                </span>
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          {isGenerating && (
            <p className="text-xs text-gray-400 mt-8">好的计划值得等一会儿</p>
          )}
        </div>
      )}

      {/* Preview Phase */}
      {phase === 'preview' && plan && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Plan Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-purple-50">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-500" />
              <span className="font-semibold text-gray-800">{plan.name}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              预计 {plan.cycleWeeks} 周为一个训练周期
            </p>
          </div>

          {/* Day Tabs */}
          <div className="px-4 py-3 border-b border-gray-50">
            <div className="flex gap-2 overflow-x-auto">
              {dayTabs.map((d, i) => (
                <button
                  key={d.dayOfWeek}
                  onClick={() => setSelectedDay(i)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedDay === i
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-200'
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {DAY_LABELS[d.dayOfWeek]} · {d.focus.split('+')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Day Detail */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            {selectedDayData && (
              <>
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Dumbbell size={14} /> {selectedDayData.focus}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> 约 {selectedDayData.estimatedDuration} 分钟
                  </span>
                  <span>{selectedDayData.exercises.length} 个动作</span>
                </div>

                <div className="space-y-2">
                  {selectedDayData.exercises.map((ex, i) => (
                    <div
                      key={i}
                      className="border border-gray-100 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => toggleExpand(i)}
                        className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-indigo-500 bg-indigo-50 w-5 h-5 rounded-full flex items-center justify-center">
                              {i + 1}
                            </span>
                            <h4 className="font-semibold text-gray-800">{ex.name}</h4>
                          </div>
                          <p className="text-sm text-gray-500 mt-1 ml-7">
                            {ex.sets}组 × {ex.reps}次 · 休息{ex.restSeconds}s · {ex.intensity}
                          </p>
                        </div>
                        {expandedExercises.has(i) ? (
                          <ChevronUp size={18} className="text-gray-300" />
                        ) : (
                          <ChevronDown size={18} className="text-gray-300" />
                        )}
                      </button>

                      {expandedExercises.has(i) && (
                        <div className="px-4 pb-4 pt-0 ml-7 border-t border-gray-50">
                          <p className="text-sm text-gray-600 mt-3">
                            📋 {ex.notes}
                          </p>
                          {ex.alternatives.length > 0 && (
                            <p className="text-xs text-gray-400 mt-2">
                              💡 备选：{ex.alternatives.join(' / ')}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="px-4 py-4 border-t border-gray-50 flex gap-3">
            <button
              onClick={() => navigate('/onboarding')}
              className="px-5 py-3 rounded-xl text-sm font-medium text-gray-500 bg-gray-50 hover:bg-gray-100"
            >
              微调
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-3 bg-indigo-500 text-white font-semibold rounded-xl hover:bg-indigo-600 shadow-lg shadow-indigo-100"
            >
              ✓ 确认，开始训练
            </button>
          </div>
        </div>
      )}

      {/* Error Phase */}
      {phase === 'error' && (
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="text-5xl mb-4">😵</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">生成失败</h3>
          <p className="text-sm text-gray-500 text-center mb-6">
            计划生成遇到了一点问题，请重试或使用通用模板
          </p>
          <button
            onClick={() => {
              setPhase('loading')
              setLoadingStep(0)
              setIsGenerating(true)
              // 重试
              if (profile) {
                generatePlan(profile).then(p => {
                  setPlan(p)
                  setPhase('preview')
                  setIsGenerating(false)
                }).catch(() => {
                  setPhase('error')
                  setIsGenerating(false)
                })
              }
            }}
            className="px-6 py-2.5 bg-indigo-500 text-white rounded-xl font-medium"
          >
            重试
          </button>
        </div>
      )}
    </div>
  )
}
