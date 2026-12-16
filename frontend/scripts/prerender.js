import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DIST_DIR = path.resolve(__dirname, '../dist')
const CONTENT_PATH = path.resolve(__dirname, '../src/data/content.js')
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html')

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error('[Prerender] dist/index.html not found. Run vite build first.')
  process.exit(1)
}

const templateHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf-8')
const contentSource = fs.readFileSync(CONTENT_PATH, 'utf-8')

function extractEntries(source, arrayName, pattern) {
  const sectionMatch = source.match(new RegExp(`export const ${arrayName} = \\[([\\s\\S]*?)\\n\\]`))
  if (!sectionMatch) return []
  const block = sectionMatch[1]
  const results = []
  let match
  while ((match = pattern.exec(block)) !== null) {
    results.push(match)
  }
  return results
}

const BASE_URL = 'https://fenil-rami.vercel.app'

const routes = [
  {
    path: '/',
    title: 'Fenil Rami | Full Stack Developer - Python, Django &amp; React',
    description:
      'Fenil Rami is a Full Stack Developer from Ahmedabad, India building scalable web apps, ERP systems, and APIs with Python, Django, and React.',
    ogImage: `${BASE_URL}/og-image.png`,
  },
  {
    path: '/projects',
    title: 'Projects | Fenil Rami',
    description:
      'Explore software projects built by Fenil Rami across Python, Django, React.js, ERP systems, and HRMS workflows.',
    ogImage: `${BASE_URL}/og-image.png`,
  },
  {
    path: '/resume',
    title: 'Resume | Fenil Rami',
    description:
      'Professional resume of Fenil Rami, Python Backend and Full Stack Developer (Django, React, PostgreSQL).',
    ogImage: `${BASE_URL}/og-image.png`,
  },
]

const parsedDoors = extractEntries(
  contentSource,
  'doors',
  /slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?description:\s*(?:\n\s*)?'([^']+)'/g
)
for (const d of parsedDoors) {
  routes.push({
    path: `/doors/${d[1]}`,
    title: `${d[2]} | Fenil Rami`,
    description: d[3].slice(0, 155),
    ogImage: `${BASE_URL}/og-image.png`,
  })
}

const parsedProjects = extractEntries(
  contentSource,
  'projects',
  /slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?oneLiner:\s*(?:\n\s*)?'([^']+)'/g
)
for (const p of parsedProjects) {
  routes.push({
    path: `/projects/${p[1]}`,
    title: `${p[2]} | Fenil Rami`,
    description: p[3].slice(0, 155),
    ogImage: fs.existsSync(path.join(DIST_DIR, `og-${p[1]}.png`))
      ? `${BASE_URL}/og-${p[1]}.png`
      : `${BASE_URL}/og-image.png`,
  })
}

console.log(`[Prerender] Generating static HTML for ${routes.length} routes...`)

for (const route of routes) {
  let html = templateHtml
  const canonicalUrl = route.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${route.path}`

  html = html.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`)
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  )

  html = html.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${route.description}" />`
  )
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${route.title}" />`
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${route.description}" />`
  )
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${route.ogImage}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${route.title}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${route.description}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${route.ogImage}" />`
  )

  if (route.path === '/') {
    fs.writeFileSync(INDEX_HTML_PATH, html, 'utf-8')
  } else {
    const cleanPath = route.path.replace(/^\//, '')
    const routeDir = path.join(DIST_DIR, cleanPath)
    fs.mkdirSync(routeDir, { recursive: true })
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8')
  }
}

console.log('[Prerender] Static route HTML generation complete.')
