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

    <!--
      Endless shelf: the cards drift slowly to the left and can be dragged.
      The list is repeated so the loop never shows a gap; only the first copy
      is exposed to keyboard and screen readers.
    -->
    <div
      ref="viewport"
      class="shelf-viewport -mb-8 mt-2 cursor-grab select-none overflow-x-clip py-12 active:cursor-grabbing"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
      @pointerdown="onPointerDown"
      @click.capture="onClickCapture"
      @focusin="paused = true"
      @focusout="paused = false"
    >
      <ul
        ref="track"
        class="flex w-max gap-6 px-3 sm:gap-9"
        :style="{ transform: `translate3d(${offset}px, 0, 0)` }"
      >
        <li
          v-for="item in items"
          :key="item.key"
          :aria-hidden="item.copy > 0 ? 'true' : null"
          class="shrink-0"
        >
          <nuxt-link
            :to="localePath(`/projects/${item.project.slug}`)"
            :tabindex="item.copy > 0 ? -1 : null"
            draggable="false"
            class="card group flex h-[21rem] w-64 flex-col rounded-2xl p-5 outline-none transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-2 hover:rotate-0 focus-visible:ring-2 focus-visible:ring-primary sm:h-[24rem] sm:w-80 sm:p-6"
            :class="tilts[item.index % tilts.length]"
            :style="{ backgroundColor: tints[item.index % tints.length].bg, color: tints[item.index % tints.length].fg }"
          >
            <div class="flex flex-1 items-center justify-center pb-4">
              <img
                v-if="item.project.logo"
                :src="item.project.logo"
                alt=""
                draggable="false"
                loading="lazy"
                class="h-24 w-24 rounded-2xl object-contain shadow-sm transition-transform duration-300 ease-out group-hover:scale-105 sm:h-28 sm:w-28"
              />
            </div>
            <div class="border-t border-dashed pt-4" style="border-color: rgba(0, 0, 0, 0.12)">
              <h3 class="font-semibold">{{ item.project.title }}</h3>
              <p v-if="item.project.website" class="mt-1 font-mono text-[0.7rem] opacity-60">
                {{ domain(item.project.website) }}
              </p>
              <p class="mt-3 line-clamp-2 text-sm leading-snug opacity-75">{{ item.project.description }}</p>
            </div>
          </nuxt-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
const SPEED = 28 // px per second
const START_DELAY = 1200 // ms before the shelf starts drifting
const DRAG_THRESHOLD = 6 // px moved before a press counts as a drag

