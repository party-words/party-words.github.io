import { describe, expect, it } from 'vitest'
import { detectBrowserLocale, normalizeBrowserLocale } from '@/composables/useLocale'
import { PAGE_TITLES, PAGE_URLS, type PageKey } from '@/config/routes'
import { SITE_CONTENT } from '@/content/siteContent'

describe('locale routing & bilingual content', () => {
  it('normalizes Spanish browser locales to es and all others to en', () => {
    expect(normalizeBrowserLocale('es')).toBe('es')
    expect(normalizeBrowserLocale('es-ES')).toBe('es')
    expect(normalizeBrowserLocale('es_MX')).toBe('es')
    expect(normalizeBrowserLocale('en-US')).toBe('en')
    expect(normalizeBrowserLocale('fr-FR')).toBe('en')
    expect(normalizeBrowserLocale(undefined)).toBe('en')
  })

  it('detects browser locale from navigator.language', () => {
    expect(detectBrowserLocale()).toBe('en')
  })

  it('does not redirect when already on Spanish locale', async () => {
    const { maybeRedirectOnFirstVisit } = await import('@/composables/useLocale')
    expect(() => maybeRedirectOnFirstVisit('home', 'es')).not.toThrow()
  })

  it('defines reciprocal EN and ES URLs and titles for every page key', () => {
    const keys = Object.keys(PAGE_URLS) as PageKey[]
    for (const key of keys) {
      expect(PAGE_URLS[key].en).toMatch(/^\//)
      expect(PAGE_URLS[key].es).toMatch(/^\/es\//)
      expect(PAGE_TITLES[key].en.length).toBeGreaterThan(10)
      expect(PAGE_TITLES[key].es.length).toBeGreaterThan(10)
    }
  })

  it('provides complete EN and es-ES marketing copy with all 11 word sets', () => {
    expect(SITE_CONTENT.en.sets.items).toHaveLength(11)
    expect(SITE_CONTENT.es.sets.items).toHaveLength(11)
    expect(SITE_CONTENT.en.steps.items).toHaveLength(6)
    expect(SITE_CONTENT.es.steps.items).toHaveLength(6)
  })
})
