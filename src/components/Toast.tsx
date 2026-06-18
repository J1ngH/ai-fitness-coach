import { useEffect, useState } from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface ToastData {
  id: number
  message: string
  type: ToastType
}

let toastId = 0
let addToastFn: ((msg: string, type: ToastType) => void) | null = null

export function showToast(message: string, type: ToastType = 'info') {
  addToastFn?.(message, type)
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([])

  useEffect(() => {
    addToastFn = (msg, type) => {
      const id = ++toastId
      setToasts(t => [...t, { id, message: msg, type }])
      setTimeout(() => {
        setToasts(t => t.filter(x => x.id !== id))
      }, 2500)
    }
    return () => { addToastFn = null }
  }, [])

  if (toasts.length === 0) return null

  const icons = {
    success: <CheckCircle size={16} className="text-green-500" />,
    error: <AlertCircle size={16} className="text-red-500" />,
    info: <Info size={16} className="text-indigo-500" />,
  }

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-[calc(100%-32px)] max-w-[448px]">
      {toasts.map(t => (
        <div
          key={t.id}
          className="toast-enter flex items-center gap-2 px-4 py-3 bg-white rounded-xl shadow-lg border border-gray-100"
        >
          {icons[t.type]}
          <span className="text-sm text-gray-700 flex-1">{t.message}</span>
          <button onClick={() => setToasts(ts => ts.filter(x => x.id !== t.id))}>
            <X size={14} className="text-gray-300" />
          </button>
        </div>
      ))}
    </div>
  )
}
