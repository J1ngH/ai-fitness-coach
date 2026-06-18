interface RpeSliderProps {
  value: number
  onChange: (value: number) => void
}

export default function RpeSlider({ value, onChange }: RpeSliderProps) {
  const labels: Record<number, string> = {
    1: '极轻松',
    3: '轻松',
    5: '中等',
    7: '较难',
    9: '很困难',
    10: '极限',
  }

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>1</span>
        <span>10</span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6
          [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-indigo-500
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md
          [&::-webkit-slider-thumb]:cursor-pointer"
      />
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-400">轻松</span>
        <span className="text-sm font-semibold text-indigo-600">{value} - {labels[value] || ''}</span>
        <span className="text-xs text-gray-400">极限</span>
      </div>
    </div>
  )
}
