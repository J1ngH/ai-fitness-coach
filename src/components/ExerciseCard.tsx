import { ChevronRight } from 'lucide-react'

interface ExerciseCardProps {
  name: string
  subtitle: string
  tags: string[]
  onClick: () => void
  completed?: boolean
  current?: boolean
  index?: number
  total?: number
}

export default function ExerciseCard({
  name, subtitle, tags, onClick, completed, current, index,
}: ExerciseCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        current
          ? 'border-indigo-300 bg-indigo-50 ring-1 ring-indigo-200'
          : completed
          ? 'border-green-200 bg-green-50'
          : 'border-gray-100 bg-white hover:border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {index !== undefined && (
              <span className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center ${
                completed ? 'bg-green-500 text-white' : current ? 'bg-indigo-500 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {completed ? '✓' : index + 1}
              </span>
            )}
            <h4 className="font-semibold text-gray-800 truncate">{name}</h4>
          </div>
          <p className="text-sm text-gray-500 mt-1 ml-7">{subtitle}</p>
          <div className="flex gap-1.5 mt-2 ml-7">
            {tags.map((tag, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <ChevronRight size={18} className="text-gray-300 shrink-0 ml-2" />
      </div>
    </button>
  )
}
