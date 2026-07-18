/* Debug script — prints ScrollTrigger positions to diagnose pin spacer issue. */
import { chromium } from 'playwright'

const BASE = 'http://localhost:5173'

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

const consoleErrors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text())
})

await page.goto(BASE, { waitUntil: 'networkidle' })
// Wait longer to ensure all deferred triggers (beatsLayerEl, boxesReady) are set up
await page.waitForTimeout(2500)

const result = await page.evaluate(() => {
  const ST = window.__ST
  if (!ST) return { error: 'ScrollTrigger not exposed on window.__ST' }

  const triggers = ST.getAll().map((t) => ({
    id: t.vars?.id ?? null,
    trigger: t.trigger
      ? `${t.trigger.tagName.toLowerCase()}${t.trigger.id ? '#' + t.trigger.id : ''}${t.trigger.className ? '.' + [...t.trigger.classList].slice(0, 2).join('.') : ''}`
      : 'none',
    start: Math.round(t.start),
    end: Math.round(t.end),
    pin: !!t.pin,
  }))

  const pinSpacer = document.querySelector('.pin-spacer')
  const scrollHeight = document.documentElement.scrollHeight
  const pipelineTop = (() => {
    const el = document.getElementById('how-it-works')
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1
  })()
  const privacyTop = (() => {
    const el = document.querySelector('[data-privacy]') || document.querySelector('section[class*="privacy"]')
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1
  })()
  const dashboardTop = (() => {
    const el = document.getElementById('dashboard')
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1
  })()

  return { triggers, pinSpacer: !!pinSpacer, scrollHeight, pipelineTop, privacyTop, dashboardTop }
})

if (result.error) {
  console.log('ERROR:', result.error)
} else {
  console.log('\n=== DOCUMENT METRICS ===')
  console.log('scrollHeight:', result.scrollHeight)
  console.log('pipelineTop:', result.pipelineTop)
  console.log('privacyTop:', result.privacyTop)
  console.log('dashboardTop:', result.dashboardTop)
  console.log('pin-spacer present:', result.pinSpacer)
  console.log('\n=== PIN SPACER EXPECTED OFFSET ===')
  console.log('Expected pin spacer adds ~', 4 * 900, 'px (4*viewport_height)')
  console.log('\n=== ALL SCROLL TRIGGERS ===')
  for (const t of result.triggers) {
    console.log(
      `[${t.pin ? 'PIN' : '   '}] trigger=${t.trigger.padEnd(45)} start=${String(t.start).padStart(6)}  end=${String(t.end).padStart(6)}${t.id ? `  id=${t.id}` : ''}`,
    )
  }

  // Check if privacy/dashboard triggers are spaced correctly
  console.log('\n=== POSITION ANALYSIS ===')
  const pinTrigger = result.triggers.find((t) => t.pin)
  if (pinTrigger) {
    const pinSpacerSize = pinTrigger.end - pinTrigger.start
    console.log(`Pin trigger: start=${pinTrigger.start}, end=${pinTrigger.end}, spacer=${pinSpacerSize}px`)
    const privacyTriggers = result.triggers.filter(
      (t) => !t.pin && t.start > pinTrigger.end - 50,
    )
    console.log(`\nTriggers that START after pin end (correctly spaced):`)
    for (const t of privacyTriggers) {
      console.log(`  ${t.trigger} start=${t.start}`)
    }
    const misplacedTriggers = result.triggers.filter(
      (t) => !t.pin && t.start > pinTrigger.start && t.start < pinTrigger.end - 50,
    )
    console.log(`\nTriggers that start INSIDE pin range (potentially misplaced):`)
    for (const t of misplacedTriggers) {
      console.log(`  ${t.trigger} start=${t.start} end=${t.end}`)
    }
  } else {
    console.log('No pin trigger found!')
  }
}

if (consoleErrors.length) {
  console.log('\nCONSOLE ERRORS:', JSON.stringify(consoleErrors, null, 2))
}

await ctx.close()
await browser.close()
