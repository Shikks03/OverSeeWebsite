import { siteConfig } from '../config/siteConfig'

export interface Author {
  given: string
  middle: string
  family: string
}

export interface CitationData {
  /** readonly so the `as const` siteConfig array is assignable. */
  authors: readonly Author[]
  /** Title as printed on the paper (headline/title case). */
  title: string
  /** Sentence-case title for APA. */
  titleSentenceCase: string
  year: number
  institution: string
  location: string
  type: string
  bibKey: string
}

/** The OverSee paper as a single CitationData object (title comes from thesisTitle). */
export const paperCitation: CitationData = {
  ...siteConfig.research.citation,
  title: siteConfig.thesisTitle,
}

/** "Shikkari Jerard" -> "S. J." */
const initials = (s: string): string =>
  s
    .trim()
    .split(/\s+/)
    .map((w) => `${w[0].toUpperCase()}.`)
    .join(' ')

const oxfordAnd = (xs: string[]): string =>
  xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`

const oxfordAmp = (xs: string[]): string =>
  xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')}, & ${xs[xs.length - 1]}`

export function ieee(d: CitationData): string {
  const names = d.authors.map((a) => `${initials(a.given)} ${a.middle} ${a.family}`)
  return `${oxfordAnd(names)}, "${d.title}," ${d.type}, ${d.institution}, ${d.location}, ${d.year}.`
}

export function apa(d: CitationData): string {
  const names = d.authors.map((a) => `${a.family}, ${initials(a.given)} ${a.middle}`)
  return `${oxfordAmp(names)} (${d.year}). ${d.titleSentenceCase} [Unpublished bachelor's thesis]. ${d.institution}.`
}

export function mla(d: CitationData): string {
  const first = d.authors[0]
  const lead =
    d.authors.length >= 3
      ? `${first.family}, ${first.given} ${first.middle}, et al.`
      : d.authors.map((a) => `${a.family}, ${a.given} ${a.middle}`).join(', and ')
  return `${lead} ${d.title}. ${d.year}. ${d.institution}, ${d.type}.`
}

export function bibtex(d: CitationData): string {
  const authors = d.authors.map((a) => `${a.given} ${a.middle} ${a.family}`).join(' and ')
  return [
    `@mastersthesis{${d.bibKey},`,
    `  author = {${authors}},`,
    `  title = {${d.title}},`,
    `  school = {${d.institution}},`,
    `  address = {${d.location}},`,
    `  year = {${d.year}},`,
    `  type = {${d.type}}`,
    `}`,
  ].join('\n')
}

export interface CitationFormat {
  id: string
  label: string
  build: () => string
}

export const CITATION_FORMATS: CitationFormat[] = [
  { id: 'ieee', label: 'IEEE', build: () => ieee(paperCitation) },
  { id: 'apa', label: 'APA', build: () => apa(paperCitation) },
  { id: 'mla', label: 'MLA', build: () => mla(paperCitation) },
  { id: 'bibtex', label: 'BibTeX', build: () => bibtex(paperCitation) },
]
