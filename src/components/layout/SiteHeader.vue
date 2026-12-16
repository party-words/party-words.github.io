<template>
  <a class="skip-link" href="#main-content">{{ skipLabel }}</a>

  <header class="site-header">
    <div class="site-header__inner section-shell">
      <a class="site-header__brand" :href="homeUrl">
        <img :src="appIcon" alt="" width="40" height="40" aria-hidden="true" />
        <span>Party Words</span>
      </a>

      <nav class="site-header__nav" :aria-label="navAriaLabel">
        <a
          v-for="item in navItems"
          :key="item.key"
          :href="item.href"
          class="site-header__link"
          :class="{ 'is-active': item.key === currentPage }"
          :aria-current="item.key === currentPage ? 'page' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="site-header__actions">
        <LanguageSwitcher
          :locale="locale"
          :label="languageLabel"
          select-id="header-language-select"
          @change="(next) => emit('switchLocale', next)"
        />

        <button
          type="button"
          class="site-header__menu-btn"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav-drawer"
          :aria-label="menuOpen ? closeMenuLabel : openMenuLabel"
          @click="menuOpen = !menuOpen"
        >
          <span aria-hidden="true">{{ menuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>
    </div>

    <nav
      v-show="menuOpen"
      id="mobile-nav-drawer"
      class="site-header__drawer section-shell"
      :aria-label="mobileNavAriaLabel"
    >
      <a
        v-for="item in navItems"
        :key="`mobile-${item.key}`"
        :href="item.href"
        class="site-header__drawer-link"
        :class="{ 'is-active': item.key === currentPage }"
        :aria-current="item.key === currentPage ? 'page' : undefined"
        @click="menuOpen = false"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import appIcon from '@/assets/icon.png'
import type { SiteLocale } from '@/config/routes'
import LanguageSwitcher from './LanguageSwitcher.vue'

export interface NavItem {
  key: string
  label: string
  href: string
}

defineProps<{
  locale: SiteLocale
  currentPage: string
  homeUrl: string
  skipLabel: string
  navAriaLabel: string
  mobileNavAriaLabel: string
  languageLabel: string
  openMenuLabel: string
  closeMenuLabel: string
  navItems: NavItem[]
}>()

const emit = defineEmits<{
  switchLocale: [locale: SiteLocale]
}>()

const menuOpen = ref(false)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--color-surface);
  border-bottom: var(--border-comic);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  min-block-size: 4.5rem;
}

.site-header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  min-block-size: var(--size-control);
  font-family: var(--font-brand);
  font-size: 1.5rem;
  text-decoration: none;
  color: var(--color-ink);

  img {
    border-radius: var(--radius-xs);
    border: 2px solid var(--color-border);
  }
}

.site-header__nav {
  display: none;
  align-items: center;
  gap: var(--space-2xs);

  @media (min-width: 48rem) {
    display: flex;
  }
}

.site-header__link {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--size-control);
  padding: 0 0.9rem;
  border-radius: var(--radius-xs);
  font-family: var(--font-heading);
  font-size: var(--text-body);
  text-decoration: none;
  border: 2px solid transparent;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);

  &:hover {
    background: var(--color-surface-soft);
    border-color: var(--color-border);
  }

  &.is-active {
    background: var(--color-yellow);
    border-color: var(--color-border);
    box-shadow: 2px 2px 0 var(--color-border);
  }
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.site-header__menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: var(--size-control);
  min-block-size: var(--size-control);
  border: var(--border-comic);
  border-radius: var(--radius-xs);
  background: var(--color-surface-soft);
  color: var(--color-ink);
  font-size: 1.25rem;
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--color-border);

  @media (min-width: 48rem) {
    display: none;
  }
}

.site-header__drawer {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xs);
  padding-block: var(--space-s) var(--space-m);
  border-top: 2px solid var(--color-border-subtle);

  @media (min-width: 48rem) {
    display: none;
  }
}

.site-header__drawer-link {
  display: flex;
  align-items: center;
  min-block-size: var(--size-control);
  padding: 0 var(--space-s);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-surface);
  font-family: var(--font-heading);
  text-decoration: none;

  &.is-active {
    background: var(--color-yellow);
  }
}
</style>
