import { useState } from 'react'
import { OWNER_CONFIG } from '../lib/data'
import { withTooltips } from '../lib/withTooltips'

export default function TaskItem({ task, checked, note, onToggle, onSetNote }) {
  const [editing, setEditing] = useState(false)
  const [noteText, setNoteText] = useState('')

  const isDone = !!checked
  const owner = task.owner ? OWNER_CONFIG[task.owner] : null

  const startEdit = () => {
    setNoteText(note || '')
    setEditing(true)
  }

  const saveNote = () => {
    onSetNote(task.id, noteText)
    setEditing(false)
    setNoteText('')
  }

  const cancelEdit = () => {
    setEditing(false)
    setNoteText('')
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      padding: '11px 14px',
      borderRadius: 6,
      marginBottom: 2,
      background: isDone ? 'var(--green-bg)' : 'transparent',
      transition: 'background 0.15s',
    }}>
      {/* Checkbox */}
      <div
        onClick={onToggle}
        role="checkbox"
        aria-checked={isDone}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(); } }}
        style={{
          width: 22, height: 22, minWidth: 22,
          border: `2px solid ${isDone ? 'var(--green)' : 'var(--border)'}`,
          borderRadius: 'var(--radius-sm)',
          marginRight: 12, marginTop: 2,
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: isDone ? 'var(--green-light)' : 'var(--white)',
          transition: 'all 0.15s',
          fontSize: 14, color: 'var(--green)', fontWeight: 700,
          userSelect: 'none',
        }}
      >
        {isDone ? '✓' : ''}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 14.5,
          fontWeight: 500,
          color: isDone ? 'var(--text-light)' : 'var(--slate)',
          textDecoration: isDone ? 'line-through' : 'none',
          transition: 'color 0.15s',
        }}>
          {withTooltips(task.title)}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.5 }}>
          {withTooltips(task.detail)}
        </div>

        {/* Owner tag */}
        {owner && (
          <span style={{
            display: 'inline-block',
            fontSize: 11, fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            padding: '2px 8px',
            borderRadius: 3,
            marginTop: 5,
            background: owner.bg,
            color: owner.color,
          }}>
            {owner.label}
          </span>
        )}

        {/* Saved note */}
        {note && !editing && (
          <div
            onClick={startEdit}
            style={{
              marginTop: 8, padding: '8px 12px',
              background: 'var(--amber-light)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13, color: 'var(--amber-text)',
              cursor: 'pointer',
              borderLeft: '3px solid var(--amber)',
              lineHeight: 1.5,
            }}
          >
            📝 {note}
          </div>
        )}

        {/* Note editor */}
        {editing && (
          <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
            <input
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') saveNote()
                if (e.key === 'Escape') cancelEdit()
              }}
              placeholder="Add a note..."
              autoFocus
              style={{
                flex: 1, padding: '7px 10px',
                fontSize: 13,
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                outline: 'none',
                fontFamily: 'var(--font-body)',
              }}
            />
            <button
              onClick={saveNote}
              style={{
                padding: '7px 16px', fontSize: 12,
                background: 'var(--navy)', color: 'white',
                border: 'none', borderRadius: 'var(--radius-sm)',
                cursor: 'pointer', fontWeight: 600,
              }}
            >
              Save
            </button>
            <button
              onClick={cancelEdit}
              style={{
                padding: '7px 12px', fontSize: 12,
                background: 'var(--border)',
                border: 'none', borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Note icon */}
      {!editing && (
        <div
          onClick={startEdit}
          style={{
            marginLeft: 8, marginTop: 2,
            cursor: 'pointer',
            fontSize: 15,
            opacity: note ? 0.7 : 0.2,
            transition: 'opacity 0.15s',
          }}
          title="Add a note"
        >
          📝
        </div>
      )}
    </div>
  )
}
