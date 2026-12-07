<template>
  <section class="mx-auto mt-24 max-w-3xl px-5">
    <div class="rounded-2xl border border-stone-200 p-6 sm:p-8">
      <h2 class="flex items-center gap-3 text-base font-semibold text-stone-900">
        <svg class="h-5 w-5 text-stone-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" stroke-linecap="round" />
        </svg>
        {{ $t('home.workHeader') }}
      </h2>

      <ol class="mt-8 space-y-8">
        <li v-for="job in $config.work.meta" :key="job.name" class="flex gap-4">
          <a
            :href="job.url"
            target="_blank"
            rel="noreferrer"
            :aria-label="job.name"
            class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-stone-200"
          >
            <img
              v-if="job.logo"
              :src="job.logo"
              alt=""
              class="h-full w-full object-contain p-1"
            />
            <span v-else class="text-lg font-bold text-stone-800">{{ job.name.charAt(0) }}</span>
          </a>
          <div class="min-w-0 flex-1">
            <a :href="job.url" target="_blank" rel="noreferrer" class="font-medium text-stone-900 hover:underline">{{ job.name }}</a>
            <dl class="mt-1 space-y-0.5">
              <div
                v-for="role in job.roles"
                :key="role.title + role.period"
                class="flex flex-col text-sm text-stone-500 sm:flex-row sm:justify-between sm:gap-4"
              >
                <dt>{{ role.title }}</dt>
                <dd class="tabular-nums">{{ role.period }}</dd>
              </div>
            </dl>
            <p v-if="job.note" class="mt-1 text-sm text-stone-500">{{ job.note }}</p>
          </div>
        </li>
      </ol>

      <a
        v-if="$config.resume.enabled"
        :href="$config.resume.pdfUrl"
        target="_blank"
        rel="noreferrer"
        class="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-stone-100 px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200"
      >
        {{ $t('home.downloadCv') }}
        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M10 3a.75.75 0 0 1 .75.75v8.69l2.72-2.72a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 1 1 1.06-1.06l2.72 2.72V3.75A.75.75 0 0 1 10 3Z" clip-rule="evenodd" />
        </svg>
      </a>
    </div>
  </section>
</template>

<script>
export default {}
</script>
