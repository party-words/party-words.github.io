import { describe, expect, it } from 'vitest'
import { PAGE_ROUTES, SITE_URL } from '@/config/routes'

describe('routes configuration', () => {
  it('defines English and Spanish home routes', () => {
    expect(SITE_URL).toBe('https://party-words.github.io')
    expect(PAGE_ROUTES).toHaveLength(2)
    expect(PAGE_ROUTES.find((r) => r.locale === 'en')?.urlPath).toBe('/')
    expect(PAGE_ROUTES.find((r) => r.locale === 'es')?.urlPath).toBe('/es/')
  })
})
