import React from 'react'
import Tooltip from '../components/Tooltip'
import { TOOLTIP_TERMS } from './tooltipTerms'

// Case-insensitive lookup
const lookup = {}
for (const [key, val] of Object.entries(TOOLTIP_TERMS)) {
  lookup[key.toLowerCase()] = val
}

// Sort terms longest-first so "residence nil-rate band" matches before "nil-rate band"
const sortedTerms = Object.keys(TOOLTIP_TERMS).sort((a, b) => b.length - a.length)

// Build regex: each term wrapped in word boundaries, joined with alternation
const escaped = sortedTerms.map(
  t => `\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`
)
const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')

/**
 * Takes a plain string and returns JSX with the first occurrence of each
 * recognised term wrapped in a <Tooltip>.
 */
export function withTooltips(text) {
  if (!text || typeof text !== 'string') return text

  const parts = text.split(pattern)
  if (parts.length <= 1) return text

  const seen = new Set()
  return parts.map((part, i) => {
    if (!part) return null
    const key = part.toLowerCase()
    const explanation = lookup[key]
    if (explanation && !seen.has(key)) {
      seen.add(key)
      return <Tooltip key={i} explanation={explanation}>{part}</Tooltip>
    }
    return part
  })
}
