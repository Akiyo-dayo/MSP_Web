import { copyFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const entry = resolve(dist, 'index.html')

if (!existsSync(entry)) {
  throw new Error('dist/index.html not found; run vite build first')
}

// Emit real .html entry copies so legacy URLs (/guide.html, etc.) and static hosts
// serve the SPA directly; client-side bootstrap canonicalizes to /guide, etc.
for (const name of ['guide.html', 'pay.html', 'status.html', 'board.html']) {
  copyFileSync(entry, resolve(dist, name))
}

console.log('[postbuild] emitted route HTML entries: guide.html, pay.html, status.html, board.html')
