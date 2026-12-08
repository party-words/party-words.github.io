import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { PAGE_ROUTES, type PageKey, type SiteLocale } from '@/config/routes'
import HomeView from '@/views/HomeView.vue'

export function getRoutes() {
  return PAGE_ROUTES
}

export async function renderPage(pageKey: PageKey, locale: SiteLocale): Promise<string> {
  if (pageKey !== 'home') {
    throw new Error(`Unknown page key: ${pageKey}`)
  }
  const app = createSSRApp(HomeView, { locale })
  return renderToString(app)
}
