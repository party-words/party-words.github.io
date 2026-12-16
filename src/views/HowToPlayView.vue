<template>
  <PageShell :locale="locale" current-page="howToPlay">
    <main id="main-content">
      <section class="page-hero">
        <div class="section-shell">
          <span class="party-pill">{{ content.steps.eyebrow }}</span>
          <h1 class="page-hero__title">
            {{
              locale === 'es'
                ? 'Cómo jugar a Party Words (y no discutir con tu cuñado)'
                : 'How to Play Party Words (Without Starting a Living-Room War)'
            }}
          </h1>
          <p class="page-hero__subtitle">{{ content.steps.subtitle }}</p>
        </div>
      </section>

      <HowItWorksSection :content="content" />
      <ModesSection :content="content" />

      <section class="house-rules section-shell">
        <div class="party-card house-rules__box">
          <h2>
            {{ locale === 'es' ? 'Reglas de oro de la mesa' : 'Golden House Rules' }}
          </h2>
          <ul>
            <li>
              {{
                locale === 'es'
                  ? 'En Modo Dibujo: cero letras, cero números y cero flechas sospechosas hacia la tele.'
                  : 'Drawing Mode: zero letters, zero numbers, and no pointing aggressively at objects in the room.'
              }}
            </li>
            <li>
              {{
                locale === 'es'
                  ? 'En Modo Gestos: ni un sonido. Si silbas o susurras, punto anulado.'
                  : 'Gestures Mode: total silence. Sound effects, humming, and lip-reading are instant fouls.'
              }}
            </li>
            <li>
              {{
                locale === 'es'
                  ? 'Si te toca una palabra imposible, pulsa Pasar rápido antes de perder medio minuto.'
                  : 'Stuck on an impossible word? Hit Skip fast instead of burning 30 seconds in panic.'
              }}
            </li>
          </ul>
          <StoreButtons
            class="house-rules__stores"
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
import PageShell from '@/components/layout/PageShell.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import ModesSection from '@/components/sections/ModesSection.vue'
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
  background: var(--color-surface-yellow);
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

.house-rules {
  padding-block: var(--space-l) 0;
}

.house-rules__box {
  padding: var(--space-xl);
  background: var(--color-surface-mint);

  h2 {
    font-size: var(--text-title);
  }

  ul {
    margin: var(--space-m) 0 0;
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
  }
}

.house-rules__stores {
  margin-top: var(--space-l);
}
</style>
