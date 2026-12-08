<template>
  <PageShell :locale="locale" current-page="wordSets">
    <main id="main-content">
      <section class="page-hero">
        <div class="section-shell">
          <span class="party-pill">{{ content.sets.eyebrow }}</span>
          <h1 class="page-hero__title">
            {{
              locale === 'es'
                ? '11 categorías para dibujar, gesticular y reírse sin parar'
                : '11 Word Sets Built for Maximum Living-Room Chaos'
            }}
          </h1>
          <p class="page-hero__subtitle">{{ content.sets.subtitle }}</p>
        </div>
      </section>

      <SetsPreviewSection :content="content" :show-all="true" />

      <section class="mascot-parade section-shell">
        <div class="party-card mascot-parade__card">
          <div class="mascot-parade__icons" aria-hidden="true">
            <img :src="bearMascot" alt="" width="48" height="48" />
            <img :src="dogMascot" alt="" width="48" height="48" />
            <img :src="sharkMascot" alt="" width="48" height="48" />
            <img :src="owlMascot" alt="" width="48" height="48" />
            <img :src="monkeyMascot" alt="" width="48" height="48" />
          </div>
          <h2>{{ content.cta.title }}</h2>
          <p>{{ content.cta.subtitle }}</p>
          <StoreButtons
            :play-store-url="content.playStoreUrl"
            :app-store-url="content.appStoreUrl"
            :group-label="locale === 'es' ? 'Descargar Party Words' : 'Download Party Words'"
            :android-label="locale === 'es' ? 'Disponible en Google Play' : 'Get it on Google Play'"
            :ios-label="
              locale === 'es' ? 'Descárgalo en el App Store' : 'Download on the App Store'
            "
          />
        </div>
      </section>
    </main>
  </PageShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import bearMascot from '@/assets/animals/bear.svg'
import dogMascot from '@/assets/animals/dog.svg'
import monkeyMascot from '@/assets/animals/monkey.svg'
import owlMascot from '@/assets/animals/owl.svg'
import sharkMascot from '@/assets/animals/shark.svg'
import PageShell from '@/components/layout/PageShell.vue'
import SetsPreviewSection from '@/components/sections/SetsPreviewSection.vue'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import type { SiteLocale } from '@/config/routes'
import { SITE_CONTENT } from '@/content/siteContent'

const props = defineProps<{
  locale: SiteLocale
}>()

const content = computed(() => SITE_CONTENT[props.locale])
</script>

<style scoped lang="scss">
.page-hero {
  padding-block: var(--space-xl);
  background: var(--color-surface-coral);
  border-bottom: var(--border-comic);
}

.page-hero__title {
  margin-top: var(--space-s);
  font-size: var(--text-display);
  max-inline-size: 20ch;
}

.page-hero__subtitle {
  margin-top: var(--space-s);
  max-inline-size: 56ch;
  color: var(--color-ink-muted);
}

.mascot-parade {
  padding-top: var(--space-2xl);
}

.mascot-parade__card {
  padding: var(--space-xl);
  background: var(--color-surface-yellow);
  display: flex;
  flex-direction: column;
  gap: var(--space-s);

  h2 {
    font-size: var(--text-title);
  }

  p {
    color: var(--color-ink-muted);
  }
}

.mascot-parade__icons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s);
}
</style>
