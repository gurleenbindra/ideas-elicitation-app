import { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '../lib/supabase'

// ─── useIdeas ──────────────────────────────────────────────────────────────────
export function useIdeas() {
  const [ideas, setIdeas]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const channelRef              = useRef(null)

  const fetchIdeas = useCallback(async () => {
    try {
      setError(null)
      const { data, error: err } = await supabase
        .from('ideas')
        .select('*')
        .order('created_at', { ascending: false })

      if (err) throw err
      setIdeas(data || [])
    } catch (err) {
      console.error('Failed to fetch ideas:', err)
      setError(err.message || 'Failed to load ideas. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchIdeas()

    // Realtime subscription for ideas table
    channelRef.current = supabase
      .channel('ideas-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ideas' }, (payload) => {
        setIdeas(prev => [payload.new, ...prev])
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'ideas' }, (payload) => {
        setIdeas(prev => prev.map(idea => idea.id === payload.new.id ? payload.new : idea))
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'ideas' }, (payload) => {
        setIdeas(prev => prev.filter(idea => idea.id !== payload.old.id))
      })
      .subscribe()

    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
      }
    }
  }, [fetchIdeas])

  return { ideas, loading, error, refetch: fetchIdeas }
}

// ─── useComments ───────────────────────────────────────────────────────────────
export function useComments(ideaId) {
  const [comments, setComments] = useState([])
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)
  const channelRef              = useRef(null)

  const fetchComments = useCallback(async () => {
    if (!ideaId) return
    setLoading(true)
    try {
      setError(null)
      const { data, error: err } = await supabase
        .from('comments')
        .select('*')
        .eq('idea_id', ideaId)
        .order('created_at', { ascending: true })

      if (err) throw err
      setComments(data || [])
    } catch (err) {
      console.error('Failed to fetch comments:', err)
      setError(err.message || 'Failed to load comments.')
    } finally {
      setLoading(false)
    }
  }, [ideaId])

  useEffect(() => {
    fetchComments()

    if (!ideaId) return

    channelRef.current = supabase
      .channel(`comments-${ideaId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'comments',
        filter: `idea_id=eq.${ideaId}`
      }, (payload) => {
        setComments(prev => [...prev, payload.new])
      })
      .subscribe()

    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
      }
    }
  }, [ideaId, fetchComments])

  return { comments, loading, error, refetch: fetchComments }
}

// ─── useVote ───────────────────────────────────────────────────────────────────
export function useVote() {
  const [voting, setVoting] = useState(null) // ideaId currently being voted

  const vote = useCallback(async (ideaId) => {
    setVoting(ideaId)
    try {
      const { error } = await supabase.rpc('increment_votes', { idea_id: ideaId })
      if (error) throw error
    } catch (err) {
      console.error('Vote failed:', err)
      throw new Error('Vote could not be recorded. Please try again.')
    } finally {
      setVoting(null)
    }
  }, [])

  return { vote, voting }
}

// ─── useSubmitIdea ─────────────────────────────────────────────────────────────
export function useSubmitIdea() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError]           = useState(null)

  const submit = useCallback(async (formData) => {
    setSubmitting(true)
    setError(null)
    try {
      const { error: err } = await supabase.from('ideas').insert([{
        title:        formData.title.trim(),
        category:     formData.category,
        details:      formData.details.trim(),
        impact:       formData.impact.trim(),
        submitted_by: formData.anonymous ? 'Anonymous' : formData.submitted_by.trim(),
        anonymous:    formData.anonymous,
        votes:        0,
        status:       'New',
      }])
      if (err) throw err
      return true
    } catch (err) {
      console.error('Submit idea failed:', err)
      const msg = err.message?.includes('duplicate')
        ? 'An idea with this title already exists.'
        : err.message || 'Failed to submit idea. Please try again.'
      setError(msg)
      return false
    } finally {
      setSubmitting(false)
    }
  }, [])

  return { submit, submitting, error, clearError: () => setError(null) }
}

// ─── useSubmitComment ──────────────────────────────────────────────────────────
export function useSubmitComment() {
  const [submitting, setSubmitting] = useState(false)

  const submit = useCallback(async (ideaId, comment, author) => {
    setSubmitting(true)
    try {
      const { error } = await supabase.from('comments').insert([{
        idea_id: ideaId,
        comment: comment.trim(),
        author:  author?.trim() || 'Anonymous',
      }])
      if (error) throw error
      return true
    } catch (err) {
      console.error('Submit comment failed:', err)
      throw new Error('Comment could not be saved. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }, [])

  return { submit, submitting }
}

// ─── useCommentCounts ──────────────────────────────────────────────────────────
export function useCommentCounts(ideaIds) {
  const [counts, setCounts] = useState({})

  useEffect(() => {
    if (!ideaIds?.length) return

    const fetchCounts = async () => {
      try {
        const { data, error } = await supabase
          .from('comments')
          .select('idea_id')
          .in('idea_id', ideaIds)

        if (error) throw error

        const countMap = {}
        data?.forEach(row => {
          countMap[row.idea_id] = (countMap[row.idea_id] || 0) + 1
        })
        setCounts(countMap)
      } catch (err) {
        console.error('Failed to fetch comment counts:', err)
      }
    }

    fetchCounts()

    const channel = supabase
      .channel('comment-counts-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'comments' }, (payload) => {
        if (ideaIds.includes(payload.new.idea_id)) {
          setCounts(prev => ({
            ...prev,
            [payload.new.idea_id]: (prev[payload.new.idea_id] || 0) + 1
          }))
        }
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [JSON.stringify(ideaIds)])

  return counts
}
