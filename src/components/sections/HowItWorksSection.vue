<template>
  <section class="how-it-works section-shell">
    <div class="how-it-works__header">
      <span class="party-pill">{{ content.steps.eyebrow }}</span>
      <h2 class="how-it-works__title">{{ content.steps.title }}</h2>
      <p class="how-it-works__subtitle">{{ content.steps.subtitle }}</p>
    </div>

    <ol class="steps-grid">
      <li v-for="item in content.steps.items" :key="item.step" class="step-card party-card">
        <span class="step-card__num">{{ item.step }}</span>
        <h3 class="step-card__title">{{ item.title }}</h3>
        <p class="step-card__desc">{{ item.description }}</p>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import type { SiteContent } from '@/content/siteContent'

defineProps<{
  content: SiteContent
}>()
</script>

<style scoped lang="scss">
.how-it-works {
  padding-block: var(--section-space);
}

.how-it-works__header {
  max-inline-size: 46rem;
}

.how-it-works__title {
  margin-top: var(--space-s);
  font-size: var(--text-title);
}

.how-it-works__subtitle {
  margin-top: var(--space-xs);
  color: var(--color-ink-muted);
}

.steps-grid {
  list-style: none;
  margin: var(--space-xl) 0 0;
  padding: 0;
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

.step-card {
  padding: var(--space-l);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.step-card__num {
  display: inline-grid;
  place-items: center;
  inline-size: 2.75rem;
  block-size: 2.75rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xs);
  background: var(--color-yellow);
  font-family: var(--font-heading);
  font-size: 1.25rem;
  box-shadow: 2px 2px 0 var(--color-border);
}

.step-card__title {
  font-size: var(--text-card-title);
}

.step-card__desc {
  color: var(--color-ink-muted);
}
</style>
