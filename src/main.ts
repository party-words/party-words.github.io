import '@/styles/base.scss'
import { createSSRApp } from 'vue'
import { maybeRedirectOnFirstVisit } from '@/composables/useLocale'
import type { PageKey, SiteLocale } from '@/config/routes'
import HomeView from '@/views/HomeView.vue'

const mountEl = document.getElementById('app')
if (mountEl) {
  const rawLocale = mountEl.dataset.locale
  const locale: SiteLocale = rawLocale === 'es' ? 'es' : 'en'
  const pageKey = (mountEl.dataset.page as PageKey) || 'home'

  maybeRedirectOnFirstVisit(pageKey, locale)
  createSSRApp(HomeView, { locale }).mount(mountEl)
}