export default {
  props: {
    projects: { type: Array, required: true },
  },
  data() {
    return {
      tints: [
        { bg: '#CFE5D8', fg: '#172331' },
        { bg: '#F2D3C8', fg: '#26222B' },
        { bg: '#DCDBF0', fg: '#1E1F33' },
        { bg: '#F1E3BE', fg: '#2A2415' },
      ],
      tilts: ['rotate-2', '-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1', 'rotate-1'],
      copies: 2,
      offset: 0,
      setWidth: 0,
      paused: false,
      hovering: false,
      dragging: false,
      dragMoved: false,
      dragStartX: 0,
      dragStartOffset: 0,
      raf: null,
      lastTime: 0,
      startAt: 0,
      reducedMotion: false,
    }
  },
  computed: {
    items() {
      const out = []
      for (let copy = 0; copy < this.copies; copy++) {
        this.projects.forEach((project, index) => {
          out.push({ key: `${copy}-${project.slug}`, copy, index, project })
        })
      }
      return out
    },
  },
  mounted() {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.measure(true)
    window.addEventListener('resize', this.onResize)
    this.startAt = performance.now() + START_DELAY
    this.raf = requestAnimationFrame(this.tick)
  },
  beforeDestroy() {
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.onResize)
    this.removeDragListeners()
  },
  methods: {
    domain(url) {
      return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    },

    // Width of one full set of cards, and enough copies to always fill the screen.
    async measure(center) {
      const track = this.$refs.track
      const n = this.projects.length
      if (!track || !n) return
      const first = track.children[0]
      const nextSet = track.children[n]
      this.setWidth = nextSet.offsetLeft - first.offsetLeft
      const needed = Math.ceil(this.$refs.viewport.clientWidth / this.setWidth) + 1
      if (needed !== this.copies) {
        this.copies = Math.max(2, needed)
        await this.$nextTick()
      }
      if (center) this.centerSet()
    },

    // Start with the first set centred on screen so the shelf looks balanced on load.
    centerSet() {
      const vw = this.$refs.viewport.clientWidth
      const start = (vw - this.setWidth) / 2
      // A set wider than the screen: centre the middle card instead.
      if (this.setWidth > vw) {
        const track = this.$refs.track
        const mid = track.children[Math.floor(this.projects.length / 2)]
        const midCenter = mid.offsetLeft + mid.offsetWidth / 2
        this.offset = this.wrap(vw / 2 - midCenter)
      } else {
        this.offset = this.wrap(start)
      }
    },

    // Keep offset inside (-setWidth, 0] so the loop is seamless.
    wrap(x) {
      const w = this.setWidth
      if (!w) return x
      let v = x % w
      if (v > 0) v -= w
      return v
    },

    tick(now) {
      const dt = this.lastTime ? Math.min(now - this.lastTime, 64) : 0
      this.lastTime = now
      const moving = !this.reducedMotion && !this.paused && !this.hovering && !this.dragging && now >= this.startAt
      if (moving) this.offset = this.wrap(this.offset - (SPEED * dt) / 1000)
      this.raf = requestAnimationFrame(this.tick)
    },

    onResize() {
      clearTimeout(this.resizeTimer)
      this.resizeTimer = setTimeout(() => this.measure(false), 150)
    },

    onPointerEnter(e) {
      if (e.pointerType === 'mouse') this.hovering = true
    },
    onPointerLeave(e) {
      if (e.pointerType === 'mouse') this.hovering = false
    },

    onPointerDown(e) {
      if (e.button !== 0) return
      this.dragging = true
      this.dragMoved = false
      this.dragStartX = e.clientX
      this.dragStartOffset = this.offset
      window.addEventListener('pointermove', this.onPointerMove)
      window.addEventListener('pointerup', this.onPointerUp)
      window.addEventListener('pointercancel', this.onPointerUp)
    },
    onPointerMove(e) {
      const dx = e.clientX - this.dragStartX
      if (!this.dragMoved && Math.abs(dx) < DRAG_THRESHOLD) return
      this.dragMoved = true
      this.offset = this.wrap(this.dragStartOffset + dx)
    },
    onPointerUp() {
      this.dragging = false
      this.removeDragListeners()
      // Give the user a moment before the shelf starts drifting again.
      this.startAt = performance.now() + 600
    },
    removeDragListeners() {
      window.removeEventListener('pointermove', this.onPointerMove)
      window.removeEventListener('pointerup', this.onPointerUp)
      window.removeEventListener('pointercancel', this.onPointerUp)
    },
    // A drag should not also open the card it ended on.
    onClickCapture(e) {
      if (this.dragMoved) {
        e.preventDefault()
        e.stopPropagation()
        this.dragMoved = false
      }
    },
  },
}
</script>

<style scoped>
/* Vertical page scroll stays native on touch; horizontal swipes drive the shelf. */
.shelf-viewport {
  touch-action: pan-y;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
}

.card {
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.4),
    0 0 0 1px rgb(0 0 0 / 0.05),
    0 2px 4px rgb(0 0 0 / 0.05),
    0 16px 32px -20px rgb(0 0 0 / 0.4);
}
.card:hover {
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.45),
    0 0 0 1px rgb(0 0 0 / 0.07),
    0 3px 6px rgb(0 0 0 / 0.07),
    0 22px 40px -18px rgb(0 0 0 / 0.45);
}
</style>
