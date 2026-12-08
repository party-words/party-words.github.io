<template>
  <div class="page-shell">
    <SiteHeader
      :locale="locale"
      :current-page="currentPage"
      :home-url="locale === 'es' ? '/es/' : '/'"
      :skip-label="locale === 'es' ? 'Ir al contenido' : 'Skip to content'"
      :nav-aria-label="locale === 'es' ? 'Navegación principal' : 'Primary navigation'"
      :mobile-nav-aria-label="locale === 'es' ? 'Menú móvil' : 'Mobile navigation'"
      :language-label="locale === 'es' ? 'Idioma' : 'Language'"
      :open-menu-label="locale === 'es' ? 'Abrir menú' : 'Open menu'"
      :close-menu-label="locale === 'es' ? 'Cerrar menú' : 'Close menu'"
      :nav-items="navItems"
      @switch-locale="onSwitchLocale"
    />

    <slot />

    <SiteFooter
      :locale="locale"
      :tagline="
        locale === 'es'
          ? 'Mímica, dibujo y risas sin preparar nada.'
          : 'Zero-prep drawing, miming, and pure party chaos.'
      "
      play-store-url="https://play.google.com/store/apps/details?id=drodriguez.apps.Words"
      app-store-url="https://apps.apple.com/us/app/id1608977829"
      :store-group-label="locale === 'es' ? 'Descargar Party Words' : 'Download Party Words'"
      :android-label="locale === 'es' ? 'Disponible en Google Play' : 'Get it on Google Play'"
      :ios-label="locale === 'es' ? 'Descárgalo en el App Store' : 'Download on the App Store'"
      :nav-heading="locale === 'es' ? 'Explorar' : 'Explore'"
      :nav-items="navItems"
      :legal-heading="locale === 'es' ? 'Legal' : 'Legal'"
      :legal-items="legalItems"
      :contact-heading="locale === 'es' ? 'Contacto' : 'Contact'"
      contact-email="drodriguez.apps@gmail.com"
      :language-label="locale === 'es' ? 'Idioma' : 'Language'"
      :copyright="
        locale === 'es'
          ? '© Party Words. Hecho para reírse con amigos y familia.'
          : '© Party Words. Built for loud living rooms and bad drawings.'
      "
      @switch-locale="onSwitchLocale"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SiteLocale } from '@/config/routes'
import SiteFooter, { type FooterLink } from './SiteFooter.vue'
import SiteHeader, { type NavItem } from './SiteHeader.vue'

const props = defineProps<{
  locale: SiteLocale
  currentPage: string
}>()

const navItems = computed<NavItem[]>(() =>
  props.locale === 'es'
    ? [{ key: 'home', label: 'Inicio', href: '/es/' }]
    : [{ key: 'home', label: 'Home', href: '/' }],
)

const legalItems = computed<FooterLink[]>(() =>
  props.locale === 'es'
    ? [
        { label: 'Privacidad', href: '/es/' },
        { label: 'Términos', href: '/es/' },
      ]
    : [
        { label: 'Privacy Policy', href: '/' },
        { label: 'Terms & Conditions', href: '/' },
      ],
)

function onSwitchLocale(nextLocale: SiteLocale) {
  if (typeof window === 'undefined') return
  const target = nextLocale === 'es' ? '/es/' : '/'
  window.location.assign(target)
}
</script>

<style scoped lang="scss">
.page-shell {
  min-block-size: 100dvh;
  display: flex;
  flex-direction: column;
}
</style>
