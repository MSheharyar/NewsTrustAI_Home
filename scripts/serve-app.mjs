/**
 * Minimal static server for the Flutter web release bundle.
 * Written by hand rather than pulled from npm so the MIME types are explicit —
 * CanvasKit fails to start if .wasm is served as application/octet-stream.
 *
 *   node scripts/serve-app.mjs [port] [root]
 */
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const PORT = Number(process.argv[2] ?? 5500)
const ROOT =
  process.argv[3] ?? 'd:/FYP/FYP/frontend/newstrustai/build/web'

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.bin': 'application/octet-stream',
  '.symbols': 'application/octet-stream',
}

createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0])
  let filePath = join(ROOT, normalize(urlPath).replace(/^(\.\.[/\\])+/, ''))

  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, 'index.html')
  }
  // SPA fallback so deep links still boot the app
  if (!existsSync(filePath)) filePath = join(ROOT, 'index.html')

  res.setHeader('Content-Type', TYPES[extname(filePath).toLowerCase()] ?? 'application/octet-stream')
  res.setHeader('Cache-Control', 'no-store')
  // CanvasKit is happier with these; harmless locally.
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
  res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless')
  createReadStream(filePath).pipe(res)
}).listen(PORT, () => {
  console.log(`Serving ${ROOT}`)
  console.log(`http://127.0.0.1:${PORT}/`)
})
