<script setup lang="ts">
import equipo from '~/assets/images/running.png'
import chicas from '~/assets/images/chicas.jpg'
import logo from '~/assets/images/logos/eusebia.png'

usePageSeo({ title: '', description: SITE_DESCRIPTION })

const disciplinas = [
  {
    kind: 'agua',
    title: 'Natación',
    text: 'Entrenamientos presenciales en pleno centro de Madrid.',
  },
  {
    kind: 'carretera',
    title: 'Ciclismo',
    text: 'Multitud de salidas entre socios todas las semanas.',
  },
  {
    kind: 'pista',
    title: 'Running',
    text: 'Entrenamientos presenciales en el Retiro, en un grupo con diversos niveles.',
  },
] as const

const [{ data: features }, { data: entrenadores }, { data: posts }, { data: sponsors }] =
  await Promise.all([
    useAsyncData('features', () => queryCollection('features').order('orden', 'ASC').all()),
    useAsyncData('entrenadores', () => queryCollection('entrenadores').order('stem', 'ASC').all()),
    useAsyncData('posts-latest', () =>
      queryCollection('posts').order('stem', 'DESC').limit(3).all(),
    ),
    useAsyncData('patrocinadores', () =>
      queryCollection('patrocinadores').order('stem', 'ASC').all(),
    ),
  ])

function campaignUrl(url: string) {
  try {
    const u = new URL(url)
    u.searchParams.set('utm_source', 'triatlonaguaverde.org')
    u.searchParams.set('utm_medium', 'web')
    u.searchParams.set('utm_campaign', 'sponsor')
    return u.toString()
  } catch {
    return url
  }
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-ink text-white">
      <img
        :src="equipo"
        alt="Socios del Club Triatlón Aguaverde tras un entrenamiento"
        class="h-[340px] w-full object-cover object-center md:absolute md:inset-0 md:h-full"
        fetchpriority="high"
      />
      <div class="relative md:min-h-[956px]">
        <div class="wrap">
          <h1
            class="display py-8 text-5xl md:max-w-[55%] md:py-20 md:text-[140px] md:drop-shadow-sm"
          >
            Tu club de triatlón en Madrid
          </h1>
        </div>
        <div class="bg-ink md:absolute md:right-0 md:bottom-0 md:w-[46%]">
          <div class="px-5 pb-10 md:p-12">
            <p class="max-w-xl text-lg md:text-[22px] md:leading-relaxed">
              Desde 2004 entrenamos y competimos juntos, del supersprint al Ironman. Hay grupo para
              todos los niveles y cuotas asequibles.
            </p>
            <div class="mt-8 flex flex-wrap gap-4">
              <NuxtLink :to="HAZTE_SOCIO" class="btn-primary">Hazte socio</NuxtLink>
              <NuxtLink to="/cal" class="btn-outline">Ver calendario</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Así entrenamos -->
    <section class="bg-paper py-16 md:py-28">
      <div class="wrap">
        <h2 class="display text-4xl md:text-7xl">Así entrenamos cada semana</h2>
        <div data-stagger class="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-0">
          <div v-for="d in disciplinas" :key="d.title">
            <TrainingLine :kind="d.kind" />
            <h3 class="display mt-8 text-4xl md:text-5xl">{{ d.title }}</h3>
            <p class="mt-4 max-w-md text-lg text-ink/70">{{ d.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mucho más que triatlón -->
    <section v-if="features?.length" class="py-16 md:py-28">
      <div class="wrap grid gap-10 md:grid-cols-[38%_1fr]">
        <div>
          <h2 class="display text-4xl md:text-7xl">Mucho más<br />que triatlón</h2>
          <img :src="logo" alt="" width="186" height="200" class="mt-8 w-28 md:w-[186px]" />
        </div>
        <dl class="border-t-2 border-ink">
          <div
            v-for="f in features"
            :key="f.id"
            class="grid gap-2 border-b border-ink/15 py-7 last:border-b-0 md:grid-cols-[42%_1fr] md:gap-8"
          >
            <dt class="text-2xl font-bold">{{ f.title }}</dt>
            <dd class="text-lg text-ink/70">{{ f.description }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Triatlón en femenino -->
    <section class="grid bg-rana text-white md:grid-cols-2">
      <img
        :src="chicas"
        alt="Triatletas de Aguaverde cruzando la meta juntas"
        class="size-full max-h-[733px] object-cover"
        loading="lazy"
      />
      <div class="flex flex-col justify-center px-5 py-14 md:px-[9%]">
        <h2 class="display text-5xl md:text-[96px]">Triatlón en<br />femenino</h2>
        <p class="mt-6 max-w-xl text-lg md:text-[22px] md:leading-relaxed">
          ¿Te llama el triatlón, pero te da cosa entrenar sola? Sea cual sea tu edad y tu nivel,
          Aguaverde es el club que estabas buscando.
        </p>
        <NuxtLink to="/mujer" class="btn-light mt-8 self-start">Conoce a las chicas</NuxtLink>
      </div>
    </section>

    <!-- Entrenadores -->
    <section v-if="entrenadores?.length" class="bg-paper py-16 md:py-28">
      <div class="wrap">
        <h2 class="display text-4xl md:text-7xl">Nuestros entrenadores</h2>
        <p class="mt-4 max-w-3xl text-lg text-ink/70 md:text-xl">
          De alto prestigio nacional y con las titulaciones que exige la Federación Española de
          Triatlón.
        </p>
        <div data-stagger class="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <figure v-for="e in entrenadores" :key="e.id" class="flex items-start gap-6 md:gap-8">
            <img
              v-if="e.thumbnail"
              :src="e.thumbnail"
              :alt="e.nombre"
              class="size-24 shrink-0 rounded-full object-cover md:size-56"
              loading="lazy"
            />
            <figcaption>
              <p class="font-display text-3xl font-extrabold md:text-4xl">{{ e.nombre }}</p>
              <blockquote class="mt-3 text-lg text-ink/70">«{{ e.descripcion.trim() }}»</blockquote>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Noticias + patrocinadores -->
    <section class="py-16 md:py-28">
      <div class="wrap">
        <template v-if="posts?.length">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <h2 class="display text-4xl md:text-7xl">Últimas noticias</h2>
            <NuxtLink to="/blog" class="text-lg font-bold text-rana underline underline-offset-4"
              >Todas las noticias</NuxtLink
            >
          </div>
          <div data-stagger class="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
            <NewsCard v-for="post in posts" :key="post.id" :post="post" />
          </div>
        </template>

        <div
          v-if="sponsors?.length"
          class="mt-20 flex flex-col gap-10 border-t border-ink/15 pt-12 md:flex-row md:items-center md:justify-between"
        >
          <p class="text-lg font-semibold text-ink/70">Nos apoyan</p>
          <a
            v-for="s in sponsors"
            :key="s.id"
            :href="campaignUrl(s.url)"
            target="_blank"
            rel="noopener"
            class="w-44 md:w-56"
          >
            <img
              :src="s.thumbnail"
              :alt="s.nombre"
              class="max-h-32 w-full object-contain"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
