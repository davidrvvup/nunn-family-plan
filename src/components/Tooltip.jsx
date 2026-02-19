import { useState, useRef, useEffect } from 'react'

export default function Tooltip({ explanation, children }) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  return (
    <span
      ref={wrapperRef}
      className={`tooltip-wrap${open ? ' tooltip-open' : ''}`}
      onClick={(e) => { e.stopPropagation(); setOpen(v => !v) }}
    >
      <span className="tooltip-term">{children}</span>
      <span className="tooltip-bubble" role="tooltip">{explanation}</span>
    </span>
  )
}
