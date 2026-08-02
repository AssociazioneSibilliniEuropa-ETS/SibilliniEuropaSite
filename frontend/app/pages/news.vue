<script setup lang="ts">
const { siteContent, locale } = useSiteContent()

const sectionTitle = computed(() => (locale.value === 'it' ? 'News' : 'News'))
const buttonLabel = computed(() => (locale.value === 'it' ? 'Leggi articolo' : 'Read article'))
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">{{ sectionTitle }}</p>
      <h1>{{ sectionTitle }}</h1>
    </section>

    <section class="block-stack">
      <article v-for="item in siteContent.news" :key="item.to" class="list-card">
        <p class="muted">{{ item.date }}</p>
        <h3>{{ item.title }}</h3>
        <a class="btn secondary" :href="item.to" target="_blank" rel="noreferrer">{{ buttonLabel }}</a>
      </article>
    </section>
  </div>
</template>
