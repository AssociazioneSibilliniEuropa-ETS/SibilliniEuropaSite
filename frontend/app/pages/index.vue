<script setup lang="ts">
const { t, siteContent, locale } = useSiteContent()

const latestNews = computed(() => siteContent.news.slice(0, 3))
</script>

<template>
  <div class="page-shell">
    <section class="shell page-hero">
      <p class="kicker">{{ t(siteContent.hero.kicker) }}</p>
      <h1>{{ t(siteContent.hero.title) }}</h1>
      <p class="hero-subtitle">{{ t(siteContent.hero.subtitle) }}</p>
      <div class="cta-row">
        <NuxtLink class="btn primary" :to="siteContent.hero.primaryCta.to">
          {{ t(siteContent.hero.primaryCta.label) }}
        </NuxtLink>
        <NuxtLink class="btn secondary" :to="siteContent.hero.secondaryCta.to">
          {{ t(siteContent.hero.secondaryCta.label) }}
        </NuxtLink>
      </div>
    </section>

    <section class="shell section-grid">
      <article v-for="section in siteContent.homeSections" :key="section.title.it" class="panel">
        <h3>{{ t(section.title) }}</h3>
        <p>{{ t(section.body) }}</p>
        <NuxtLink v-if="section.cta" class="btn secondary" :to="section.cta.to">
          {{ t(section.cta.label) }}
        </NuxtLink>
      </article>
    </section>

    <section class="shell section-gap">
      <div class="panel">
        <h2>{{ locale === 'it' ? 'News in evidenza' : 'Featured news' }}</h2>
        <div class="block-stack stack-gap">
          <article v-for="item in latestNews" :key="item.to" class="list-card">
            <p class="muted">{{ item.date }}</p>
            <h3>{{ item.title }}</h3>
            <a class="btn secondary" :href="item.to" target="_blank" rel="noreferrer">
              {{ locale === 'it' ? 'Apri articolo' : 'Open article' }}
            </a>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
