<script setup lang="ts">
const { siteContent, locale } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">Gallery</p>
      <h1>Gallery</h1>
      <p class="hero-subtitle">
        {{ locale === 'it' ? 'Archivio per edizione' : 'Edition archive' }}
      </p>
    </section>

    <section class="section-grid">
      <article v-for="edition in siteContent.gallery.editions" :key="edition" class="panel">
        <h3>{{ edition }} Edition</h3>
        <p class="muted">
          {{
            locale === 'it'
              ? 'Inserire qui immagini e racconti dell\'edizione.'
              : 'Insert images and stories from this edition here.'
          }}
        </p>
      </article>
    </section>
  </div>
</template>
