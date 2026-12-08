export type SiteLocale = 'en' | 'es'

export type PageKey = 'home'

export interface PageRoute {
  key: PageKey
  locale: SiteLocale
  htmlPath: string
  urlPath: string
}

// Single source of truth for the production domain (easy to switch to https://party-words.eu later)
export const SITE_URL = 'https://party-words.github.io'

export const PAGE_ROUTES: PageRoute[] = [
  { key: 'home', locale: 'en', htmlPath: 'index.html', urlPath: '/' },
  { key: 'home', locale: 'es', htmlPath: 'es/index.html', urlPath: '/es/' },
]
