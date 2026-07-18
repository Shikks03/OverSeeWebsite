import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { isPlaceholder } from '../components/PaperLink'

const resultsSource = readFileSync(new URL('./Results.tsx', import.meta.url), 'utf8')
const configSource = readFileSync(new URL('../config/siteConfig.ts', import.meta.url), 'utf8')
const paperLinkSource = readFileSync(new URL('../components/PaperLink.tsx', import.meta.url), 'utf8')

describe('Results counter layout', () => {
  it('reserves final-value width and prevents counter wrapping', () => {
    expect(resultsSource).toContain("style={{ minWidth: `${s.final.length}ch` }}")
    expect(resultsSource).toContain('whitespace-nowrap')
  })
})

describe('Results — obfuscated counter precision', () => {
  it('uses toFixed(2) for the obfuscated counter (not Math.round)', () => {
    expect(resultsSource).toContain('(stats.obfuscated * p).toFixed(2)')
  })

  it('does NOT use the old Math.round format for obfuscated', () => {
    expect(resultsSource).not.toContain('Math.round(stats.obfuscated')
  })

  it('siteConfig obfuscated is 95.56 (exact paper value)', () => {
    expect(configSource).toContain('obfuscated: 95.56')
  })
})

describe('Results — evaluation counter label', () => {
  it('mentions 45 respondents in the eval label', () => {
    expect(resultsSource).toContain('45 IT professionals & guardians')
  })
})

describe('Results — footnote ISO numbers', () => {
  it('references ISO/IEC 25010', () => {
    expect(resultsSource).toContain('ISO/IEC 25010')
  })

  it('references 160 detection test cases', () => {
    expect(resultsSource).toContain('160 detection test')
  })
})

describe('ResearchLinks — placeholder detection', () => {
  it('isPlaceholder returns true for bracket-wrapped strings', () => {
    expect(isPlaceholder('[PAPER_URL]')).toBe(true)
    expect(isPlaceholder('[anything]')).toBe(true)
  })

  it('isPlaceholder returns false for real URLs', () => {
    expect(isPlaceholder('https://example.com/paper.pdf')).toBe(false)
    expect(isPlaceholder('/assets/paper.pdf')).toBe(false)
  })

  it('checks for placeholder bracket to decide which element to render', () => {
    expect(paperLinkSource).toContain("startsWith('[')")
  })

  it('renders the IEEE paper link', () => {
    expect(paperLinkSource).toContain('Read the IEEE paper (PDF)')
  })

  it('renders the research poster link', () => {
    expect(paperLinkSource).toContain('Research poster')
  })

  it('renders muted span when full thesis is still placeholder', () => {
    expect(paperLinkSource).toContain('Full thesis coming soon.')
  })

  it('renders full thesis link text when URL is real', () => {
    expect(paperLinkSource).toContain('Read the full thesis')
  })
})

describe('siteConfig — research shape', () => {
  it('has ieeePaperPdf pointing to the hosted asset', () => {
    expect(configSource).toContain("ieeePaperPdf: '/assets/oversee-ieee-paper.pdf'")
  })

  it('has posterImage pointing to the hosted asset', () => {
    expect(configSource).toContain("posterImage: '/assets/thesis-poster.png'")
  })

  it('fullPaperUrl is still a placeholder', () => {
    // Remove this test when the real full-thesis URL is added
    expect(configSource).toContain("fullPaperUrl: '[PAPER_URL]'")
  })

  it('no longer has the old top-level paperUrl field', () => {
    expect(configSource).not.toContain("paperUrl: '[PAPER_URL]'")
  })
})
