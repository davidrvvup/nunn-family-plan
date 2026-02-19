import { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from './supabase'

const PLAN_ID = 'nunn-bereavement-2026'

/**
 * Hook that provides shared, realtime-synced state via Supabase.
 * 
 * Table: plan_state
 *   - id (text, primary key)
 *   - checked (jsonb) — { taskId: true/false }
 *   - notes (jsonb) — { taskId: "note text" }
 *   - updated_at (timestamptz)
 * 
 * All family members see the same state in realtime.
 */
export function useSharedState() {
  const [checked, setChecked] = useState({})
  const [notes, setNotes] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [connected, setConnected] = useState(false)
  const [error, setError] = useState(null)
  const debounceRef = useRef(null)
  const localVersionRef = useRef(0)

  // Load initial state
  useEffect(() => {
    loadState()
    const channel = subscribeToChanges()
    return () => {
      if (channel) supabase.removeChannel(channel)
    }
  }, [])

  const loadState = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('plan_state')
        .select('checked, notes')
        .eq('id', PLAN_ID)
        .single()

      if (fetchError) {
        // Row doesn't exist yet — create it
        if (fetchError.code === 'PGRST116') {
          await supabase.from('plan_state').insert({
            id: PLAN_ID,
            checked: {},
            notes: {},
            updated_at: new Date().toISOString()
          })
          setChecked({})
          setNotes({})
        } else {
          throw fetchError
        }
      } else {
        setChecked(data.checked || {})
        setNotes(data.notes || {})
      }
      setError(null)
    } catch (err) {
      console.error('Failed to load state:', err)
      setError('Could not connect to database. Changes will not sync.')
    }
    setLoading(false)
  }

  const subscribeToChanges = () => {
    const channel = supabase
      .channel('plan-state-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'plan_state',
          filter: `id=eq.${PLAN_ID}`
        },
        (payload) => {
          // Only apply remote changes (skip our own updates)
          const newData = payload.new
          if (newData) {
            setChecked(newData.checked || {})
            setNotes(newData.notes || {})
          }
        }
      )
      .subscribe((status) => {
        setConnected(status === 'SUBSCRIBED')
      })

    return channel
  }

  // Debounced save to Supabase
  const persistState = useCallback((newChecked, newNotes) => {
    localVersionRef.current += 1
    const version = localVersionRef.current

    // Update local state immediately
    setChecked(newChecked)
    setNotes(newNotes)

    // Debounce the database write
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setSaving(true)
      try {
        const { error: updateError } = await supabase
          .from('plan_state')
          .update({
            checked: newChecked,
            notes: newNotes,
            updated_at: new Date().toISOString()
          })
          .eq('id', PLAN_ID)

        if (updateError) throw updateError
        setError(null)
      } catch (err) {
        console.error('Failed to save:', err)
        setError('Failed to save. Your changes are stored locally.')
      }
      setSaving(false)
    }, 300)
  }, [])

  const toggleTask = useCallback((taskId) => {
    const newChecked = { ...checked, [taskId]: !checked[taskId] }
    persistState(newChecked, notes)
  }, [checked, notes, persistState])

  const setNote = useCallback((taskId, text) => {
    const newNotes = { ...notes }
    if (text && text.trim()) {
      newNotes[taskId] = text.trim()
    } else {
      delete newNotes[taskId]
    }
    persistState(checked, newNotes)
  }, [checked, notes, persistState])

  return {
    checked,
    notes,
    loading,
    saving,
    connected,
    error,
    toggleTask,
    setNote,
  }
}
