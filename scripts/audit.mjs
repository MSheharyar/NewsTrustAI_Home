/**
 * Responsive + accessibility audit for the landing page.
 * Drives the locally installed Chrome via CDP, so it measures the real layout
 * viewport rather than cropping a screenshot.
 *
 *   node scripts/audit.mjs [url]
 */
import { mkdirSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const URL = process.argv[2] ?? 'http://localhost:4173/'
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const OUT = process.env.SHOT_DIR ?? './audit'
const WIDTHS = [375, 768, 1024, 1440]

mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--disable-gpu'],
})

let failures = 0

for (const theme of ['dark', 'light']) {
  for (const width of WIDTHS) {
    const page = await browser.newPage()
    const problems = []
    page.on('console', (m) => {
      if (m.type() === 'error') problems.push(`console: ${m.text().slice(0, 160)}`)
    })
    page.on('pageerror', (e) => problems.push(`pageerror: ${String(e).slice(0, 160)}`))
    page.on('requestfailed', (r) =>
      problems.push(`request failed: ${r.url().slice(0, 120)}`),
    )

    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 })
    await page.emulateMediaFeatures([
      { name: 'prefers-color-scheme', value: theme },
    ])
    await page.goto(URL, { waitUntil: 'networkidle0', timeout: 60000 })

    // Reveal every scroll-triggered section, then settle.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.75
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 90))
      }
      window.scrollTo(0, 0)
      await new Promise((r) => setTimeout(r, 400))
    })
    // Reveal's fallback timer is 4s from mount; wait it out so `stuck` below
    // measures content that is genuinely unreachable rather than mid-animation.
    await new Promise((r) => setTimeout(r, 4200))

    const report = await page.evaluate(() => {
      const de = document.documentElement
      // Any element sticking out past the right edge of the viewport
      const offenders = []
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.width === 0 && r.height === 0) continue
        if (r.right > window.innerWidth + 1.5) {
          const style = getComputedStyle(el)
          // Ignore things that are intentionally clipped by a scroll container
          // Anything inside a container that clips or scrolls horizontally
          // cannot widen the page — including `overflow: hidden` (the ticker
          // marquee lives in one and is intentionally wider than the screen).
          let p = el.parentElement
          let inScroller = false
          while (p) {
            const ps = getComputedStyle(p)
            if (['auto', 'scroll', 'hidden', 'clip'].includes(ps.overflowX)) {
              inScroller = true
              break
            }
            p = p.parentElement
          }
          if (inScroller || style.position === 'fixed') continue
          offenders.push(
            `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} right=${Math.round(r.right)}`,
          )
        }
      }

      // Elements still invisible after scrolling (stuck reveal animations)
      let stuck = 0
      for (const el of document.querySelectorAll('main section > div *')) {
        const s = getComputedStyle(el)
        if (parseFloat(s.opacity) < 0.05 && el.getBoundingClientRect().height > 20)
          stuck++
      }

      return {
        scrollWidth: de.scrollWidth,
        innerWidth: window.innerWidth,
        docHeight: de.scrollHeight,
        offenders: [...new Set(offenders)].slice(0, 8),
        stuck,
        imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
        h1s: document.querySelectorAll('h1').length,
      }
    })

    const overflow = report.scrollWidth > report.innerWidth + 1
    const bad =
      overflow || problems.length > 0 || report.imgsNoAlt > 0 || report.stuck > 0
    if (bad) failures++

    console.log(
      `${bad ? 'FAIL' : 'ok  '}  ${theme.padEnd(5)} ${String(width).padStart(4)}px  ` +
        `scrollW=${report.scrollWidth} (vp ${report.innerWidth})  ` +
        `h=${report.docHeight}  h1=${report.h1s}  noAlt=${report.imgsNoAlt}  stuckOpacity=${report.stuck}`,
    )
    if (report.offenders.length) console.log(`        overflow: ${report.offenders.join(' | ')}`)
    for (const p of problems.slice(0, 5)) console.log(`        ${p}`)

    if (theme === 'dark' || width === 1440) {
      await page.screenshot({
        path: `${OUT}/${theme}-${width}.png`,
        fullPage: width === 1440,
      })
    }
    await page.close()
  }
}

await browser.close()
console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} configuration(s) FAILED`)
process.exit(failures === 0 ? 0 : 1)
