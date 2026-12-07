<template>
  <section class="mx-auto max-w-3xl px-5 pt-16 sm:pt-24">
    <img
      :src="$config.image"
      :alt="$config.name"
      class="h-16 w-16 rounded-full bg-stone-100 object-cover ring-1 ring-stone-200"
    />
    <h1 class="mt-8 text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl sm:leading-tight">
      {{ $t('hero.headline') }}
    </h1>
    <p class="mt-6 text-base leading-7 text-stone-600 sm:text-lg sm:leading-8">
      {{ $t('hero.description') }}
    </p>

    <div class="mt-8 flex items-center gap-6 text-stone-500">
      <a
        v-for="link in socialLinks"
        :key="link.label"
        :href="link.href"
        target="_blank"
        rel="noreferrer"
        :aria-label="link.label"
        class="transition-colors hover:text-stone-900"
      >
        <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path :d="link.icon" />
        </svg>
      </a>
      <a
        v-if="$config.email"
        :href="`mailto:${$config.email}`"
        aria-label="Email"
        class="transition-colors hover:text-stone-900"
      >
        <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 6 8.5 7 8.5-7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </div>
  </section>
</template>

<script>
const ICONS = {
  x: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z',
  instagram: 'M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.22-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.5.01-4.74.07-2.32.1-3.4 1.2-3.5 3.5C3.71 8.8 3.7 9.17 3.7 12s.01 3.2.07 4.43c.1 2.3 1.18 3.4 3.5 3.5 1.24.06 1.6.07 4.74.07s3.5-.01 4.74-.07c2.32-.1 3.4-1.2 3.5-3.5.06-1.23.07-1.6.07-4.43s-.01-3.2-.07-4.43c-.1-2.3-1.18-3.4-3.5-3.5C15.5 4.01 15.15 4 12 4Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.14-3.16a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z',
  github: 'M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86l-.01 2.75c0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.02C22 6.48 17.52 2 12 2Z',
  linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
}

export default {
  computed: {
    socialLinks() {
      const s = this.$config.social || {}
      return [
        s.twitter && { label: 'X', href: `https://x.com/${s.twitter}`, icon: ICONS.x },
        s.instagram && { label: 'Instagram', href: `https://instagram.com/${s.instagram}`, icon: ICONS.instagram },
        s.github && { label: 'GitHub', href: `https://github.com/${s.github}`, icon: ICONS.github },
        s.linkedin && { label: 'LinkedIn', href: `https://linkedin.com/in/${s.linkedin}`, icon: ICONS.linkedin },
      ].filter(Boolean)
    },
  },
}
</script>
