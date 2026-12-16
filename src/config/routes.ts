export type SiteLocale = 'en' | 'es'

export type PageKey =
  | 'home'
  | 'howToPlay'
  | 'wordSets'
  | 'privacy'
  | 'terms'
  | 'eula'
  | 'dataDeletion'

export interface PageRoute {
  key: PageKey
  locale: SiteLocale
  htmlPath: string
  urlPath: string
}

// Single source of truth for the production domain (easy to switch to https://party-words.eu later)
export const SITE_URL = 'https://party-words.github.io'

export const DOCUMENT_LANG: Record<SiteLocale, string> = {
  en: 'en',
  es: 'es-ES',
}

export const PAGE_URLS: Record<PageKey, Record<SiteLocale, string>> = {
  home: { en: '/', es: '/es/' },
  howToPlay: { en: '/how-to-play/', es: '/es/como-jugar/' },
  wordSets: { en: '/word-sets/', es: '/es/categorias/' },
  privacy: { en: '/privacy-policy/', es: '/es/politica-de-privacidad/' },
  terms: { en: '/terms-conditions/', es: '/es/terminos-y-condiciones/' },
  eula: { en: '/eula/', es: '/es/eula/' },
  dataDeletion: { en: '/data-deletion/', es: '/es/eliminacion-de-datos/' },
}

export const PAGE_TITLES: Record<PageKey, Record<SiteLocale, string>> = {
  home: {
    en: 'Party Words — Free Charades, Drawing & Miming Party Game',
    es: 'Party Words — Juego de Mímica, Dibujo y Charadas Gratis',
  },
  howToPlay: {
    en: 'How to Play Charades & Drawing | Party Words',
    es: 'Cómo Jugar a Mímica y Dibujo | Party Words',
  },
  wordSets: {
    en: 'Word Sets & Charades Categories | Party Words',
    es: 'Categorías de Palabras y Charadas | Party Words',
  },
  privacy: {
    en: 'Privacy Policy | Party Words',
    es: 'Política de Privacidad | Party Words',
  },
  terms: {
    en: 'Terms & Conditions | Party Words',
    es: 'Términos y Condiciones | Party Words',
  },
  eula: {
    en: 'End User License Agreement (EULA) | Party Words',
    es: 'Acuerdo de Licencia de Usuario Final (EULA) | Party Words',
  },
  dataDeletion: {
    en: 'Data Deletion Instructions | Party Words',
    es: 'Eliminación de Datos | Party Words',
  },
}

// Active Vite MPA entry points
export const PAGE_ROUTES: PageRoute[] = [
  { key: 'home', locale: 'en', htmlPath: 'index.html', urlPath: '/' },
  { key: 'home', locale: 'es', htmlPath: 'es/index.html', urlPath: '/es/' },
  { key: 'howToPlay', locale: 'en', htmlPath: 'how-to-play/index.html', urlPath: '/how-to-play/' },
  {
    key: 'howToPlay',
    locale: 'es',
    htmlPath: 'es/como-jugar/index.html',
    urlPath: '/es/como-jugar/',
  },
  { key: 'wordSets', locale: 'en', htmlPath: 'word-sets/index.html', urlPath: '/word-sets/' },
  {
    key: 'wordSets',
    locale: 'es',
    htmlPath: 'es/categorias/index.html',
    urlPath: '/es/categorias/',
  },
  {
    key: 'privacy',
    locale: 'en',
    htmlPath: 'privacy-policy/index.html',
    urlPath: '/privacy-policy/',
  },
  {
    key: 'privacy',
    locale: 'es',
    htmlPath: 'es/politica-de-privacidad/index.html',
    urlPath: '/es/politica-de-privacidad/',
  },
  {
    key: 'terms',
    locale: 'en',
    htmlPath: 'terms-conditions/index.html',
    urlPath: '/terms-conditions/',
  },
  {
    key: 'terms',
    locale: 'es',
    htmlPath: 'es/terminos-y-condiciones/index.html',
    urlPath: '/es/terminos-y-condiciones/',
  },
  { key: 'eula', locale: 'en', htmlPath: 'eula/index.html', urlPath: '/eula/' },
  { key: 'eula', locale: 'es', htmlPath: 'es/eula/index.html', urlPath: '/es/eula/' },
  {
    key: 'dataDeletion',
    locale: 'en',
    htmlPath: 'data-deletion/index.html',
    urlPath: '/data-deletion/',
  },
  {
    key: 'dataDeletion',
    locale: 'es',
    htmlPath: 'es/eliminacion-de-datos/index.html',
    urlPath: '/es/eliminacion-de-datos/',
  },
]
