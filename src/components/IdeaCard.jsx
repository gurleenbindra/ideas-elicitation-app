import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronUp, MessageSquare, Calendar, User, Zap, ChevronDown } from 'lucide-react'
import { getCategoryMeta, getStatusMeta } from '../lib/constants'
import CommentSection from './CommentSection'

function formatDate(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function IdeaCard({ idea, onVote, voting, commentCount }) {
  const [expanded, setExpanded] = useState(false)
  const categoryMeta = getCategoryMeta(idea.category)
  const statusMeta   = getStatusMeta(idea.status)
  const isVoting     = voting === idea.id

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col rounded-2xl border border-white/8 bg-card-gradient backdrop-blur-sm overflow-hidden hover:border-white/15 transition-all duration-300"
      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)' }}
    >
      {/* Top accent line */}
      <div className={`h-0.5 w-full bg-gradient-to-r ${categoryMeta.color} opacity-60`} />

      <div className="flex flex-col flex-1 p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Category badge */}
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${categoryMeta.bg} ${categoryMeta.text} ${categoryMeta.border}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${categoryMeta.dot}`} />
              {idea.category}
            </span>
            {/* Status badge */}
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusMeta.bg} ${statusMeta.text} ${statusMeta.border}`}>
              {idea.status}
            </span>
          </div>

          {/* Vote button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onVote(idea.id)}
            disabled={isVoting}
            className="flex-shrink-0 flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-500/15 hover:border-brand-500/40 transition-all duration-200 disabled:opacity-60 group/vote"
            title="Upvote this idea"
          >
            <ChevronUp className={`w-4 h-4 transition-colors ${isVoting ? 'text-brand-400 animate-pulse' : 'text-slate-400 group-hover/vote:text-brand-400'}`} />
            <span className={`text-sm font-bold font-mono leading-none transition-colors ${isVoting ? 'text-brand-400' : 'text-slate-300 group-hover/vote:text-brand-300'}`}>
              {idea.votes ?? 0}
            </span>
          </motion.button>
        </div>

        {/* Title */}
        <h3 className="text-white font-display font-semibold text-base leading-snug mb-2 group-hover:text-brand-100 transition-colors line-clamp-2">
          {idea.title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-3">
          {idea.details}
        </p>

        {/* Impact */}
        {idea.impact && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 mb-4">
            <Zap className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-200/80 text-xs leading-relaxed">{idea.impact}</p>
          </div>
        )}

        {/* Footer row */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <User className="w-3 h-3" />
              {idea.submitted_by || 'Anonymous'}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="w-3 h-3" />
              {formatDate(idea.created_at)}
            </span>
          </div>

          <button
            onClick={() => setExpanded(v => !v)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{commentCount ?? 0}</span>
            {expanded
              ? <ChevronDown className="w-3 h-3" />
              : <ChevronDown className="w-3 h-3 -rotate-90" />
            }
          </button>
        </div>
      </div>

      {/* Expandable comments */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="comments"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/8"
          >
            <CommentSection ideaId={idea.id} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
