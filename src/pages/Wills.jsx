import { useState } from 'react'
import { useSharedState } from '../lib/useSharedState'
import { INFO_BOX_STYLES } from '../lib/data'
import { WILL_HEADER, KEY_PEOPLE, CLAUSES, SCENARIOS, WILL_TASKS, IMPORTANT_NOTES } from '../lib/willsData'
import TaskItem from '../components/TaskItem'
import { withTooltips } from '../lib/withTooltips'

export default function Wills() {
  const { checked, notes, loading, saving, connected, error, toggleTask, setNote } = useSharedState()
  const [openClauses, setOpenClauses] = useState(
    () => new Set(CLAUSES.filter(c => c.defaultOpen).map(c => c.id))
  )

  const toggleClause = (id) => {
    setOpenClauses(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const completedTasks = WILL_TASKS.filter(t => checked[t.id]).length
  const totalTasks = WILL_TASKS.length
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 18, marginBottom: 8 }}>Loading...</div>
          <div style={{ fontSize: 14 }}>Connecting to shared checklist</div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: 'var(--navy)', color: 'white', padding: '36px 36px 28px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 300, letterSpacing: 0.5 }}>
          {WILL_HEADER.title}
        </h1>
        <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
          {WILL_HEADER.subtitle}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 12, fontSize: 12 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, opacity: 0.7 }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: connected ? '#48bb78' : '#fc8181',
              display: 'inline-block',
            }} />
            {connected ? 'Live sync' : 'Connecting...'}
          </span>
          {saving && <span style={{ opacity: 0.6 }}>Saving...</span>}
        </div>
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
      </div>

      {/* Headline box */}
      <div style={{
        background: 'var(--green-light)',
        borderLeft: '4px solid var(--green)',
        borderRadius: '0 8px 8px 0',
        padding: '20px 24px',
        margin: '24px 36px 0',
        lineHeight: 1.6,
      }}>
        <h3 style={{ color: '#276749', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
          The Bottom Line
        </h3>
        <p style={{ margin: 0, color: '#2d3748', fontWeight: 500, fontSize: 15 }}>
          {withTooltips(WILL_HEADER.headline)}
        </p>
        <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
          {withTooltips(WILL_HEADER.note)}
        </p>
      </div>

      {/* Main content */}
      <div style={{ padding: '28px 36px 48px' }}>

        {/* Key People */}
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 20, fontWeight: 600,
          color: 'var(--navy)',
          marginBottom: 16, paddingBottom: 8,
          borderBottom: '2px solid var(--border)',
        }}>
          Key People
        </h2>
        <div style={{
          background: '#f7fafc',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
          marginBottom: 36,
        }}>
          {KEY_PEOPLE.map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              flexWrap: 'wrap',
              padding: '12px 20px',
              borderBottom: i < KEY_PEOPLE.length - 1 ? '1px solid var(--border-light)' : 'none',
              gap: '4px 16px',
            }}>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500, minWidth: 140 }}>
                {withTooltips(item.role)}
              </div>
              <div style={{ fontSize: 14, color: 'var(--slate)', fontWeight: 500 }}>
                {withTooltips(item.person)}
              </div>
            </div>
          ))}
        </div>

        {/* What the Will Says — Accordion */}
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 20, fontWeight: 600,
          color: 'var(--navy)',
          marginBottom: 16, paddingBottom: 8,
          borderBottom: '2px solid var(--border)',
        }}>
          What the Will Says
        </h2>

        <div style={{ marginBottom: 36 }}>
          {CLAUSES.map(clause => {
            const isOpen = openClauses.has(clause.id)
            return (
              <div key={clause.id} style={{
                marginBottom: 8,
                border: clause.highlight ? '2px solid var(--green)' : '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
              }}>
                <button
                  onClick={() => toggleClause(clause.id)}
                  style={{
                    width: '100%',
                    padding: '14px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    border: 'none',
                    background: clause.highlight ? 'var(--green-light)' : '#f7fafc',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--slate)' }}>
                      {clause.highlight ? '\u2B50 ' : ''}{clause.label}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                      {clause.sublabel}
                    </div>
                  </div>
                  <span style={{
                    fontSize: 18, color: 'var(--text-muted)', flexShrink: 0, marginLeft: 12,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s',
                  }}>
                    {'\u25BE'}
                  </span>
                </button>
                {isOpen && (
                  <div style={{
                    padding: '16px 20px',
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: '#4a5568',
                    borderTop: '1px solid var(--border-light)',
                    background: clause.highlight ? 'var(--green-bg)' : 'white',
                  }}>
                    <p style={{ margin: 0 }}>{withTooltips(clause.content)}</p>
                    {clause.explainer && (
                      <div style={{
                        marginTop: 12,
                        padding: '12px 16px',
                        background: 'var(--info-bg)',
                        borderRadius: 'var(--radius-sm)',
                        borderLeft: '3px solid var(--blue)',
                        fontSize: 13,
                        color: 'var(--text-muted)',
                        lineHeight: 1.55,
                      }}>
                        {withTooltips(clause.explainer)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Scenario Cards */}
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 20, fontWeight: 600,
          color: 'var(--navy)',
          marginBottom: 16, paddingBottom: 8,
          borderBottom: '2px solid var(--border)',
        }}>
          What This Means in Practice
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 14,
          marginBottom: 36,
        }}>
          {SCENARIOS.map((s, i) => (
            <div key={i} style={{
              background: s.highlight ? 'var(--green-light)' : '#f7fafc',
              border: s.highlight ? '2px solid var(--green)' : '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: 20,
            }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--slate)', marginBottom: 2 }}>
                {s.title}
              </div>
              <div style={{
                fontSize: 12, fontWeight: 500, marginBottom: 10,
                color: s.highlight ? '#276749' : 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: 0.5,
              }}>
                {s.subtitle}
              </div>
              <div style={{ fontSize: 13.5, color: '#4a5568', lineHeight: 1.55 }}>
                {withTooltips(s.content)}
              </div>
            </div>
          ))}
        </div>

        {/* Actions Checklist */}
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 20, fontWeight: 600,
          color: 'var(--navy)',
          marginBottom: 4, paddingBottom: 8,
          borderBottom: '2px solid var(--border)',
        }}>
          Actions
        </h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {completedTasks} of {totalTasks} complete
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-light)' }}>
            {progressPct}%
          </div>
        </div>
        <div style={{ background: 'rgba(0,0,0,0.04)', borderRadius: 6, height: 6, overflow: 'hidden', marginBottom: 16 }}>
          <div style={{
            background: 'var(--green)', height: '100%',
            borderRadius: 6,
            width: `${progressPct}%`,
            transition: 'width 0.3s ease',
          }} />
        </div>

        {WILL_TASKS.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            checked={checked[task.id]}
            note={notes[task.id]}
            onToggle={() => toggleTask(task.id)}
            onSetNote={setNote}
          />
        ))}

        {/* Important Notes */}
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 20, fontWeight: 600,
          color: 'var(--navy)',
          marginTop: 36, marginBottom: 16, paddingBottom: 8,
          borderBottom: '2px solid var(--border)',
        }}>
          Important Notes
        </h2>
        {IMPORTANT_NOTES.map((note, i) => (
          <div key={i} style={{
            background: (INFO_BOX_STYLES[note.type] || INFO_BOX_STYLES.info).bg,
            borderLeft: `4px solid ${(INFO_BOX_STYLES[note.type] || INFO_BOX_STYLES.info).border}`,
            borderRadius: '0 8px 8px 0',
            padding: '16px 20px',
            marginBottom: 12,
            fontSize: 14,
            lineHeight: 1.6,
          }}>
            <h4 style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>{withTooltips(note.heading)}</h4>
            <p style={{ margin: 0, color: '#4a5568' }}>{withTooltips(note.text)}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '24px 36px 32px', fontSize: 12, color: 'var(--text-light)', borderTop: '1px solid var(--border)' }}>
        <div style={{ marginBottom: 6 }}>This is a plain-English summary, not legal advice. For formal guidance, consult a probate solicitor.</div>
        <div>Prepared by Dave for Don, Dave & Rich \u2014 February 2026</div>
      </div>
    </div>
  )
}
