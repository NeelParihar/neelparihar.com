<template>
  <section class="mx-auto mt-24 mb-24 max-w-3xl px-5">
    <h2 class="text-2xl font-semibold tracking-tight text-stone-900">{{ $t('home.kindWordsHeader') }}</h2>
    <p class="mt-3 text-base leading-7 text-stone-600">
      {{ $t('home.kindWordsSubtext') }}
      <a
        v-if="$config.social.linkedin"
        :href="`https://www.linkedin.com/in/${$config.social.linkedin}/details/recommendations/`"
        target="_blank"
        rel="noreferrer"
        class="text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900"
      >LinkedIn</a>.
    </p>

    <ul class="mt-10 space-y-6">
      <li
        v-for="rec in $config.recommendations.meta"
        :key="rec.name"
        class="rounded-2xl border border-stone-200 p-6 sm:p-8"
      >
        <figure>
          <figcaption v-if="rec.relation" class="text-sm text-stone-500">{{ rec.relation }}</figcaption>
          <blockquote class="mt-4 text-base leading-7 text-stone-700">
            <p>{{ rec.content }}</p>
          </blockquote>
          <a
            :href="rec.linkedin"
            target="_blank"
            rel="noreferrer"
            class="group mt-6 flex items-center gap-3"
          >
            <img :src="rec.image" :alt="rec.name" class="h-10 w-10 rounded-full bg-stone-100 object-cover" loading="lazy" />
            <span>
              <span class="block font-medium text-stone-900 group-hover:underline">{{ rec.name }}</span>
              <span class="block text-sm text-stone-500">{{ rec.designation }}</span>
            </span>
          </a>
        </figure>
      </li>
    </ul>
  </section>
</template>

<script>
export default {}
</script>
