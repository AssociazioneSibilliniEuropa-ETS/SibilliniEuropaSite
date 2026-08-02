<script setup lang="ts">
const { t, siteContent, locale } = useSiteContent()
</script>

<template>
  <div class="page-shell shell">
    <section class="page-hero">
      <p class="kicker">{{ locale === 'it' ? 'Contatti' : 'Contacts' }}</p>
      <h1>{{ t(siteContent.contacts.heading) }}</h1>
    </section>

    <section class="section-grid">
      <article class="panel">
        <h3>{{ locale === 'it' ? 'Email' : 'Email' }}</h3>
        <p><a :href="`mailto:${siteContent.contacts.email}`">{{ siteContent.contacts.email }}</a></p>
      </article>

      <article class="panel">
        <h3>{{ t(siteContent.footer.socialTitle) }}</h3>
        <ul class="flat-list">
          <li v-for="social in siteContent.contacts.social" :key="social.label">
            <a :href="social.to" target="_blank" rel="noreferrer">{{ social.label }}</a>
          </li>
        </ul>
      </article>
    </section>

    <section class="panel section-gap">
      <h2>{{ locale === 'it' ? 'Richiedi informazioni' : 'Request information' }}</h2>
      <p class="muted">{{ t(siteContent.contacts.formNote) }}</p>
      <form class="form-grid" @submit.prevent>
        <label>
          {{ locale === 'it' ? 'Nome' : 'First name' }}
          <input type="text" name="firstName" />
        </label>
        <label>
          {{ locale === 'it' ? 'Cognome' : 'Last name' }}
          <input type="text" name="lastName" />
        </label>
        <label>
          Email
          <input type="email" name="email" />
        </label>
        <label>
          {{ locale === 'it' ? 'Telefono' : 'Phone' }}
          <input type="tel" name="phone" />
        </label>
        <label class="full">
          {{ locale === 'it' ? 'Oggetto' : 'Subject' }}
          <input type="text" name="subject" />
        </label>
        <label class="full">
          {{ locale === 'it' ? 'Messaggio' : 'Message' }}
          <textarea rows="5" name="message" />
        </label>
        <p class="full muted">{{ t(siteContent.contacts.privacyNote) }}</p>
        <button class="btn primary full" type="submit">
          {{ locale === 'it' ? 'Invia' : 'Send' }}
        </button>
      </form>
    </section>
  </div>
</template>
