import { motion } from 'framer-motion'
import { Lightbulb, SearchX, WifiOff, Loader2 } from 'lucide-react'

export function EmptyState({ hasFilters, onClearFilters }) {
  if (hasFilters) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
          <SearchX className="w-6 h-6 text-slate-500" />
        </div>
        <h3 className="text-slate-300 font-display font-semibold text-lg mb-2">No matching ideas</h3>
        <p className="text-slate-600 text-sm max-w-xs mb-5">
          No ideas match your current search or filters. Try a different keyword or category.
        </p>
        <button
          onClick={onClearFilters}
          className="px-4 py-2 rounded-xl bg-brand-600/20 border border-brand-500/30 text-brand-300 hover:bg-brand-600/30 text-sm font-medium transition-colors"
        >
          Clear all filters
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl bg-brand-gradient flex items-center justify-center mb-6 shadow-lg shadow-brand-600/30"
      >
        <Lightbulb className="w-7 h-7 text-white" />
      </motion.div>
      <h3 className="text-white font-display font-semibold text-xl mb-2">No ideas yet</h3>
      <p className="text-slate-500 text-sm max-w-xs">
        Be the first to spark a conversation. Share an AI idea, automation tip, or Copilot use case!
      </p>
    </motion.div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
        <WifiOff className="w-6 h-6 text-red-400" />
      </div>
      <h3 className="text-slate-200 font-display font-semibold text-lg mb-2">Connection problem</h3>
      <p className="text-slate-500 text-sm max-w-sm mb-5">
        {message || 'Could not load ideas. Check your internet connection or Supabase configuration.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2.5 rounded-xl bg-brand-600/20 border border-brand-500/30 text-brand-300 hover:bg-brand-600/30 text-sm font-medium transition-colors"
        >
          Try again
        </button>
      )}
    </motion.div>
  )
}

export function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-white/8 overflow-hidden animate-pulse"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)' }}
        >
          <div className="h-0.5 bg-white/5 w-full" />
          <div className="p-5 space-y-3">
            <div className="flex gap-2">
              <div className="h-5 w-28 rounded-full bg-white/5" />
              <div className="h-5 w-20 rounded-full bg-white/5" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-white/5" />
            <div className="h-4 w-full rounded-lg bg-white/5" />
            <div className="h-4 w-5/6 rounded-lg bg-white/5" />
            <div className="h-12 w-full rounded-xl bg-white/4" />
            <div className="flex justify-between pt-2">
              <div className="h-3 w-24 rounded bg-white/5" />
              <div className="h-3 w-16 rounded bg-white/5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function FullPageLoader() {
  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-white animate-spin" />
        </div>
        <p className="text-slate-500 text-sm">Loading AI Ideas Exchange…</p>
      </div>
    </div>
  )
}
