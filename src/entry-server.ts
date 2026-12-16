import { createSSRApp, type Component } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { PAGE_ROUTES, type PageKey, type SiteLocale } from '@/config/routes'
import type { LegalPageKey } from '@/content/legalContent'
import HomeView from '@/views/HomeView.vue'
import HowToPlayView from '@/views/HowToPlayView.vue'
import LegalPageView from '@/views/LegalPageView.vue'
import WordSetsView from '@/views/WordSetsView.vue'

const LEGAL_KEYS = new Set<PageKey>(['privacy', 'terms', 'eula', 'dataDeletion'])

const PAGE_COMPONENTS: Partial<Record<PageKey, Component>> = {
  home: HomeView,
  howToPlay: HowToPlayView,
  wordSets: WordSetsView,
}

export function getRoutes() {
  return PAGE_ROUTES
}

export async function renderPage(pageKey: PageKey, locale: SiteLocale): Promise<string> {
  if (LEGAL_KEYS.has(pageKey)) {
    const app = createSSRApp(LegalPageView, { locale, pageKey: pageKey as LegalPageKey })
    return renderToString(app)
  }

  const View = PAGE_COMPONENTS[pageKey]
  if (!View) {
    throw new Error(`Unknown page key: ${pageKey}`)
  }
  const app = createSSRApp(View, { locale })
  return renderToString(app)
}
