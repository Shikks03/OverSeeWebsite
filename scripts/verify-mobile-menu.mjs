/* One-off: screenshot mobile menu open state to verify Research link. */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = 'http://localhost:5173'
const OUT = 'verify-out'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
const page = await ctx.newPage()

await page.goto(BASE, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)

// Open the mobile menu
await page.click('button[aria-label="Open menu"]')
await page.waitForTimeout(600)

await page.screenshot({ path: `${OUT}/12-mobile-menu.png` })
await ctx.close()
await browser.close()
console.log('Mobile menu screenshot saved to verify-out/12-mobile-menu.png')
