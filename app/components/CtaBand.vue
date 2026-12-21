<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'morado' | 'rana' }>(), { variant: 'morado' })
</script>

<template>
  <section :class="variant === 'rana' ? 'bg-rana' : 'bg-morado'" class="text-white">
    <div
      class="wrap flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-24"
    >
      <h2 class="display text-5xl md:text-[96px]">Ven a entrenar<br />con nosotros</h2>
      <div class="flex flex-col gap-4 sm:flex-row">
        <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="btn-light"
          >WhatsApp {{ WHATSAPP_NUMBER }}</a
        >
        <NuxtLink :to="HAZTE_SOCIO" class="btn-outline">Hazte socio</NuxtLink>
      </div>
    </div>
  </section>
</template>
