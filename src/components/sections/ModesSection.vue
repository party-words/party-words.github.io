<template>
  <section class="modes section-shell">
    <div class="modes__header">
      <span class="party-pill">{{ content.modes.eyebrow }}</span>
      <h2 class="modes__title">{{ content.modes.title }}</h2>
      <p class="modes__subtitle">{{ content.modes.subtitle }}</p>
    </div>

    <div class="modes__grid">
      <article
        v-for="mode in content.modes.items"
        :key="mode.id"
        class="mode-card party-card"
        :class="`mode-card--${mode.id}`"
      >
        <div class="mode-card__icon">
          <img :src="modeIcons[mode.id]" alt="" width="56" height="56" aria-hidden="true" />
        </div>
        <h3 class="mode-card__title">{{ mode.title }}</h3>
        <p class="mode-card__rule">{{ mode.rule }}</p>
        <p class="mode-card__note">{{ mode.funnyNote }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import drawingIcon from '@/assets/modes/drawing.svg'
import gesturesIcon from '@/assets/modes/gestures.svg'
import randomIcon from '@/assets/modes/random.svg'
import type { SiteContent } from '@/content/siteContent'

defineProps<{
  content: SiteContent
}>()

const modeIcons = {
  drawing: drawingIcon,
  gestures: gesturesIcon,
  random: randomIcon,
} as const
</script>

<style scoped lang="scss">
.modes {
  padding-block: var(--section-space);
}

.modes__header {
  max-inline-size: 46rem;
}

.modes__title {
  margin-top: var(--space-s);
  font-size: var(--text-title);
}

.modes__subtitle {
  margin-top: var(--space-xs);
  color: var(--color-ink-muted);
}

.modes__grid {
  margin-top: var(--space-xl);
  display: grid;
  gap: var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.mode-card {
  padding: var(--space-l);
  display: flex;
  flex-direction: column;
  gap: var(--space-s);

  &--drawing {
    background: var(--color-surface-mint);
  }

  &--gestures {
    background: var(--color-surface-coral);
  }

  &--random {
    background: var(--color-surface-yellow);
  }
}

.mode-card__icon {
  width: 4.25rem;
  height: 4.25rem;
  display: grid;
  place-items: center;
  border: var(--border-comic);
  border-radius: var(--radius-s);
  background: var(--color-surface);
  box-shadow: 2px 2px 0 var(--color-border);
}

.mode-card__title {
  font-size: 1.5rem;
}

.mode-card__rule {
  color: var(--color-ink);
}

.mode-card__note {
  margin-top: auto;
  padding-top: var(--space-xs);
  border-top: 2px dashed var(--color-border-subtle);
  color: var(--color-ink-muted);
  font-size: var(--text-small);
  font-weight: 600;
}
</style>
