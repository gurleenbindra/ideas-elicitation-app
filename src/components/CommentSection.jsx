import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MessageSquare, User, Loader2 } from 'lucide-react'
import { useComments, useSubmitComment } from '../hooks/useIdeas'

function formatTime(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' · ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

export default function CommentSection({ ideaId }) {
  const { comments, loading, error } = useComments(ideaId)
  const { submit, submitting }       = useSubmitComment()

  const [text,   setText]   = useState('')
  const [author, setAuthor] = useState('')
  const [err,    setErr]    = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setErr(null)
    try {
      const ok = await submit(ideaId, text, author || 'Anonymous')
      if (ok) {
        setText('')
        setAuthor('')
      }
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <div className="p-5 bg-black/20">
      {/* Comment list */}
      <div className="mb-4">
        {loading && (
          <div className="flex items-center gap-2 text-slate-500 text-sm py-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Loading comments…
          </div>
        )}
        {error && (
          <p className="text-red-400 text-xs py-2">{error}</p>
        )}
        {!loading && comments.length === 0 && (
          <div className="flex items-center gap-2 text-slate-600 text-sm py-2">
            <MessageSquare className="w-3.5 h-3.5" />
            No comments yet — be the first!
          </div>
        )}
        <div className="space-y-3 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
          {comments.map((c) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-2.5"
            >
              <div className="w-6 h-6 rounded-full bg-brand-600/30 border border-brand-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User className="w-3 h-3 text-brand-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-xs font-medium text-slate-300">{c.author || 'Anonymous'}</span>
                  <span className="text-xs text-slate-600">{formatTime(c.created_at)}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mt-0.5">{c.comment}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="space-y-2">
        {err && <p className="text-red-400 text-xs">{err}</p>}
        <div className="flex gap-2">
          <input
            value={author}
            onChange={e => setAuthor(e.target.value)}
            placeholder="Your name (optional)"
            className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all"
          />
        </div>
        <div className="flex gap-2">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Add a comment…"
            className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all"
          />
          <button
            type="submit"
            disabled={!text.trim() || submitting}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
          >
            {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          </button>
        </div>
      </form>
    </div>
  )
}
