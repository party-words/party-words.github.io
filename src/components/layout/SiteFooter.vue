<template>
  <footer class="site-footer">
    <div class="site-footer__inner section-shell">
      <div class="site-footer__brand-col">
        <div class="site-footer__brand">
          <img :src="pandaMascot" alt="" width="48" height="48" aria-hidden="true" />
          <div>
            <p class="site-footer__name">Party Words</p>
            <p class="site-footer__tagline">{{ tagline }}</p>
          </div>
        </div>

        <StoreButtons
          :play-store-url="playStoreUrl"
          :app-store-url="appStoreUrl"
          :group-label="storeGroupLabel"
          :android-label="androidLabel"
          :ios-label="iosLabel"
        />
      </div>

      <div class="site-footer__links-col">
        <h2 class="site-footer__heading">{{ navHeading }}</h2>
        <ul class="site-footer__list">
          <li v-for="item in navItems" :key="item.href">
            <a :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </div>

      <div class="site-footer__links-col">
        <h2 class="site-footer__heading">{{ legalHeading }}</h2>
        <ul class="site-footer__list">
          <li v-for="item in legalItems" :key="item.href">
            <a :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </div>

      <div class="site-footer__contact-col">
        <h2 class="site-footer__heading">{{ contactHeading }}</h2>
        <a class="site-footer__email" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
        <div class="site-footer__lang">
          <LanguageSwitcher
            :locale="locale"
            :label="languageLabel"
            select-id="footer-language-select"
            @change="(next) => emit('switchLocale', next)"
          />
        </div>
      </div>
    </div>

    <div class="site-footer__bottom section-shell">
      <p>{{ copyright }}</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import pandaMascot from '@/assets/animals/panda.svg'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import type { SiteLocale } from '@/config/routes'
import LanguageSwitcher from './LanguageSwitcher.vue'
import type { NavItem } from './SiteHeader.vue'

export interface FooterLink {
  label: string
  href: string
}

defineProps<{
  locale: SiteLocale
  tagline: string
  playStoreUrl: string
  appStoreUrl: string
  storeGroupLabel: string
  androidLabel: string
  iosLabel: string
  navHeading: string
  navItems: NavItem[]
  legalHeading: string
  legalItems: FooterLink[]
  contactHeading: string
  contactEmail: string
  languageLabel: string
  copyright: string
}>()

const emit = defineEmits<{
  switchLocale: [locale: SiteLocale]
}>()
</script>

<style scoped lang="scss">
.site-footer {
  margin-top: var(--space-3xl);
  padding-block: var(--space-2xl) var(--space-l);
  background: var(--color-surface-soft);
  border-top: var(--border-comic);
}

.site-footer__inner {
  display: grid;
  gap: var(--space-xl);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: 1.5fr 1fr 1fr 1fr;
  }
}

.site-footer__brand {
  display: flex;
  align-items: center;
  gap: var(--space-s);
  margin-bottom: var(--space-m);
}

.site-footer__name {
  font-family: var(--font-brand);
  font-size: 1.5rem;
}

.site-footer__tagline {
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.site-footer__heading {
  font-size: 1.15rem;
  margin-bottom: var(--space-xs);
}

.site-footer__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  a {
    display: inline-flex;
    align-items: center;
    min-block-size: 2.5rem;
    color: var(--color-ink-muted);
    text-decoration: none;

    &:hover {
      color: var(--color-ink);
      text-decoration: underline;
    }
  }
}

.site-footer__email {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--size-control);
  font-weight: 600;
  color: var(--color-brand-deep);
  text-decoration: underline;
}

.site-footer__lang {
  margin-top: var(--space-s);
}

.site-footer__bottom {
  margin-top: var(--space-xl);
  padding-top: var(--space-m);
  border-top: 2px solid var(--color-border-subtle);
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}
</style>
