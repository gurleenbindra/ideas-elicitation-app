import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { CATEGORIES, SORT_OPTIONS } from '../lib/constants'

export default function SearchAndFilter({ search, setSearch, category, setCategory, sort, setSort, total }) {
  const hasFilter = search || category

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search ideas…"
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/40 focus:ring-2 focus:ring-brand-500/20 transition-all hover:border-white/15"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Category filter */}
      <div className="relative">
        <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none z-10" />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="appearance-none bg-white/5 border border-white/10 rounded-xl pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/40 transition-all hover:border-white/15 cursor-pointer min-w-[160px]"
        >
          <option value="" className="bg-surface-700">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c.value} value={c.value} className="bg-surface-700">{c.label}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
      </div>

      {/* Sort */}
      <div className="relative">
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/40 transition-all hover:border-white/15 cursor-pointer min-w-[140px]"
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value} className="bg-surface-700">{o.label}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
      </div>

      {/* Results count + clear */}
      <div className="flex items-center gap-2 text-sm text-slate-500 flex-shrink-0">
        <span className="tabular-nums">{total} idea{total !== 1 ? 's' : ''}</span>
        {hasFilter && (
          <button
            onClick={() => { setSearch(''); setCategory('') }}
            className="text-brand-400 hover:text-brand-300 transition-colors text-xs underline underline-offset-2"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
