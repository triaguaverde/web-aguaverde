<script setup lang="ts">
import ciclista from '~/assets/images/ciclista.jpg'

usePageSeo({
  title: 'El club',
  description:
    'Club Triatlón Aguaverde: qué ofrecemos, cuotas para hacerse socio y respuestas a las preguntas más frecuentes.',
})

const [{ data: club }, { data: faq }] = await Promise.all([
  useAsyncData('club', () => queryCollection('club').first()),
  useAsyncData('faq', () => queryCollection('paginas').order('orden', 'ASC').all()),
])

useJsonLd(() =>
  faq.value?.length
    ? {
        '@type': 'FAQPage',
        mainEntity: faq.value.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: { '@type': 'Answer', text: markdownToText(f.rawbody) },
        })),
      }
    : null,
)

// Yearly membership fees first, then the optional monthly training plans
const cuotaGroups = computed(() => {
  const cuotas = club.value?.cuotas ?? []
  const anual = cuotas.filter((c) => /año/i.test(c.precio))
  const mensual = cuotas.filter((c) => !/año/i.test(c.precio))
  return [
    { label: 'Cuota anual de socio', items: anual },
    { label: 'Planes de entrenamiento (opcional, al mes)', items: mensual },
  ].filter((g) => g.items.length)
})

// Old links (/natacion → /info#natacion) open their answer
const opened = ref<Set<string>>(new Set(['natacion', 'carrera']))
onMounted(() => {
  const id = location.hash.slice(1)
  if (id && faq.value?.some((f) => f.pagina === id)) {
    opened.value = new Set([...opened.value, id])
    nextTick(() => document.getElementById(id)?.scrollIntoView())
  }
})
</script>

<template>
  <div>
    <section class="bg-paper">
      <div class="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:gap-20 md:py-24">
        <div>
          <h1 class="display text-7xl md:text-[140px]">El club</h1>
          <p class="mt-8 max-w-2xl text-lg md:text-[22px] md:leading-relaxed">{{ club?.intro }}</p>
        </div>
        <img :src="ciclista" alt="Triatleta de Aguaverde en bicicleta" class="w-full" />
      </div>
    </section>

    <section v-if="club?.ofrecemos.length" class="bg-rana text-white">
      <div class="wrap grid gap-10 py-16 md:grid-cols-[38%_1fr] md:py-24">
        <h2 class="display text-5xl md:text-7xl">Qué ofrecemos</h2>
        <ul data-stagger class="grid gap-x-12 md:grid-cols-2">
          <li
            v-for="item in club.ofrecemos"
            :key="item"
            class="border-t border-white/30 py-6 text-xl font-semibold md:text-2xl"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </section>

    <section id="hazte-socio" class="scroll-mt-24 py-16 md:py-28">
      <div class="wrap">
        <h2 class="display text-5xl md:text-7xl">Hazte socio</h2>
        <p class="mt-4 text-lg text-ink/70 md:text-xl">{{ club?.cuotas_intro }}</p>
        <div v-for="g in cuotaGroups" :key="g.label" class="mt-12">
          <h3 class="text-lg font-semibold tracking-wide text-ink/60 uppercase">{{ g.label }}</h3>
          <div data-stagger class="mt-4 grid gap-6 md:grid-cols-3">
            <div v-for="c in g.items" :key="c.nombre" class="bg-paper p-8 md:p-10">
              <h4 class="text-2xl font-bold">{{ c.nombre }}</h4>
              <p class="mt-4">
                <span
                  v-if="/^desde\s/i.test(c.precio)"
                  class="block text-lg font-semibold text-ink/60"
                  >desde</span
                >
                <span class="display block text-5xl md:text-[64px]">{{
                  c.precio.replace(/^desde\s+/i, '')
                }}</span>
              </p>
              <p class="mt-5 text-ink/70">{{ c.detalle }}</p>
            </div>
          </div>
        </div>
        <a :href="WHATSAPP_URL" target="_blank" rel="noopener" class="btn-primary mt-10"
          >Escríbenos por WhatsApp</a
        >
      </div>
    </section>

    <section v-if="faq?.length" class="bg-paper py-16 md:py-28">
      <div class="wrap grid gap-10 md:grid-cols-[38%_1fr]">
        <h2 class="display text-5xl md:text-7xl">Lo que todo el mundo pregunta</h2>
        <div>
          <details
            v-for="item in faq"
            :id="item.pagina"
            :key="item.id"
            :open="opened.has(item.pagina)"
            class="group scroll-mt-28 border-t border-ink/15 py-6"
          >
            <summary
              class="flex cursor-pointer list-none items-center gap-3 text-2xl font-bold [&::-webkit-details-marker]:hidden"
            >
              <span class="text-base transition-transform group-open:rotate-90" aria-hidden="true"
                >▶</span
              >
              {{ item.pregunta }}
            </summary>
            <ContentRenderer :value="item" class="prose-av mt-4" />
          </details>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
