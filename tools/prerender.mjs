import {
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const projectRoot = process.cwd()
const distDir = join(projectRoot, 'dist')
const ssrDir = join(projectRoot, 'dist-ssr')
const templatePath = join(distDir, 'index.html')
const serverEntryPath = join(ssrDir, 'entry-server.js')

const template = readFileSync(templatePath, 'utf8')
const { getPrerenderPaths, render } = await import(
  pathToFileURL(serverEntryPath).href
)

for (const routePath of getPrerenderPaths()) {
  const { html, styles } = render(routePath)
  const page = template
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    .replace('</head>', `${styles}</head>`)
  const routeDir = routePath.replace(/^\//, '')
  const outputPath = join(distDir, routeDir, 'index.html')

  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, page)
  console.log(`prerender: ${routePath} -> ${outputPath}`)
}

rmSync(ssrDir, { recursive: true, force: true })
