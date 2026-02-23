import { useState } from 'react'
import { DOCUMENT_CATEGORIES, DOCUMENTS, REFERENCE_NUMBERS } from '../lib/documentsData'

function DocumentCard({ doc }) {
  const [lightbox, setLightbox] = useState(false)

  const isImage = doc.fileType === 'image'
  const isPdf = doc.fileType === 'pdf'
  const isDocx = doc.fileType === 'docx'

  return (
    <>
      <div style={{
        background: 'white',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow)',
      }}>
        {/* Thumbnail for images */}
        {isImage && (
          <button
            onClick={() => setLightbox(true)}
            style={{
              display: 'block', width: '100%', padding: 0, border: 'none',
              cursor: 'pointer', background: '#f7fafc',
            }}
          >
            <img
              src={doc.filePath}
              alt={doc.title}
              style={{
                width: '100%', height: 180,
                objectFit: 'cover', objectPosition: 'top',
                display: 'block',
              }}
            />
          </button>
        )}

        {/* Icon area for non-image files */}
        {!isImage && (
          <div style={{
            background: '#f7fafc', padding: '28px 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 48,
          }}>
            {isPdf ? '\uD83D\uDCC4' : '\uD83D\uDCDD'}
          </div>
        )}

        {/* Card body */}
        <div style={{ padding: '16px 20px' }}>
          <h3 style={{
            fontSize: 15, fontWeight: 600, color: 'var(--slate)',
            marginBottom: 6, lineHeight: 1.3,
          }}>
            {doc.title}
          </h3>
          <p style={{
            fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.55,
            marginBottom: 14,
          }}>
            {doc.description}
          </p>

          {/* Action button */}
          {isImage && (
            <button
              onClick={() => setLightbox(true)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', fontSize: 13, fontWeight: 600,
                background: 'var(--navy)', color: 'white',
                border: 'none', borderRadius: 'var(--radius-sm)',
                cursor: 'pointer', fontFamily: 'var(--font-body)',
              }}
            >
              View Full Size
            </button>
          )}

          {isPdf && (
            <a
              href={doc.filePath}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', fontSize: 13, fontWeight: 600,
                background: 'var(--navy)', color: 'white',
                borderRadius: 'var(--radius-sm)',
                textDecoration: 'none', fontFamily: 'var(--font-body)',
              }}
            >
              View PDF {'\u2197'}
            </a>
          )}

          {isDocx && (
            <a
              href={doc.filePath}
              download
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', fontSize: 13, fontWeight: 600,
                background: 'var(--navy)', color: 'white',
                borderRadius: 'var(--radius-sm)',
                textDecoration: 'none', fontFamily: 'var(--font-body)',
              }}
            >
              Download {'\u2193'}
            </a>
          )}
        </div>
      </div>

      {/* Lightbox overlay */}
      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 16, cursor: 'zoom-out',
          }}
        >
          <button
            onClick={() => setLightbox(false)}
            style={{
              position: 'absolute', top: 16, right: 16,
              background: 'rgba(255,255,255,0.9)', border: 'none',
              width: 40, height: 40, borderRadius: '50%',
              fontSize: 20, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#1a365d', fontWeight: 700,
            }}
          >
            {'\u2715'}
          </button>
          <img
            src={doc.filePath}
            alt={doc.title}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '95vw', maxHeight: '90vh',
              objectFit: 'contain', borderRadius: 4,
              cursor: 'default',
            }}
          />
        </div>
      )}
    </>
  )
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text.replace(/\s+/g, ' ').trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      onClick={handleCopy}
      title="Copy to clipboard"
      style={{
        background: copied ? '#16a34a' : 'rgba(0,0,0,0.06)',
        border: 'none',
        borderRadius: 'var(--radius-sm)',
        padding: '4px 10px',
        fontSize: 12,
        fontWeight: 600,
        color: copied ? 'white' : 'var(--text-muted)',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        transition: 'all 0.15s ease',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

function ReferenceCard({ card, person }) {
  return (
    <div style={{
      background: card.style.bg,
      borderLeft: `4px solid ${card.style.border}`,
      borderRadius: 'var(--radius)',
      padding: '16px 20px',
      boxShadow: 'var(--shadow)',
      border: `1px solid ${card.style.border}22`,
    }}>
      {/* Card type label */}
      <div style={{
        fontSize: 11,
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: card.style.accent,
        marginBottom: 4,
      }}>
        {card.label}
      </div>

      {/* Person name */}
      <div style={{
        fontSize: 15,
        fontWeight: 600,
        color: 'var(--slate)',
        marginBottom: 10,
      }}>
        {person}
      </div>

      {/* Reference number with copy button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: card.details || card.note ? 8 : 0,
      }}>
        <span style={{
          fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace",
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--navy)',
          letterSpacing: '0.04em',
          userSelect: 'all',
          WebkitUserSelect: 'all',
          lineHeight: 1.3,
        }}>
          {card.number}
        </span>
        <CopyButton text={card.number} />
      </div>

      {/* Extra details */}
      {card.details && (
        <div style={{
          fontSize: 13,
          color: 'var(--text-muted)',
          lineHeight: 1.4,
        }}>
          {card.details}
        </div>
      )}

      {/* Note */}
      {card.note && (
        <div style={{
          fontSize: 12,
          color: 'var(--text-muted)',
          lineHeight: 1.4,
          fontStyle: 'italic',
        }}>
          {card.note}
        </div>
      )}
    </div>
  )
}

function ReferenceNumbersSection() {
  return (
    <div style={{
      padding: '32px 36px 40px',
      borderTop: '2px solid var(--navy)',
      background: '#f8fafc',
    }}>
      {/* Section header */}
      <div style={{ marginBottom: 8 }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22,
          fontWeight: 600,
          color: 'var(--navy)',
          margin: 0,
        }}>
          Key Reference Numbers
        </h2>
      </div>
      <p style={{
        fontSize: 13,
        color: 'var(--text-muted)',
        lineHeight: 1.5,
        marginBottom: 28,
      }}>
        All key reference numbers in one place. Tap any number to copy it.
      </p>

      {REFERENCE_NUMBERS.map(section => (
        <div key={section.section} style={{ marginBottom: 32 }}>
          {/* Person section header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 16,
            paddingBottom: 8,
            borderBottom: '2px solid var(--navy)',
          }}>
            <span style={{ fontSize: 20 }}>{'\uD83D\uDCBC'}</span>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 18,
              fontWeight: 600,
              color: 'var(--navy)',
              margin: 0,
            }}>
              {section.section}
            </h3>
          </div>

          {/* Cards grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 14,
          }}>
            {section.cards.map(card => (
              <ReferenceCard
                key={card.label}
                card={card}
                person={section.person}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Documents() {
  return (
    <div>
      {/* Header */}
      <div style={{ background: 'var(--navy)', color: 'white', padding: '36px 36px 28px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 300, letterSpacing: 0.5 }}>
          Documents
        </h1>
        <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
          All important documents in one place. Tap any document to view or download.
        </div>
      </div>

      {/* Privacy note */}
      <div style={{
        background: 'var(--info-bg)',
        padding: '14px 36px',
        borderLeft: '4px solid var(--navy)',
        fontSize: 13,
        color: 'var(--text-muted)',
        lineHeight: 1.5,
      }}>
        {'\uD83D\uDD12'} These documents are only accessible to people with the link to this app. They are not indexed by search engines.
      </div>

      {/* Document categories */}
      <div style={{ padding: '24px 36px 48px' }}>
        {DOCUMENT_CATEGORIES.map(cat => {
          const catDocs = DOCUMENTS.filter(d => d.category === cat.id)
          if (catDocs.length === 0) return null
          return (
            <div key={cat.id} style={{ marginBottom: 36 }}>
              {/* Category header */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                marginBottom: 16, paddingBottom: 8,
                borderBottom: `2px solid ${cat.border}`,
              }}>
                <span style={{ fontSize: 22 }}>{cat.icon}</span>
                <h2 style={{
                  fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600,
                  color: 'var(--navy)', margin: 0,
                }}>
                  {cat.label}
                </h2>
              </div>

              {/* Cards grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: 16,
              }}>
                {catDocs.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Reference Numbers section */}
      <ReferenceNumbersSection />

      {/* Add more note */}
      <div style={{
        background: '#f7fafc',
        borderTop: '1px solid var(--border)',
        padding: '20px 36px',
        fontSize: 13,
        color: 'var(--text-muted)',
        textAlign: 'center',
        lineHeight: 1.5,
      }}>
        Need to add more documents? Send them to Dave and he'll add them here.
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center', padding: '24px 36px 32px',
        fontSize: 12, color: 'var(--text-light)',
        borderTop: '1px solid var(--border)',
      }}>
        Nunn Family Plan · February 2026
      </div>
    </div>
  )
}
