<template>
  <div class="page-shell">
    <SiteHeader
      :locale="locale"
      :current-page="currentPage"
      :home-url="PAGE_URLS.home[locale]"
      :skip-label="locale === 'es' ? 'Ir al contenido' : 'Skip to content'"
      :nav-aria-label="locale === 'es' ? 'Navegación principal' : 'Primary navigation'"
      :mobile-nav-aria-label="locale === 'es' ? 'Menú móvil' : 'Mobile navigation'"
      :language-label="locale === 'es' ? 'Idioma' : 'Language'"
      :open-menu-label="locale === 'es' ? 'Abrir menú' : 'Open menu'"
      :close-menu-label="locale === 'es' ? 'Cerrar menú' : 'Close menu'"
      :nav-items="navItems"
      @switch-locale="(next) => switchLanguage(currentPage, next)"
    />

    <slot />

    <SiteFooter
      :locale="locale"
      :tagline="
        locale === 'es'
          ? 'Mímica, dibujo y risas sin preparar nada.'
          : 'Zero-prep drawing, miming, and pure party chaos.'
      "
      :play-store-url="content.playStoreUrl"
      :app-store-url="content.appStoreUrl"
      :store-group-label="locale === 'es' ? 'Descargar Party Words' : 'Download Party Words'"
      :android-label="locale === 'es' ? 'Disponible en Google Play' : 'Get it on Google Play'"
      :ios-label="locale === 'es' ? 'Descárgalo en el App Store' : 'Download on the App Store'"
      :nav-heading="locale === 'es' ? 'Explorar' : 'Explore'"
      :nav-items="navItems"
      :legal-heading="locale === 'es' ? 'Legal' : 'Legal'"
      :legal-items="legalItems"
      :contact-heading="locale === 'es' ? 'Contacto' : 'Contact'"
      :contact-email="content.contactEmail"
      :language-label="locale === 'es' ? 'Idioma' : 'Language'"
      :copyright="
        locale === 'es'
          ? '© Party Words. Hecho para reírse con amigos y familia.'
          : '© Party Words. Built for loud living rooms and bad drawings.'
      "
      @switch-locale="(next) => switchLanguage(currentPage, next)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { switchLanguage } from '@/composables/useLocale'
import { PAGE_URLS, type PageKey, type SiteLocale } from '@/config/routes'
import { SITE_CONTENT } from '@/content/siteContent'
import SiteFooter, { type FooterLink } from './SiteFooter.vue'
import SiteHeader, { type NavItem } from './SiteHeader.vue'

const props = defineProps<{
  locale: SiteLocale
  currentPage: PageKey
}>()

const content = computed(() => SITE_CONTENT[props.locale])

const navItems = computed<NavItem[]>(() => [
  { key: 'home', label: content.value.nav.home, href: PAGE_URLS.home[props.locale] },
  {
    key: 'howToPlay',
    label: content.value.nav.howToPlay,
    href: PAGE_URLS.howToPlay[props.locale],
  },
  {
    key: 'wordSets',
    label: content.value.nav.wordSets,
    href: PAGE_URLS.wordSets[props.locale],
  },
])

const legalItems = computed<FooterLink[]>(() => [
  { label: content.value.nav.privacy, href: PAGE_URLS.privacy[props.locale] },
  { label: content.value.nav.terms, href: PAGE_URLS.terms[props.locale] },
  { label: content.value.nav.eula, href: PAGE_URLS.eula[props.locale] },
  { label: content.value.nav.dataDeletion, href: PAGE_URLS.dataDeletion[props.locale] },
])
</script>

<style scoped lang="scss">
.page-shell {
  min-block-size: 100dvh;
  display: flex;
  flex-direction: column;
}
</style>
