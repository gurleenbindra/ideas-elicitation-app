export const CATEGORIES = [
  { value: 'AI Automation',      label: 'AI Automation',       color: 'from-blue-500 to-cyan-400',   bg: 'bg-blue-500/10',   text: 'text-blue-300',   border: 'border-blue-500/30',   dot: 'bg-blue-400' },
  { value: 'Copilot Use Case',   label: 'Copilot Use Case',    color: 'from-violet-500 to-purple-400', bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/30', dot: 'bg-violet-400' },
  { value: 'Productivity Hack',  label: 'Productivity Hack',   color: 'from-emerald-500 to-teal-400', bg: 'bg-emerald-500/10', text: 'text-emerald-300', border: 'border-emerald-500/30', dot: 'bg-emerald-400' },
  { value: 'Process Improvement',label: 'Process Improvement', color: 'from-amber-500 to-orange-400', bg: 'bg-amber-500/10',  text: 'text-amber-300',  border: 'border-amber-500/30',  dot: 'bg-amber-400' },
  { value: 'Learning Topic',     label: 'Learning Topic',      color: 'from-pink-500 to-rose-400',    bg: 'bg-pink-500/10',   text: 'text-pink-300',   border: 'border-pink-500/30',   dot: 'bg-pink-400' },
  { value: 'Customer/Project Idea', label: 'Customer/Project Idea', color: 'from-sky-500 to-indigo-400', bg: 'bg-sky-500/10', text: 'text-sky-300', border: 'border-sky-500/30', dot: 'bg-sky-400' },
  { value: 'Other',              label: 'Other',               color: 'from-slate-500 to-gray-400',   bg: 'bg-slate-500/10',  text: 'text-slate-300',  border: 'border-slate-500/30',  dot: 'bg-slate-400' },
]

export const STATUSES = [
  { value: 'New',          label: 'New',          bg: 'bg-blue-500/15',    text: 'text-blue-300',    border: 'border-blue-400/30' },
  { value: 'Under Review', label: 'Under Review', bg: 'bg-amber-500/15',   text: 'text-amber-300',   border: 'border-amber-400/30' },
  { value: 'Accepted',     label: 'Accepted',     bg: 'bg-emerald-500/15', text: 'text-emerald-300', border: 'border-emerald-400/30' },
  { value: 'In Progress',  label: 'In Progress',  bg: 'bg-violet-500/15',  text: 'text-violet-300',  border: 'border-violet-400/30' },
  { value: 'Implemented',  label: 'Implemented',  bg: 'bg-green-500/15',   text: 'text-green-300',   border: 'border-green-400/30' },
]

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'most_voted', label: 'Most Voted' },
]

export const getCategoryMeta = (value) =>
  CATEGORIES.find(c => c.value === value) || CATEGORIES[CATEGORIES.length - 1]

export const getStatusMeta = (value) =>
  STATUSES.find(s => s.value === value) || STATUSES[0]
