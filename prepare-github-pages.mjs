// Run once from your project folder:  node prepare-github-pages.mjs
import fs from 'node:fs'

if (!fs.existsSync('app/layout.tsx')) {
  console.error('Run this from your project folder (the one that contains "app").')
  process.exit(1)
}

function edit(file, change) {
  if (!fs.existsSync(file)) return console.log('skipped (not found):', file)
  const before = fs.readFileSync(file, 'utf8')
  const after = change(before)
  if (after !== before) fs.writeFileSync(file, after)
  console.log(after === before ? 'no change:' : 'updated:', file)
}

// 1. Build the site as plain files
const config = ['next.config.ts', 'next.config.mjs', 'next.config.js'].find((f) => fs.existsSync(f))
if (!config) {
  fs.writeFileSync(
    'next.config.ts',
    `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
`
  )
  console.log('created: next.config.ts')
} else if (!/output:\s*['"]export['"]/.test(fs.readFileSync(config, 'utf8'))) {
  console.log(`\n!! You already have ${config}. Add these three lines inside its config object:`)
  console.log("     output: 'export',\n     trailingSlash: true,\n     images: { unoptimized: true },\n")
}

// 2. Remove Vercel-only tracking
edit('app/layout.tsx', (s) =>
  s.replace(/^.*(from '@vercel\/|<Analytics \/>|<SpeedInsights \/>).*\r?\n/gm, '')
)

// 3. Remove the image generator, which needs a server
fs.rmSync('app/og', { recursive: true, force: true })
console.log('removed: app/og')

edit('app/blog/[slug]/page.tsx', (s) =>
  s
    .replace(/let ogImage = image\s*\?\s*image\s*:\s*`[^\n]*`/, 'let ogImage = image')
    .replace(/images: \[\s*\{\s*url: ogImage,?\s*\},?\s*\]/, 'images: ogImage ? [{ url: ogImage }] : []')
    .replace('images: [ogImage],', 'images: ogImage ? [ogImage] : [],')
    .replace(/: `\/og\?title=[^\n]*`,/, ': undefined,')
    // Next.js 16: params has to be awaited
    .replace(/export function generateMetadata\(\{ params \}\) \{/, 'export async function generateMetadata({ params }) {\n  const { slug } = await params')
    .replace(/export default function Blog\(\{ params \}\) \{/, 'export default async function Blog({ params }) {\n  const { slug } = await params')
    .replace(/post\.slug === params\.slug/g, 'post.slug === slug')
)

// 4. Mark these as "generate once, at build time"
for (const file of ['app/sitemap.ts', 'app/robots.ts', 'app/rss/route.ts']) {
  edit(file, (s) =>
    s.includes('force-static') ? s : s.replace(/^export (default |async |)(async )?function/m, "export const dynamic = 'force-static'\n\n$&")
  )
}
edit('app/sitemap.ts', (s) => s.replace('https://portfolio-blog-starter.vercel.app', 'https://www.kyle-newton.com'))

// 5. Tell GitHub how to build and publish
fs.mkdirSync('.github/workflows', { recursive: true })
fs.writeFileSync(
  '.github/workflows/deploy.yml',
  `name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: pnpm/action-setup@v6
        with:
          version: 12
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - uses: actions/upload-pages-artifact@v4
        with:
          path: out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
`
)
console.log('created: .github/workflows/deploy.yml')

// 6. Keep generated files out of GitHub
const ignore = fs.existsSync('.gitignore') ? fs.readFileSync('.gitignore', 'utf8') : ''
const missing = ['node_modules', '.next', 'out', '.env*', '.DS_Store'].filter(
  (line) => !ignore.split(/\r?\n/).some((l) => l.replace(/^\/|\/$/g, '') === line)
)
if (missing.length) fs.appendFileSync('.gitignore', `\n${missing.join('\n')}\n`)
console.log('checked: .gitignore\n\nDone. Now run:  pnpm build')
