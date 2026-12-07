<template>
  <section class="mt-24">
    <div class="mx-auto max-w-3xl px-5">
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-primary">{{ $t('home.shelfKicker') }}</p>
      <div class="mt-2 flex items-baseline justify-between gap-4">
        <h2 class="text-2xl font-semibold tracking-tight text-stone-900">{{ $t('home.shelfHeader') }}</h2>
        <nuxt-link
          :to="localePath('/projects')"
          class="shrink-0 text-sm text-stone-500 transition-colors hover:text-stone-900"
        >{{ $t('home.shelfLink') }} &rarr;</nuxt-link>
      </div>
    </div>

    <!-- Horizontal shelf: lines up with the text column, scrolls past it on the right -->
    <div class="mt-8 overflow-x-auto pb-4 [scrollbar-width:thin]">
      <ul class="flex gap-5 px-5 md:px-[max(1.25rem,calc((100vw-48rem)/2+1.25rem))]">
        <li
          v-for="(project, index) in projects"
          :key="project.slug"
          class="w-64 shrink-0"
        >
          <nuxt-link :to="localePath(`/projects/${project.slug}`)" class="group block">
            <div
              class="flex h-44 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-1"
              :style="{ backgroundColor: tints[index % tints.length] }"
            >
              <img
                v-if="project.logo"
                :src="project.logo"
                :alt="''"
                class="h-20 w-20 rounded-xl object-contain"
                loading="lazy"
              />
            </div>
            <h3 class="mt-4 font-semibold text-stone-900 group-hover:underline">{{ project.title }}</h3>
            <p v-if="project.website" class="mt-0.5 text-xs text-stone-500">{{ domain(project.website) }}</p>
            <p class="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">{{ project.description }}</p>
          </nuxt-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    projects: { type: Array, required: true },
  },
  data() {
    return {
      tints: ['#DCEBE3', '#F2DED3', '#E2E1F1', '#F3E9CF'],
    }
  },
  methods: {
    domain(url) {
      return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    },
  },
}
</script>
