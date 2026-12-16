import {
  DOCUMENT_LANG,
  PAGE_TITLES,
  PAGE_URLS,
  type PageKey,
  type SiteLocale,
} from '@/config/routes'

const STORAGE_KEY = 'party-words-locale'
const BOT_USER_AGENT_RE =
  /bot|crawl|spider|slurp|google|bing|duckduck|yandex|baidu|lighthouse|pagespeed/i

export function normalizeBrowserLocale(value: string | null | undefined): SiteLocale {
  if (!value) return 'en'
  const normalized = value.toLowerCase().replace(/_/g, '-')
  return normalized === 'es' || normalized.startsWith('es-') ? 'es' : 'en'
}

export function detectBrowserLocale(): SiteLocale {
  if (typeof navigator === 'undefined') return 'en'
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const candidate of candidates) {
    if (normalizeBrowserLocale(candidate) === 'es') {
      return 'es'
    }
  }
  return 'en'
}

export function maybeRedirectOnFirstVisit(currentPage: PageKey, currentLocale: SiteLocale): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return
  if (currentLocale !== 'en') return
  if (BOT_USER_AGENT_RE.test(navigator.userAgent)) return

  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    stored = null
  }

  if (stored === 'en' || stored === 'es') return

  const browserLocale = detectBrowserLocale()
  if (browserLocale !== currentLocale) {
    window.location.replace(PAGE_URLS[currentPage][browserLocale])
  }
}

export function switchLanguage(currentPage: PageKey, nextLocale: SiteLocale): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, nextLocale)
  } catch {
    // Ignore storage quota or private mode errors
  }

  document.documentElement.lang = DOCUMENT_LANG[nextLocale]
  document.title = PAGE_TITLES[currentPage][nextLocale]

  const targetUrl = PAGE_URLS[currentPage][nextLocale]
  if (window.location.pathname !== targetUrl) {
    window.location.assign(targetUrl)
  }
}
