import { useState, useMemo, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

import Hero               from './components/Hero'
import IdeaSubmitForm     from './components/IdeaSubmitForm'
import IdeaCard           from './components/IdeaCard'
import SearchAndFilter    from './components/SearchAndFilter'
import { EmptyState, ErrorState, LoadingGrid } from './components/States'
import { ToastContainer, useToast }  from './components/Toast'

import { useIdeas, useVote, useCommentCounts } from './hooks/useIdeas'

export default function App() {
  const { ideas, loading, error, refetch } = useIdeas()
  const { vote, voting }                    = useVote()
  const { toasts, toast, remove }           = useToast()

  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('')
  const [sort,     setSort]     = useState('newest')
  const [refreshing, setRefreshing] = useState(false)

  // Collect all idea IDs for comment counts
  const ideaIds = useMemo(() => ideas.map(i => i.id), [ideas])
  const commentCounts = useCommentCounts(ideaIds)

  // Filter + sort
  const filtered = useMemo(() => {
    let list = [...ideas]

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        i => i.title?.toLowerCase().includes(q) ||
             i.details?.toLowerCase().includes(q) ||
             i.impact?.toLowerCase().includes(q) ||
             i.submitted_by?.toLowerCase().includes(q)
      )
    }

    if (category) {
      list = list.filter(i => i.category === category)
    }

    if (sort === 'newest') {
      list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    } else if (sort === 'oldest') {
      list.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    } else if (sort === 'most_voted') {
      list.sort((a, b) => (b.votes ?? 0) - (a.votes ?? 0))
    }

    return list
  }, [ideas, search, category, sort])

  // Dashboard metrics
  const metrics = useMemo(() => ({
    totalIdeas:      ideas.length,
    totalVotes:      ideas.reduce((sum, i) => sum + (i.votes ?? 0), 0),
    totalCategories: new Set(ideas.map(i => i.category).filter(Boolean)).size,
  }), [ideas])

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
    toast('Ideas refreshed', 'success', 2000)
  }, [refetch, toast])

  const handleVote = useCallback(async (ideaId) => {
    try {
      await vote(ideaId)
      toast('Vote recorded!', 'success', 2000)
    } catch (err) {
      toast(err.message, 'error')
    }
  }, [vote, toast])

  const hasFilters = !!(search || category)

  return (
    <div className="min-h-screen bg-surface-900 text-white">
      {/* Hero */}
      <Hero metrics={metrics} onRefresh={handleRefresh} refreshing={refreshing} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">

          {/* Sidebar: submit form */}
          <aside className="lg:sticky lg:top-6">
            <IdeaSubmitForm onSuccess={() => toast('Idea submitted! It\'s live on the board.', 'success')} />
          </aside>

          {/* Main: ideas feed */}
          <section className="flex flex-col gap-5 min-w-0">
            {/* Search & filter toolbar */}
            <SearchAndFilter
              search={search}      setSearch={setSearch}
              category={category}  setCategory={setCategory}
              sort={sort}          setSort={setSort}
              total={filtered.length}
            />

            {/* Content */}
            {loading ? (
              <LoadingGrid />
            ) : error ? (
              <ErrorState message={error} onRetry={refetch} />
            ) : filtered.length === 0 ? (
              <EmptyState
                hasFilters={hasFilters}
                onClearFilters={() => { setSearch(''); setCategory('') }}
              />
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map(idea => (
                    <IdeaCard
                      key={idea.id}
                      idea={idea}
                      onVote={handleVote}
                      voting={voting}
                      commentCount={commentCounts[idea.id] ?? 0}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-brand-gradient flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span>AI Ideas Exchange — DU Connect</span>
          </div>
          <span>Powered by Supabase Realtime · Built for innovation</span>
        </div>
      </footer>

      {/* Toasts */}
      <ToastContainer toasts={toasts} remove={remove} />
    </div>
  )
}
