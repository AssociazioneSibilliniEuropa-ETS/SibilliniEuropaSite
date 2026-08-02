<script setup lang="ts">
const { t, siteContent, locale } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">Summer School</p>
      <h1>Summer School</h1>
      <p class="hero-subtitle">
        {{
          locale === 'it'
            ? 'Sezione organizzata come nel sito attuale: New Edition, Programme, Comitato Scientifico, Previous Editions, FAQ.'
            : 'Section aligned with the current website: New Edition, Programme, Scientific Committee, Previous Editions, FAQ.'
        }}
      </p>
    </section>

    <section class="section-grid">
      <article v-for="block in siteContent.summerSchool.blocks" :key="block.title.it" class="panel">
        <h3>{{ t(block.title) }}</h3>
        <NuxtLink class="btn secondary" :to="block.to">
          {{ locale === 'it' ? 'Scopri di piu' : 'Find out more' }}
        </NuxtLink>
      </article>
    </section>
  </div>
</template>
