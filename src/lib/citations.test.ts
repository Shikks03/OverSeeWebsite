import { describe, expect, it } from 'vitest'
import { ieee, apa, mla, bibtex, paperCitation, CITATION_FORMATS } from './citations'

describe('citations — IEEE', () => {
  it('formats the paper in IEEE style', () => {
    expect(ieee(paperCitation)).toBe(
      'S. J. I. Ipil, K. A. P. Aganinta, B. M. B. Ganotisi, and J. B. F. Tuyay, ' +
        '"Detection and Scoring of Inappropriate Language in Children\'s Android Devices Using Levenshtein Algorithm," ' +
        'B.S. thesis, FEU Institute of Technology, Manila, Philippines, 2026.',
    )
  })
})

describe('citations — APA', () => {
  it('formats the paper in APA 7th style', () => {
    expect(apa(paperCitation)).toBe(
      'Ipil, S. J. I., Aganinta, K. A. P., Ganotisi, B. M. B., & Tuyay, J. B. F. (2026). ' +
        "Detection and scoring of inappropriate language in children's Android devices using Levenshtein algorithm " +
        '[Unpublished bachelor\'s thesis]. FEU Institute of Technology.',
    )
  })
})

describe('citations — MLA', () => {
  it('formats the paper in MLA 9th style with et al.', () => {
    expect(mla(paperCitation)).toBe(
      'Ipil, Shikkari Jerard I., et al. Detection and Scoring of Inappropriate Language in ' +
        "Children's Android Devices Using Levenshtein Algorithm. 2026. FEU Institute of Technology, B.S. thesis.",
    )
  })
})

describe('citations — BibTeX', () => {
  it('formats the paper as a @mastersthesis entry', () => {
    expect(bibtex(paperCitation)).toBe(
      [
        '@mastersthesis{ipil2026oversee,',
        '  author = {Shikkari Jerard I. Ipil and Kyle Azriel P. Aganinta and Bea Margaret B. Ganotisi and John Benedict F. Tuyay},',
        "  title = {Detection and Scoring of Inappropriate Language in Children's Android Devices Using Levenshtein Algorithm},",
        '  school = {FEU Institute of Technology},',
        '  address = {Manila, Philippines},',
        '  year = {2026},',
        '  type = {B.S. thesis}',
        '}',
      ].join('\n'),
    )
  })
})

describe('citations — propagation', () => {
  it('a year change flows into every format', () => {
    const d = { ...paperCitation, year: 1999 }
    expect(ieee(d)).toContain('1999.')
    expect(apa(d)).toContain('(1999).')
    expect(mla(d)).toContain('1999.')
    expect(bibtex(d)).toContain('year = {1999}')
  })
})

describe('citations — formats list', () => {
  it('exposes IEEE, APA, MLA, BibTeX in order', () => {
    expect(CITATION_FORMATS.map((f) => f.label)).toEqual(['IEEE', 'APA', 'MLA', 'BibTeX'])
  })
})
