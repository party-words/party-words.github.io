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

      <section class="custom-sets section-shell" aria-labelledby="custom-sets-title">
        <div class="party-card custom-sets__card">
          <span class="party-pill">{{ content.sets.custom.eyebrow }}</span>
          <h2 id="custom-sets-title">{{ content.sets.custom.title }}</h2>
          <p class="custom-sets__description">{{ content.sets.custom.description }}</p>
          <ul class="custom-sets__highlights">
            <li v-for="item in content.sets.custom.highlights" :key="item">
              <span class="custom-sets__check" aria-hidden="true">✓</span>
              <span>{{ item }}</span>
            </li>
          </ul>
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

.custom-sets {
  padding-block: var(--space-xl);
}

.custom-sets__card {
  padding: var(--space-xl);
  background: var(--color-surface-mint);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-s);

  h2 {
    font-size: var(--text-title);
  }
}

.custom-sets__description {
  max-inline-size: 62ch;
  color: var(--color-ink-muted);
}

.custom-sets__highlights {
  list-style: none;
  margin: var(--space-xs) 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s);

  li {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    padding: 0.4rem 0.85rem;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-pill);
    background: var(--color-surface);
    font-size: var(--text-small);
    font-weight: 600;
  }
}

.custom-sets__check {
  color: var(--color-brand);
  font-weight: 800;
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
