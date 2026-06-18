import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ChevronRight, Dumbbell } from 'lucide-react'
import { filterExercises } from '../data/exercises'
import { MUSCLE_LABELS, EQUIPMENT_LABELS } from '../types'
import FilterTabs from '../components/FilterTabs'

const MUSCLE_OPTIONS = [
  { value: 'all', label: '全部' },
  ...Object.entries(MUSCLE_LABELS).map(([value, label]) => ({ value, label })),
]
const EQUIPMENT_OPTIONS = [
  { value: 'all', label: '全部' },
  ...Object.entries(EQUIPMENT_LABELS).map(([value, label]) => ({ value, label })),
]

export default function ExerciseLibraryPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('all')
  const [equipment, setEquipment] = useState('all')

  const filtered = useMemo(
    () => filterExercises(muscleGroup, equipment, search),
    [muscleGroup, equipment, search]
  )

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-3">
        <h1 className="text-lg font-bold text-gray-900 mb-3">动作库</h1>
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索动作…"
            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white px-4 pb-3 space-y-2.5 border-b border-gray-50">
        <div>
          <p className="text-[10px] text-gray-400 mb-1.5 font-medium">部位</p>
          <FilterTabs options={MUSCLE_OPTIONS} selected={muscleGroup} onChange={setMuscleGroup} />
        </div>
        <div>
          <p className="text-[10px] text-gray-400 mb-1.5 font-medium">器械</p>
          <FilterTabs options={EQUIPMENT_OPTIONS} selected={equipment} onChange={setEquipment} />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Dumbbell size={32} className="text-gray-200 mx-auto mb-3" />
            <p className="text-sm text-gray-400">未找到匹配的动作</p>
            <p className="text-xs text-gray-300 mt-1">试试其他关键词或筛选条件</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(ex => (
              <button
                key={ex.id}
                onClick={() => navigate(`/exercises/${ex.id}`)}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-800">{ex.name}</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    主要：{ex.muscleGroups.filter(m => m.role === 'primary').map(m => MUSCLE_LABELS[m.group]).join('、')}
                  </p>
                  <div className="flex gap-1.5 mt-1.5">
                    <span className="text-[10px] px-2 py-0.5 bg-indigo-50 text-indigo-500 rounded-full">
                      {ex.equipment.map(e => EQUIPMENT_LABELS[e]).join('/')}
                    </span>
                    {ex.muscleGroups.filter(m => m.role === 'secondary').slice(0, 2).map(m => (
                      <span key={m.group} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                        {MUSCLE_LABELS[m.group]}
                      </span>
                    ))}
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-300 shrink-0 ml-3" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
