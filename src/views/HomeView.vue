<template>
  <PageShell :locale="locale" current-page="home">
    <main id="main-content" class="section-shell" style="padding-block: 3rem">
      <div class="party-card" style="padding: 2rem">
        <span class="party-pill">{{
          locale === 'es' ? 'Gratis en iOS y Android' : 'Free on iOS & Android'
        }}</span>
        <h1 style="margin-top: 1rem; font-size: var(--text-display)">
          {{
            locale === 'es'
              ? 'Party Words — Juego de Mímica, Dibujo y Charadas'
              : 'Party Words — Free Charades, Drawing & Miming Game'
          }}
        </h1>
        <p style="margin-top: 1rem; max-width: 60ch">
          {{
            locale === 'es'
              ? 'Reúne a tus amigos o familia, forma equipos y demuestra si dibujas mejor que un niño de tres años o si tu mímica merece un Goya.'
              : 'Gather your friends and family, split into teams, and find out who draws like a toddler and who deserves an Oscar for dramatic miming.'
          }}
        </p>
      </div>
    </main>
  </PageShell>
</template>

<script setup lang="ts">
import PageShell from '@/components/layout/PageShell.vue'
import type { SiteLocale } from '@/config/routes'

defineProps<{
  locale: SiteLocale
}>()
</script>
