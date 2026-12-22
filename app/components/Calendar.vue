<script setup lang="ts">
type Sport = 'natacion' | 'ciclismo' | 'running' | 'otro'

interface GoogleEvent {
  id: string
  summary?: string
  location?: string
  start: { date?: string; dateTime?: string }
}

interface CalEvent {
  id: string
  title: string
  time: string | null
  sport: Sport
  location?: string
  day: string // YYYY-MM-DD
}

const FILTERS: { key: Sport | 'todo'; label: string }[] = [
  { key: 'todo', label: 'Todo' },
  { key: 'natacion', label: 'Natación' },
  { key: 'ciclismo', label: 'Ciclismo' },
  { key: 'running', label: 'Running' },
]
const WEEKDAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

const CHIP: Record<Sport, string> = {
  natacion: 'bg-agua text-white',
  ciclismo: 'bg-ink text-white',
  running: 'bg-rana text-white',
  otro: 'bg-morado text-white',
}

// The calendar has no categories: infer the sport from the event title
function sportOf(title: string): Sport {
  const t = title.toLowerCase()
  // Multisport races are competitions, not a single discipline
  if (/triat|duat|acuat|aquat|ironman|ican|swimrun/.test(t)) return 'otro'
  if (/nata|piscina|aguas abiertas|traves/.test(t)) return 'natacion'
  if (/bici|ciclis|rodaje|btt|mtb|bike|grupeta/.test(t)) return 'ciclismo'
  if (/carrera|running|correr|atletismo|cross|trail|series|retiro/.test(t)) return 'running'
  return 'otro'
}

const { googleCalendarKey, googleCalendarId } = useRuntimeConfig().public

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const today = new Date()
const todayIso = iso(today)
const month = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const filter = ref<Sport | 'todo'>('todo')
const status = ref<'loading' | 'ready' | 'error'>('loading')
const events = ref<CalEvent[]>([])

const monthLabel = computed(
  () =>
    `${month.value.toLocaleDateString('es-ES', { month: 'long' })} ${month.value.getFullYear()}`,
)

// 6x7 or 5x7 grid starting on Monday
const days = computed(() => {
  const first = month.value
  const start = new Date(first)
  start.setDate(1 - ((first.getDay() + 6) % 7))
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0)
  const end = new Date(last)
  end.setDate(last.getDate() + (6 - ((last.getDay() + 6) % 7)))
  const out: { iso: string; day: number; inMonth: boolean }[] = []
  for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    out.push({ iso: iso(d), day: d.getDate(), inMonth: d.getMonth() === first.getMonth() })
  }
  return out
})

const visible = computed(() =>
  filter.value === 'todo' ? events.value : events.value.filter((e) => e.sport === filter.value),
)
const byDay = computed(() => {
  const map = new Map<string, CalEvent[]>()
  for (const e of visible.value) map.set(e.day, [...(map.get(e.day) ?? []), e])
  return map
})
const monthList = computed(() =>
  days.value
    .filter((d) => d.inMonth && byDay.value.has(d.iso))
    .map((d) => ({ ...d, events: byDay.value.get(d.iso)! })),
)

