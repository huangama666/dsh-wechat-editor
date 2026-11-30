import { createHash } from 'node:crypto'
import { createReadStream, readFileSync } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname } from 'node:path'
import { pipeline } from 'node:stream/promises'

export const editorPath = '/wechat-editor'
const root = new URL('./doocs-dist/', import.meta.url)
const media = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.wasm': 'application/wasm', '.ico': 'image/x-icon',
}

/** Serve the pinned Doocs build through the same browser authentication policy as Harness. */
export function serveDoocs(connection) {
  const index = readFileSync(new URL('index.html', root), 'utf8')
  const bootstrap = Array.from(index.matchAll(/<script>([\s\S]*?)<\/script>/gu), match =>
    `'sha256-${createHash('sha256').update(match[1]).digest('base64')}'`)
  const policy = ["frame-ancestors 'self'", "base-uri 'none'", "object-src 'none'",
    ["script-src 'self'", ...bootstrap].join(' '), "worker-src 'self' blob:"].join('; ')
  return async (request, response) => {
    const send = (status) => { response.statusCode = status; response.end() }
    const rejection = connection.requestRejection(request)
    if (rejection !== undefined) return send(rejection)
    if (request.method !== 'GET' && request.method !== 'HEAD') return send(405)
    const path = new URL(request.url, 'http://localhost').pathname
    if (path === editorPath) {
      response.setHeader('location', './wechat-editor/')
      return send(308)
    }
    const relative = path.slice(editorPath.length + 1) || 'index.html'
    if (!relative.split('/').every(segment => /^[\w@-][\w@.-]*$/u.test(segment))) return send(404)
    const extension = extname(relative)
    if (!Object.hasOwn(media, extension)) return send(404)
    const file = new URL(relative, root)
    let info
    try { info = await stat(file) } catch (error) {
      return send(error?.code === 'ENOENT' || error?.code === 'ENOTDIR' ? 404 : 500)
    }
    if (!info.isFile()) return send(404)
    response.setHeader('content-type', media[extension])
    response.setHeader('content-length', info.size)
    response.setHeader('x-content-type-options', 'nosniff')
    if (extension === '.html') response.setHeader('content-security-policy', policy)
    response.setHeader('cache-control', relative.startsWith('static/') ? 'private, max-age=31536000, immutable' : 'no-cache')
    if (request.method === 'HEAD') return send(200)
    try { await pipeline(createReadStream(file), response) } catch (error) {
      if (!response.destroyed) response.destroy(error)
    }
  }
}
