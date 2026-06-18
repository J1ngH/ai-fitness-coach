import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Target } from 'lucide-react'
import { getExerciseById } from '../data/exercises'
import { MUSCLE_LABELS, EQUIPMENT_LABELS } from '../types'

export default function ExerciseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const exercise = getExerciseById(id || '')

  if (!exercise) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">动作未找到</p>
          <button onClick={() => navigate('/exercises')} className="text-indigo-500 text-sm mt-2">
            返回动作库
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-gray-50">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-50">
          <ArrowLeft size={20} className="text-gray-500" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">{exercise.name}</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Illustration placeholder */}
        <div className="w-full h-48 bg-indigo-50 rounded-2xl flex items-center justify-center mb-5">
          <span className="text-7xl">🏋️</span>
        </div>

        {/* Equipment tags */}
        <div className="flex gap-2 mb-5">
          {exercise.equipment.map(eq => (
            <span key={eq} className="text-xs px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full font-medium">
              {EQUIPMENT_LABELS[eq]}
            </span>
          ))}
        </div>

        {/* Target Muscles */}
        <div className="mb-6">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 mb-3">
            <Target size={16} className="text-indigo-500" /> 目标肌群
          </h3>
          <div className="space-y-2">
            {exercise.muscleGroups.map(mg => (
              <div key={mg.group} className="flex items-center gap-3">
                <span className={`text-xs w-10 py-0.5 rounded-full text-center font-medium ${
                  mg.role === 'primary' ? 'bg-red-100 text-red-600'
                    : mg.role === 'secondary' ? 'bg-orange-100 text-orange-600'
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {mg.role === 'primary' ? '主要' : mg.role === 'secondary' ? '次要' : '辅助'}
                </span>
                <span className="text-sm text-gray-700">{MUSCLE_LABELS[mg.group]}</span>
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      mg.role === 'primary' ? 'bg-red-400 w-3/4'
                        : mg.role === 'secondary' ? 'bg-orange-400 w-1/2'
                        : 'bg-gray-300 w-1/4'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">📋 动作要点</h3>
          <ol className="space-y-2">
            {exercise.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-indigo-400 font-medium mt-0.5">{i + 1}.</span>
                {tip}
              </li>
            ))}
          </ol>
        </div>

        {/* Common Mistakes */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">⚠️ 常见错误</h3>
          <ul className="space-y-2">
            {exercise.commonMistakes.map((mistake, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-red-400 mt-0.5">❌</span>
                {mistake}
              </li>
            ))}
          </ul>
        </div>

        {/* Alternatives */}
        {exercise.alternatives.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">💡 备选动作</h3>
            <div className="flex gap-2 flex-wrap">
              {exercise.alternatives.map((alt, i) => (
                <span key={i} className="text-sm px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg">
                  {alt}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
