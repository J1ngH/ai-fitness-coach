import { DAY_LABELS } from '../types'

interface DaySelectorProps {
  days: { dayOfWeek: number; focus: string; completed?: boolean }[]
  selectedDay: number
  onSelect: (dayOfWeek: number) => void
}

export default function DaySelector({ days, selectedDay, onSelect }: DaySelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {days.map(d => (
        <button
          key={d.dayOfWeek}
          onClick={() => onSelect(d.dayOfWeek)}
          className={`flex-shrink-0 w-16 py-2.5 rounded-xl text-center transition-all ${
            selectedDay === d.dayOfWeek
              ? 'bg-indigo-500 text-white shadow-md shadow-indigo-200'
              : d.completed
              ? 'bg-green-50 text-green-600 border border-green-200'
              : 'bg-gray-50 text-gray-500 border border-gray-100'
          }`}
        >
          <div className="text-xs font-medium">{DAY_LABELS[d.dayOfWeek]}</div>
          <div className="text-[10px] mt-0.5 truncate px-1">
            {d.completed ? '✓ 完成' : d.focus.split('+')[0]}
          </div>
        </button>
      ))}
    </div>
  )
}
