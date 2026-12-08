<template>
  <main id="main-content">
    <section>
      <h1>
        {{
          locale === 'es'
            ? 'Party Words — Juego de Mímica, Dibujo y Charadas'
            : 'Party Words — Free Charades, Drawing & Miming Game'
        }}
      </h1>
      <p>
        {{
          locale === 'es'
            ? 'Reúne a tus amigos o familia, forma equipos y demuestra si dibujas mejor que un niño de tres años o si tu mímica merece un Goya.'
            : 'Gather your friends and family, split into teams, and find out who draws like a toddler and who deserves an Oscar for dramatic miming.'
        }}
      </p>
      <p>
        {{
          locale === 'es'
            ? 'Disponible gratis en Android e iOS con decenas de categorías de palabras para cualquier reunión o fiesta.'
            : 'Available free on Android and iOS with dozens of hilarious word sets for game nights, family gatherings, and parties.'
        }}
      </p>
    </section>
  </main>
</template>

<script setup lang="ts">
import type { SiteLocale } from '@/config/routes'

defineProps<{
  locale: SiteLocale
}>()
</script>
