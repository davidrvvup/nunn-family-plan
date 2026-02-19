import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

const MEMORIAL_KEY = 'nunn-memorial-v1'

/**
 * Memorial page — ready to extend with:
 * - Photo gallery / carousel
 * - Music playlist
 * - Written tributes from family & friends
 * - Timeline of memories
 * - Funeral service details
 *
 * Currently: a tribute wall where family can leave memories.
 * Storage: Supabase table 'memorial_entries'
 *
 * To add photos later, you can:
 * 1. Add a Supabase Storage bucket for images
 * 2. Add an upload component here
 * 3. Store image URLs in memorial_entries with type='photo'
 */

export default function Memorial() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadEntries()
    const channel = supabase
      .channel('memorial-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'memorial_entries',
      }, () => {
        loadEntries()
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  const loadEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('memorial_entries')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && data) {
        setEntries(data)
      }
    } catch (err) {
      console.error('Failed to load entries:', err)
    }
    setLoading(false)
  }

  const submitEntry = async (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    setSubmitting(true)
    try {
      await supabase.from('memorial_entries').insert({
        author: name.trim(),
        message: message.trim(),
        type: 'memory',
        created_at: new Date().toISOString(),
      })
      setMessage('')
      // name persists so they don't have to retype
    } catch (err) {
      console.error('Failed to submit:', err)
    }
    setSubmitting(false)
  }

  return (
    <div>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a365d 0%, #2d3748 100%)',
        color: 'white',
        padding: '48px 36px 40px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 3, opacity: 0.5, marginBottom: 12 }}>
          In Loving Memory
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 32,
          fontWeight: 300,
          letterSpacing: 0.5,
        }}>
          Mum
        </h1>
        <div style={{ marginTop: 12, opacity: 0.6, fontSize: 15, fontFamily: 'var(--font-display)' }}>
          A place for memories, photos & love
        </div>
      </div>

      <div style={{ padding: '36px 36px 60px' }}>

        {/* Coming soon sections */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 12,
          marginBottom: 40,
        }}>
          {[
            { icon: '📸', title: 'Photo Gallery', desc: 'Coming soon — upload and share favourite photos' },
            { icon: '🎵', title: 'Her Music', desc: 'Coming soon — songs that remind us of Mum' },
            { icon: '🕯️', title: 'Service Details', desc: 'Coming soon — funeral information for family & friends' },
          ].map((item, i) => (
            <div key={i} style={{
              background: '#f7fafc',
              borderRadius: 'var(--radius)',
              padding: 20,
              textAlign: 'center',
              border: '1px dashed var(--border)',
            }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--slate)', marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Tribute wall */}
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22,
          fontWeight: 400,
          color: 'var(--navy)',
          marginBottom: 20,
          paddingBottom: 8,
          borderBottom: '2px solid var(--border)',
        }}>
          Memories & Tributes
        </h2>

        {/* Submit form */}
        <div style={{
          background: 'var(--info-bg)',
          borderRadius: 'var(--radius)',
          padding: 24,
          marginBottom: 28,
        }}>
          <div style={{ marginBottom: 12 }}>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your name"
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: 14,
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                outline: 'none',
                fontFamily: 'var(--font-body)',
              }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Share a memory, a story, or something you loved about her..."
              rows={4}
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: 14,
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                outline: 'none',
                fontFamily: 'var(--font-body)',
                resize: 'vertical',
                lineHeight: 1.6,
              }}
            />
          </div>
          <button
            onClick={submitEntry}
            disabled={submitting || !name.trim() || !message.trim()}
            style={{
              padding: '10px 24px',
              fontSize: 14,
              fontWeight: 600,
              background: 'var(--navy)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              cursor: submitting ? 'wait' : 'pointer',
              opacity: (!name.trim() || !message.trim()) ? 0.5 : 1,
              transition: 'opacity 0.15s',
            }}
          >
            {submitting ? 'Sharing...' : 'Share Memory'}
          </button>
        </div>

        {/* Entries */}
        {loading ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>
            Loading memories...
          </div>
        ) : entries.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40, fontStyle: 'italic' }}>
            No memories shared yet. Be the first to share a memory of Mum.
          </div>
        ) : (
          <div>
            {entries.map((entry) => (
              <div key={entry.id} style={{
                padding: '20px 0',
                borderBottom: '1px solid var(--border-light)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--navy)' }}>{entry.author}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-light)' }}>
                    {new Date(entry.created_at).toLocaleDateString('en-GB', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </div>
                </div>
                <div style={{ fontSize: 14.5, lineHeight: 1.7, color: 'var(--slate)', whiteSpace: 'pre-wrap' }}>
                  {entry.message}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
