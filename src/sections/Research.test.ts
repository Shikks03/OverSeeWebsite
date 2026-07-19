import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const appSource = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8')
const navSource = readFileSync(new URL('./Nav.tsx', import.meta.url), 'utf8')
const researchSource = readFileSync(new URL('./Research.tsx', import.meta.url), 'utf8')

describe('App wiring', () => {
  it('imports and renders the Research section', () => {
    expect(appSource).toContain("import { Research } from './sections/Research'")
    expect(appSource).toContain('<Research />')
  })

  it('places Research between Results and Download', () => {
    const results = appSource.indexOf('<Results />')
    const research = appSource.indexOf('<Research />')
    const download = appSource.indexOf('<Download />')
    expect(results).toBeGreaterThan(-1)
    expect(research).toBeGreaterThan(results)
    expect(download).toBeGreaterThan(research)
  })
})

describe('Nav wiring', () => {
  it('routes the Research link to the in-page section', () => {
    expect(navSource).toContain("target: '#research'")
  })

  it('no longer opens the raw PDF via paperHref', () => {
    expect(navSource).not.toContain('paperHref')
  })
})

describe('Research section anchor', () => {
  it('has the #research id for nav scrolling', () => {
    expect(researchSource).toContain('id="research"')
  })
})
