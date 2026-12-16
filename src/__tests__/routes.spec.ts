import { describe, expect, it } from 'vitest'
import { PAGE_ROUTES, SITE_URL } from '@/config/routes'

describe('routes configuration', () => {
  it('defines all 14 English and Spanish MPA routes', () => {
    expect(SITE_URL).toBe('https://party-words.github.io')
    expect(PAGE_ROUTES).toHaveLength(14)
    expect(PAGE_ROUTES.find((r) => r.key === 'home' && r.locale === 'en')?.urlPath).toBe('/')
    expect(PAGE_ROUTES.find((r) => r.key === 'howToPlay' && r.locale === 'es')?.urlPath).toBe(
      '/es/como-jugar/',
    )
    expect(PAGE_ROUTES.find((r) => r.key === 'wordSets' && r.locale === 'en')?.urlPath).toBe(
      '/word-sets/',
    )
    expect(PAGE_ROUTES.find((r) => r.key === 'privacy' && r.locale === 'en')?.urlPath).toBe(
      '/privacy-policy/',
    )
    expect(PAGE_ROUTES.find((r) => r.key === 'dataDeletion' && r.locale === 'es')?.urlPath).toBe(
      '/es/eliminacion-de-datos/',
    )
  })
})
