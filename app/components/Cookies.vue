<script setup lang="ts">
const STORAGE_KEY = 'av-cookies'
const visible = ref(false)

onMounted(() => {
  visible.value = !localStorage.getItem(STORAGE_KEY)
})

function accept() {
  localStorage.setItem(STORAGE_KEY, 'true')
  visible.value = false
}
</script>

<template>
  <div
    v-if="visible"
    role="region"
    aria-label="Aviso de cookies"
    class="fixed inset-x-0 bottom-0 z-40 border-t-4 border-rana-light bg-ink text-white"
  >
    <div class="wrap flex flex-col gap-4 py-5 md:flex-row md:items-center md:gap-10">
      <div class="text-sm md:text-base">
        <p class="font-bold text-lavanda">
          Los triatletas nos comemos las cookies, pero aquí tienes que aceptarlas.
        </p>
        <p class="text-white/80">
          Esta página web utiliza cookies para analizar de forma anónima y estadística el uso que
          haces de la web, mejorar los contenidos y tu experiencia de navegación.
        </p>
      </div>
      <button type="button" class="btn-primary shrink-0 py-3" @click="accept">Aceptar</button>
    </div>
  </div>
</template>
