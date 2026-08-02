<script setup lang="ts">
const { t, siteContent, locale } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">Itinerant School</p>
      <h1>Itinerant School</h1>
      <p class="hero-subtitle">
        {{
          locale === 'it'
            ? 'Pagina con overview, programma, edizioni precedenti e modalita di iscrizione in linea con la struttura attuale.'
            : 'Page with overview, programme, previous editions and subscription details, aligned with the current structure.'
        }}
      </p>
    </section>

    <section class="section-grid">
      <article v-for="block in siteContent.itinerantSchool.blocks" :key="block.title.it" class="panel">
        <h3>{{ t(block.title) }}</h3>
        <NuxtLink class="btn secondary" :to="block.to">
          {{ locale === 'it' ? 'Scopri di piu' : 'Find out more' }}
        </NuxtLink>
      </article>
    </section>
  </div>
</template>
