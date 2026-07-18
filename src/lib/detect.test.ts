import { describe, expect, it } from 'vitest'
import { detect, levenshtein, normalize } from './detect'

describe('normalize', () => {
  it('undoes leetspeak substitutions', () => {
    expect(normalize('sh1t')).toBe('shit')
    expect(normalize('g@go')).toBe('gago')
    expect(normalize('T4NGA')).toBe('tanga')
  })
  it('collapses 3+ repeated characters to doubles', () => {
    expect(normalize('shiiiit')).toBe('shiit')
  })
})

describe('levenshtein', () => {
  it('computes classic edit distance', () => {
    expect(levenshtein('shit', 'shit')).toBe(0)
    expect(levenshtein('shiit', 'shit')).toBe(1)
    expect(levenshtein('kitten', 'sitting')).toBe(3)
  })
  it('treats * as a free wildcard', () => {
    expect(levenshtein('f*ck', 'fuck')).toBe(0)
  })
})

describe('detect', () => {
  it('flags leetspeak variants', () => {
    const r = detect('sh1t')
    expect(r.verdict).toBe('flagged')
    expect(r.term).toBe('shit')
    expect(r.severity).toBe('High')
  })
  it('flags wildcard-masked words', () => {
    expect(detect('f*ck').term).toBe('fuck')
    expect(detect('p*nyeta').term).toBe('punyeta')
  })
  it('flags Filipino variants', () => {
    expect(detect('g@go').term).toBe('gago')
    expect(detect('t4ng4').term).toBe('tanga')
  })
  it('flags spaced-out spellings', () => {
    expect(detect('s h i t').term).toBe('shit')
  })
  it('leaves normal words clean', () => {
    expect(detect('hello').verdict).toBe('clean')
    expect(detect('share').verdict).toBe('clean')
    expect(detect('kite').verdict).toBe('clean')
    expect(detect('laro tayo').verdict).toBe('clean')
  })
  it('handles empty input', () => {
    expect(detect('  ').verdict).toBe('clean')
  })
})
