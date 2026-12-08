<template>
  <div class="store-badges" role="group" :aria-label="groupLabel">
    <a
      class="store-badges__link"
      :href="playStoreUrl"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="androidLabel"
    >
      <img :src="storeAndroid" :alt="androidLabel" width="256" height="84" decoding="async" />
    </a>

    <a
      class="store-badges__link"
      :href="appStoreUrl"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="iosLabel"
    >
      <img :src="storeIos" :alt="iosLabel" width="256" height="84" decoding="async" />
    </a>
  </div>
</template>

<script setup lang="ts">
import storeAndroid from '@/assets/store_android.avif'
import storeIos from '@/assets/store_ios.avif'

defineProps<{
  playStoreUrl: string
  appStoreUrl: string
  groupLabel: string
  androidLabel: string
  iosLabel: string
}>()
</script>

<style scoped lang="scss">
.store-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-s);
}

.store-badges__link {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--size-control);
  border-radius: var(--radius-xs);
  transition: transform var(--duration-fast) var(--ease-standard);

  img {
    inline-size: auto;
    block-size: 3.125rem;
    max-inline-size: 100%;
  }

  &:hover {
    transform: translateY(-2px);
  }
}
</style>
