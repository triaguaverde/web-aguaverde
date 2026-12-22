<script setup lang="ts">
import logo from '~/assets/images/logos/eusebia.png'
</script>

<template>
  <footer class="bg-ink text-white">
    <div class="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
      <div>
        <img
          :src="logo"
          alt="Triatlón Aguaverde"
          width="116"
          height="116"
          class="w-24 md:w-[116px]"
        />
        <p class="mt-6 text-white/80">Tu club de triatlón en Madrid.<br />En activo desde 2004.</p>
      </div>
      <nav aria-label="Secciones" class="grid grid-cols-2 gap-x-6 gap-y-4 md:contents">
        <ul class="space-y-5">
          <li><NuxtLink to="/info" class="hover:text-lavanda">El club</NuxtLink></li>
          <li><NuxtLink to="/blog" class="hover:text-lavanda">Noticias</NuxtLink></li>
          <li><NuxtLink to="/mujer" class="hover:text-lavanda">Mujer</NuxtLink></li>
          <li><NuxtLink to="/cal" class="hover:text-lavanda">Calendario</NuxtLink></li>
        </ul>
        <ul class="space-y-5">
          <li v-for="s in SOCIAL" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener" class="hover:text-lavanda">{{
              s.label
            }}</a>
          </li>
        </ul>
      </nav>
      <ul class="space-y-5 text-lavanda">
        <li>
          <a :href="`mailto:${CONTACT_EMAIL}`" class="break-all hover:text-white">{{
            CONTACT_EMAIL
          }}</a>
        </li>
        <li>
          <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="hover:text-white">{{
            WHATSAPP_NUMBER
          }}</a>
        </li>
        <li>
          <a :href="FORO_URL" target="_blank" rel="noopener" class="hover:text-white"
            >Foro del club</a
          >
        </li>
      </ul>
    </div>
    <div class="wrap">
      <p class="border-t border-white/15 py-6 text-sm text-white/75">
        Hecho por
        <a
          href="https://x.com/manuelregidor"
          target="_blank"
          rel="noopener"
          class="hover:text-white"
          >Manuel Regidor</a
        >
        y
        <a
          href="https://www.linkedin.com/in/daniela-quesada-a79708a7/"
          target="_blank"
          rel="noopener"
          class="hover:text-white"
          >Daniela Quesada</a
        >
      </p>
    </div>
  </footer>
</template>
