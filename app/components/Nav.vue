<script setup lang="ts">
import logo from '~/assets/images/logos/eusebia.png'

const open = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => (open.value = false),
)
</script>

<template>
  <header class="sticky top-0 z-30 bg-ink text-white">
    <div class="wrap flex h-[72px] items-center gap-6 md:h-24">
      <NuxtLink
        to="/"
        class="flex shrink-0 items-center gap-3"
        aria-label="Triatlón Aguaverde, inicio"
      >
        <img :src="logo" alt="" width="68" height="68" class="size-12 md:size-[68px]" />
        <span class="font-display text-xl leading-[0.95] font-extrabold uppercase md:text-[26px]">
          Triatlón<br />Aguaverde
        </span>
      </NuxtLink>

      <nav class="ml-auto hidden items-center gap-8 lg:flex" aria-label="Principal">
        <NuxtLink v-for="link in NAV_LINKS" :key="link.to" :to="link.to" class="nav-link">
          {{ link.label }}
        </NuxtLink>
        <a :href="FORO_URL" target="_blank" rel="noopener" class="nav-link">Foro</a>
        <NuxtLink :to="HAZTE_SOCIO" class="btn-primary px-6 py-4 text-base">Hazte socio</NuxtLink>
      </nav>

      <button
        type="button"
        class="ml-auto rounded border-2 border-white px-3 py-1.5 text-sm font-bold lg:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open = !open"
      >
        {{ open ? 'Cerrar' : 'Menú' }}
      </button>
    </div>

    <nav
      v-show="open"
      id="mobile-menu"
      class="wrap flex flex-col gap-1 border-t border-white/10 pb-6 lg:hidden"
      aria-label="Principal"
    >
      <NuxtLink
        v-for="link in NAV_LINKS"
        :key="link.to"
        :to="link.to"
        class="border-b border-white/10 py-3 text-lg font-semibold"
      >
        {{ link.label }}
      </NuxtLink>
      <a
        :href="FORO_URL"
        target="_blank"
        rel="noopener"
        class="border-b border-white/10 py-3 text-lg font-semibold"
        >Foro</a
      >
      <NuxtLink :to="HAZTE_SOCIO" class="btn-primary mt-4">Hazte socio</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.nav-link {
  @apply relative py-2 text-lg font-semibold text-white/95 hover:text-lavanda;
}

/* Lavender underline on the current section */
.nav-link.router-link-active::after {
  content: '';
  @apply absolute inset-x-0 -bottom-1 h-[3px] rounded bg-lavanda;
}
</style>
