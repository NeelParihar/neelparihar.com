<template>
  <nav class="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
      <nuxt-link :to="localePath('/')" class="shrink-0" aria-label="Home">
        <TheLogo class="w-auto text-3xl" />
      </nuxt-link>

      <div class="hidden items-center gap-1 md:flex">
        <nuxt-link
          v-for="link in links"
          :key="link.label"
          :exact="link.exact"
          :to="localePath(link.to)"
          class="nav-link rounded-full px-3 py-1.5 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
        >{{ link.label }}</nuxt-link>
        <a
          v-if="$config.buyMeACoffee.enabled"
          :href="$config.buyMeACoffee.url"
          target="_blank"
          rel="noreferrer"
          class="rounded-full px-3 py-1.5 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
        >{{ $t('nav.buyMeACoffee') }}</a>
        <template v-if="$config.firebase.enabled">
          <button v-if="!user" type="button" class="rounded-full px-3 py-1.5 text-sm font-medium text-stone-500 hover:text-stone-900" @click="signInUser">{{ $t('nav.signIn') }}</button>
          <button v-else type="button" class="rounded-full px-3 py-1.5 text-sm font-medium text-stone-500 hover:text-stone-900" @click="signOutUser">{{ $t('nav.signOut') }}</button>
        </template>
        <a v-if="$config.blog.enabled" href="/feed.xml" target="_blank" class="ml-1 p-1.5 text-stone-400 transition-colors hover:text-stone-900" aria-label="RSS feed">
          <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M5 3a1 1 0 000 2c5.523 0 10 4.477 10 10a1 1 0 102 0C17 8.373 11.627 3 5 3z" />
            <path d="M4 9a1 1 0 011-1 7 7 0 017 7 1 1 0 11-2 0 5 5 0 00-5-5 1 1 0 01-1-1zM3 15a2 2 0 114 0 2 2 0 01-4 0z" />
          </svg>
        </a>
      </div>

      <button
        type="button"
        class="-mr-2 inline-flex items-center justify-center rounded-full p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 md:hidden"
        aria-label="Open menu"
        aria-haspopup="true"
        :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
        @click="mobileMenuOpen = true"
      >
        <svg class="h-5 w-5" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </div>

    <transition
      enter-active-class="duration-150 ease-out"
      enter-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="duration-100 ease-in"
      leave-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-show="mobileMenuOpen" class="absolute inset-x-0 top-0 origin-top p-3 md:hidden">
        <div class="rounded-2xl bg-white p-2 shadow-lg ring-1 ring-stone-200" role="menu" aria-label="Main menu">
          <div class="flex items-center justify-between px-3 pt-1">
            <nuxt-link :to="localePath('/')" aria-label="Home" @click.native="mobileMenuOpen = false">
              <TheLogo class="w-auto text-3xl" />
            </nuxt-link>
            <button
              type="button"
              class="-mr-1 inline-flex items-center justify-center rounded-full p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
              aria-label="Close menu"
              @click="mobileMenuOpen = false"
            >
              <svg class="h-5 w-5" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="mt-2 flex flex-col pb-1" @click="mobileMenuOpen = false">
            <nuxt-link
              v-for="link in links"
              :key="link.label"
              :exact="link.exact"
              :to="localePath(link.to)"
              class="nav-link rounded-xl px-3 py-2.5 text-base font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              role="menuitem"
            >{{ link.label }}</nuxt-link>
            <a
              v-if="$config.buyMeACoffee.enabled"
              :href="$config.buyMeACoffee.url"
              target="_blank"
              rel="noreferrer"
              class="rounded-xl px-3 py-2.5 text-base font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              role="menuitem"
            >{{ $t('nav.buyMeACoffee') }}</a>
            <template v-if="$config.firebase.enabled">
              <button v-if="!user" type="button" class="rounded-xl px-3 py-2.5 text-left text-base font-medium text-stone-600 hover:bg-stone-50" role="menuitem" @click="signInUser">{{ $t('nav.signIn') }}</button>
              <button v-else type="button" class="rounded-xl px-3 py-2.5 text-left text-base font-medium text-stone-600 hover:bg-stone-50" role="menuitem" @click="signOutUser">{{ $t('nav.signOut') }}</button>
            </template>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script>
import TheLogo from "~/components/logos/TheLogo";
export default {
  components: {TheLogo},
  computed: {
    links() {
      const c = this.$config
      return [
        { to: '/', label: this.$t('nav.home'), exact: true, show: true },
        { to: '/blog', label: this.$t('nav.blog'), show: c.blog.enabled },
        { to: '/projects', label: this.$t('nav.projects'), show: c.projects.enabled },
        { to: '/uses', label: this.$t('nav.uses'), show: c.uses.enabled },
        { to: '/resume', label: this.$t('nav.resume'), show: c.resume.enabled },
      ].filter((l) => l.show)
    },
    user() {
      return this.$store.state.user
    },
    availableLocales () {
      return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
    }
  },
  data() {
    return {
      mobileMenuOpen: false,
      toastOptions: { duration: 3000, theme: 'bubble' }
    }
  },
  methods: {
    async signInUser() {
      this.mobileMenuOpen = false
      try {
        const user = await this.$store.dispatch('signInUserWithGoogle')
        this.$toast.success(`welcome ${user.displayName.toLowerCase()} 🙌`, this.toastOptions)
      } catch (e) {
        console.error(e)
        this.$toast.error(e.toString(), this.toastOptions)
      }
    },
    signOutUser() {
      this.mobileMenuOpen = false
      this.$store.dispatch('signOut')
      this.$toast.show('see you next time 👋', this.toastOptions)
    }
  },
}
</script>

<style scoped>
.nav-link.nuxt-link-active {
  @apply text-stone-900;
}
</style>
