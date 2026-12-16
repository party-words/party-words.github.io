#!/usr/bin/env node
/**
 * Post-build SEO & static MPA verification script.
 * Validates every generated HTML file in dist/ plus robots.txt and sitemap.xml.
 *
 * Usage:
 *   node verify_seo_build.mjs [--dist dist] [--base-url https://example.com]
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'

const args = process.argv.slice(2)
function parseFlag(flag, fallback) {
  const index = args.indexOf(flag)
  if (index === -1 || index + 1 >= args.length) return fallback
  return args[index + 1]
}

const distDir = parseFlag('--dist', 'dist')
const baseUrl = parseFlag('--base-url', '').replace(/\/+$/, '')

if (!existsSync(distDir)) {
  console.error(`Error: build directory "${distDir}" does not exist. Run the build first.`)
  process.exit(1)
}

function walkHtml(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walkHtml(full, files)
    } else if (entry.endsWith('.html')) {
      files.push(full)
    }
  }
  return files
}

const htmlFiles = walkHtml(distDir).filter((file) => !file.endsWith('404.html'))
const errors = []
const warnings = []

if (htmlFiles.length === 0) {
  errors.push('No HTML files found in dist/.')
}

const seenTitles = new Map()
const seenDescriptions = new Map()

for (const file of htmlFiles) {
  const rel = relative(distDir, file)
  const html = readFileSync(file, 'utf8')

  // 1. <html lang="...">
  const langMatch = html.match(/<html[^>]*\slang=["']([^"']+)["']/i)
  if (!langMatch) {
    errors.push(`[${rel}] Missing <html lang="..."> attribute.`)
  } else if (rel.startsWith('es/') && !langMatch[1].toLowerCase().startsWith('es')) {
    errors.push(`[${rel}] Spanish page must use lang="es-ES" or "es" (found "${langMatch[1]}").`)
  }

  // 2. <title>
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i)
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[${rel}] Missing or empty <title>.`)
  } else {
    const title = titleMatch[1].trim()
    if (title.length > 65) {
      warnings.push(`[${rel}] <title> is ${title.length} chars (recommended <= 60): "${title}"`)
    }
    if (seenTitles.has(title)) {
      errors.push(`[${rel}] Duplicate <title> also used by ${seenTitles.get(title)}: "${title}"`)
    }
    seenTitles.set(title, rel)
  }

  // 3. <meta name="description">
  const descMatch = html.match(
    /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i,
  )
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[${rel}] Missing or empty <meta name="description">.`)
  } else {
    const desc = descMatch[1].trim()
    if (desc.length < 70 || desc.length > 165) {
      warnings.push(
        `[${rel}] Meta description length is ${desc.length} chars (recommended 110-160).`,
      )
    }
    if (seenDescriptions.has(desc)) {
      errors.push(`[${rel}] Duplicate meta description also used by ${seenDescriptions.get(desc)}.`)
    }
    seenDescriptions.set(desc, rel)
  }

  // 4. Canonical & hreflang
  const canonicalMatch = html.match(
    /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i,
  )
  if (!canonicalMatch) {
    errors.push(`[${rel}] Missing <link rel="canonical">.`)
  } else if (baseUrl && !canonicalMatch[1].startsWith(baseUrl)) {
    warnings.push(`[${rel}] Canonical "${canonicalMatch[1]}" does not start with "${baseUrl}".`)
  }

  const hasEnHreflang = /<link[^>]*hreflang=["']en["'][^>]*>/i.test(html)
  const hasEsHreflang = /<link[^>]*hreflang=["']es(?:-ES)?["'][^>]*>/i.test(html)
  const hasDefaultHreflang = /<link[^>]*hreflang=["']x-default["'][^>]*>/i.test(html)
  if (!hasEnHreflang || !hasEsHreflang || !hasDefaultHreflang) {
    errors.push(
      `[${rel}] Missing reciprocal hreflang links (en=${hasEnHreflang}, es/es-ES=${hasEsHreflang}, x-default=${hasDefaultHreflang}).`,
    )
  }

  // 5. Real pre-rendered content check (NOT an empty SPA mount)
  const appMountMatch = html.match(/<div id=["']app["'][^>]*>([\s\S]*?)<\/body>/i)
  if (!appMountMatch) {
    errors.push(`[${rel}] Missing <div id="app"> container.`)
  } else {
    const strippedText = appMountMatch[1]
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

    if (strippedText.length < 150) {
      errors.push(
        `[${rel}] Page appears to be an unrendered SPA shell (only ${strippedText.length} visible chars in static HTML). Pre-render page content at build time.`,
      )
    }
  }

  // 6. Single <h1> and <main> landmark
  const h1Matches = html.match(/<h1[\s>]/gi) || []
  if (h1Matches.length !== 1) {
    errors.push(`[${rel}] Expected exactly 1 <h1> per page, found ${h1Matches.length}.`)
  }
  if (!/<main[\s>]/i.test(html)) {
    errors.push(`[${rel}] Missing <main> landmark in pre-rendered HTML.`)
  }

  // 7. Images alt attribute check
  const imgTags = html.match(/<img\b[^>]*>/gi) || []
  for (const img of imgTags) {
    if (!/\balt=["'][^"']*["']/i.test(img)) {
      errors.push(`[${rel}] <img> tag missing alt attribute: ${img.slice(0, 80)}...`)
    }
  }
}

// 8. app-ads.txt, robots.txt & sitemap.xml
const appAdsPath = join(distDir, 'app-ads.txt')
if (!existsSync(appAdsPath)) {
  errors.push('Missing dist/app-ads.txt (copy into public/app-ads.txt so /app-ads.txt resolves).')
} else if (readFileSync(appAdsPath, 'utf8').trim().length === 0) {
  errors.push('dist/app-ads.txt is empty.')
}

const robotsPath = join(distDir, 'robots.txt')
if (!existsSync(robotsPath)) {
  errors.push('Missing dist/robots.txt')
} else {
  const robots = readFileSync(robotsPath, 'utf8')
  if (!/Sitemap:/i.test(robots)) {
    warnings.push('robots.txt does not declare a Sitemap: URL.')
  }
}

const sitemapPath = join(distDir, 'sitemap.xml')
if (!existsSync(sitemapPath)) {
  errors.push('Missing dist/sitemap.xml')
} else {
  const sitemap = readFileSync(sitemapPath, 'utf8')
  if (!/<loc>/i.test(sitemap)) {
    errors.push('sitemap.xml has no <loc> entries.')
  }
  if (!/xhtml:link/i.test(sitemap)) {
    warnings.push('sitemap.xml does not include xhtml:link hreflang alternates.')
  }
}

console.log(`Checked ${htmlFiles.length} built HTML pages in "${distDir}".`)
if (warnings.length) {
  console.warn('\nWarnings:')
  for (const w of warnings) console.warn(`  - ${w}`)
}
if (errors.length) {
  console.error('\nErrors:')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

console.log('All static SEO and MPA pre-render checks passed!')
