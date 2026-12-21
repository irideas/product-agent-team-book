import { createServer } from 'node:http'
import { readdirSync, readFileSync, lstatSync } from 'node:fs'
import { join, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))
const types = {'.txt':'text/plain; charset=utf-8','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2',
  '.png':'image/png','.webp':'image/webp','.pdf':'application/pdf','.json':'application/json'}
const files = new Map()
for (const name of readdirSync(root, {recursive:true})) {
  const file = join(root, name)
  const type = types[extname(name)]
  if (type && lstatSync(file).isFile()) {
    files.set('/' + name.split(sep).join('/'), {type, bytes:readFileSync(file)})
  }
}
const server = createServer((req,res) => {
  if (req.headers.host !== '127.0.0.1:4724' || !['GET','HEAD'].includes(req.method)) {
    res.writeHead(403).end()
    return
  }
  let path
  try { path = decodeURIComponent(req.url.split('?')[0]) } catch { res.writeHead(400).end(); return }
  const file = files.get(path.endsWith('/') ? path + 'index.html' : path)
  if (!file) { res.writeHead(404).end(); return }
  res.writeHead(200, {'Content-Type': file.type, 'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff', 'Content-Length':file.bytes.length})
  res.end(req.method === 'HEAD' ? undefined : file.bytes)
})
server.listen(4724, '127.0.0.1', () => console.log(server.address()))
