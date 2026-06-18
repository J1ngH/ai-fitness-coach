import { useState, useEffect, useRef } from 'react'
import { Play, Pause, SkipForward, Plus } from 'lucide-react'

interface RestTimerProps {
  initialSeconds: number
  onComplete: () => void
  onSkip: () => void
}

export default function RestTimer({ initialSeconds, onComplete, onSkip }: RestTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(true)
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  useEffect(() => {
    if (isRunning && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            setIsRunning(false)
            onComplete()
            return 0
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning, seconds, onComplete])

  const togglePause = () => setIsRunning(!isRunning)
  const addTime = () => setSeconds(s => s + 15)

  const minutes = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`text-3xl font-bold tabular-nums ${seconds <= 10 ? 'text-orange-500' : 'text-gray-800'}`}>
        {String(minutes).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={addTime}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-500 bg-gray-50 rounded-full hover:bg-gray-100"
        >
          <Plus size={14} /> 15s
        </button>
        <button
          onClick={togglePause}
          className={`p-2.5 rounded-full ${
            isRunning ? 'bg-orange-50 text-orange-500' : 'bg-green-50 text-green-500'
          }`}
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          onClick={onSkip}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-500 bg-gray-50 rounded-full hover:bg-gray-100"
        >
          <SkipForward size={14} /> 跳过
        </button>
      </div>
    </div>
  )
}
