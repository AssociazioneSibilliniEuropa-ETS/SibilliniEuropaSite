<script setup lang="ts">
const { t, siteContent } = useSiteContent()
const { locale, setLocale } = useSiteLocale()

const year = new Date().getFullYear()
</script>

<template>
  <div class="site-root">
    <header class="site-header">
      <div class="shell header-row">
        <NuxtLink class="brand" to="/">
          <span class="brand-mark" aria-hidden="true">SE</span>
          <span class="brand-copy">
            <strong>{{ siteContent.brand.name }}</strong>
            <small>{{ t(siteContent.brand.tagline) }}</small>
          </span>
        </NuxtLink>

        <div class="header-actions">
          <label class="locale-switch" for="locale-picker">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm7.9 9h-3.07a15.6 15.6 0 0 0-1.38-5A8.06 8.06 0 0 1 19.9 11ZM12 4.04c.85.95 2 3.1 2.74 6H9.26C10 7.14 11.15 4.99 12 4.04ZM4.1 13h3.07a15.6 15.6 0 0 0 1.38 5A8.06 8.06 0 0 1 4.1 13Zm3.07-2H4.1a8.06 8.06 0 0 1 4.45-5a15.6 15.6 0 0 0-1.38 5Zm1.06 0a13.42 13.42 0 0 1 1.58-5h4.38a13.42 13.42 0 0 1 1.58 5Zm5.96 2a13.42 13.42 0 0 1-1.58 5H9.81a13.42 13.42 0 0 1-1.58-5Zm.26 5a15.6 15.6 0 0 0 1.38-5h3.07a8.06 8.06 0 0 1-4.45 5ZM12 19.96c-.85-.95-2-3.1-2.74-6h5.48c-.74 2.9-1.89 5.05-2.74 6Z"
              />
            </svg>
            <span class="sr-only">Language</span>
            <select
              id="locale-picker"
              :value="locale"
              @change="setLocale(($event.target as HTMLSelectElement).value as 'it' | 'en')"
            >
              <option value="it">IT</option>
              <option value="en">EN</option>
            </select>
          </label>
        </div>
      </div>

      <nav class="shell top-nav" aria-label="Main navigation">
        <NuxtLink
          v-for="item in siteContent.menu"
          :key="item.to + item.label.it"
          :to="item.to"
          class="nav-link"
          active-class="is-active"
        >
          {{ t(item.label) }}
        </NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="site-footer">
      <div class="shell footer-grid">
        <div>
          <h3>{{ t(siteContent.brand.tagline) }}</h3>
          <p>{{ siteContent.brand.name }}</p>
        </div>

        <div>
          <h4>{{ t(siteContent.footer.socialTitle) }}</h4>
          <ul class="flat-list">
            <li v-for="social in siteContent.contacts.social" :key="social.label">
              <a :href="social.to" target="_blank" rel="noreferrer">{{ social.label }}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>{{ locale === 'it' ? 'Link legali' : 'Legal links' }}</h4>
          <ul class="flat-list">
            <li v-for="item in siteContent.footer.legalLinks" :key="item.to">
              <NuxtLink :to="item.to">{{ t(item.label) }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <p class="copyright">
        © 2012 - {{ year }} | {{ siteContent.brand.name }}
      </p>
    </footer>
  </div>
</template>
