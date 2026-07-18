/**
 * Simplified client-side version of OverSee's matching logic for the live
 * demo widget: normalization → Levenshtein distance → rule-based severity.
 * The real app runs a much larger dictionary on-device.
 */

export type Severity = 'Low' | 'Mid' | 'High' | 'Severe'

export interface Detection {
  verdict: 'clean' | 'flagged'
  normalized: string
  term?: string
  severity?: Severity
  score?: number
}

/** Small, clearly-labeled demo dictionary (EN + Filipino). */
const DICTIONARY: ReadonlyArray<{ term: string; severity: Severity; score: number }> = [
  { term: 'fuck', severity: 'Severe', score: 9 },
  { term: 'shit', severity: 'High', score: 8 },
  { term: 'bitch', severity: 'High', score: 7 },
  { term: 'asshole', severity: 'High', score: 7 },
  { term: 'putangina', severity: 'Severe', score: 10 },
  { term: 'punyeta', severity: 'High', score: 7 },
  { term: 'tarantado', severity: 'High', score: 6 },
  { term: 'gago', severity: 'Mid', score: 5 },
  { term: 'tanga', severity: 'Mid', score: 4 },
  { term: 'bobo', severity: 'Low', score: 3 },
]

const LEET: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '8': 'b',
  '@': 'a',
  $: 's',
  '!': 'i',
  '¡': 'i',
  '€': 'e',
}

/** Lowercase, undo common symbol/number substitutions, collapse 3+ repeats. */
export function normalize(input: string): string {
  const lowered = input.trim().toLowerCase()
  let out = ''
  for (const ch of lowered) {
    out += LEET[ch] ?? ch
  }
  // "shiiiit" → "shiit" (keep doubles: real words have them)
  out = out.replace(/(.)\1{2,}/g, '$1$1')
  return out
}

/**
 * Levenshtein distance where '*' matches any character for free —
 * so "f*ck" is distance 0 from "fuck".
 */
export function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (m === 0) return n
  if (n === 0) return m
  let prev = new Array<number>(n + 1)
  let curr = new Array<number>(n + 1)
  for (let j = 0; j <= n; j++) prev[j] = j
  for (let i = 1; i <= m; i++) {
    curr[0] = i
    for (let j = 1; j <= n; j++) {
      const wildcard = a[i - 1] === '*' || b[j - 1] === '*'
      const cost = wildcard || a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
    }
    ;[prev, curr] = [curr, prev]
  }
  return prev[n]
}

function threshold(termLength: number): number {
  return termLength <= 4 ? 1 : 2
}

export function detect(input: string): Detection {
  const normalized = normalize(input)
  if (!normalized) return { verdict: 'clean', normalized }

  // Also try with separators stripped, so "s h i t" and "s.h.i.t" match.
  const compact = normalized.replace(/[\s.\-_,]+/g, '')
  const candidates = compact === normalized ? [normalized] : [normalized, compact]

  let best: { entry: (typeof DICTIONARY)[number]; distance: number } | null = null
  for (const candidate of candidates) {
    for (const entry of DICTIONARY) {
      const d = levenshtein(candidate, entry.term)
      if (d <= threshold(entry.term.length) && (best === null || d < best.distance)) {
        best = { entry, distance: d }
      }
    }
  }

  if (best) {
    return {
      verdict: 'flagged',
      normalized,
      term: best.entry.term,
      severity: best.entry.severity,
      score: best.entry.score,
    }
  }
  return { verdict: 'clean', normalized }
}
