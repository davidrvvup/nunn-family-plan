import { useState } from 'react'
import { useSharedState } from '../lib/useSharedState'
import { INFO_BOX_STYLES } from '../lib/data'
import {
  MUM_HEADER, MUM_KEY_PEOPLE, MUM_CLAUSES, MUM_SCENARIOS, MUM_WILL_TASKS, MUM_IMPORTANT_NOTES,
  DAD_HEADER, DAD_KEY_PEOPLE, DAD_CLAUSES, DAD_SCENARIOS, DAD_WILL_TASKS, DAD_IMPORTANT_NOTES, DAD_PENSION_INFO,
} from '../lib/willsData'
import TaskItem from '../components/TaskItem'
import { withTooltips } from '../lib/withTooltips'

const ALL_CLAUSES = [...MUM_CLAUSES, ...DAD_CLAUSES]
const ALL_TASKS = [...MUM_WILL_TASKS, ...DAD_WILL_TASKS]

const TABS = [
  { id: 'mum', label: "Mum\u2019s Will" },
  { id: 'dad', label: "Dad\u2019s Will" },
  { id: 'actions', label: 'Actions' },
]

const HEADERS = {
  mum: MUM_HEADER,
  dad: DAD_HEADER,
  actions: { title: 'Will Actions', subtitle: 'Tasks for both wills \u2014 synced across all devices', tone: 'none' },
}

// Colour maps for clause highlighting
const HIGHLIGHT_COLORS = {
  green: { border: 'var(--green)', bg: 'var(--green-light)', bgOpen: 'var(--green-bg)' },
  amber: { border: 'var(--amber)', bg: 'var(--amber-light)', bgOpen: '#fffdf5' },
}

function ClauseIcon({ color }) {
  if (color === 'amber') return '\u26A0\uFE0F '
  if (color === 'green') return '\u2B50 '
  return ''
}

// ─── Reusable sub-components ──────────────────────

