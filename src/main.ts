import '@/styles/base.scss'
import { createSSRApp } from 'vue'
import type { SiteLocale } from '@/config/routes'
import HomeView from '@/views/HomeView.vue'

const mountEl = document.getElementById('app')
if (mountEl) {
  const rawLocale = mountEl.dataset.locale
  const locale: SiteLocale = rawLocale === 'es' ? 'es' : 'en'
  createSSRApp(HomeView, { locale }).mount(mountEl)
}
