/**
 * Captures whatever the shots-open.mjs window is currently showing, straight
 * into the landing site's screenshot folder.
 *
 *   node scripts/shots-capture.mjs home
 *   node scripts/shots-capture.mjs result
 */
import { mkdirSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const name = process.argv[2]
if (!name) {
  console.error('usage: node scripts/shots-capture.mjs <name>')
  process.exit(1)
}

const OUT = './public/screenshots'
mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.connect({
  browserURL: 'http://127.0.0.1:9222',
  defaultViewport: null,
})

const pages = await browser.pages()
const page = pages.find((p) => p.url().startsWith('http://127.0.0.1:')) ?? pages[0]
if (!page) throw new Error('no page found - is shots-open.mjs running?')

await page.bringToFront()

// puppeteer.connect() resets viewport emulation on attach, so pin the phone
// metrics here — this is what guarantees every screenshot is the same size.
await page.setViewport({
  width: 412,
  height: 892,
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})
// Let Flutter relayout after the metrics change before capturing.
await new Promise((r) => setTimeout(r, 900))

const path = `${OUT}/${name}.png`
await page.screenshot({ path })

const dims = await page.evaluate(() => ({
  w: window.innerWidth,
  h: window.innerHeight,
  dpr: window.devicePixelRatio,
}))
console.log(`wrote ${path}  (${dims.w}x${dims.h} @${dims.dpr}x)`)

// Detach without closing the window the user is working in.
browser.disconnect()
