import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lightbulb, ChevronDown, Loader2, CheckCircle2, X, EyeOff } from 'lucide-react'
import { CATEGORIES } from '../lib/constants'
import { useSubmitIdea } from '../hooks/useIdeas'

const INITIAL = {
  title: '', category: '', details: '', impact: '',
  submitted_by: '', anonymous: false,
}

export default function IdeaSubmitForm({ onSuccess }) {
  const [form,     setForm]     = useState(INITIAL)
  const [success,  setSuccess]  = useState(false)
  const { submit, submitting, error, clearError } = useSubmitIdea()

  const set = (field) => (e) => {
    clearError()
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(prev => ({ ...prev, [field]: val }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ok = await submit(form)
    if (ok) {
      setSuccess(true)
      setForm(INITIAL)
      onSuccess?.()
      setTimeout(() => setSuccess(false), 4000)
    }
  }

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all duration-200 hover:border-white/15"

  return (
    <div className="relative rounded-2xl border border-white/10 overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/8">
        <div className="w-8 h-8 rounded-lg bg-brand-gradient flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-4 h-4 text-white" />
        </div>
        <div>
          <h2 className="text-white font-display font-semibold text-base">Share an Idea</h2>
          <p className="text-slate-500 text-xs">Every innovation starts with a spark</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
            Idea Title <span className="text-brand-400">*</span>
          </label>
          <input
            required
            value={form.title}
            onChange={set('title')}
            placeholder="e.g. Auto-generate meeting summaries with Copilot"
            className={inputClass}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
            Category <span className="text-brand-400">*</span>
          </label>
          <div className="relative">
            <select
              required
              value={form.category}
              onChange={set('category')}
              className={`${inputClass} appearance-none cursor-pointer pr-10`}
            >
              <option value="" disabled className="bg-surface-700 text-slate-400">Select a category…</option>
              {CATEGORIES.map(c => (
                <option key={c.value} value={c.value} className="bg-surface-700 text-white">{c.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
            Description <span className="text-brand-400">*</span>
          </label>
          <textarea
            required
            rows={4}
            value={form.details}
            onChange={set('details')}
            placeholder="Describe your idea in detail. What problem does it solve? How would it work?"
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Expected Impact */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
            Expected Impact
          </label>
          <input
            value={form.impact}
            onChange={set('impact')}
            placeholder="e.g. Save 2 hours per week per team member"
            className={inputClass}
          />
        </div>

        {/* Contributor + Anonymous */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
            Your Name
          </label>
          <div className="flex gap-3 items-center">
            <input
              value={form.submitted_by}
              onChange={set('submitted_by')}
              disabled={form.anonymous}
              placeholder={form.anonymous ? 'Hidden — posted anonymously' : 'First and last name'}
              className={`${inputClass} flex-1 disabled:opacity-40 disabled:cursor-not-allowed`}
            />
            <label className="flex items-center gap-2 cursor-pointer flex-shrink-0 group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={form.anonymous}
                  onChange={set('anonymous')}
                  className="sr-only"
                />
                <div className={`w-10 h-5 rounded-full transition-colors duration-200 ${form.anonymous ? 'bg-brand-600' : 'bg-white/10'}`}>
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${form.anonymous ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </div>
              <span className="flex items-center gap-1 text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                <EyeOff className="w-3 h-3" />
                Anonymous
              </span>
            </label>
          </div>
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
            >
              <X className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              Idea submitted successfully! It's live on the board.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-brand-gradient rounded-xl text-white font-semibold text-sm hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-brand-600/20 hover:shadow-brand-600/30"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              <Lightbulb className="w-4 h-4" />
              Submit Idea
            </>
          )}
        </button>
      </form>
    </div>
  )
}
