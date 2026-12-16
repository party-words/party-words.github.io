<template>
  <PageShell :locale="locale" :current-page="pageKey">
    <main id="main-content" class="legal-page">
      <div class="legal-page__shell section-shell section-shell--narrow">
        <header class="legal-page__header">
          <p class="party-pill">{{ legalContent.eyebrow }}</p>
          <h1 class="legal-page__title">{{ doc.title }}</h1>
          <p class="legal-page__updated">{{ doc.lastUpdated }}</p>

          <nav class="legal-page__tabs" :aria-label="legalContent.tabsAriaLabel">
            <a
              v-for="tab in tabs"
              :key="tab.key"
              :href="tab.href"
              class="legal-page__tab"
              :class="{ 'is-active': pageKey === tab.key }"
              :aria-current="pageKey === tab.key ? 'page' : undefined"
            >
              {{ tab.label }}
            </a>
          </nav>
        </header>

        <article class="legal-page__body party-card">
          <section
            v-for="section in doc.sections"
            :key="section.heading"
            class="legal-page__section"
          >
            <h2>{{ section.heading }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph">
              {{ paragraph }}
            </p>
          </section>
        </article>

        <aside class="legal-page__contact party-card">
          <p>{{ legalContent.contactPrompt }}</p>
          <a class="legal-page__email" :href="`mailto:${siteContent.contactEmail}`">
            {{ siteContent.contactEmail }}
          </a>
        </aside>
      </div>
    </main>
  </PageShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PageShell from '@/components/layout/PageShell.vue'
import { PAGE_URLS, type SiteLocale } from '@/config/routes'
import { LEGAL_CONTENT, type LegalPageKey } from '@/content/legalContent'
import { SITE_CONTENT } from '@/content/siteContent'

const props = defineProps<{
  locale: SiteLocale
  pageKey: LegalPageKey
}>()

const legalContent = computed(() => LEGAL_CONTENT[props.locale])
const siteContent = computed(() => SITE_CONTENT[props.locale])
const doc = computed(() => legalContent.value.docs[props.pageKey])

const tabs = computed(() => [
  { key: 'privacy', label: siteContent.value.nav.privacy, href: PAGE_URLS.privacy[props.locale] },
  { key: 'terms', label: siteContent.value.nav.terms, href: PAGE_URLS.terms[props.locale] },
  { key: 'eula', label: siteContent.value.nav.eula, href: PAGE_URLS.eula[props.locale] },
  {
    key: 'dataDeletion',
    label: siteContent.value.nav.dataDeletion,
    href: PAGE_URLS.dataDeletion[props.locale],
  },
])
</script>

<style scoped lang="scss">
.legal-page {
  padding-block: var(--space-xl) 0;
}

.legal-page__title {
  margin-top: var(--space-s);
  font-size: var(--text-display);
}

.legal-page__updated {
  margin-top: var(--space-2xs);
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.legal-page__tabs {
  margin-top: var(--space-m);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.legal-page__tab {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--size-control);
  padding: 0 1rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-surface);
  font-family: var(--font-heading);
  text-decoration: none;

  &.is-active {
    background: var(--color-yellow);
    box-shadow: 2px 2px 0 var(--color-border);
  }
}

.legal-page__body {
  margin-top: var(--space-l);
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-l);
}

.legal-page__section {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);

  h2 {
    font-size: 1.4rem;
  }

  p {
    color: var(--color-ink-muted);
    max-inline-size: 65ch;
  }
}

.legal-page__contact {
  margin-top: var(--space-l);
  padding: var(--space-l);
  background: var(--color-surface-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
}

.legal-page__email {
  font-weight: 700;
  color: var(--color-brand-deep);
}
</style>
