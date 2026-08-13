import puppeteer from 'puppeteer-core'

const sel = process.argv[2]
const out = process.argv[3]
const width = Number(process.argv[4] ?? 1440)

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
  args: ['--hide-scrollbars'],
})
const theme = process.argv[5] ?? 'dark'

const page = await browser.newPage()
await page.setViewport({ width, height: 1000, deviceScaleFactor: 2 })
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }])
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 4600)) // let the reveal safety net fire
const el = await page.$(sel)
if (!el) throw new Error(`selector not found: ${sel}`)
await el.screenshot({ path: out })
console.log('wrote', out)
await browser.close()
