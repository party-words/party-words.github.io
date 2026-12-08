<template>
  <div class="lang-switcher">
    <label class="lang-switcher__label" :for="selectId">{{ label }}</label>
    <select
      :id="selectId"
      class="lang-switcher__select"
      :value="locale"
      :aria-label="label"
      @change="onChange"
    >
      <option value="en">EN</option>
      <option value="es">ES</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import type { SiteLocale } from '@/config/routes'

const props = withDefaults(
  defineProps<{
    locale: SiteLocale
    label: string
    selectId?: string
  }>(),
  {
    selectId: 'site-language-select',
  },
)

const emit = defineEmits<{
  change: [locale: SiteLocale]
}>()

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  const nextLocale: SiteLocale = target.value === 'es' ? 'es' : 'en'
  if (nextLocale !== props.locale) {
    emit('change', nextLocale)
  }
}
</script>

<style scoped lang="scss">
.lang-switcher {
  display: inline-flex;
  align-items: center;
}

.lang-switcher__label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.lang-switcher__select {
  min-block-size: var(--size-control);
  min-inline-size: var(--size-control);
  padding: 0 0.75rem;
  border: var(--border-comic);
  border-radius: var(--radius-xs);
  background: var(--color-surface);
  color: var(--color-ink);
  font-family: var(--font-heading);
  font-size: var(--text-small);
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--color-border);
}
</style>