function HeadlineBox({ header }) {
  const isAmber = header.tone === 'amber'
  return (
    <div style={{
      background: isAmber ? 'var(--amber-light)' : 'var(--green-light)',
      borderLeft: `4px solid ${isAmber ? 'var(--amber)' : 'var(--green)'}`,
      borderRadius: '0 8px 8px 0',
      padding: '20px 24px',
      margin: '24px 36px 0',
      lineHeight: 1.6,
    }}>
      <h3 style={{ color: isAmber ? 'var(--amber-text)' : '#276749', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
        {isAmber ? 'Needs Attention' : 'The Bottom Line'}
      </h3>
      <p style={{ margin: 0, color: '#2d3748', fontWeight: 500, fontSize: 15 }}>
        {withTooltips(header.headline)}
      </p>
      <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
        {withTooltips(header.note)}
      </p>
    </div>
  )
}

function KeyPeopleTable({ people }) {
  return (
    <>
      <SectionHeading>Key People</SectionHeading>
      <div style={{ background: '#f7fafc', borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: 36 }}>
        {people.map((item, i) => (
          <div key={i} style={{
            display: 'flex', flexWrap: 'wrap', padding: '12px 20px',
            borderBottom: i < people.length - 1 ? '1px solid var(--border-light)' : 'none',
            gap: '4px 16px',
          }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500, minWidth: 140 }}>
              {withTooltips(item.role)}
            </div>
            <div style={{ fontSize: 14, color: 'var(--slate)', fontWeight: 500 }}>
              {withTooltips(item.person)}
              {item.alert && (
                <span style={{
                  display: 'inline-block', marginLeft: 8,
                  fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5,
                  padding: '2px 8px', borderRadius: 3,
                  background: 'var(--red-light)', color: 'var(--red)',
                }}>
                  {item.alert}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ClauseAccordion({ clauses, openClauses, toggleClause }) {
  return (
    <>
      <SectionHeading>What the Will Says</SectionHeading>
      <div style={{ marginBottom: 36 }}>
        {clauses.map(clause => {
          const isOpen = openClauses.has(clause.id)
          const hl = clause.highlightColor ? HIGHLIGHT_COLORS[clause.highlightColor] : null
          return (
            <div key={clause.id} style={{
              marginBottom: 8,
              border: hl ? `2px solid ${hl.border}` : '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
            }}>
              <button
                onClick={() => toggleClause(clause.id)}
                style={{
                  width: '100%', padding: '14px 20px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  border: 'none', background: hl ? hl.bg : '#f7fafc',
                  cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-body)',
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--slate)' }}>
                    <ClauseIcon color={clause.highlightColor} />{clause.label}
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
                  padding: '16px 20px', fontSize: 14, lineHeight: 1.65, color: '#4a5568',
                  borderTop: '1px solid var(--border-light)',
                  background: hl ? hl.bgOpen : 'white',
                }}>
                  <p style={{ margin: 0 }}>{withTooltips(clause.content)}</p>
                  {clause.explainer && (
                    <div style={{
                      marginTop: 12, padding: '12px 16px',
                      background: 'var(--info-bg)', borderRadius: 'var(--radius-sm)',
                      borderLeft: '3px solid var(--blue)',
                      fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.55,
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
    </>
  )
}

function ScenarioCards({ scenarios }) {
  return (
    <>
      <SectionHeading>What This Means in Practice</SectionHeading>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 14, marginBottom: 36,
      }}>
        {scenarios.map((s, i) => (
          <div key={i} style={{
            background: s.highlight ? 'var(--green-light)' : '#f7fafc',
            border: s.highlight ? '2px solid var(--green)' : '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: 20,
          }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--slate)', marginBottom: 2 }}>{s.title}</div>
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
    </>
  )
}

function InfoCards({ notes }) {
  return (
    <>
      <SectionHeading>Important Notes</SectionHeading>
      {notes.map((note, i) => (
        <div key={i} style={{
          background: (INFO_BOX_STYLES[note.type] || INFO_BOX_STYLES.info).bg,
          borderLeft: `4px solid ${(INFO_BOX_STYLES[note.type] || INFO_BOX_STYLES.info).border}`,
          borderRadius: '0 8px 8px 0',
          padding: '16px 20px', marginBottom: 12, fontSize: 14, lineHeight: 1.6,
        }}>
          <h4 style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>{withTooltips(note.heading)}</h4>
          <p style={{ margin: 0, color: '#4a5568' }}>{withTooltips(note.text)}</p>
        </div>
      ))}
    </>
  )
}

function SectionHeading({ children }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600,
      color: 'var(--navy)', marginBottom: 16, paddingBottom: 8,
      borderBottom: '2px solid var(--border)',
    }}>
      {children}
    </h2>
  )
}

function TaskSection({ title, tasks, checked, notes, toggleTask, setNote }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--slate)', marginBottom: 12, fontFamily: 'var(--font-body)' }}>
        {title}
      </h3>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          checked={checked[task.id]}
          note={notes[task.id]}
          onToggle={() => toggleTask(task.id)}
          onSetNote={setNote}
        />
      ))}
    </div>
  )
}

// ─── Main component ──────────────────────────────

export default function Wills() {
  const { checked, notes, loading, saving, connected, error, toggleTask, setNote } = useSharedState()
  const [activeTab, setActiveTab] = useState('mum')
  const [openClauses, setOpenClauses] = useState(
    () => new Set(ALL_CLAUSES.filter(c => c.defaultOpen).map(c => c.id))
  )

  const toggleClause = (id) => {
    setOpenClauses(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const completedTasks = ALL_TASKS.filter(t => checked[t.id]).length
  const totalTasks = ALL_TASKS.length
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const header = HEADERS[activeTab]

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
        {activeTab === 'mum' && (
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <img
              src="/images/mum.png"
              alt="Jennifer Susan Nunn"
              className="portrait-large"
              style={{
                width: 120, height: 120,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid rgba(255,255,255,0.7)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
              }}
            />
            <div style={{ marginTop: 10, fontSize: 15, fontWeight: 400, letterSpacing: 0.3, opacity: 0.9 }}>
              Jennifer Susan Nunn
            </div>
            <div style={{ fontSize: 13, opacity: 0.55, marginTop: 2, fontWeight: 300 }}>
              1949 {'\u2013'} 2026
            </div>
          </div>
        )}
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 300, letterSpacing: 0.5 }}>
          {header.title}
        </h1>
        <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
          {header.subtitle}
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
            borderRadius: 'var(--radius-sm)', fontSize: 13,
          }}>
            {error}
          </div>
        )}
      </div>

      {/* Download button */}
      <div style={{ padding: '20px 36px 0', textAlign: 'center' }} className="no-print">
        <a
          href="/both-wills-summary.docx"
          download
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 24px',
            background: 'var(--navy)', color: 'white',
            borderRadius: 'var(--radius)', fontSize: 15, fontWeight: 600,
            textDecoration: 'none', fontFamily: 'var(--font-body)',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          {'\uD83D\uDCC4'} Download Full Summary (Word Doc)
        </a>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.5 }}>
          A printable version of everything on this page — handy for Dad to read offline or share with a solicitor.
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', overflow: 'auto', marginTop: 20 }} className="no-print">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1, padding: '14px 12px',
                border: 'none', cursor: 'pointer',
                background: isActive ? 'white' : '#f7fafc',
                borderBottom: isActive ? '3px solid var(--navy)' : '3px solid transparent',
                color: isActive ? 'var(--navy)' : 'var(--text-muted)',
                fontWeight: isActive ? 600 : 400,
                fontSize: 13, transition: 'all 0.2s',
                fontFamily: 'var(--font-body)',
              }}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* ─── Mum's Will Tab ──────────────────────── */}
      {activeTab === 'mum' && (
        <>
          <HeadlineBox header={MUM_HEADER} />
          <div style={{ padding: '28px 36px 48px' }}>
            <KeyPeopleTable people={MUM_KEY_PEOPLE} />
            <ClauseAccordion clauses={MUM_CLAUSES} openClauses={openClauses} toggleClause={toggleClause} />
            <ScenarioCards scenarios={MUM_SCENARIOS} />
            <InfoCards notes={MUM_IMPORTANT_NOTES} />
          </div>
        </>
      )}

      {/* ─── Dad's Will Tab ──────────────────────── */}
      {activeTab === 'dad' && (
        <>
          <HeadlineBox header={DAD_HEADER} />
          <div style={{ padding: '28px 36px 48px' }}>
            <KeyPeopleTable people={DAD_KEY_PEOPLE} />
            <ClauseAccordion clauses={DAD_CLAUSES} openClauses={openClauses} toggleClause={toggleClause} />
            <ScenarioCards scenarios={DAD_SCENARIOS} />

            {/* Midland Bank Pension info card */}
            <div style={{
              background: (INFO_BOX_STYLES[DAD_PENSION_INFO.type] || INFO_BOX_STYLES.info).bg,
              borderLeft: `4px solid ${(INFO_BOX_STYLES[DAD_PENSION_INFO.type] || INFO_BOX_STYLES.info).border}`,
              borderRadius: '0 8px 8px 0',
              padding: '16px 20px', marginBottom: 24, fontSize: 14, lineHeight: 1.6,
            }}>
              <h4 style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>{withTooltips(DAD_PENSION_INFO.heading)}</h4>
              <p style={{ margin: 0, color: '#4a5568' }}>{withTooltips(DAD_PENSION_INFO.text)}</p>
            </div>

            <InfoCards notes={DAD_IMPORTANT_NOTES} />
          </div>
        </>
      )}

      {/* ─── Actions Tab ─────────────────────────── */}
      {activeTab === 'actions' && (
        <div style={{ padding: '28px 36px 48px' }}>
          {/* Progress bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {completedTasks} of {totalTasks} complete
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-light)' }}>
              {progressPct}%
            </div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.04)', borderRadius: 6, height: 6, overflow: 'hidden', marginBottom: 28 }}>
            <div style={{
              background: 'var(--green)', height: '100%', borderRadius: 6,
              width: `${progressPct}%`, transition: 'width 0.3s ease',
            }} />
          </div>

          <TaskSection
            title="Mum's Estate"
            tasks={MUM_WILL_TASKS}
            checked={checked}
            notes={notes}
            toggleTask={toggleTask}
            setNote={setNote}
          />

          <TaskSection
            title="Dad's Will"
            tasks={DAD_WILL_TASKS}
            checked={checked}
            notes={notes}
            toggleTask={toggleTask}
            setNote={setNote}
          />
        </div>
      )}

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '24px 36px 32px', fontSize: 12, color: 'var(--text-light)', borderTop: '1px solid var(--border)' }}>
        <div style={{ marginBottom: 6 }}>This is a plain-English summary, not legal advice. For formal guidance, consult a probate solicitor.</div>
        <div>Prepared by Dave for Don, Dave & Rich {'\u2014'} February 2026</div>
      </div>
    </div>
  )
}
