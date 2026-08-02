<script setup lang="ts">
const { t, siteContent } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">{{ t(siteContent.brand.tagline) }}</p>
      <h1>{{ t(siteContent.about.heading) }}</h1>
      <p class="hero-subtitle">{{ t(siteContent.about.lead) }}</p>
    </section>

    <section class="panel">
      <h2>{{ t(siteContent.about.heading) }}</h2>
      <p>{{ t(siteContent.about.body) }}</p>
    </section>
  </div>
</template>
