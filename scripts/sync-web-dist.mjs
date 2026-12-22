import { cpSync, copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'web', 'dist')

if (!existsSync(resolve(dist, 'index.html'))) {
  throw new Error('web/dist/index.html not found. Run `cd web && npm ci && npm run build` first.')
}

// 1. Only the redesigned public route entry files & SEO/favicon files are updated at root.
const topFiles = [
  'index.html',
  'guide.html',
  'pay.html',
  'status.html',
  'board.html',
  'favicon-64.png',
  'apple-touch-icon.png',
  'robots.txt',
  'sitemap.xml',
]
for (const name of topFiles) {
  const src = resolve(dist, name)
  if (existsSync(src)) copyFileSync(src, resolve(root, name))
}

// 2. SPA bundles live exclusively in assets/app/ (never touch legacy assets/js|css|fonts|img used by admin).
const srcAssetsApp = resolve(dist, 'assets', 'app')
const destAssetsApp = resolve(root, 'assets', 'app')
if (existsSync(destAssetsApp)) rmSync(destAssetsApp, { recursive: true, force: true })
mkdirSync(resolve(root, 'assets'), { recursive: true })
cpSync(srcAssetsApp, destAssetsApp, { recursive: true })

console.log('[sync-web-dist] synced built route HTMLs + assets/app/ into repo root. Legacy admin/NachoMc/backend files untouched.')
