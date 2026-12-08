<template>
  <PageShell :locale="locale" current-page="home">
    <main id="main-content">
      <HeroSection :locale="locale" :content="content" />
      <ModesSection :content="content" />
      <ScreenshotsSection :locale="locale" />
      <HowItWorksSection :content="content" />
      <SetsPreviewSection :content="content" :word-sets-url="PAGE_URLS.wordSets[locale]" />
      <FaqSection :locale="locale" :content="content" />
    </main>
  </PageShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PageShell from '@/components/layout/PageShell.vue'
import FaqSection from '@/components/sections/FaqSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import ModesSection from '@/components/sections/ModesSection.vue'
import ScreenshotsSection from '@/components/sections/ScreenshotsSection.vue'
import SetsPreviewSection from '@/components/sections/SetsPreviewSection.vue'
import { PAGE_URLS, type SiteLocale } from '@/config/routes'
import { SITE_CONTENT } from '@/content/siteContent'

const props = defineProps<{
  locale: SiteLocale
}>()

const content = computed(() => SITE_CONTENT[props.locale])
</script>
