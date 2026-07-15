import { motion } from 'framer-motion'
import { Sparkles, Zap, Users, RefreshCw } from 'lucide-react'

export default function Hero({ metrics, onRefresh, refreshing }) {
  return (
    <section className="relative overflow-hidden bg-hero-gradient border-b border-white/5">
      {/* Ambient glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-accent-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-brand-700/10 rounded-full blur-3xl translate-y-1/2" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-300 text-sm font-medium mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            DU Connect — Innovation Hub
          </motion.div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-none">
            AI Ideas{' '}
            <span className="relative inline-block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-accent-400 to-brand-300">
                Exchange
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-400 to-accent-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
              />
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mt-6 font-light">
            A live ideation wall for AI topics, Copilot use cases, automation ideas,
            productivity improvements, and team thoughts — all in one place.
          </p>

          {/* Metrics bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex items-center justify-center gap-4 sm:gap-8 mt-10 flex-wrap"
          >
            <MetricPill icon={Sparkles} label="Ideas" value={metrics.totalIdeas} color="text-brand-400" />
            <div className="w-px h-8 bg-white/10 hidden sm:block" />
            <MetricPill icon={Zap} label="Votes Cast" value={metrics.totalVotes} color="text-accent-400" />
            <div className="w-px h-8 bg-white/10 hidden sm:block" />
            <MetricPill icon={Users} label="Categories" value={metrics.totalCategories} color="text-emerald-400" />

            <button
              onClick={onRefresh}
              disabled={refreshing}
              title="Refresh ideas"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200 text-sm font-medium disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function MetricPill({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10">
      <Icon className={`w-4 h-4 ${color}`} />
      <span className="text-white font-semibold font-display tabular-nums">
        {value ?? '—'}
      </span>
      <span className="text-slate-500 text-sm">{label}</span>
    </div>
  )
}
