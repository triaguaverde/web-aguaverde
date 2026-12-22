<script setup lang="ts">
import logo from '~/assets/images/logos/eusebia.png'
</script>

<template>
  <section class="bg-morado text-white">
    <div class="wrap grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-28">
      <div>
        <h1 class="display text-6xl md:text-[124px]">Contacta con nosotros</h1>
        <div class="mt-12 border-t-2 border-white/70 pt-8">
          <p class="text-lg font-bold">Manda un WhatsApp</p>
          <a
            :href="WHATSAPP_URL"
            target="_blank"
            rel="noopener"
            class="font-display mt-3 inline-block text-5xl font-extrabold underline decoration-2 underline-offset-8 md:text-7xl"
          >
            {{ WHATSAPP_NUMBER }}
          </a>
        </div>
        <div class="mt-10 border-t-2 border-white/70 pt-8">
          <p class="text-lg font-bold">O escríbenos un correo</p>
          <a
            :href="`mailto:${CONTACT_EMAIL}`"
            class="font-display mt-3 inline-block text-3xl font-extrabold break-all underline decoration-2 underline-offset-8 md:text-6xl"
          >
            {{ CONTACT_EMAIL }}
          </a>
        </div>
      </div>
      <div
        class="mx-auto flex aspect-square w-64 items-center justify-center rounded-full bg-lavanda-light md:w-full md:max-w-[533px]"
      >
        <img :src="logo" alt="" width="330" height="330" class="w-3/5" />
      </div>
    </div>
  </section>
</template>
