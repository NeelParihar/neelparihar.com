<template>
  <section class="mx-auto mt-24 max-w-3xl px-5">
    <h2 class="text-2xl font-semibold tracking-tight text-stone-900">{{ $t('home.toolboxHeader') }}</h2>
    <dl class="mt-8 divide-y divide-stone-200 border-y border-stone-200">
      <div
        v-for="row in $config.skills.meta"
        :key="row.group"
        class="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6"
      >
        <dt class="shrink-0 text-sm font-medium text-stone-900 sm:w-36">{{ row.group }}</dt>
        <dd class="text-sm leading-6 text-stone-600">{{ row.items.join(', ') }}</dd>
      </div>
    </dl>
  </section>
</template>

<script>
export default {}
</script>
