import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// Field names match what Decap CMS writes (public/admin/config.yml).
export default defineContentConfig({
  collections: {
    // /info (El club): intro, what we offer and membership fees
    club: defineCollection({
      type: 'data',
      source: 'club.yml',
      schema: z.object({
        intro: z.string(),
        ofrecemos: z.array(z.string()),
        cuotas_intro: z.string(),
        cuotas: z.array(z.object({ nombre: z.string(), precio: z.string(), detalle: z.string() })),
      }),
    }),
    // FAQ on /info. `pagina` is the anchor (/info#natacion); old URLs like /natacion redirect there.
    paginas: defineCollection({
      type: 'page',
      source: 'paginas/*.md',
      schema: z.object({
        pregunta: z.string(),
        pagina: z.string(),
        orden: z.number().default(99),
        rawbody: z.string(),
      }),
    }),
    // "Mucho más que triatlón" rows on the home page
    features: defineCollection({
      type: 'data',
      source: 'features/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        orden: z.number().default(99),
      }),
    }),
    entrenadores: defineCollection({
      type: 'data',
      source: 'entrenadores/*.md',
      schema: z.object({
        nombre: z.string(),
        descripcion: z.string(),
        thumbnail: z.string().optional(),
      }),
    }),
    patrocinadores: defineCollection({
      type: 'data',
      source: 'patrocinadores/*.md',
      schema: z.object({
        nombre: z.string(),
        url: z.string(),
        thumbnail: z.string(),
      }),
    }),
    // /blog (Noticias). Files are named YYYY-MM-DD-slug.md, newest first by stem.
    // `fecha` (event date) and `lugar` are optional and shown instead of the file date.
    posts: defineCollection({
      type: 'page',
      source: 'posts/*.md',
      schema: z.object({
        title: z.string(),
        thumbnail: z.string().optional(),
        fecha: z.union([z.string(), z.date()]).optional(),
        lugar: z.string().optional(),
        rawbody: z.string(),
      }),
    }),
  },
})
