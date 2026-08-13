import puppeteer from 'puppeteer-core'

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' })
const pages = await browser.pages()
console.log('pages:', pages.map((p) => p.url()))

const page = pages.find((p) => p.url().startsWith('http://127.0.0.1:')) ?? pages[0]

page.on('console', (m) => console.log(`  console[${m.type()}]:`, m.text().slice(0, 200)))
page.on('pageerror', (e) => console.log('  pageerror:', String(e).slice(0, 300)))

const info = await page.evaluate(() => ({
  url: location.href,
  readyState: document.readyState,
  title: document.title,
  bodyLen: document.body?.innerHTML?.length ?? 0,
  hasFlutterView: !!document.querySelector('flutter-view, flt-glass-pane, flt-scene-host'),
  canvases: document.querySelectorAll('canvas').length,
  glassPane: !!document.querySelector('flt-glass-pane'),
  innerW: window.innerWidth,
  innerH: window.innerHeight,
  dpr: window.devicePixelRatio,
  bodySnippet: (document.body?.innerHTML ?? '').slice(0, 300),
}))
console.log(JSON.stringify(info, null, 1))

// Give it a moment to surface any late console errors
await new Promise((r) => setTimeout(r, 3000))
browser.disconnect()
