import { useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'

// Simple toast context-free implementation
let toastFn = null

export function useToast() {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])

  const remove = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return { toasts, toast, remove }
}

const ICONS = {
  success: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/25' },
  error:   { icon: XCircle,      color: 'text-red-400',     bg: 'bg-red-500/10 border-red-500/25' },
  info:    { icon: Info,         color: 'text-brand-400',   bg: 'bg-brand-500/10 border-brand-500/25' },
}

export function ToastContainer({ toasts, remove }) {
  if (!toasts.length) return null

  return createPortal(
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map(t => {
          const { icon: Icon, color, bg } = ICONS[t.type] || ICONS.info
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              className={`flex items-start gap-3 px-4 py-3 rounded-xl border backdrop-blur-md text-sm ${bg}`}
              style={{ background: 'rgba(14, 16, 32, 0.9)' }}
            >
              <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${color}`} />
              <span className="text-slate-200 flex-1">{t.message}</span>
              <button onClick={() => remove(t.id)} className="text-slate-500 hover:text-slate-300 flex-shrink-0">
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>,
    document.body
  )
}
