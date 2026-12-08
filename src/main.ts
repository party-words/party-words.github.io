import '@/styles/base.scss'
import { createSSRApp, type Component } from 'vue'
import { maybeRedirectOnFirstVisit } from '@/composables/useLocale'
import type { PageKey, SiteLocale } from '@/config/routes'
import HomeView from '@/views/HomeView.vue'
import HowToPlayView from '@/views/HowToPlayView.vue'
import WordSetsView from '@/views/WordSetsView.vue'

const PAGE_COMPONENTS: Partial<Record<PageKey, Component>> = {
  home: HomeView,
  howToPlay: HowToPlayView,
  wordSets: WordSetsView,
}

const mountEl = document.getElementById('app')
if (mountEl) {
  const rawLocale = mountEl.dataset.locale
  const locale: SiteLocale = rawLocale === 'es' ? 'es' : 'en'
  const pageKey = (mountEl.dataset.page as PageKey) || 'home'

  maybeRedirectOnFirstVisit(pageKey, locale)

  const View = PAGE_COMPONENTS[pageKey] ?? HomeView
  createSSRApp(View, { locale }).mount(mountEl)
}
