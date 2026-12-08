import { execSync } from 'node:child_process'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = process.cwd()
const distDir = resolve(rootDir, 'dist')
const ssrOutDir = resolve(rootDir, 'dist-ssr')

execSync('npx vite build --ssr src/entry-server.ts --outDir dist-ssr', {
  cwd: rootDir,
  stdio: 'inherit',
})

const serverEntryPath = pathToFileURL(resolve(ssrOutDir, 'entry-server.js')).href
const { renderPage, getRoutes } = await import(serverEntryPath)

const routes = getRoutes()

for (const route of routes) {
  const htmlFile = resolve(distDir, route.htmlPath)
  const template = readFileSync(htmlFile, 'utf8')
  const appHtml = await renderPage(route.key, route.locale)
  const rendered = template.replace(
    /<div id="app"([^>]*)><\/div>/,
    `<div id="app"$1>${appHtml}</div>`,
  )

  if (rendered === template) {
    throw new Error(`Failed to inject SSR markup into ${route.htmlPath}`)
  }

  writeFileSync(htmlFile, rendered, 'utf8')
  console.log(`Pre-rendered ${route.htmlPath} (${route.locale}/${route.key})`)
}

rmSync(ssrOutDir, { recursive: true, force: true })
