import { useState } from 'react'
import { useSharedState } from '../lib/useSharedState'
import { PHASES, DOCUMENTS, CONTACTS, PROBATE_EXPLAINER, INFO_BOX_STYLES } from '../lib/data'
import TaskItem from '../components/TaskItem'
import { withTooltips } from '../lib/withTooltips'

export default function Plan() {
  const { checked, notes, loading, saving, connected, error, toggleTask, setNote } = useSharedState()
  const [activePhase, setActivePhase] = useState('phase1')
  const [expandedPanel, setExpandedPanel] = useState(null)

  const togglePanel = (panel) => setExpandedPanel(expandedPanel === panel ? null : panel)

  // Progress calculations
  const allTasks = PHASES.flatMap(p => p.sections.flatMap(s => s.tasks))
  const totalTasks = allTasks.length
  const completedTasks = allTasks.filter(t => checked[t.id]).length
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const phaseProgress = (phaseId) => {
    const phase = PHASES.find(p => p.id === phaseId)
    const tasks = phase.sections.flatMap(s => s.tasks)
    const done = tasks.filter(t => checked[t.id]).length
    return { done, total: tasks.length }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 18, marginBottom: 8 }}>Loading plan...</div>
          <div style={{ fontSize: 14 }}>Connecting to shared checklist</div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: 'var(--navy)', color: 'white', padding: '36px 36px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 4 }}>
          <img
            src="/images/mum.png"
            alt="Jennifer Susan Nunn"
            className="portrait-small"
            style={{
              width: 64, height: 64,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid rgba(255,255,255,0.5)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
              flexShrink: 0,
            }}
          />
          <div>
            <div style={{ fontSize: 12, opacity: 0.5, fontWeight: 400, letterSpacing: 0.3, marginBottom: 2 }}>
              In memory of Jennifer Susan Nunn · 1949{'\u2013'}2026
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 300, letterSpacing: 0.5, margin: 0 }}>
              Family Bereavement Plan
            </h1>
          </div>
        </div>
        <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
          Don, Dave & Rich · February 2026
        </div>

        {/* Status indicators */}
        <div style={{ display: 'flex', gap: 12, marginTop: 12, fontSize: 12 }}>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 5,
            opacity: 0.7,
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: connected ? '#48bb78' : '#fc8181',
              display: 'inline-block',
            }} />
            {connected ? 'Live sync' : 'Connecting...'}
          </span>
          {saving && <span style={{ opacity: 0.6 }}>Saving...</span>}
        </div>

        {/* Error banner */}
        {error && (
          <div style={{
            marginTop: 12, padding: '8px 14px',
            background: 'rgba(252,129,129,0.2)',
            borderRadius: 'var(--radius-sm)',
            fontSize: 13,
          }}>
            {error}
          </div>
        )}

        {/* Progress bar */}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: 0.8, marginBottom: 6 }}>
            <span>{completedTasks} of {totalTasks} tasks complete</span>
            <span>{progressPct}%</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 6, height: 8, overflow: 'hidden' }}>
            <div style={{
              background: '#48bb78', height: '100%',
              borderRadius: 6,
              width: `${progressPct}%`,
              transition: 'width 0.3s ease',
            }} />
          </div>
        </div>
      </div>

      {/* Intro */}
      <div style={{
        background: 'var(--info-bg)',
        padding: '20px 36px',
        borderLeft: '4px solid var(--navy)',
        fontSize: 14.5,
        color: '#4a5568',
        lineHeight: 1.6,
      }}>
        <strong style={{ color: 'var(--navy)' }}>Shared family checklist.</strong> Ticks and notes sync across all devices in realtime. Add notes to any task with the 📝 icon. Completed items stay visible — nothing is ever deleted.
      </div>

      {/* Phase tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', overflow: 'auto' }} className="no-print">
        {PHASES.map(phase => {
          const prog = phaseProgress(phase.id)
          const isActive = activePhase === phase.id
          const allDone = prog.done === prog.total && prog.total > 0
          return (
            <button
              key={phase.id}
              onClick={() => setActivePhase(phase.id)}
              style={{
                flex: 1, padding: '14px 12px',
                border: 'none', cursor: 'pointer',
                background: isActive ? 'white' : '#f7fafc',
                borderBottom: isActive ? `3px solid ${phase.color}` : '3px solid transparent',
                color: isActive ? 'var(--navy)' : 'var(--text-muted)',
                fontWeight: isActive ? 600 : 400,
                fontSize: 13,
                transition: 'all 0.2s',
                minWidth: 0,
              }}
            >
              <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {phase.label}
              </div>
              <div style={{ fontSize: 11, marginTop: 3, color: allDone ? 'var(--green)' : 'var(--text-light)' }}>
                {prog.done}/{prog.total} {allDone ? '✓' : ''}
              </div>
            </button>
          )
        })}
      </div>

      {/* Quick reference buttons */}
      <div style={{
        display: 'flex', gap: 8, padding: '12px 36px',
        background: '#f7fafc',
        borderBottom: '1px solid var(--border)',
        flexWrap: 'wrap',
      }} className="no-print">
        {[
          { key: 'probate', label: 'What is Probate?' },
          { key: 'docs', label: 'Documents Checklist' },
          { key: 'contacts', label: 'Who to Engage' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => togglePanel(key)}
            style={{
              fontSize: 12, padding: '6px 14px',
              borderRadius: 20,
              border: '1px solid var(--border)',
              background: expandedPanel === key ? 'var(--navy)' : 'white',
              color: expandedPanel === key ? 'white' : '#4a5568',
              cursor: 'pointer', fontWeight: 500,
              transition: 'all 0.15s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Expandable panels */}
      {expandedPanel === 'probate' && (
        <div style={{ margin: '16px 36px', padding: 24, background: '#f7fafc', borderLeft: '3px solid var(--text-light)', borderRadius: '0 8px 8px 0' }}>
          <h3 style={{ color: 'var(--navy)', marginBottom: 16, fontSize: 17, fontFamily: 'var(--font-display)' }}>What is Probate?</h3>
          {PROBATE_EXPLAINER.map((item, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--slate)', marginBottom: 4 }}>{withTooltips(item.q)}</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>{withTooltips(item.a)}</div>
            </div>
          ))}
        </div>
      )}

      {expandedPanel === 'docs' && (
        <div style={{ margin: '16px 36px', padding: 24, background: 'var(--navy)', borderRadius: 'var(--radius)', color: 'white' }}>
          <h3 style={{ fontSize: 16, marginBottom: 12, fontFamily: 'var(--font-display)' }}>Documents to Locate</h3>
          {DOCUMENTS.map((doc, i) => (
            <div key={i} style={{ padding: '4px 0', fontSize: 14, opacity: 0.9 }}>→ {withTooltips(doc)}</div>
          ))}
        </div>
      )}

      {expandedPanel === 'contacts' && (
        <div style={{ margin: '16px 36px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
          {CONTACTS.map((c, i) => (
            <div key={i} style={{ background: '#f7fafc', borderRadius: 'var(--radius)', padding: 14, fontSize: 13 }}>
              <div style={{ fontWeight: 600, color: 'var(--navy)', marginBottom: 4 }}>{withTooltips(c.role)}</div>
              <div style={{ color: '#4a5568' }}><strong>When:</strong> {withTooltips(c.when)}</div>
              <div style={{ color: '#4a5568' }}><strong>Find:</strong> {withTooltips(c.how)}</div>
            </div>
          ))}
        </div>
      )}

      {/* Phase content */}
      <div style={{ padding: '24px 36px 48px' }}>
        {PHASES.filter(p => p.id === activePhase).map(phase => (
          <div key={phase.id}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22, fontWeight: 600,
              color: 'var(--navy)',
              marginBottom: 4, paddingBottom: 8,
              borderBottom: `2px solid ${phase.color}`,
            }}>
              <span style={{
                fontSize: 11, textTransform: 'uppercase',
                letterSpacing: 1.5, color: 'var(--text-muted)',
                display: 'block', marginBottom: 4,
                fontWeight: 500, fontFamily: 'var(--font-body)',
              }}>
                {phase.label}
              </span>
              {phase.title}
            </h2>

            {phase.sections.map((section, si) => (
              <div key={si} style={{ marginTop: 28 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--slate)', marginBottom: 8, fontFamily: 'var(--font-body)' }}>
                  {section.title}
                </h3>
                {section.description && (
                  <p style={{ fontSize: 14.5, color: '#4a5568', lineHeight: 1.6, marginBottom: 16 }}>
                    {withTooltips(section.description)}
                  </p>
                )}

                {section.tasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    checked={checked[task.id]}
                    note={notes[task.id]}
                    onToggle={() => toggleTask(task.id)}
                    onSetNote={setNote}
                  />
                ))}

                {[
                  ...(section.infoBox ? [section.infoBox] : []),
                  ...(section.infoBoxes || []),
                ].map((box, bi) => (
                  <div key={bi} style={{
                    background: (INFO_BOX_STYLES[box.type] || INFO_BOX_STYLES.info).bg,
                    borderLeft: `4px solid ${(INFO_BOX_STYLES[box.type] || INFO_BOX_STYLES.info).border}`,
                    borderRadius: '0 8px 8px 0',
                    padding: '16px 20px',
                    marginTop: 16,
                    fontSize: 14,
                    lineHeight: 1.6,
                  }}>
                    <h4 style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>{withTooltips(box.heading)}</h4>
                    <p style={{ margin: 0, color: '#4a5568' }}>{withTooltips(box.text)}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Footer reminder */}
      <div style={{
        background: 'var(--green-light)',
        borderLeft: '4px solid var(--green)',
        borderRadius: '0 8px 8px 0',
        padding: '16px 20px',
        margin: '0 36px 40px',
        fontSize: 14,
        lineHeight: 1.6,
        color: '#4a5568',
      }}>
        <h4 style={{ fontWeight: 600, marginBottom: 6, fontSize: 14, color: '#276749' }}>Remember</h4>
        None of this needs to happen all at once. The only truly time-sensitive items are registering the death (5 days) and engaging a funeral director. Everything else can wait. Be kind to yourselves — Dad especially. Lean on each other, lean on the professionals, and take it one step at a time.
      </div>

      <div style={{ textAlign: 'center', padding: 32, fontSize: 12, color: 'var(--text-light)', borderTop: '1px solid var(--border)' }}>
        Nunn Family Plan · Shared & synced in realtime · February 2026
      </div>
    </div>
  )
}
