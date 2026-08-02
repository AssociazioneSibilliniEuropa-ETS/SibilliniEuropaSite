<script setup lang="ts">
const { locale } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">Join Us</p>
      <h1>{{ locale === 'it' ? 'Entra a far parte del nostro team' : 'Join our team' }}</h1>
      <p class="hero-subtitle">
        {{
          locale === 'it'
            ? 'Scrivici per partecipare ai progetti formativi e alle attivita dell\'associazione.'
            : 'Write to us to take part in educational projects and association activities.'
        }}
      </p>
      <NuxtLink class="btn primary" to="/contatti">
        {{ locale === 'it' ? 'Contattaci' : 'Contact us' }}
      </NuxtLink>
    </section>
  </div>
</template>
