<script setup lang="ts">
import chicas from '~/assets/images/chicas.jpg'

usePageSeo({
  title: 'Triatlón en femenino',
  description:
    'Triatlón en femenino: entrena y compite con las chicas del Club Triatlón Aguaverde, sea cual sea tu edad y tu nivel.',
})

const preguntas = [
  '¿Te da cosa entrenar sola?',
  '¿Has debutado ya y buscas un club?',
  '¿Necesitas nuevos retos?',
]
</script>

<template>
  <div>
    <section class="grid bg-rana text-white md:grid-cols-2">
      <div class="order-2 flex flex-col justify-center px-5 py-14 md:order-1 md:px-[9%] md:py-24">
        <h1 class="display text-6xl md:text-[124px]">Triatlón en femenino</h1>
        <p class="mt-8 max-w-xl text-lg md:text-[22px] md:leading-relaxed">
          Sea cual sea tu edad, y sea cual sea tu nivel, Aguaverde es el club que estabas buscando.
        </p>
        <NuxtLink :to="HAZTE_SOCIO" class="btn-light mt-8 self-start"
          >Entrena con nosotras</NuxtLink
        >
      </div>
      <img
        :src="chicas"
        alt="Triatletas de Aguaverde cruzando la meta juntas"
        class="order-1 size-full max-h-[860px] object-cover md:order-2"
      />
    </section>

    <section class="bg-paper py-16 md:py-28">
      <div class="wrap grid gap-10 md:grid-cols-3 md:gap-8">
        <p
          v-for="q in preguntas"
          :key="q"
          class="display border-t-2 border-ink pt-8 text-4xl md:text-5xl"
        >
          {{ q }}
        </p>
      </div>
    </section>

    <section class="py-16 md:py-28">
      <div class="wrap grid gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <h2 class="display text-5xl md:text-7xl">Que nadie se<br />quede fuera</h2>
          <p class="mt-6 max-w-2xl text-lg text-ink/70 md:text-xl md:leading-relaxed">
            Hacemos entrenamientos y quedadas para todos los niveles. Y nos verás siempre en todas
            las competiciones, haciendo club y animándonos unas a otras, desde las que pelean por un
            hueco en el podio a las que han entrenado duro para acabar la prueba.
          </p>
        </div>
        <div>
          <h2 class="display text-5xl md:text-7xl">Solas o en equipo</h2>
          <p class="mt-6 max-w-2xl text-lg text-ink/70 md:text-xl md:leading-relaxed">
            Competiciones individuales y por equipos, Campeonatos Regionales y Campeonatos de
            España. ¡Ven a entrenar y competir con nosotras!
          </p>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
