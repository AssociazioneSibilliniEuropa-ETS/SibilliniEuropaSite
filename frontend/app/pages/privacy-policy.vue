<script setup lang="ts">
const { t, siteContent } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">Legal</p>
      <h1>{{ t(siteContent.legal.privacy.title) }}</h1>
    </section>

    <section class="panel">
      <p v-for="paragraph in siteContent.legal.privacy.paragraphs" :key="paragraph.it">{{ t(paragraph) }}</p>
    </section>
  </div>
</template>
