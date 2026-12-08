<template>
  <section class="faq section-shell">
    <div class="faq__header">
      <span class="party-pill">{{ content.faq.eyebrow }}</span>
      <h2 class="faq__title">{{ content.faq.title }}</h2>
    </div>

    <div class="faq__list">
      <div
        v-for="(item, index) in content.faq.items"
        :key="item.question"
        class="faq-item party-card"
      >
        <h3>
          <button
            type="button"
            class="faq-item__trigger"
            :aria-expanded="openIndex === index"
            :aria-controls="`faq-panel-${index}`"
            @click="toggle(index)"
          >
            <span>{{ item.question }}</span>
            <span class="faq-item__icon" aria-hidden="true">{{
              openIndex === index ? '−' : '+'
            }}</span>
          </button>
        </h3>
        <div v-show="openIndex === index" :id="`faq-panel-${index}`" class="faq-item__panel">
          <p>{{ item.answer }}</p>
        </div>
      </div>
    </div>

    <aside class="cta-banner party-card">
      <div class="cta-banner__copy">
        <h2>{{ content.cta.title }}</h2>
        <p>{{ content.cta.subtitle }}</p>
        <StoreButtons
          class="cta-banner__stores"
          :play-store-url="content.playStoreUrl"
          :app-store-url="content.appStoreUrl"
          :group-label="locale === 'es' ? 'Descargar Party Words' : 'Download Party Words'"
          :android-label="locale === 'es' ? 'Disponible en Google Play' : 'Get it on Google Play'"
          :ios-label="locale === 'es' ? 'Descárgalo en el App Store' : 'Download on the App Store'"
        />
      </div>
      <img :src="lionMascot" alt="" width="112" height="112" aria-hidden="true" />
    </aside>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import lionMascot from '@/assets/animals/lion.svg'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import type { SiteLocale } from '@/config/routes'
import type { SiteContent } from '@/content/siteContent'

defineProps<{
  locale: SiteLocale
  content: SiteContent
}>()

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style scoped lang="scss">
.faq {
  padding-block: var(--section-space) 0;
}

.faq__header {
  max-inline-size: 46rem;
}

.faq__title {
  margin-top: var(--space-s);
  font-size: var(--text-title);
}

.faq__list {
  margin-top: var(--space-l);
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
}

.faq-item__trigger {
  width: 100%;
  min-block-size: 3.5rem;
  padding: var(--space-s) var(--space-m);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  background: transparent;
  border: 0;
  color: var(--color-ink);
  font-family: var(--font-heading);
  font-size: 1.2rem;
  text-align: left;
  cursor: pointer;
}

.faq-item__icon {
  display: inline-grid;
  place-items: center;
  inline-size: 2rem;
  block-size: 2rem;
  flex-shrink: 0;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-surface-yellow);
}

.faq-item__panel {
  padding: 0 var(--space-m) var(--space-m);
  color: var(--color-ink-muted);
}

.cta-banner {
  margin-top: var(--space-2xl);
  padding: var(--space-xl);
  background: var(--color-surface-yellow);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-l);
}

.cta-banner__copy {
  max-inline-size: 38rem;

  h2 {
    font-size: var(--text-title);
  }

  p {
    margin-top: var(--space-xs);
    color: var(--color-ink-muted);
  }
}

.cta-banner__stores {
  margin-top: var(--space-m);
}
</style>
