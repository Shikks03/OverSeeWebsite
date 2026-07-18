/* Runtime verification driver — screenshots + console-error capture. */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = 'http://localhost:5173'
const OUT = 'verify-out'
mkdirSync(OUT, { recursive: true })

const errors = []
const browser = await chromium.launch({ channel: 'msedge', headless: true })

async function newPage(viewport, reducedMotion = 'no-preference') {
  const ctx = await browser.newContext({ viewport, reducedMotion })
  const page = await ctx.newPage()
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`[${viewport.width}w] ${msg.text()}`)
  })
  page.on('pageerror', (err) => errors.push(`[${viewport.width}w PAGEERROR] ${err.message}`))
  return { ctx, page }
}

const scrollAndSettle = async (page, y, ms = 900) => {
  await page.evaluate((v) => window.scrollTo(0, v), y)
  await page.waitForTimeout(ms)
}

// ── Desktop pass ────────────────────────────────────────────────────────
{
  const { ctx, page } = await newPage({ width: 1440, height: 900 })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/01-hero.png` })

  const metrics = await page.evaluate(() => {
    const pipeline = document.getElementById('how-it-works')
    return {
      docHeight: document.documentElement.scrollHeight,
      pipelineTop: pipeline ? pipeline.getBoundingClientRect().top + window.scrollY : -1,
      hasFixedPhone: !!document.querySelector('.pointer-events-none.fixed.left-0.top-0'),
    }
  })
  console.log('METRICS', JSON.stringify(metrics))

  // problem section (words lit)
  await scrollAndSettle(page, metrics.pipelineTop - 1600, 1400)
  await page.screenshot({ path: `${OUT}/02-problem.png` })

  // pipeline beats at 4 scrub depths (pin adds ~4*900 of scroll)
  const beats = [0.13, 0.38, 0.63, 0.88]
  for (let i = 0; i < beats.length; i++) {
    await scrollAndSettle(page, metrics.pipelineTop + 3600 * beats[i], 1300)
    await page.screenshot({ path: `${OUT}/03-beat${i + 1}.png` })
  }

  // privacy / dashboard handoff
  await scrollAndSettle(page, metrics.pipelineTop + 3600 + 900 + 400, 1300)
  await page.screenshot({ path: `${OUT}/04-privacy.png` })
  const dash = await page.evaluate(() => {
    const el = document.getElementById('dashboard')
    return el ? el.getBoundingClientRect().top + window.scrollY : -1
  })
  await scrollAndSettle(page, dash - 200, 1500)
  await page.screenshot({ path: `${OUT}/05-dashboard.png` })

  // demo widget interaction
  await page.locator('#demo-input').scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  for (const word of ['sh1t', 'f*ck', 'g@go', 'kite']) {
    await page.fill('#demo-input', word)
    await page.waitForTimeout(450)
    const verdict = await page.locator('[aria-live] div').first().innerText()
    console.log(`DEMO ${word} => ${verdict.replace(/\n/g, ' | ')}`)
  }
  await page.screenshot({ path: `${OUT}/06-demo.png` })

  // demo-video strip — scroll into view, wait for reveal, screenshot placeholder state
  await page.locator('#demo-video').scrollIntoViewIfNeeded()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/06b-video.png` })
  const videoStrip = await page.evaluate(() => {
    const el = document.getElementById('demo-video')
    if (!el) return { found: false }
    const rect = el.getBoundingClientRect()
    const resultsEl = document.getElementById('results')
    const resultsRect = resultsEl ? resultsEl.getBoundingClientRect() : null
    return {
      found: true,
      stripBottom: rect.bottom,
      resultsTop: resultsRect ? resultsRect.top : null,
      stripAboveResults: resultsRect ? rect.top < resultsRect.top : null,
    }
  })
  console.log('VIDEO_STRIP', JSON.stringify(videoStrip))

  // results + download + team + footer
  await scrollAndSettle(page, metrics.docHeight, 1600)
  await page.screenshot({ path: `${OUT}/07-footer.png` })

  // reduce-motion toggle
  await page.click('#reduce-motion-toggle')
  await page.waitForTimeout(900)
  const reduced = await page.evaluate(() => ({
    htmlClass: document.documentElement.className,
    stored: localStorage.getItem('oversee-reduced-motion'),
    fixedPhone: !!document.querySelector('[data-beats-layer]'),
  }))
  console.log('REDUCED_TOGGLE', JSON.stringify(reduced))
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/08-reduced-top.png` })
  const pipelineReduced = await page.evaluate(() => {
    const el = document.getElementById('how-it-works')
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 100)
    return document.querySelectorAll('[data-beat-card]').length
  })
  await page.waitForTimeout(700)
  console.log('REDUCED_BEAT_CARDS', pipelineReduced)
  await page.screenshot({ path: `${OUT}/09-reduced-pipeline.png` })
  await ctx.close()
}

// ── Mobile pass ─────────────────────────────────────────────────────────
{
  const { ctx, page } = await newPage({ width: 390, height: 844 })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  const horiz = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  console.log('MOBILE_HORIZ_OVERFLOW', horiz)
  await page.screenshot({ path: `${OUT}/10-mobile-hero.png` })
  const cards = await page.evaluate(() => {
    const el = document.getElementById('how-it-works')
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY)
    return document.querySelectorAll('[data-beat-card]').length
  })
  await page.waitForTimeout(1100)
  console.log('MOBILE_BEAT_CARDS', cards)
  await page.screenshot({ path: `${OUT}/11-mobile-pipeline.png` })
  await ctx.close()
}

// ── OS reduced-motion emulation pass ───────────────────────────────────
{
  const { ctx, page } = await newPage({ width: 1440, height: 900 }, 'reduce')
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  const state = await page.evaluate(() => ({
    htmlClass: document.documentElement.className,
    beatCards: document.querySelectorAll('[data-beat-card]').length,
    heroVisible: !!document.querySelector('h1'),
  }))
  console.log('OS_REDUCED', JSON.stringify(state))
  await ctx.close()
}

await browser.close()
console.log('CONSOLE_ERRORS', errors.length ? JSON.stringify(errors, null, 2) : 'none')
