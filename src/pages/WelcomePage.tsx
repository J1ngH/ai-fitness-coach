import { useNavigate } from 'react-router-dom'
import { Dumbbell, Sparkles, Library } from 'lucide-react'

export default function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Logo */}
        <div className="w-20 h-20 bg-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-200">
          <Dumbbell size={36} className="text-white" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">AI 健身助手</h1>
        <p className="text-gray-500 text-center mb-10">属于你的 AI 私人教练</p>

        {/* 插画占位 */}
        <div className="w-48 h-48 bg-indigo-100 rounded-full flex items-center justify-center mb-10">
          <div className="text-6xl">🏋️</div>
        </div>

        {/* 卖点 */}
        <div className="w-full space-y-3 mb-10">
          <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-50">
            <Sparkles size={20} className="text-indigo-500 shrink-0" />
            <span className="text-sm text-gray-700">个性化训练计划，为你量身定制</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-50">
            <Sparkles size={20} className="text-indigo-500 shrink-0" />
            <span className="text-sm text-gray-700">动态调整，越练越对，告别平台期</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-50">
            <Library size={20} className="text-indigo-500 shrink-0" />
            <span className="text-sm text-gray-700">50+ 标准动作库，图文详解</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-8 pb-10">
        <button
          onClick={() => navigate('/onboarding')}
          className="w-full py-3.5 bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-600 transition-colors active:scale-[0.98]"
        >
          开始使用
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">
          已有 10,000+ 用户通过 AI 健身助手获得改变
        </p>
      </div>
    </div>
  )
}
