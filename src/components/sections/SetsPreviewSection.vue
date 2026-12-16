<template>
  <section class="sets-preview">
    <div class="section-shell">
      <div class="sets-preview__header">
        <span class="party-pill">{{ content.sets.eyebrow }}</span>
        <h2 class="sets-preview__title">{{ content.sets.title }}</h2>
        <p class="sets-preview__subtitle">{{ content.sets.subtitle }}</p>
      </div>

      <div class="sets-grid">
        <article v-for="set in visibleSets" :key="set.id" class="set-card party-card">
          <div class="set-card__top">
            <img :src="setIcons[set.id]" alt="" width="40" height="40" aria-hidden="true" />
            <h3>{{ set.name }}</h3>
          </div>
          <p class="set-card__vibe">{{ set.vibe }}</p>
          <ul class="set-card__examples">
            <li v-for="word in set.examples" :key="word">{{ word }}</li>
          </ul>
        </article>
      </div>

      <div v-if="!showAll && wordSetsUrl" class="sets-preview__footer">
        <a class="sets-preview__cta" :href="wordSetsUrl"> {{ content.sets.ctaLabel }} → </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import actionsIcon from '@/assets/sets/actions.svg'
import animalsIcon from '@/assets/sets/animals.svg'
import artIcon from '@/assets/sets/art.svg'
import filmsIcon from '@/assets/sets/films.svg'
import foodIcon from '@/assets/sets/food.svg'
import geographyIcon from '@/assets/sets/geography.svg'
import jobsIcon from '@/assets/sets/jobs.svg'
import literatureIcon from '@/assets/sets/literature.svg'
import simpsonsIcon from '@/assets/sets/simpsons.svg'
import thingsIcon from '@/assets/sets/things.svg'
import videogamesIcon from '@/assets/sets/videogames.svg'
import type { SiteContent } from '@/content/siteContent'

const props = withDefaults(
  defineProps<{
    content: SiteContent
    showAll?: boolean
    wordSetsUrl?: string
  }>(),
  {
    showAll: false,
    wordSetsUrl: '',
  },
)

const setIcons: Record<string, string> = {
  actions: actionsIcon,
  animals: animalsIcon,
  art: artIcon,
  films: filmsIcon,
  food: foodIcon,
  geography: geographyIcon,
  jobs: jobsIcon,
  literature: literatureIcon,
  simpsons: simpsonsIcon,
  things: thingsIcon,
  videogames: videogamesIcon,
}

const visibleSets = computed(() =>
  props.showAll ? props.content.sets.items : props.content.sets.items.slice(0, 6),
)
</script>

<style scoped lang="scss">
.sets-preview {
  padding-block: var(--section-space);
  background: var(--color-surface-blue);
  border-block: var(--border-comic);
}

.sets-preview__header {
  max-inline-size: 46rem;
}

.sets-preview__title {
  margin-top: var(--space-s);
  font-size: var(--text-title);
}

.sets-preview__subtitle {
  margin-top: var(--space-xs);
  color: var(--color-ink-muted);
}

.sets-grid {
  margin-top: var(--space-xl);
  display: grid;
  gap: var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 40rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 60rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.set-card {
  padding: var(--space-m);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.set-card__top {
  display: flex;
  align-items: center;
  gap: var(--space-xs);

  h3 {
    font-size: var(--text-card-title);
  }
}

.set-card__vibe {
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.set-card__examples {
  list-style: none;
  margin: auto 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  li {
    padding: 0.2rem 0.6rem;
    border: 1.5px solid var(--color-border);
    border-radius: var(--radius-pill);
    background: var(--color-surface-soft);
    font-size: 0.85rem;
    font-weight: 600;
  }
}

.sets-preview__footer {
  margin-top: var(--space-xl);
}

.sets-preview__cta {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--size-control);
  padding: 0.65rem 1.35rem;
  border: var(--border-comic);
  border-radius: var(--radius-s);
  background: var(--color-yellow);
  font-family: var(--font-heading);
  font-size: 1.125rem;
  text-decoration: none;
  box-shadow: var(--shadow-card);
  transition: transform var(--duration-fast) var(--ease-standard);

  &:hover {
    transform: translate(-2px, -2px);
  }
}
</style>
