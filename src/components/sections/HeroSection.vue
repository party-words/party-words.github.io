<template>
  <section class="hero">
    <div class="hero__inner section-shell">
      <div class="hero__copy">
        <span class="party-pill">{{ content.hero.eyebrow }}</span>
        <h1 class="hero__title">{{ content.hero.title }}</h1>
        <p class="hero__subtitle">{{ content.hero.subtitle }}</p>

        <StoreButtons
          class="hero__stores"
          :play-store-url="content.playStoreUrl"
          :app-store-url="content.appStoreUrl"
          :group-label="locale === 'es' ? 'Descargar Party Words' : 'Download Party Words'"
          :android-label="locale === 'es' ? 'Disponible en Google Play' : 'Get it on Google Play'"
          :ios-label="locale === 'es' ? 'Descárgalo en el App Store' : 'Download on the App Store'"
        />

        <ul class="hero__highlights">
          <li v-for="item in content.hero.highlights" :key="item">
            <span class="hero__check" aria-hidden="true">✓</span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>

      <div class="hero__stage">
        <img
          :src="unicornMascot"
          alt=""
          class="hero__mascot hero__mascot--top"
          width="72"
          height="72"
          aria-hidden="true"
        />
        <div class="hero__phone party-card">
          <img
            :src="heroScreenshot"
            :alt="
              locale === 'es'
                ? 'Pantalla principal de Party Words mostrando equipos y modos de juego'
                : 'Party Words home screen showing teams and game modes'
            "
            width="320"
            height="640"
            fetchpriority="high"
            decoding="async"
          />
        </div>
        <img
          :src="gorillaMascot"
          alt=""
          class="hero__mascot hero__mascot--bottom"
          width="76"
          height="76"
          aria-hidden="true"
        />
        <p class="hero__bubble party-card">{{ content.hero.mascotCaption }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import gorillaMascot from '@/assets/animals/gorilla.svg'
import unicornMascot from '@/assets/animals/unicorn.svg'
import screenEn from '@/assets/screenshots/en/1.png'
import screenEs from '@/assets/screenshots/es/1.png'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import type { SiteLocale } from '@/config/routes'
import type { SiteContent } from '@/content/siteContent'

const props = defineProps<{
  locale: SiteLocale
  content: SiteContent
}>()

const heroScreenshot = computed(() => (props.locale === 'es' ? screenEs : screenEn))
</script>

<style scoped lang="scss">
.hero {
  padding-block: var(--space-xl) var(--space-2xl);
  background:
    radial-gradient(circle at 85% 15%, var(--color-surface-yellow) 0%, transparent 45%),
    var(--color-surface-mint);
  border-bottom: var(--border-comic);
}

.hero__inner {
  display: grid;
  gap: var(--space-xl);
  align-items: center;
  grid-template-columns: 1fr;

  @media (min-width: 60rem) {
    grid-template-columns: 1.15fr 0.85fr;
  }
}

.hero__title {
  margin-top: var(--space-m);
  font-size: var(--text-display);
  max-inline-size: 16ch;
}

.hero__subtitle {
  margin-top: var(--space-m);
  max-inline-size: 56ch;
  color: var(--color-ink-muted);
  font-size: 1.125rem;
}

.hero__stores {
  margin-top: var(--space-l);
}

.hero__highlights {
  list-style: none;
  margin: var(--space-l) 0 0;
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

.hero__check {
  color: var(--color-brand);
  font-weight: 800;
}

.hero__stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-s);
  padding-block: var(--space-s);
}

.hero__phone {
  width: min(100%, 17.5rem);
  padding: 0.5rem;
  background: var(--color-border);
  border-radius: 1.75rem;
  box-shadow: var(--shadow-card-lg);

  img {
    width: 100%;
    height: auto;
    border-radius: 1.25rem;
  }
}

.hero__mascot {
  position: absolute;
  display: none;

  @media (min-width: 36rem) {
    display: block;
  }

  &--top {
    top: -0.5rem;
    right: 0.5rem;
    transform: rotate(8deg);
  }

  &--bottom {
    bottom: 2.5rem;
    left: 0;
    transform: rotate(-8deg);
  }
}

.hero__bubble {
  padding: 0.65rem 1rem;
  background: var(--color-surface-yellow);
  font-family: var(--font-heading);
  font-size: var(--text-body);
  text-align: center;
  max-inline-size: 28ch;
}
</style>