async function load() {
  status.value = 'loading'
  const grid = days.value
  const timeMin = new Date(`${grid[0]!.iso}T00:00:00`)
  const timeMax = new Date(`${grid[grid.length - 1]!.iso}T23:59:59`)
  try {
    const data = await $fetch<{ items: GoogleEvent[] }>(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(googleCalendarId)}/events`,
      {
        query: {
          key: googleCalendarKey,
          timeMin: timeMin.toISOString(),
          timeMax: timeMax.toISOString(),
          singleEvents: true,
          orderBy: 'startTime',
          maxResults: 250,
        },
      },
    )
    events.value = (data.items ?? []).map((e) => {
      const title = e.summary ?? 'Evento'
      const start = e.start.dateTime ? new Date(e.start.dateTime) : null
      return {
        id: e.id,
        title,
        sport: sportOf(title),
        location: e.location,
        // All-day events come as YYYY-MM-DD: use as-is, not through UTC
        day: e.start.date ?? iso(start!),
        time: start
          ? start.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
          : null,
      }
    })
    status.value = 'ready'
  } catch {
    status.value = 'error'
  }
}

function move(delta: number) {
  month.value = new Date(month.value.getFullYear(), month.value.getMonth() + delta, 1)
}

watch(month, load)
onMounted(load)
</script>

<template>
  <section class="bg-paper py-14 md:py-24">
    <div class="wrap">
      <h1 class="display text-7xl md:text-[140px]">Calendario</h1>

      <div class="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div class="flex items-center gap-4">
          <button type="button" class="cal-arrow" aria-label="Mes anterior" @click="move(-1)">
            ‹
          </button>
          <button type="button" class="cal-arrow" aria-label="Mes siguiente" @click="move(1)">
            ›
          </button>
          <h2 class="display ml-2 text-3xl md:text-5xl" aria-live="polite">{{ monthLabel }}</h2>
        </div>
        <div class="flex flex-wrap gap-3" role="group" aria-label="Filtrar por disciplina">
          <button
            v-for="f in FILTERS"
            :key="f.key"
            type="button"
            class="rounded border-2 border-ink px-5 py-2 text-lg font-semibold"
            :class="filter === f.key ? 'bg-ink text-white' : 'bg-white hover:bg-lavanda-light'"
            :aria-pressed="filter === f.key"
            @click="filter = f.key"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <p v-if="status === 'error'" class="mt-8 text-lg text-ink/70">
        No hemos podido cargar el calendario. Prueba de nuevo más tarde.
      </p>

      <!-- Desktop: month grid -->
      <div class="mt-8 hidden md:block" :class="{ 'opacity-60': status === 'loading' }">
        <div class="grid grid-cols-7 bg-ink text-white">
          <div
            v-for="w in WEEKDAYS"
            :key="w"
            class="border-r border-white/20 px-4 py-3 font-semibold last:border-r-0"
          >
            {{ w }}
          </div>
        </div>
        <div class="grid grid-cols-7 border-l border-ink/15">
          <div
            v-for="d in days"
            :key="d.iso"
            class="min-h-32 border-r border-b border-ink/15 p-3"
            :class="[
              d.iso === todayIso
                ? 'bg-lavanda-light'
                : d.inMonth
                  ? 'bg-white'
                  : 'bg-paper text-ink/50',
            ]"
          >
            <span class="text-lg font-semibold">{{ d.day }}</span>
            <ul class="mt-2 space-y-1.5">
              <li
                v-for="e in byDay.get(d.iso) ?? []"
                :key="e.id"
                class="truncate rounded px-2 py-1 text-sm font-semibold"
                :class="CHIP[e.sport]"
                :title="[e.time, e.title, e.location].filter(Boolean).join(' · ')"
              >
                <span v-if="e.time">{{ e.time }} </span>{{ e.title }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Mobile: list of the month's events -->
      <ul class="mt-8 divide-y divide-ink/15 border-y border-ink/15 md:hidden">
        <li v-for="d in monthList" :key="d.iso" class="flex gap-4 py-4">
          <span
            class="flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-bold"
            :class="d.iso === todayIso ? 'bg-lavanda-light' : 'bg-white'"
            >{{ d.day }}</span
          >
          <ul class="space-y-1.5">
            <li
              v-for="e in d.events"
              :key="e.id"
              class="rounded px-2 py-1 font-semibold"
              :class="CHIP[e.sport]"
            >
              <span v-if="e.time">{{ e.time }} </span>{{ e.title }}
            </li>
          </ul>
        </li>
      </ul>

      <p v-if="status === 'ready' && !visible.length" class="mt-8 text-lg text-ink/70">
        No hay nada programado este mes. Mira el
        <a :href="FORO_URL" target="_blank" rel="noopener" class="font-bold text-rana underline"
          >foro</a
        >
        para estar al día de quedadas y competiciones.
      </p>
    </div>
  </section>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.cal-arrow {
  @apply flex size-13 items-center justify-center rounded border-2 border-ink bg-white text-3xl leading-none hover:bg-lavanda-light;
}
</style>
