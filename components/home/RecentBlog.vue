<template>
  <section class="mx-auto mt-24 max-w-3xl px-5">
    <div class="flex items-baseline justify-between gap-4">
      <h2 class="text-2xl font-semibold tracking-tight text-stone-900">{{ $t('home.writingHeader') }}</h2>
      <nuxt-link
        :to="localePath('/blog')"
        class="shrink-0 text-sm text-stone-500 transition-colors hover:text-stone-900"
      >{{ $t('home.allWriting') }} &rarr;</nuxt-link>
    </div>

    <ol class="mt-10 space-y-12">
      <li v-for="post in posts" :key="post.slug">
        <article class="group">
          <time :datetime="post.createdAt" class="border-l-2 border-stone-200 pl-3 text-sm text-stone-500">
            {{ formatDate(post.createdAt) }}
          </time>
          <h3 class="mt-3 text-lg font-semibold tracking-tight text-stone-900">
            <nuxt-link :to="localePath(`/blog/${post.slug}`)" class="hover:underline">{{ post.title }}</nuxt-link>
          </h3>
          <p class="mt-2 line-clamp-3 text-base leading-7 text-stone-600">{{ post.description }}</p>
          <nuxt-link
            :to="localePath(`/blog/${post.slug}`)"
            class="mt-3 inline-block text-sm font-medium text-primary"
            :aria-label="`${$t('home.readArticle')}: ${post.title}`"
          >{{ $t('home.readArticle') }} &rsaquo;</nuxt-link>
        </article>
      </li>
    </ol>
  </section>
</template>

<script>
export default {
  props: {
    posts: { type: Array, required: true },
  },
  methods: {
    formatDate(value) {
      return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    },
  },
}
</script>
