import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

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
    // The format function must produce e.g. "95.56%" not "96%+"
    expect(resultsSource).toContain('(stats.obfuscated * p).toFixed(2)')
  })

  it('does NOT use the old Math.round format for obfuscated', () => {
    // Guard against regression to the old "over 94%" rounding format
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

describe('PaperLink — placeholder awareness', () => {
  it('checks for placeholder bracket to decide which element to render', () => {
    // The hasPaper guard must check startsWith('[')
    expect(paperLinkSource).toContain("startsWith('[')")
  })

  it('renders a link element when paper is available', () => {
    expect(paperLinkSource).toContain('Read the full paper')
  })

  it('renders a muted span when still placeholder', () => {
    expect(paperLinkSource).toContain('Full paper coming soon.')
  })

  it('siteConfig paperUrl is a placeholder (starts with "[")', () => {
    // This test MUST pass while paperUrl = '[PAPER_URL]'.
    // When the real URL is added this test should be REMOVED by the developer.
    expect(configSource).toContain("paperUrl: '[PAPER_URL]'")
  })
})
