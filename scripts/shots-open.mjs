/**
 * Opens the Flutter web app in a phone-shaped Chrome window that stays open,
 * with a persistent profile so the Firebase login survives between runs.
 *
 *   node scripts/shots-open.mjs <appPort>
 *
 * Log in and navigate inside that window, then capture the current screen with:
 *   node scripts/shots-capture.mjs <name>
 */
import puppeteer from 'puppeteer-core'

const port = process.argv[2] ?? '63336'
const url = `http://127.0.0.1:${port}/`

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: false,
  defaultViewport: null,
  userDataDir: './.shot-profile', // keeps the Firebase session between runs
  args: [
    '--remote-debugging-port=9222',
    '--window-size=460,1000',
    '--window-position=60,40',
  ],
})

const page = (await browser.pages())[0] ?? (await browser.newPage())

// Pixel 7-ish. deviceScaleFactor 2 gives crisp 2x screenshots for the website.
await page.setViewport({
  width: 412,
  height: 892,
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})

await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })

console.log(`Opened ${url} in a 412x892 mobile viewport.`)
console.log('CDP endpoint: http://127.0.0.1:9222')
console.log('Log in and navigate, then run: node scripts/shots-capture.mjs <name>')
console.log('This process stays alive to keep the window open. Ctrl-C to close.')

// Keep the process (and therefore the browser window) alive.
// A bare `await new Promise(() => {})` is NOT enough: Node sees no pending
// handles, warns about an unsettled top-level await and exits with code 13.
// A timer is a real libuv handle, so the event loop genuinely stays open.
const keepAlive = setInterval(() => {}, 1 << 30)

browser.on('disconnected', () => {
  clearInterval(keepAlive)
  console.log('Browser closed — exiting.')
  process.exit(0)
})
