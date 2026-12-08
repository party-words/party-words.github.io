<template>
  <section class="screenshots">
    <div class="section-shell">
      <div class="screenshots__header">
        <span class="party-pill">{{
          locale === 'es' ? 'Así se ve en tu móvil' : 'Inside the App'
        }}</span>
        <h2 class="screenshots__title">
          {{
            locale === 'es'
              ? 'Pantallas pensadas para jugar rápido, sin menús eternos'
              : 'Built for fast rounds, loud rooms, and zero menu clutter'
          }}
        </h2>
      </div>

      <div class="screenshots__grid">
        <figure v-for="shot in shots" :key="shot.alt" class="shot-card party-card">
          <img
            :src="shot.src"
            :alt="shot.alt"
            width="280"
            height="560"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="shot-card__caption">
            <img :src="shot.mascot" alt="" width="32" height="32" aria-hidden="true" />
            <span>{{ shot.caption }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import catMascot from '@/assets/animals/cat.svg'
import foxMascot from '@/assets/animals/fox.svg'
import frogMascot from '@/assets/animals/frog.svg'
import octopusMascot from '@/assets/animals/octopus.svg'
import en2 from '@/assets/screenshots/en/2.png'
import en4 from '@/assets/screenshots/en/4.png'
import en7 from '@/assets/screenshots/en/7.png'
import en1 from '@/assets/screenshots/en/1.png'
import es2 from '@/assets/screenshots/es/2.png'
import es4 from '@/assets/screenshots/es/4.png'
import es7 from '@/assets/screenshots/es/7.png'
import es1 from '@/assets/screenshots/es/1.png'
import type { SiteLocale } from '@/config/routes'

const props = defineProps<{
  locale: SiteLocale
}>()

const shots = computed(() =>
  props.locale === 'es'
    ? [
        {
          src: es1,
          alt: 'Pantalla de inicio de Party Words en español',
          caption: 'Empieza en 2 toques',
          mascot: octopusMascot,
        },
        {
          src: es2,
          alt: 'Selección de equipos y mascotas animales en Party Words',
          caption: 'Equipos con mascotas',
          mascot: catMascot,
        },
        {
          src: es4,
          alt: 'Selección de categorías de palabras en Party Words',
          caption: 'Elige tu categoría',
          mascot: foxMascot,
        },
        {
          src: es7,
          alt: 'Pantalla de ronda en juego con temporizador en Party Words',
          caption: '¡Corre que se acaba!',
          mascot: frogMascot,
        },
      ]
    : [
        {
          src: en1,
          alt: 'Party Words home screen in English',
          caption: 'Jump straight in',
          mascot: octopusMascot,
        },
        {
          src: en2,
          alt: 'Party Words team setup with animal mascots',
          caption: 'Pick your team mascot',
          mascot: catMascot,
        },
        {
          src: en4,
          alt: 'Party Words word set category selector',
          caption: 'Pick a word deck',
          mascot: foxMascot,
        },
        {
          src: en7,
          alt: 'Party Words live round timer screen',
          caption: 'Beat the countdown',
          mascot: frogMascot,
        },
      ],
)
</script>

<style scoped lang="scss">
.screenshots {
  padding-block: var(--section-space);
  background: var(--color-surface-soft);
  border-block: var(--border-comic);
}

.screenshots__header {
  max-inline-size: 46rem;
}

.screenshots__title {
  margin-top: var(--space-s);
  font-size: var(--text-title);
}

.screenshots__grid {
  margin-top: var(--space-xl);
  display: grid;
  gap: var(--space-m);
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
}

.shot-card {
  margin: 0;
  padding: var(--space-xs);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);

  > img {
    width: 100%;
    height: auto;
    border-radius: var(--radius-s);
    border: 2px solid var(--color-border);
  }
}

.shot-card__caption {
  display: flex;
  align-items: center;
  gap: var(--space-2xs);
  padding: 0.25rem 0.35rem;
  font-family: var(--font-heading);
  font-size: 1.05rem;
}
</style>
